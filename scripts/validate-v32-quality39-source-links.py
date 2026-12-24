#!/usr/bin/env python3
"""Independent offline proof for frozen V32 source-led release, not media permission."""
from __future__ import annotations
import argparse, datetime, hashlib, importlib.util, json, sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('editorial',ROOT/'scripts/tusnya-editorial.py')
editorial=importlib.util.module_from_spec(spec);spec.loader.exec_module(editorial)
FROZEN={'registry-v32-frozen.json':'e8010006e3a956d03cd5bb9e5beda33182230f5921dd2dd6d6b5f8fc0efddd99',
        'tusnya-quality39-independent-gate.json':'c0952e4abc407d3480f28836efd7090caa02eded2fb19e1b77fed69fedebe2b1',
        'tusnya-quality39-approved.json':'f47c8627e58ce3443299af7aa721deefd96320f8d8035180aa8dfe6858dc4ebe',
        'tusnya-quality39-typed-fallback-gate.json':'a99a7c1d4f6e83ec6468b75a0ba1d3ff8d0023c68a01dc466454afd4b35af55a',
        'v32-quality39-source-linkage.json':'a989fafa595dfc19fe646e537587dfc1b3be3c92e9afef3dfbe2ad899220fad0'}
def filehash(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def digest(x):return hashlib.sha256(json.dumps(x,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()
def check(condition,msg):
    if not condition:raise ValueError(msg)
def verify(docs:Path):
    source_dir=docs/'editorial-sources'
    files={n:(source_dir/n if n in {'registry-v32-frozen.json','v32-quality39-source-linkage.json'} else docs/n) for n in FROZEN}
    for n,p in files.items():check(filehash(p)==FROZEN[n],f'frozen file hash mismatch: {n}')
    old=editorial.strict_json(files['registry-v32-frozen.json']);reg_path=source_dir/'registry.json';reg=editorial.strict_json(reg_path)
    gate=editorial.strict_json(files['tusnya-quality39-independent-gate.json']);approved=editorial.strict_json(files['tusnya-quality39-approved.json'])
    fallback=editorial.strict_json(files['tusnya-quality39-typed-fallback-gate.json']);link=editorial.strict_json(files['v32-quality39-source-linkage.json'])
    check(link['historicalRegistrySha256']==FROZEN['registry-v32-frozen.json'],'historical registry link mismatch')
    check(link['frozenGateSha256']==FROZEN['tusnya-quality39-independent-gate.json'] and approved['gateSha256']==link['frozenGateSha256'],'gate hash link mismatch')
    check(link['approvedRuntimeFileSha256']==FROZEN['tusnya-quality39-approved.json'] and link['typedFallbackFileSha256']==FROZEN['tusnya-quality39-typed-fallback-gate.json'],'approved runtime/fallback linkage mismatch')
    check(filehash(reg_path)==link['extendedRegistrySha256'],'extended registry hash mismatch')
    check(len(old['sources'])==link['registeredHistoricalCount']==17 and reg['sources'][:17]==old['sources'],'historical registry changed')
    check(len(reg['sources'])==35,'registry expected 17 historical + 18 additive records')
    records,errors=editorial.validate_registry(reg,datetime.date(2026,12,24));check(not errors,'invalid registry: '+str(errors))
    added=reg['sources'][17:];byid={r['id']:r for r in added};byurl={r['entryUrl']:r['id'] for r in added}
    snapshots=link['sources'];check(len(snapshots)==len(byid)==len(byurl)==18,'duplicate/missing source snapshot')
    for s in snapshots:
        r=byid[s['sourceId']]
        check(r['entryUrl']==s['exactUrl'] and r['allowedPages']==[s['canonicalAllowedPage']]==[s['exactUrl'].rstrip('/')],'non-exact approved URL')
        check(editorial.matches_source(s['exactUrl'],r['allowedPages']) and not editorial.matches_source(s['canonicalAllowedPage']+'/unreviewed-child',r['allowedPages']),'exact-only source allowlist violated')
        check(r['review'] in {'text_checked','metadata_checked','lead_only'} and r['rights']=='research_only' and r['metricScopes']==[],'rights/metric overclaim')
        check(r['checkedOn']==s['checkedOn']==link['checkedOn'] and s['originalMediaSeen'] is False and s['mediaRights']=='none_claimed','unchecked source/media claim')
        check(r['role']==s['evidenceRole'] and r['coverage']==s['observed'] and r['caveats']==s['limits'] and digest(r)==s['recordDigest'],'source snapshot mismatch')
        if s['evidenceRole'].endswith('lead'):check(r['review']=='lead_only','lead promoted')
    eligible=[r for r in gate if r['releaseEligible'] is True]
    check(len(eligible)==len(gate)==6 and all(r['decision']=='pass' and r['weightedScore']>=8 and r['hardStop'] is None for r in eligible),'editorial eligibility changed')
    links={r['id']:r for r in link['links']};check(len(links)==6 and set(links)=={r['id'] for r in eligible},'exact release linkage IDs mismatch')
    all_gate_urls=set();runtime_count=0;fallback_count=0;reviewed=0
    check(approved['rows']==eligible[:5] and [r['tier'] for r in approved['runtimeRows']]==[1,2,3,4,5],'complete runtime cohort changed')
    for row in eligible:
        p=row['payload'];l=links[row['id']]
        check(digest(p)==row['payloadDigest']==l['gatePayloadDigest'],'gate payload digest mismatch')
        urls=[s['url'] for s in p['sources']] if 'sources' in p else [p['source']]
        all_gate_urls.update(urls);check(l['gateSourceIds']==[byurl[u] for u in urls],'exact gate source URLs missing or changed')
        attached=l['gateSourceIds']+l['supplementalSourceIds'];check(len(attached)==len(set(attached)) and all(i in byid for i in attached),'missing source attachment')
        for i in l['factEvidenceSourceIds']:
            check(i in attached and byid[i]['review']=='text_checked' and byid[i]['role'] in {'fact_context','supplemental_fact'},'lead counted as fact evidence')
        if row['id'].startswith('quiz:'):
            runtime_count+=1
            check(l['disposition']=='runtime_approved' and bool(l['factEvidenceSourceIds']) and not l['inspirationSourceIds'],'quiz missing verified fact evidence')
            rt=approved['runtimeRows'][p['tier']-1];q=rt['q']
            check(digest(rt)==l['approvedRuntimeDigest'] and p['mediaReady'] is False,'runtime digest/media mismatch')
            check(q['prompt']==p['prompt'] and q['explanation']==p['explanation'] and q['aliases']==p['aliases'] and q['choices'][q['correct']]==p['answer'],'runtime question/answer mismatch')
            check(q['reference']==q['source']==urls[0] and l['runtimeReferenceSourceId']==byurl[urls[0]],'runtime reference mismatch')
            check(q['typed']==(p['format']=='typed') and len(q['choices'])==len(set(q['choices']))==4,'format/choices mismatch')
            if q['typed']:
                fb=next(r for r in fallback if r['id']==row['id']);fallback_count+=1
                check(fb['decision']=='pass' and fb['typedDefaultPreserved'] and fb['fallbackOnlyOnExplicitWrittenOptOut'],'fallback approval changed')
                check(fb['originalPayloadDigest']==row['payloadDigest'] and fb['approvedPrompt']==p['prompt'] and fb['approvedAnswer']==p['answer'],'fallback original changed')
                check(fb['choices']==q['choices']==approved['choiceFallbacks'][str(p['tier'])] and fb['correctIndex']==q['correct'],'fallback runtime options mismatch')
                check(digest({**p,'choices':fb['choices']})==fb['exactAmendedPayloadDigest']==l['typedFallbackDigest'],'fallback amended digest mismatch')
            else:check(q['choices']==p['choices'] and l['typedFallbackDigest'] is None,'choice card changed')
        else:
            reviewed+=1
            check(row['id']=='social:5' and l['disposition']=='reviewed_not_integrated' and l['approvedRuntimeDigest'] is None and l['runtimeReferenceSourceId'] is None and not l['factEvidenceSourceIds'],'social mistakenly represented as shipped')
            check(l['inspirationSourceIds']==l['gateSourceIds'] and all(byid[i]['role']=='inspiration_only' for i in l['inspirationSourceIds']),'social source treated as factual')
    check(len(all_gate_urls)==link['addedExactGateUrls']==15,'gate exact URL count mismatch')
    check(len(set(byurl)-all_gate_urls)==link['addedSupplementalUrls']==3,'supplemental URL count mismatch')
    check(runtime_count==5 and fallback_count==2 and reviewed==1,'release count mismatch')
    return {'ok':True,'registryCount':35,'historicalRegistryCount':17,'exactGateUrls':15,'supplementalUrls':3,'reviewedEligible':6,'runtimeApprovedQuiz':runtime_count,'typedFallbacks':fallback_count,'reviewedNotIntegrated':reviewed,'sourceReviewCounts':{v:sum(r['review']==v for r in added) for v in ('text_checked','metadata_checked','lead_only')},'mediaReady':0,'registrySha256':filehash(reg_path),'gateSha256':filehash(files['tusnya-quality39-independent-gate.json']),'linkageSha256':filehash(files['v32-quality39-source-linkage.json'])}
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--docs',type=Path,default=ROOT/'docs');args=parser.parse_args()
    try:print(json.dumps(verify(args.docs),ensure_ascii=False,indent=2))
    except (ValueError,KeyError,TypeError,IndexError,OSError) as exc:print('V32 source linkage rejected: '+str(exc),file=sys.stderr);sys.exit(1)
