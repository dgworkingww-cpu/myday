#!/usr/bin/env python3
"""Offline catalog41 source proof with actual single licensed image, never publishes."""
import argparse,importlib.util,hashlib,json,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('prior_tools',Path(__file__).with_name('check-tusnya-editorial-iteration.py'))
prior_tools=importlib.util.module_from_spec(spec);spec.loader.exec_module(prior_tools)
editorial=prior_tools.editorial
sha=prior_tools.sha;digest=prior_tools.payload_digest;runtime_key=prior_tools.runtime_key;linked=prior_tools.exact_path
DEFAULT=ROOT/'docs/editorial-sources/iterations/catalog41/ledger.json'
WEIGHTS={'reaction':25,'category':20,'originality':15,'relevance':15,'naturalness':10,'clarity':10,'replay':5}
def check(c,msg):
    if not c:raise ValueError(msg)
def verify(root,ledger_path):
    l=editorial.strict_json(ledger_path);base=ledger_path.parent
    check(l['schemaVersion']==1 and l['iteration']=='catalog41','wrong iteration')
    current=editorial.strict_json(linked(base,l['registry']))
    briefs=editorial.strict_json(linked(base,l['briefs']))
    old32=editorial.strict_json(linked(root,l['priorV32Registry']))
    frozen32=editorial.strict_json(linked(root,l['priorV32Frozen']))
    linkage32=editorial.strict_json(linked(root,l['priorV32Linkage']))
    old33=editorial.strict_json(linked(root,l['priorV33Registry']))
    linkage33=editorial.strict_json(linked(root,l['priorV33Ledger']))
    check(linkage32['extendedRegistrySha256']==l['priorV32Registry']['sha256'] and linkage32['historicalRegistrySha256']==l['priorV32Frozen']['sha256'] and old32['sources'][:len(frozen32['sources'])]==frozen32['sources'],'V32 history chain mismatch')
    check(linkage33['registry']['sha256']==l['priorV33Registry']['sha256'] and linkage33['priorRegistry']['sha256']==l['priorV32Registry']['sha256'],'V33 history chain mismatch')
    old32_urls={r['entryUrl'].rstrip('/') for r in old32['sources']};old33_urls={r['entryUrl'].rstrip('/') for r in old33['sources']};new_urls={r['entryUrl'].rstrip('/') for r in current['sources']}
    counts=dict(priorV32=len(old32_urls),priorV33=len(old33_urls),iteration=len(new_urls),overlapPriorExact=len(new_urls&(old32_urls|old33_urls)))
    check(counts==l['sourcePageCounts'] and len(new_urls)==len(current['sources']),'source page counts mismatch')
    check(not editorial.validate_briefs(current,briefs),'invalid research brief')
    for s in current['sources']:
        check(s['allowedPages']==[s['entryUrl'].rstrip('/')],'non-exact source scope')
        check(not editorial.matches_source(s['entryUrl'].split('?',1)[0].rstrip('/')+'/unreviewed-child',s['allowedPages']),'child URL matches approved scope')
    proposal=editorial.strict_json(linked(root,l['proposal']));gate=editorial.strict_json(linked(root,l['gate']));approved=editorial.strict_json(linked(root,l['approved']))
    rights=linked(root,l['mediaRights']);asset=linked(root,l['runtimeAsset'])
    check(gate['proposalSha256']==l['proposal']['sha256'] and approved['proposalSha256']==l['proposal']['sha256'] and approved['gateSha256']==l['gate']['sha256'],'proposal/gate/approved chain mismatch')
    pr={(c['title'],p['tier']):p for c in proposal['cohorts'] for p in c['items']};gr={r['id']:r for r in gate['rows']};ar={r['id']:r for r in approved['rows']}
    b={r['id']:r for r in briefs['briefs']};seen=set();keys=set();used=set();photo_count=0
    check(len(pr)==len(gr)==len(ar)==len(l['rows'])==10,'cohort rows missing')
    for r in l['rows']:
        cid=r['candidateId'];check(cid not in seen,'duplicate decision');seen.add(cid);g=gr[cid];p=pr[(r['cohort'],r['tier'])]
        check(p==g['payload'] and digest(p)==g['payloadDigest']==r['payloadDigest'] and ar[cid]==g,'candidate digest/approval mismatch')
        score=sum(g['scores'][k]*w for k,w in WEIGHTS.items())/100
        check(score==g['weightedScore']==r['weightedScore'] and g['decision']==r['decision']=='pass' and r['releaseEligible'] is g['releaseEligible'] is True and g['hardStop'] is None and score>=8,'editorial decision mismatch')
        rt=approved['runtimeRows'][r['cohort']][r['tier']-1];q=rt['q']
        check(rt['tier']==r['tier'] and digest(rt)==r['runtimeDigest'],'actual approved runtime digest mismatch')
        check(q['prompt']==p['prompt'] and q['explanation']==p['explanation'] and q['aliases']==p['aliases'] and q['choices']==p['choices'] and q['choices'][q['correct']]==p['answer'] and q['typed']==(p['format']=='typed'),'runtime content/format mismatch')
        check(q['source']==q['reference']==p['sources'][0]['url'],'actual reference mismatch')
        key=runtime_key(q['prompt'])
        check(key==r['runtimeKey'] and key not in keys and hashlib.sha256(q['prompt'].encode()).hexdigest()==r['promptSha256'],'runtime prompt key mismatch')
        keys.add(key);ids=r['sourceBriefIds'];check(len(ids)==len(set(ids)) and not used.intersection(ids),'duplicate source brief linkage');used.update(ids)
        check([b[i]['sourceUrl'] for i in ids]==[s['url'] for s in p['sources']],'actual exact source links mismatch')
        check(r['mediaReady'] is p['mediaReady'],'media readiness mismatch')
        if p['mediaReady']:
            photo_count+=1;v=p['visualProposal'];m=b[ids[0]]['media']
            check(v['type']=='photo' and m['kind']=='photo' and m['use']=='embedded' and m['assetVerified'] and m['rights']=='compatible_license' and m['musicPresence']=='none','invalid licensed media claim')
            check(m['assetSha256']==v['transformedSha256']==sha(asset) and q['photo']=='media/v16/'+asset.name,'actual photo digest/path mismatch')
            check(q['credit']==v['credit'] and q['license']==v['licenseUrl']==m['rightsUrl'] and q['source']==v['source'] and q['alt']=='Архивный снимок исполнителя на сцене','photo attribution/source/alt mismatch')
            check('m-'+sha(asset)[:14]+'.webp'==asset.name,'nonopaque asset name')
            check(v.get('reviewFile')==l['runtimeAsset']['path'],'review pointer must be opaque repository-relative path')
        else:
            check(not any(k in q for k in ('photo','video','audio','audioUrl','media','license','credit')) and all(b[i]['media']['kind']=='none' for i in ids),'text question falsely claims media')
    check(seen==set(gr) and used==set(b) and photo_count==1 and sum(r['media']['assetVerified'] for r in b.values())==1,'missing or extra card/media')
    return {'accepted':10,'sourcePages':len(new_urls),'sourceBriefs':len(b),'verifiedResearch':sum(r['status']=='verified' for r in b.values()),'leadResearch':sum(r['status']=='lead' for r in b.values()),'verifiedPhoto':1,'photoSha256':sha(asset),'sourcePageCounts':counts,'note':'Exact offline provenance and asset digest only; source/context and license gate already independently reviewed.'}
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--ledger',type=Path,default=DEFAULT)
    try:args=p.parse_args();print(json.dumps(verify(ROOT,args.ledger),ensure_ascii=False,indent=2))
    except (OSError,ValueError,TypeError,KeyError,IndexError) as e:print('INVALID:',e,file=sys.stderr);sys.exit(1)
