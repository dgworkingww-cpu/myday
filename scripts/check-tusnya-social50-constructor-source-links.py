#!/usr/bin/env python3
"""Verify exact local constructor-only accepted V50 subset; no online/media claims."""
from pathlib import Path
import argparse,hashlib,json,runpy
history=runpy.run_path(str(Path(__file__).with_name("tusnya_selector_history.py")))
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'docs/editorial-sources/iterations/social50-constructor'
WEIGHTS={'reaction':25,'category':20,'originality':15,'relevance':15,'naturalness':10,'clarity':10,'replay':5}
def check(c,msg):
    if not c:raise ValueError(msg)
def read(p):
    def pairs(xs):
        d={}
        for k,v in xs:check(k not in d,'duplicate JSON key');d[k]=v
        return d
    return json.loads(p.read_text(),object_pairs_hook=pairs,parse_constant=lambda p:(_ for _ in ()).throw(ValueError('invalid numeric constant')))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def digest(x):return hashlib.sha256(json.dumps(x,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def linked(base,record):
    p=(base/record['path']).resolve();check(p.is_relative_to(base.resolve()),'unsafe file path');check(sha(p)==record['sha256'],'linked file hash mismatch');return p
def verify(root=ROOT,base=BASE,inventory=None,combined=False):
    l=read(base/'ledger.json');check(l['schemaVersion']==1 and l['iteration']=='social50-constructor','wrong ledger')
    check(l['counts']=={'integrated':8,'approvedNotIntegrated':5,'newMedia':0,'onlineChanges':0},'count mismatch')
    m=l['linked'];g=read(linked(base,m['gate13.json']));c=read(linked(base,m['candidate20.json']));rs=read(linked(base,m['runtime8.json']))
    check(len(g)==13 and len(c)==20 and len(rs['rows'])==8,'frozen counts');check(rs['inventoryHash']==l['inventoryHash'],'inventory hash mismatch')
    gate={r['inventoryId']:r for r in g};candidate={r['inventoryId']:r for r in c};runtime={r['id']:r for r in rs['rows']};check(len(gate)==13 and len(candidate)==20 and len(runtime)==8,'duplicate key')
    superseded=history['verify_selector'](root,m['selectorTest']['path'],m['selectorTest']['sha256'],'docs/editorial-sources/iterations/social50-constructor/selector-original.test.mjs',runtime)
    if inventory:
        inv=read(inventory)
        if not combined:check(sha(inventory)==l['inventoryHash'],'exact inventory hash mismatch')
        q={r['id']:r for r in inv['rows']};check(all(history['exact_or_superseded'](q.get(k),v,superseded.get(k)) if combined else q.get(k)==v for k,v in runtime.items()),'combined runtime row differs')
    integrated=set();held=set()
    for r in l['rows']:
        k=r['inventoryId'];check(k not in integrated,'duplicate integrated');integrated.add(k);g=gate[k];c=candidate[k];q=runtime[k]
        check(g['scope']==q['scope']=='constructor' and g['decision']=='pass' and not g['hardFailures'] and g['score']>=8 and g['score']==r['score']==round(sum(g['scores'][x]*y for x,y in WEIGHTS.items())/100,2),'score/gate mismatch')
        check(g['afterPayload']==c['afterPayload']==q['payload'] and g['beforePayload']==c['beforePayload'],'payload mismatch')
        check(g['afterPayload']=={**g['beforePayload'],'prompt':g['afterPrompt']},'non-prompt change')
        check(digest([g['afterPrompt'],g['afterPayload'],g['media'],g['afterSource']])==g['afterDigest']==r['afterDigest']==q['promptDigest']==r['runtimePromptDigest'],'prompt digest mismatch')
        check(g['beforeDigest']==c['beforeDigest']==r['beforeDigest'],'before digest mismatch')
        check(q['availability']=='active' and q['adult']==r['adult']==g['adult'] and q['topics']==r['topics']==g['topics'] and q['game']==r['game']==g['game'],'runtime context mismatch')
        check(g['sourceVerification']['status']==r['sourceStatus']=='no-factual-claim' and g['media'] is None and g['afterSource'] is None and r['mediaRights']=='none_claimed','unexpected factual/media claim')
        check(r['disposition']=='integrated_exact','disposition mismatch')
    for r in l['notIntegrated']:
        k=r['id'];check(k not in held and k not in integrated,'duplicate/overlap held');held.add(k);g=gate[k]
        check(g['scope'] in ['ordinary','caption','quiz'] and g['scope']==r['scope'] and g['afterDigest']==r['afterDigest'] and g['onlineParity']==r['reason'] and r['disposition']=='approved_not_integrated','held scope mismatch')
    check(integrated==set(runtime) and integrated|held==set(gate) and len(held)==5,'unaccounted gate row')
    check(len(l['oldCrossOverlap'])==10 and len(set(l['oldCrossOverlap']))==10,'overlap ledger')
    return {'ok':True,'integrated':8,'approvedNotIntegrated':5,'newMedia':0,'onlineChanges':0}
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--inventory',type=Path);p.add_argument('--combined-inventory',type=Path);a=p.parse_args();print(json.dumps(verify(inventory=a.inventory or a.combined_inventory,combined=bool(a.combined_inventory)),ensure_ascii=False))
