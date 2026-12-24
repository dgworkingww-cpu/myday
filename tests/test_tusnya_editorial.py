"""Offline gate test fixtures. Synthetic allowed-media records are schema tests only, not rights claims."""
from __future__ import annotations

import copy
import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts" / "tusnya-editorial.py"
spec = importlib.util.spec_from_file_location("editorial", SCRIPT)
editorial = importlib.util.module_from_spec(spec)
assert spec.loader
spec.loader.exec_module(editorial)
REGISTRY = json.loads((ROOT / "docs/editorial-sources/registry.json").read_text())
BRIEFS = json.loads((ROOT / "docs/editorial-sources/briefs.json").read_text())


def dataset_of(bid):
    b = next(x for x in BRIEFS["briefs"] if x["id"] == bid)
    return {"schemaVersion": 1, "asOf": BRIEFS["asOf"], "briefs": [copy.deepcopy(b)]}


class EditorialGateTests(unittest.TestCase):
    def assert_rejected(self, data, reason, registry=REGISTRY):
        self.assertTrue(any(reason in e for e in editorial.validate_briefs(registry, data)),
                        editorial.validate_briefs(registry, data))

    def test_real_sample_registry_and_briefs(self):
        self.assertEqual(editorial.validate_briefs(REGISTRY, BRIEFS), [])
        self.assertEqual(len(REGISTRY["sources"]), 35)
        historical = json.loads((ROOT / "docs/editorial-sources/registry-v32-frozen.json").read_text())
        self.assertEqual(len(historical["sources"]), 17)
        self.assertEqual(REGISTRY["sources"][:17], historical["sources"])
        self.assertEqual(len(BRIEFS["briefs"]), 13)
        self.assertEqual(sum(b["status"] == "verified" for b in BRIEFS["briefs"]), 9)
        self.assertEqual(sum(b["status"] == "lead" for b in BRIEFS["briefs"]), 2)
        self.assertEqual(sum(b["status"] == "hold" for b in BRIEFS["briefs"]), 2)
        self.assertTrue(all(not b["evidence"]["originalMediaSeen"] for b in BRIEFS["briefs"]))
        self.assertTrue(all(b["media"]["use"] not in {"embedded", "local_library"} for b in BRIEFS["briefs"]))
        result = json.loads(subprocess.check_output([sys.executable, str(SCRIPT)], text=True))
        self.assertEqual(result["readyCards"], 0)
        self.assertEqual(result["playableMediaBriefs"], 0)

    def test_duplicate_source_and_brief_ids_and_exact_claims(self):
        d = dataset_of("gazyava-dec-context")
        d["briefs"].append(copy.deepcopy(d["briefs"][0]))
        self.assert_rejected(d, "duplicate brief id")
        d["briefs"][1]["id"] = "new-brief-id"
        self.assert_rejected(d, "duplicate exact source claim")
        r = copy.deepcopy(REGISTRY)
        r["sources"].append(copy.deepcopy(r["sources"][0]))
        self.assert_rejected(dataset_of("gazyava-dec-context"), "duplicate id", r)

    def test_source_registration_and_public_page_only(self):
        for bad in ["http://memepedia.world/gazyava/", "https://evil.example/gazyava/",
                    "https://localhost/gazyava/", "https://127.0.0.1/gazyava/",
                    "https://user:pass@memepedia.world/gazyava/",
                    "https://memepedia.world/file.mp3",
                    "https://memepedia.world/file%2Emp3",
                    "https://memepedia.world/gazyava/?token=secret",
                    "https://memepedia.world/../gazyava/",
                    "https://memepedia.world/foo%2fbar"]:
            d = dataset_of("gazyava-dec-context")
            d["briefs"][0]["sourceUrl"] = bad
            self.assert_rejected(d, "sourceUrl must be exact")
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["sourceId"] = "not-registered"
        self.assert_rejected(d, "unknown sourceId")
        self.assertTrue(editorial.url("https://commons.wikimedia.org/wiki/File:Example%20image.jpg"))
        self.assertFalse(editorial.url("https://example.com/image.jpg"))

    def test_invalid_freshness_or_future_dates(self):
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["publishedOn"] = None
        self.assert_rejected(d, "no-date fresh label")
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["publishedOn"] = "2026-02-30"
        self.assert_rejected(d, "invalid or future date")
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["checkedOn"] = "2027-01-01"
        self.assert_rejected(d, "invalid or future date")
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["freshness"] = {"bucket": "unknown", "basis": "unknown"}
        self.assert_rejected(d, "unknown freshness")
        self.assertTrue(any("expired" in e for e in editorial.validate_briefs(REGISTRY, BRIEFS, "2027-01-10")))

    def test_annual_rank_cannot_be_fresh_by_article_date(self):
        d = dataset_of("medialogia-67-year")
        d["briefs"][0]["freshness"] = {"bucket": "30d", "basis": "publication"}
        self.assert_rejected(d, "ranking freshness must use observation period")
        d["briefs"][0]["freshness"] = {"bucket": "30d", "basis": "metric_period"}
        self.assert_rejected(d, "long/unknown metric period")
        d = dataset_of("trendys-week-14-20")
        d["briefs"][0]["freshness"] = {"bucket": "7d", "basis": "metric_period"}
        self.assert_rejected(d, "long/unknown metric period")

    def test_scope_and_metric_are_required_not_claimed_popularity(self):
        d = dataset_of("radarhit-week-24dec")
        d["briefs"][0]["claim"]["scope"] = "all_russia_tiktok_today"
        self.assert_rejected(d, "unsupported popularity scope")
        d = dataset_of("radarhit-week-24dec")
        d["briefs"][0]["claim"]["scope"] = "platform_region_observed"
        self.assert_rejected(d, "metric scope not supported")
        d = dataset_of("radarhit-week-24dec")
        d["briefs"][0]["claim"]["statement"] = "Самый популярный мем сегодня, вся Россия знает"
        self.assert_rejected(d, "unscoped global popularity")
        for field in ("periodStart", "periodEnd"):
            d = dataset_of("radarhit-week-24dec")
            d["briefs"][0]["claim"][field] = None
            self.assert_rejected(d, "metric requires real observation period")
        for val in (True, -3, 10**400):
            d = dataset_of("radarhit-week-24dec")
            d["briefs"][0]["claim"]["metric"]["value"] = val
            self.assert_rejected(d, "metric value")
        d = dataset_of("radarhit-week-24dec")
        d["briefs"][0]["claim"]["metric"]["population"] = ""
        self.assert_rejected(d, "metric coverage")

    def test_metadata_is_not_original_or_factual_quiz(self):
        d = dataset_of("m24-tree-fact")
        d["briefs"][0]["evidence"]["access"] = "metadata"
        self.assert_rejected(d, "metadata-only source")
        d["briefs"][0]["evidence"]["originalMediaSeen"] = True
        self.assert_rejected(d, "metadata or summaries")
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["sourceUrl"] = "https://memepedia.world/"
        self.assert_rejected(d, "exact article")

    def test_unavailable_leads_and_holds_never_ready(self):
        d = dataset_of("koval-episode-hold")
        d["briefs"][0]["status"] = "verified"
        d["briefs"][0]["blockedReason"] = None
        self.assert_rejected(d, "metadata-only source")
        d = dataset_of("memolodjiya-2711-lead")
        d["briefs"][0]["blockedReason"] = None
        self.assert_rejected(d, "lead/hold must explain")
        d = dataset_of("yandex-search-lead")
        d["briefs"][0]["status"] = "verified"
        d["briefs"][0]["blockedReason"] = None
        self.assert_rejected(d, "lead-only")
        d = dataset_of("toz-social-mechanics")
        d["briefs"][0]["status"] = "approved"
        self.assert_rejected(d, "status must be")

    def test_unknown_card_fields_are_rejected(self):
        d = dataset_of("toz-social-mechanics")
        d["briefs"][0]["prompt"] = "copied question"
        self.assert_rejected(d, "missing/unknown fields")

    @staticmethod
    def playable_fixture():
        """Fictional schema-only permissions; does not assert an actual asset exists."""
        d = dataset_of("m24-tree-fact")
        b = d["briefs"][0]; b["format"] = "media_real"
        b["evidence"].update(access="original_media", originalMediaSeen=True, originalUrl=b["sourceUrl"])
        b["media"] = dict(kind="video", use="embedded", rights="permission_documented",
                          assetVerified=True, assetSha256="a"*64, rightsUrl="https://example.org/permission",
                          rightsEvidence="Synthetic schema test: pretend documented permission and verified silent file.",
                          libraryRef=None, musicPresence="none")
        return d

    def test_verified_real_media_requires_actual_asset_and_rights(self):
        d = self.playable_fixture()
        self.assertEqual(editorial.validate_briefs(REGISTRY, d), [])
        d["briefs"][0]["media"]["rights"] = "unverified"
        self.assert_rejected(d, "documented rights")
        d = self.playable_fixture()
        d["briefs"][0]["media"]["assetSha256"] = None
        self.assert_rejected(d, "SHA-256")
        d = self.playable_fixture()
        d["briefs"][0]["media"]["rightsUrl"] = None
        self.assert_rejected(d, "per-file rights URL")
        d = self.playable_fixture()
        d["briefs"][0]["evidence"]["originalMediaSeen"] = False
        self.assert_rejected(d, "original observed")
        d = dataset_of("sibrowser-pack-hold")
        d["briefs"][0]["status"] = "verified"
        d["briefs"][0]["blockedReason"] = None
        self.assert_rejected(d, "real media brief verified only")

    def test_protected_music_external_and_unknown_video_soundtrack_rejected(self):
        d = self.playable_fixture()
        d["briefs"][0]["media"]["kind"] = "music"
        self.assert_rejected(d, "protected music prohibited")
        d = self.playable_fixture()
        d["briefs"][0]["media"]["musicPresence"] = "unknown"
        self.assert_rejected(d, "free of music")
        d = self.playable_fixture()
        d["briefs"][0]["media"]["musicPresence"] = "present_authorized_local"
        self.assert_rejected(d, "free of music")
        d = self.playable_fixture()
        d["briefs"][0]["media"]["rightsUrl"] = "https://example.org/track.wav"
        self.assert_rejected(d, "rightsUrl must be exact")

    def test_authorized_existing_local_library_is_explicit_only(self):
        d = self.playable_fixture(); b=d["briefs"][0]
        b["evidence"]["originalUrl"] = None
        b["media"].update(kind="music",use="local_library",rights="user_authorized_library",
                          libraryRef="synthetic-local-asset-id",rightsUrl=None,
                          rightsEvidence="Synthetic schema fixture only, user-authorized existing local file.",
                          musicPresence="present_authorized_local")
        self.assertEqual(editorial.validate_briefs(REGISTRY, d), [])
        b["media"]["libraryRef"] = None
        self.assert_rejected(d, "protected music prohibited")
        d = self.playable_fixture();d["briefs"][0]["media"]["libraryRef"] = "private-local"
        self.assert_rejected(d, "cannot be embedded externally")

    def test_no_media_cannot_claim_asset_readiness(self):
        d = dataset_of("gazyava-dec-context")
        d["briefs"][0]["media"]["assetVerified"] = True
        self.assert_rejected(d, "no-media brief")
        d = dataset_of("sibrowser-pack-hold")
        d["briefs"][0]["media"]["assetSha256"] = "b"*64
        self.assert_rejected(d, "nonplayable lead")

    def test_strict_json_does_not_overwrite_duplicate_keys(self):
        with tempfile.TemporaryDirectory() as folder:
            p = Path(folder)/"duplicate.json"
            p.write_text('{"schemaVersion":1,"schemaVersion":2}', encoding="utf-8")
            with self.assertRaises(ValueError):
                editorial.strict_json(p)

    def test_cli_invalid_exit_nonzero(self):
        d = dataset_of("m24-tree-fact"); d["briefs"][0]["sourceUrl"]="https://example.org/"
        with tempfile.TemporaryDirectory() as folder:
            p=Path(folder)/"invalid.json"; p.write_text(json.dumps(d),encoding="utf-8")
            x=subprocess.run([sys.executable,str(SCRIPT),"--briefs",str(p)],capture_output=True,text=True)
            self.assertEqual(x.returncode,1)
            self.assertIn("INVALID",x.stderr)


if __name__ == "__main__":
    unittest.main()
