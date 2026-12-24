#!/usr/bin/env python3
"""Offline source-brief validation; not a scraper, fact checker or content generator."""
from __future__ import annotations

import argparse
import datetime as dt
import ipaddress
import json
import math
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit, parse_qsl, unquote

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DIR = ROOT / "docs" / "editorial-sources"
SOURCE_TYPES = {"trend_sample", "curator", "meme_context", "primary_ranking", "search_ranking", "official_show", "news_context", "mechanic_reference", "community_catalog", "community_review", "media_library"}
STATUS = {"lead", "verified", "hold"}
FORMATS = {"research", "quiz_fact", "social_original", "visual_original", "media_real", "mechanic_reference"}
ACCESS = {"unavailable", "metadata", "source_text", "original_media"}
CLAIM_SCOPE = {
    "context_fact": {"source_context"},
    "metadata_fact": {"source_metadata"},
    "mechanic": {"published_rules"},
    "lead": {"unconfirmed_context"},
    "metric": {"provider_sample", "russian_social_messages", "search_growth", "channel_post_metrics", "platform_region_observed"},
}
METRIC_UNITS = {"rank", "count", "views", "messages", "ratio", "percent", "reactions", "downloads"}
FRESH_DAYS = {"7d": 7, "30d": 30, "90d": 90, "year": 366}
MEDIA_KINDS = {"none", "photo", "gif", "video", "audio", "music"}
MEDIA_USES = {"none", "text_only", "inspiration_only", "embedded", "local_library"}
MEDIA_RIGHTS = {"not_applicable", "unverified", "compatible_license", "public_domain", "permission_documented", "original_owned", "user_authorized_library"}
SOURCE_RIGHTS = {"research_only", "per_asset_license_required"}
MUSIC_PRESENCE = {"none", "unknown", "present_authorized_local"}
HEX_SHA = re.compile(r"^[0-9a-f]{64}$")
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]{2,79}$")
MEDIA_EXT = re.compile(r"\.(?:mp3|wav|flac|aac|m4a|ogg|opus|mp4|mov|webm|mkv|siq|zip|jpg|jpeg|png|gif|webp|avif)(?:$|/)", re.I)
SENSITIVE_QUERY = re.compile(r"(?:token|secret|password|signature|credential|auth|api[_-]?key|session)", re.I)
# A conservative tripwire, not a way to prove all prose factual.
GLOBAL_POPULARITY = re.compile(r"вся россия|все (?:знают|смотрят)|главный мем (?:сегодня|недели)|топ(?:[- ]?\d+)?\s+(?:в\s+)?(?:tiktok|тик\s*-?ток|reels|рилс|росси[ия])|самый популярный (?:мем )?(?:сегодня|в россии|в тиктоке)|по всей россии|знает вся молод[её]жь", re.I)


def enum(value, choices):
    return isinstance(value, str) and value in choices


def exact_keys(obj, required, optional=()):
    if not isinstance(obj, dict):
        return False
    return set(required) <= obj.keys() <= set(required) | set(optional)


def text(value, maxlen=1800):
    return isinstance(value, str) and 0 < len(value.strip()) <= maxlen and not any(ord(c) < 32 and c not in "\n\t" for c in value)


def day(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return None
    try:
        return dt.date.fromisoformat(value)
    except ValueError:
        return None


def url(value):
    """Public research PAGE URL only; no download URLs, credentials or private endpoints."""
    if not isinstance(value, str) or len(value) > 1600 or any(c.isspace() for c in value):
        return None
    try:
        p = urlsplit(value)
        if p.scheme != "https" or not p.hostname or p.username or p.password or p.port not in (None, 443) or p.fragment:
            return None
        h = p.hostname.lower()
        if "." not in h or h.endswith((".local", ".internal", ".test", ".localhost")) or not re.fullmatch(r"[a-z0-9.-]+", h):
            return None
        try:
            ipaddress.ip_address(h)
            return None
        except ValueError:
            pass
        decoded = unquote(p.path, errors="strict")
        file_description = h == "commons.wikimedia.org" and decoded.startswith("/wiki/File:")
        if (MEDIA_EXT.search(decoded) and not file_description) or any(SENSITIVE_QUERY.search(k) for k, _ in parse_qsl(p.query, keep_blank_values=True)):
            return None
        if not p.path or not p.path.startswith("/") or re.search(r"(?:^|/)\.\.?(?:/|$)", decoded) or "%" in decoded or "\\" in decoded or any(ord(c)<32 for c in decoded) or re.search(r"%2f|%5c", p.path, re.I):
            return None
        return p
    except (ValueError, UnicodeError):
        return None


def matches_source(candidate, prefixes):
    p = url(candidate)
    if not p:
        return False
    for prefix in prefixes:
        q = url(prefix)
        if not q or p.hostname != q.hostname:
            continue
        if q.query:
            if p.path == q.path and p.query == q.query:
                return True
            continue
        path = q.path.rstrip("/")
        if p.path == path or p.path == path + "/" or (q.path.endswith("/") and p.path.startswith(q.path)):
            return True
    return False


def strict_json(path):
    def no_duplicates(pairs):
        result = {}
        for k, v in pairs:
            if k in result:
                raise ValueError(f"duplicate JSON key {k!r}")
            result[k] = v
        return result
    return json.loads(Path(path).read_text(encoding="utf-8"), object_pairs_hook=no_duplicates,
                      parse_constant=lambda v: (_ for _ in ()).throw(ValueError(f"invalid numeric constant {v}")))


def validate_registry(registry, as_of):
    errors = []
    if not exact_keys(registry, {"schemaVersion", "sources"}) or registry.get("schemaVersion") != 1 or not isinstance(registry.get("sources"), list):
        return {}, ["registry: expected schemaVersion=1 and sources array"]
    sources = {}
    required = {"id", "name", "sourceType", "role", "coverage", "entryUrl", "allowedPages", "caveats", "rights", "checkedOn", "review", "metricScopes"}
    for i, record in enumerate(registry["sources"]):
        where = f"registry.sources[{i}]"
        def err(msg): errors.append(f"{where}: {msg}")
        if not exact_keys(record, required):
            err("missing/unknown fields"); continue
        sid = record["id"]
        if not isinstance(sid, str) or not ID_RE.fullmatch(sid):
            err("invalid id"); continue
        if sid in sources:
            err("duplicate id"); continue
        for key in ("name", "role", "coverage", "caveats"):
            if not text(record[key]): err(f"{key} required")
        if not enum(record["sourceType"], SOURCE_TYPES): err("unknown sourceType")
        if not enum(record["rights"], SOURCE_RIGHTS): err("source is not a media license; rights must specify research-only or per-asset license")
        if not enum(record["review"], {"text_checked", "metadata_checked", "lead_only"}): err("invalid review level")
        checked = day(record["checkedOn"])
        if not checked or checked > as_of: err("checkedOn must be a real date no later than asOf")
        allowed = record["allowedPages"]
        if not isinstance(allowed, list) or not allowed or any(not url(x) for x in allowed):
            err("allowedPages must be exact public HTTPS page URLs/prefixes"); continue
        if not matches_source(record["entryUrl"], allowed): err("entryUrl does not match allowedPages")
        scopes = record["metricScopes"]
        if not isinstance(scopes, list) or any(not isinstance(s, str) or s not in CLAIM_SCOPE["metric"] for s in scopes) or len(set(scopes)) != len(scopes):
            err("metricScopes unknown/duplicate"); continue
        sources[sid] = record
    if not sources: errors.append("registry: no sources")
    return sources, errors


def validate_briefs(registry, dataset, override_as_of=None):
    if not exact_keys(dataset, {"schemaVersion", "asOf", "briefs"}) or dataset.get("schemaVersion") != 1 or not isinstance(dataset.get("briefs"), list):
        return ["dataset: expected schemaVersion=1, asOf and briefs array"]
    base_as_of = day(dataset["asOf"])
    as_of = day(override_as_of) if override_as_of is not None else base_as_of
    if not base_as_of or not as_of or as_of < base_as_of:
        return ["dataset: asOf and override must be valid; override cannot precede saved asOf"]
    sources, errors = validate_registry(registry, as_of)
    seen_ids, seen_claims = set(), set()
    required = {"id", "sourceId", "sourceUrl", "checkedOn", "publishedOn", "updatedOn", "eventOn", "status", "format", "claim", "freshness", "evidence", "media", "plan", "blockedReason"}
    for i, b in enumerate(dataset["briefs"]):
        where = f"briefs[{i}]"
        def err(msg): errors.append(f"{where}: {msg}")
        if not exact_keys(b, required):
            err("missing/unknown fields; research brief only, no card/approved flag"); continue
        bid = b["id"]
        if not isinstance(bid, str) or not ID_RE.fullmatch(bid):
            err("invalid id"); continue
        where += f" ({bid})"
        if bid in seen_ids: err("duplicate brief id")
        seen_ids.add(bid)
        source = sources.get(b["sourceId"]) if isinstance(b["sourceId"], str) else None
        if not source: err("unknown sourceId")
        if not source or not matches_source(b["sourceUrl"], source["allowedPages"]):
            err("sourceUrl must be exact public HTTPS page registered for sourceId (not a media file)")
        dates = {}
        for k in ("checkedOn", "publishedOn", "updatedOn", "eventOn"):
            v = b[k]
            d = day(v)
            if (v is not None and not d) or (k == "checkedOn" and not d) or (d and d > base_as_of):
                err(f"{k}: invalid or future date")
            dates[k] = d
        checked = dates["checkedOn"]
        if checked:
            for k in ("publishedOn", "updatedOn", "eventOn"):
                if dates[k] and dates[k] > checked: err(f"{k} cannot be after checkedOn")
        if dates["updatedOn"] and dates["publishedOn"] and dates["updatedOn"] < dates["publishedOn"]:
            err("updatedOn cannot precede known publishedOn")
        status, fmt = b["status"], b["format"]
        if not enum(status, STATUS): err("status must be lead/verified/hold; verified is not card approval")
        if not enum(fmt, FORMATS): err("unknown format")
        if status == "verified":
            if b["blockedReason"] is not None: err("verified research cannot have blockedReason")
        elif not text(b["blockedReason"]): err("lead/hold must explain what blocks promotion")
        if not text(b["plan"]): err("original editorial plan required; no copied question bank")
        claim = b["claim"]
        if not exact_keys(claim, {"kind", "statement", "scope", "periodStart", "periodEnd", "metric"}):
            err("invalid claim shape"); continue
        kind, scope = claim["kind"], claim["scope"]
        if not enum(kind, CLAIM_SCOPE) or not enum(scope, CLAIM_SCOPE.get(kind, set())):
            err("claim kind/scope mismatch or unsupported popularity scope")
        if not text(claim["statement"], 600): err("claim statement required")
        else:
            ckey = (str(b["sourceUrl"]), " ".join(claim["statement"].casefold().split()))
            if ckey in seen_claims: err("duplicate exact source claim")
            seen_claims.add(ckey)
            if GLOBAL_POPULARITY.search(claim["statement"]) and not (kind == "metric" and scope == "platform_region_observed"):
                err("unscoped global popularity language; report the actual measured sample and period")
        ps, pe = day(claim["periodStart"]), day(claim["periodEnd"])
        if kind == "metric":
            if not source or scope not in source["metricScopes"]:
                err("metric scope not supported by this source")
            if not ps or not pe or ps > pe or (checked and pe > checked):
                err("metric requires real observation period within checkedOn")
            m = claim["metric"]
            if not exact_keys(m, {"name", "value", "unit", "population", "region"}):
                err("metric requires name/value/unit/population/region")
            else:
                value = m["value"]
                if not isinstance(value, (int, float)) or isinstance(value, bool) or value < 0 or value > 1e15 or (isinstance(value,float) and not math.isfinite(value)):
                    err("metric value must be finite nonnegative")
                if not enum(m["unit"], METRIC_UNITS): err("invalid metric unit")
                if not all(text(m[k], 500) for k in ("name", "population", "region")): err("metric coverage and name required")
                if m["unit"] == "percent" and isinstance(value, (int, float)) and value > 100: err("percent exceeds 100")
        elif any(claim[k] is not None for k in ("periodStart", "periodEnd", "metric")):
            err("metric/period fields permitted only for measured metric claim")
        if kind == "lead" and status == "verified": err("unconfirmed lead cannot be verified")
        fresh = b["freshness"]
        if not exact_keys(fresh, {"bucket", "basis"}):
            err("invalid freshness shape")
        else:
            bucket, basis = fresh["bucket"], fresh["basis"]
            if enum(bucket, FRESH_DAYS):
                if not enum(basis, {"publication", "event", "metric_period"}):
                    err("dated freshness needs publication/event/metric_period basis")
                end = pe if basis == "metric_period" else dates["publishedOn"] if basis == "publication" else dates["eventOn"] if basis == "event" else None
                if not end: err("no-date fresh label rejected")
                elif (as_of-end).days >= FRESH_DAYS[bucket] or end > as_of:
                    err("freshness period has expired or is future")
                if kind == "metric" and basis != "metric_period": err("ranking freshness must use observation period, not publication date")
                if basis == "metric_period" and (kind != "metric" or not ps or not pe or (pe-ps).days+1 > FRESH_DAYS[bucket] or (as_of-ps).days >= FRESH_DAYS[bucket]):
                    err("long/unknown metric period cannot masquerade as fresh")
            elif bucket == "reference":
                if basis != "reference": err("reference freshness basis mismatch")
            elif bucket == "unknown":
                if basis != "unknown" or status == "verified": err("unknown freshness is for lead/hold, not verified research")
            else: err("unknown freshness bucket")
        ev = b["evidence"]
        if not exact_keys(ev, {"access", "locator", "summary", "originalMediaSeen", "originalUrl", "corroboratingUrls"}):
            err("invalid evidence shape"); continue
        access = ev["access"]
        if not enum(access, ACCESS) or not isinstance(ev["originalMediaSeen"], bool):
            err("explicit evidence access/originalMediaSeen required")
        if ev["originalMediaSeen"] != (access == "original_media"):
            err("metadata or summaries are not original media viewed")
        if not text(ev["locator"], 600) or not text(ev["summary"]):
            err("specific evidence locator and paraphrase required")
        if ev["originalUrl"] is not None and not url(ev["originalUrl"]): err("originalUrl must be public page, not direct media")
        if ev["originalMediaSeen"] and not ev["originalUrl"] and not (isinstance(b["media"],dict) and b["media"].get("use")=="local_library"): err("original media viewed requires original page URL or authorized local library")
        corroborating = ev["corroboratingUrls"]
        if not isinstance(corroborating, list) or any(not url(x) for x in corroborating) or len(set(corroborating)) != len(corroborating):
            err("corroborating URLs must be distinct exact public pages")
        if status == "verified":
            if access == "unavailable": err("unavailable source cannot be verified")
            if access == "metadata" and (kind != "metadata_fact" or not enum(fmt, {"research", "mechanic_reference"})):
                err("metadata-only source cannot establish factual quiz/plot/visual context")
            if source and source["review"] == "lead_only" and access != "original_media":
                err("registry source is lead-only; independently upgrade source/access before verification")
        if kind == "context_fact" and status == "verified" and not enum(access, {"source_text", "original_media"}):
            err("context fact needs readable source or observed original")
        if fmt == "quiz_fact" and status == "verified" and not enum(kind, {"context_fact", "metric"}):
            err("factual quiz needs verified context/metric evidence")
        if fmt=="quiz_fact" and status=="verified" and url(b["sourceUrl"]) and url(b["sourceUrl"]).path=="/": err("factual quiz requires the exact article, not generic home page")
        # No copies of third-party cards; these are source briefs, not release content.
        media = b["media"]
        if not exact_keys(media, {"kind", "use", "rights", "assetVerified", "assetSha256", "rightsUrl", "rightsEvidence", "libraryRef", "musicPresence"}):
            err("invalid media shape"); continue
        mk, use, rights = media["kind"], media["use"], media["rights"]
        if not enum(mk, MEDIA_KINDS) or not enum(use, MEDIA_USES) or not enum(rights, MEDIA_RIGHTS) or not enum(media["musicPresence"], MUSIC_PRESENCE) or not isinstance(media["assetVerified"], bool):
            err("invalid media kind/use/rights/assetVerified")
        if media["rightsUrl"] is not None and not url(media["rightsUrl"]):
            err("rightsUrl must be exact public rights/license page, not a direct download")
        if mk == "none":
            if not enum(use, {"none", "text_only", "inspiration_only"}) or rights != "not_applicable" or media["assetVerified"] or media["musicPresence"]!="none" or any(media[k] is not None for k in ("rightsUrl", "rightsEvidence", "libraryRef", "assetSha256")):
                err("no-media brief cannot claim asset rights/readiness")
        elif rights == "not_applicable": err("media needs its own rights status")
        if mk == "music":
            if use != "local_library" or rights != "user_authorized_library" or not text(media["libraryRef"], 200) or not media["assetVerified"] or media["musicPresence"]!="present_authorized_local":
                err("protected music prohibited: only existing verified user-authorized local library, no external protected track")
        if enum(use, {"embedded", "local_library"}):
            if status != "verified" or not media["assetVerified"] or not ev["originalMediaSeen"]:
                err("playable media requires verified source, original observed and actual asset verified")
            if mk == "none" or enum(rights, {"not_applicable", "unverified"}):
                err("playable media needs documented rights")
            if not text(media["rightsEvidence"], 1000): err("playable media rights evidence required")
            if not isinstance(media["assetSha256"],str) or not HEX_SHA.fullmatch(media["assetSha256"]): err("playable media requires SHA-256 of verified actual asset")
            if use=="embedded" and media["musicPresence"]!="none": err("external playable media must be verified free of music, including video soundtrack")
            if use=="local_library" and not enum(media["musicPresence"], {"none","present_authorized_local"}): err("unknown music presence not playable")
            if use == "embedded" and (rights == "user_authorized_library" or media["libraryRef"]):
                err("private user-library media cannot be embedded externally")
            if use == "embedded" and enum(rights, {"compatible_license", "public_domain", "permission_documented"}) and not media["rightsUrl"]:
                err("external media needs per-file rights URL")
            if use == "local_library" and (rights != "user_authorized_library" or not text(media["libraryRef"], 200)):
                err("local_library requires explicit user authorization and local reference")
        elif media["assetVerified"] or media["libraryRef"] or media["assetSha256"]:
            err("nonplayable lead cannot claim a verified playable asset/private library")
        if fmt == "media_real" and status == "verified" and not enum(use, {"embedded", "local_library"}):
            err("real media brief verified only if asset playable with rights; otherwise hold or change format")
    if not dataset["briefs"]: errors.append("dataset: no source briefs")
    return errors


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--registry", type=Path, default=DEFAULT_DIR / "registry.json")
    parser.add_argument("--briefs", type=Path, default=DEFAULT_DIR / "briefs.json")
    parser.add_argument("--as-of", help="Re-evaluate freshness at this ISO date (defaults to reproducible dataset asOf)")
    args = parser.parse_args(argv)
    try:
        registry, dataset = strict_json(args.registry), strict_json(args.briefs)
        errors = validate_briefs(registry, dataset, args.as_of)
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print(f"INVALID: {exc}", file=sys.stderr)
        return 1
    if errors:
        print("\n".join(f"INVALID: {e}" for e in errors), file=sys.stderr)
        return 1
    counts = {s: sum(x["status"] == s for x in dataset["briefs"]) for s in sorted(STATUS)}
    fresh = {basis: {bucket: sum(x["status"] == "verified" and x["freshness"] == {"basis":basis,"bucket":bucket} for x in dataset["briefs"]) for bucket in (*FRESH_DAYS,"reference","unknown")} for basis in ("publication","event","metric_period","reference","unknown")}
    print(json.dumps({"asOf": args.as_of or dataset["asOf"], "registeredSources": len(registry["sources"]), "briefs": len(dataset["briefs"]), "status": counts, "verifiedFreshnessByBasis": fresh, "readyCards": 0, "playableMediaBriefs": sum(x["media"]["use"] in {"embedded", "local_library"} for x in dataset["briefs"]), "note": "Shape/source scope validation only; independent editorial and rights gate still required."}, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
