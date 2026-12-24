#!/usr/bin/env python3
"""Offline verification of a frozen editorial iteration-to-source ledger, never publishes."""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('source_briefs', Path(__file__).with_name('tusnya-editorial.py'))
editorial = importlib.util.module_from_spec(spec)
spec.loader.exec_module(editorial)

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def payload_digest(payload):
    return hashlib.sha256(json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()).hexdigest()

def runtime_key(prompt):
    s = unicodedata.normalize('NFKC', prompt).lower().replace('ё', 'е')
    return ' '.join(''.join(c if unicodedata.category(c)[0] in 'LN' else ' ' for c in s).split())

def exact_path(base, record):
    path = (base / record['path']).resolve()
    if not path.is_relative_to(base.resolve()):
        raise ValueError('ledger path escapes expected directory')
    if sha(path) != record['sha256']:
        raise ValueError(f'file digest mismatch: {record["path"]}')
    return path

def verify(root, ledger_path):
    ledger = editorial.strict_json(ledger_path)
    if ledger['schemaVersion'] != 1:
        raise ValueError('unknown ledger schema')
    prior = exact_path(root, ledger['priorRegistry'])
    prior_frozen = exact_path(root, ledger['priorRegistryFrozen'])
    prior_link = editorial.strict_json(exact_path(root, ledger['priorLinkage']))
    prior_registry = editorial.strict_json(prior)
    prior_old = editorial.strict_json(prior_frozen)
    if prior_link['extendedRegistrySha256'] != sha(prior) or prior_link['historicalRegistrySha256'] != sha(prior_frozen) or prior_registry['sources'][:len(prior_old['sources'])] != prior_old['sources']:
        raise ValueError('prior source history chain mismatch')
    proposal = editorial.strict_json(exact_path(root, ledger['proposal']))
    gate = editorial.strict_json(exact_path(root, ledger['gate']))
    approved = editorial.strict_json(exact_path(root, ledger['approved']))
    registry = editorial.strict_json(exact_path(ledger_path.parent, ledger['registry']))
    briefs = editorial.strict_json(exact_path(ledger_path.parent, ledger['briefs']))
    prior_urls = {s['entryUrl'].rstrip('/') for s in prior_registry['sources']}
    current_urls = {s['entryUrl'].rstrip('/') for s in registry['sources']}
    counts = {'priorRegistry':len(prior_urls),'iterationRegistry':len(current_urls),'exactUrlOverlap':len(prior_urls & current_urls)}
    if counts != ledger['sourcePageCounts'] or len(current_urls) != len(registry['sources']):
        raise ValueError('source page counts mismatch')
    if editorial.validate_briefs(registry, briefs):
        raise ValueError('source brief validation failed')
    # This iteration is exact-page scoped: no broad trailing-slash prefix.
    for source in registry['sources']:
        if source['allowedPages'] != [source['entryUrl'].rstrip('/')]:
            raise ValueError('iteration source is not exact-page scoped')
    if gate['proposalSha256'] != ledger['proposal']['sha256'] or approved['gateSha256'] != ledger['gate']['sha256'] or approved['proposalSha256'] != ledger['proposal']['sha256']:
        raise ValueError('proposal/gate/approved chain mismatch')
    proposal_rows = {(c['title'], p['tier']): p for c in proposal['cohorts'] for p in c['items']}
    if len(proposal_rows) != sum(len(c['items']) for c in proposal['cohorts']):
        raise ValueError('duplicate proposed slot')
    gate_rows = {r['id']:r for r in gate['rows']}
    approved_rows = {r['id']:r for r in approved['rows']}
    b_rows = {b['id']:b for b in briefs['briefs']}
    if len(gate_rows) != len(gate['rows']) or len(approved_rows) != len(approved['rows']):
        raise ValueError('duplicate gate ID')
    seen = set(); used_sources = set(); seen_keys = set()
    weights = {'reaction':25,'category':20,'originality':15,'relevance':15,'naturalness':10,'clarity':10,'replay':5}
    for r in ledger['rows']:
        cid = r['candidateId']
        if cid in seen:
            raise ValueError('duplicate ledger ID')
        seen.add(cid)
        g = gate_rows[cid]; p = proposal_rows[(r['cohort'], r['tier'])]
        digest = payload_digest(p)
        if p != g['payload'] or digest != g['payloadDigest'] or digest != r['payloadDigest']:
            raise ValueError('candidate digest mismatch')
        if r['runtimeKey'] != runtime_key(p['prompt']) or r['promptSha256'] != hashlib.sha256(p['prompt'].encode()).hexdigest() or r['runtimeKey'] in seen_keys:
            raise ValueError('runtime prompt identity mismatch or duplicate')
        seen_keys.add(r['runtimeKey'])
        score = sum(g['scores'][k]*w for k,w in weights.items())/100
        if g['weightedScore'] != score or r['weightedScore'] != score or r['decision'] != g['decision'] or r['releaseEligible'] != g['releaseEligible']:
            raise ValueError('decision mismatch')
        if r['releaseEligible'] and (score < 8 or g['decision'] != 'pass' or g['hardStop'] is not None or approved_rows.get(cid) != g):
            raise ValueError('release eligibility mismatch')
        ids = r['sourceBriefIds']
        if len(set(ids)) != len(ids) or set(ids) & used_sources:
            raise ValueError('duplicate source brief linkage')
        used_sources.update(ids)
        if [b_rows[i]['sourceUrl'] for i in ids] != [s['url'] for s in p['sources']]:
            raise ValueError('source URLs do not match exact card evidence')
    if seen != set(gate_rows) or used_sources != set(b_rows) or set(approved_rows) != {r['candidateId'] for r in ledger['rows'] if r['releaseEligible']}:
        raise ValueError('ledger omits/adds rows')
    return {'iteration':ledger['iteration'], 'rows':len(seen), 'sourceBriefs':len(b_rows), 'sourcePages':len(registry['sources']), 'verifiedResearch':sum(x['status']=='verified' for x in b_rows.values()), 'leadResearch':sum(x['status']=='lead' for x in b_rows.values()), 'releaseEligible':len(approved_rows), 'priorRegistrySha256':sha(prior), 'priorRegistryFrozenSha256':sha(prior_frozen), 'sourcePageCounts':counts, 'note':'Checked hashes and linkage only; human editorial gate decides quality, no publishing.'}

def main(argv=None):
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ledger',type=Path,default=ROOT/'docs/editorial-sources/iterations/catalog40/ledger.json')
    args=parser.parse_args(argv)
    try:
        result=verify(ROOT,args.ledger)
    except (OSError,ValueError,TypeError,KeyError) as exc:
        print(f'INVALID: {exc}',file=sys.stderr);return 1
    print(json.dumps(result,ensure_ascii=False,indent=2));return 0

if __name__=='__main__':
    sys.exit(main())
