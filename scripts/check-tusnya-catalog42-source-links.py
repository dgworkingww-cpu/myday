#!/usr/bin/env python3
"""Offline exact source/decision/runtime linkage for text-only catalog42. Never publishes."""
import argparse, importlib.util, hashlib, json, sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('prior_tools',Path(__file__).with_name('check-tusnya-catalog41-source-links.py'))
prior=importlib.util.module_from_spec(spec);spec.loader.exec_module(prior)
editorial=prior.editorial;digest=prior.digest;sha=prior.sha;linked=prior.linked;runtime_key=prior.runtime_key
DEFAULT=ROOT/'docs/editorial-sources/iterations/catalog42/ledger.json'
WEIGHTS=prior.WEIGHTS
def check(ok,msg):
    if not ok:raise ValueError(msg)
def verify(root,ledger_path):
    l=editorial.strict_json(ledger_path);base=ledger_path.parent
    check(l['schemaVersion']==1 and l['iteration']=='catalog42','wrong iteration')
    prior_ledger=linked(root,l['priorV34Ledger'])
    # Independently re-verify the frozen V32→V33→V34 chain and archival licensed asset.
    prior_result=prior.verify(root,prior_ledger)
    check(prior_result['accepted']==10 and prior_result['verifiedPhoto']==1,'previous chain failure')
    old41=editorial.strict_json(linked(root,l['priorV34Registry']))
    old40=editorial.strict_json(linked(root,l['priorV33Registry']))
    old32=editorial.strict_json(linked(root,l['priorV32Registry']))
    current=editorial.strict_json(linked(base,l['registry']));briefs=editorial.strict_json(linked(base,l['briefs']))
    prev=editorial.strict_json(prior_ledger)
    check(prev['registry']['sha256']==l['priorV34Registry']['sha256'] and prev['priorV33Registry']['sha256']==l['priorV33Registry']['sha256'] and prev['priorV32Registry']['sha256']==l['priorV32Registry']['sha256'],'prior registry chain mismatch')
    old_urls=[{i['entryUrl'].rstrip('/') for i in v['sources']} for v in (old32,old40,old41)]
    new_urls={i['entryUrl'].rstrip('/') for i in current['sources']}
    check(l['sourcePageCounts']==dict(priorV32=len(old_urls[0]),priorV33=len(old_urls[1]),priorV34=len(old_urls[2]),iteration=len(new_urls),overlapPriorExact=len(new_urls&set.union(*old_urls))) and len(new_urls)==len(current['sources']),'source page counts mismatch')
    check(not editorial.validate_briefs(current,briefs),'invalid research brief')
    for s in current['sources']:
        check(s['allowedPages']==[s['entryUrl'].rstrip('/')],'non-exact source scope')
        check(not editorial.matches_source(s['entryUrl'].split('?',1)[0].rstrip('/')+'/unreviewed-child',s['allowedPages']),'child URL matches approved scope')
    proposal=editorial.strict_json(linked(root,l['proposal']));gate=editorial.strict_json(linked(root,l['gate']));approved=editorial.strict_json(linked(root,l['approved']))
    check(gate['proposalSha256']==l['proposal']['sha256'] and approved['proposalSha256']==l['proposal']['sha256'] and approved['gateSha256']==l['gate']['sha256'],'proposal/gate/approved chain mismatch')
    pr={(c['title'],p['tier']):p for c in proposal['cohorts'] for p in c['items']};gr={r['id']:r for r in gate['rows']};ar={r['id']:r for r in approved['rows']}
    check(len(pr)==len(gr)==len(ar)==len(l['rows']) and len(pr)>0 and all(sorted(p['tier'] for p in c['items'])==[1,2,3,4,5] for c in proposal['cohorts']),'complete cohorts missing')
    check(len(pr)==5*len(proposal['cohorts']),'duplicate cohort tiers')
    b={r['id']:r for r in briefs['briefs']};seen=set();keys=set();used=set()
    for r in l['rows']:
        cid=r['candidateId'];check(cid not in seen,'duplicate decision');seen.add(cid);g=gr[cid];p=pr[r['cohort'],r['tier']]
        check(p==g['payload'] and digest(p)==g['payloadDigest']==r['payloadDigest'] and ar[cid]==g,'candidate digest/approval mismatch')
        score=sum(g['scores'][k]*w for k,w in WEIGHTS.items())/100
        check(score==g['weightedScore']==r['weightedScore'] and g['decision']==r['decision']=='pass' and r['releaseEligible'] is g['releaseEligible'] is True and g['hardStop'] is None and score>=8,'editorial decision mismatch')
        rt=approved['runtimeRows'][r['cohort']][r['tier']-1];q=rt['q']
        check(rt['tier']==r['tier'] and digest(rt)==r['runtimeDigest'],'actual approved runtime digest mismatch')
        check(q['prompt']==p['prompt'] and q['explanation']==p['explanation'] and q['aliases']==p['aliases'] and q['choices']==p['choices'] and q['choices'][q['correct']]==p['answer'] and q['typed']==(p['format']=='typed'),'runtime content/format mismatch')
        check(q['source']==q['reference']==p['sources'][0]['url'],'actual reference mismatch')
        key=runtime_key(q['prompt']);check(key==r['runtimeKey'] and key not in keys and hashlib.sha256(q['prompt'].encode()).hexdigest()==r['promptSha256'],'runtime prompt key mismatch');keys.add(key)
        ids=r['sourceBriefIds'];check(len(ids)==len(set(ids)) and not used.intersection(ids),'duplicate source brief linkage');used.update(ids)
        check([b[i]['sourceUrl'] for i in ids]==[s['url'] for s in p['sources']],'actual exact source links mismatch')
        check(r['mediaReady'] is p['mediaReady'] is False and p['visualProposal'] is None and not any(k in q for k in ('photo','video','audio','audioUrl','media','license','credit')) and all(b[i]['media']['kind']=='none' and not b[i]['media']['assetVerified'] for i in ids),'text question falsely claims media')
    check(seen==set(gr) and used==set(b) and not any(r['media']['assetVerified'] for r in b.values()),'missing or extra card/media')
    # Separate exact category corrections and media upgrades: not counted as new text questions.
    rp=editorial.strict_json(linked(root,l['retagProposal']));rg=editorial.strict_json(linked(root,l['retagGate']))
    check(rg['proposalSha256']==l['retagProposal']['sha256'] and rg['status']=='independent_category_correction_pass' and len(rp['rows'])==len(rg['rows'])==26,'retag gate mismatch')
    check(rg['summary']==rp['summary'] and rg['cohortChanges']==rp['cohortChanges'],'retag decision mismatch')
    for a,z in zip(rp['rows'],rg['rows']):
        check(a['id']==z['id'] and a['payloadSha256']==z['payloadSha256']==digest({'tier':a['tier'],'q':a['q']}) and a['sha256']==z['assetSha256'] and a['q']['source']==z['source'] and a['actualOriginalMeme'] is z['actualOriginalMeme'] is False,'retag payload mismatch')
    mp=editorial.strict_json(linked(root,l['media67Proposal']));mg=editorial.strict_json(linked(root,l['media67Gate']));np=editorial.strict_json(linked(root,l['nutellaProposal']));ng=editorial.strict_json(linked(root,l['nutellaGate']))
    check(mg['proposalSha256']==l['media67Proposal']['sha256'] and mg['decision']=='pass' and mg['changes']==mp['changes'] and mg['changesDigest']==digest(mp['changes']),'67 gate mismatch')
    check(ng['proposalSha256']==l['nutellaProposal']['sha256'] and ng['decision']=='pass' and ng['old']==np['old'] and ng['new']==np['new'] and ng['beforeDigest']==digest(np['old']) and ng['afterDigest']==digest(np['new']),'NASA gate mismatch')
    check(mg['asset']==mp['asset'] and ng['asset']==np['asset'] and mp['asset']['audioStreams']==np['asset']['audioStreams']==0,'media gate asset mismatch')
    m0=linked(root,l['media67OriginalAsset']);m1=linked(root,l['media67AliasAsset']);n1=linked(root,l['nutellaAsset']);credits=editorial.strict_json(linked(root,l['mediaCredits']))
    check(sha(m0)==sha(m1)==mp['asset']['sha256'] and sha(n1)==np['asset']['sha256'],'new media bytes mismatch')
    check(mp['asset']['oldPath']==l['media67OriginalAsset']['path'] and mp['asset']['newPath']==l['media67AliasAsset']['path'] and np['asset']['file']==l['nutellaAsset']['path'],'media paths mismatch')
    check(len(credits['assets'])==2 and credits['catalog']==42,'media credits count mismatch')
    for cr,q,asset in [(credits['assets'][0],mp['changes']['newStrict']['q'],m1),(credits['assets'][1],np['new']['q'],n1)]:
        check(cr['sha256']==sha(asset) and cr['file']==asset.name=='m-'+sha(asset)[:14]+'.mp4' and q['media']['file']=='media/v16/'+asset.name and cr['source']==q['source'] and cr['licenseUrl']==q['license'] and cr['credit']==q['credit'],'media attribution mismatch')
    check(credits['assets'][0]['copyrightHolder']==mp['asset']['author']=='Kpubkalanami' and credits['assets'][1]['copyrightHolder']=='NASA' and credits['assets'][1]['sourceSha256']==np['asset']['gifSha256'],'media rights identity mismatch')
    ms=editorial.strict_json(linked(base,l['mediaSources']))['sources'];urls={r['exactUrl'] for r in ms}
    expected={mp['asset']['source'],mp['asset']['reference'],np['asset']['originalSource'],np['asset']['nasaOriginalMetadata'],np['asset']['nasaUseTerms'],*(r['url'] for r in np['evidence'])}
    check(urls==expected and len(urls)==len(ms) and all(r['rightsClaim']=='none' or r['role']=='actual_asset' for r in ms),'media exact source scope mismatch')
    check(l['mediaCounts']=={'underlyingOriginalNew':1,'reusedExistingPerformance':1,'newAudio':0,'newPhoto':0} and mp['counts']['newOriginalMedia']==0 and np['counts']['newOriginalMedia']==1,'media count inflation')
    return {'accepted':len(seen),'completeThemes':len(proposal['cohorts']),'sourcePages':len(new_urls),'sourceBriefs':len(b),'verifiedResearch':sum(r['status']=='verified' for r in b.values()),'leadResearch':sum(r['status']=='lead' for r in b.values()),'exactMediaSourcePages':len(ms),'verifiedNewMedia':1,'reusedExistingPerformance':1,'retaggedPhotoRows':26,'sourcePageCounts':l['sourcePageCounts'],'note':'Exact offline provenance; 10 text questions, separate 1 genuine NASA underlying original and 1 already-existing silent 67 performance. No new audio or photos.'}
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--ledger',type=Path,default=DEFAULT)
    try:args=p.parse_args();print(json.dumps(verify(ROOT,args.ledger),ensure_ascii=False,indent=2))
    except (OSError,ValueError,TypeError,KeyError,IndexError) as e:print('INVALID:',e,file=sys.stderr);sys.exit(1)
