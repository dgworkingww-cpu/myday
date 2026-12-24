#!/usr/bin/env python3
"""Offline source provenance for original local prompts; no scraper or release action."""
from pathlib import Path
import argparse,hashlib,json,sys
ROOT=Path(__file__).resolve().parents[1]
DEFAULT=ROOT/'docs/editorial-sources/iterations/social45/ledger.json'
WEIGHTS={'reaction':25,'category':20,'originality':15,'relevance':15,'naturalness':10,'clarity':10,'replay':5}
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def digest(p,sort=False):return hashlib.sha256(json.dumps(p,ensure_ascii=False,separators=(',',':'),sort_keys=sort).encode()).hexdigest()
def check(c,msg):
    if not c:raise ValueError(msg)
def read(p):
    def pairs(xs):
        d={}
        for k,v in xs:
            check(k not in d,'duplicate JSON key');d[k]=v
        return d
    return json.loads(p.read_text(),object_pairs_hook=pairs,parse_constant=lambda p:(_ for _ in ()).throw(ValueError('invalid numeric constant')))
def linked(base,record):
    p=(base/record['path']).resolve();check(p.is_relative_to(base.resolve()),'unsafe file path')
    check(sha(p)==record['sha256'],'linked file hash mismatch');return p
def verify(root,ledger_path,inventory=None,combined_inventory=None):
    l=read(ledger_path);base=ledger_path.parent
    check(l['schemaVersion']==1 and l['iteration']=='social45','wrong ledger')
    accepted=read(linked(base,l['acceptedFile']));source=read(linked(base,l['sourceFile']));snapshot=read(linked(base,l['runtimeFile']))
    # Party20 removes one known old overlap; retain exact historical selector evidence.
    selector=l['selectorTest']; current=root/selector['path']
    if sha(current)==selector['sha256']:linked(root,selector)
    else:linked(root,{'path':'docs/editorial-sources/iterations/party20/historical-selectors/editorial-v45.test.mjs','sha256':selector['sha256']})
    original=read(linked(base,l['gateOriginalFile']));supp=read(linked(base,l['gateSupplementFile']));supp39=read(linked(base,l['gateSupplement39File']));supp01=read(linked(base,l['gateSupplement01File']))
    check(len(original)==25 and len(supp)==len(supp39)==len(supp01)==1 and supp01[0]['sampleIndex']==1 and supp[0]['sampleIndex']==15 and supp39[0]['sampleIndex']==39,'supplemental gate mismatch')
    check(accepted==[supp01[0] if a['sampleIndex']==1 else supp[0] if a['sampleIndex']==15 else supp39[0] if a['sampleIndex']==39 else a for a in original],'combined gate mismatch')
    registry={x['id']:x for x in source['sources']};urls={x['exactUrl'] for x in registry.values()}
    check(len(registry)==len(source['sources'])==len(urls)==17,'duplicate/missing source')
    for s in registry.values():
        check(s['exactUrl'].startswith('https://') and s['usage']=='form_context_only' and s['originalMediaSeen'] is False and s['mediaRights']=='none_claimed','false source/media claim')
        check(s['role'] in {'context_sample','mechanics_lead','annual_context','mechanics_reference','catalog_metadata'},'unknown evidence role')
        check(s['access'] in {'source_text','indexed_text','metadata'} and (s['access']!='indexed_text' or s['role']=='mechanics_lead'),'indexed lead promoted')
    ar={r['id']:r for r in accepted};rr={r['id']:r for r in snapshot['rows']}
    check(len(ar)==len(accepted)==len(rr)==len(snapshot['rows'])==len(l['rows'])==25,'unexpected row counts')
    check(snapshot['inventorySha256']==l['inventorySha256'],'actual inventory linkage mismatch')
    if inventory:
        check(sha(inventory)==l['inventorySha256'],'actual inventory hash mismatch')
        ir=read(inventory);check(ir['summary']['auditRows']==snapshot['inventoryAuditRows'],'actual full inventory count mismatch')
        actual={r['id']:r for r in ir['rows']}
        check(all(actual[k]==v for k,v in rr.items()),'actual runtime snapshot mismatch')
    if combined_inventory:
        actual={r['id']:r for r in read(combined_inventory)['rows']}
        check(all(actual[k]==v for k,v in rr.items()),'combined runtime snapshot mismatch')
    seen=set();runtime=set();used=set()
    for r in l['rows']:
        cid=r['candidateId'];rid=r['runtimeAuditId'];check(cid not in seen and rid not in runtime,'duplicate ledger row');seen.add(cid);runtime.add(rid)
        a=ar[cid];q=rr[rid]
        check(a['decision']==r['decision']=='pass' and not a['hardFailures'] and a['score']==r['weightedScore']==sum(a['independentScores'][k]*w for k,w in WEIGHTS.items())/100 and r['weightedScore']>=8,'editorial gate mismatch')
        check(digest(a['beforePayload'])==a['beforeDigest']==r['beforeDigest'] and digest(q['payload'])==digest(a['afterPayload'])==a['afterDigest']==r['afterDigest'],'payload digest mismatch')
        check(q['payload']==a['afterPayload'] and q['prompt']==a['newPrompt'] and q['availability']=='active','runtime content mismatch')
        check(q['scope']==a['scope']==r['scope'] and q['game']==a['game']==r['game'] and q['adult']==a['adult']==r['adult'],'category/age mismatch')
        if a['scope']=='ordinary':check(q['mood']==a['mood']==r['mood'],'ordinary mood mismatch')
        else:check(q['topics']==a['topics']==r['topics'],'constructor topics mismatch')
        check(q['promptDigest']==r['runtimePromptDigest'],'runtime prompt digest mismatch')
        check(digest(q['payload'],True)==r['semanticPayloadDigest'],'semantic digest mismatch')
        check([registry[s]['exactUrl'] for s in r['sources']]==a['sourceVerification']['references'],'unreviewed or changed exact source URL')
        used.update(r['sources'])
    check(seen==set(ar) and runtime==set(rr) and used==set(registry),'ledger missing evidence or runtime row')
    return {'accepted':25,'runtime':25,'sourcePages':17,'directReadableOrMetadata':sum(s['access']!='indexed_text' for s in registry.values()),'indexedLeads':sum(s['access']=='indexed_text' for s in registry.values()),'fullInventoryChecked':bool(inventory),'combinedInventoryChecked':bool(combined_inventory),'mediaReady':0,'note':'Exact local source-bookkeeping only; original prompts remain independent of external media or facts.'}
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--ledger',type=Path,default=DEFAULT);p.add_argument('--inventory',type=Path);p.add_argument('--combined-inventory',type=Path)
    try:args=p.parse_args();print(json.dumps(verify(ROOT,args.ledger,args.inventory,args.combined_inventory),ensure_ascii=False,indent=2))
    except (OSError,ValueError,TypeError,KeyError) as e:print('INVALID:',e,file=sys.stderr);sys.exit(1)
