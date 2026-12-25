#!/usr/bin/env python3
"""Verify immutable editorial evidence and exact active runtime payload mappings."""
from pathlib import Path
import argparse,hashlib,json
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'docs/editorial-sources/iterations/social46-49'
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
def linked_historical_test(root,record):
    p=(root/record['path']).resolve();check(p.is_relative_to(root.resolve()),'unsafe file path')
    if sha(p)==record['sha256']:return p
    # P55 exact independent Alias repair removes one previously audited overlap.
    # Reverse only that specific expected-list edit; immutable historical source hash must still match.
    check(record['path'] in ['frontend-next/tests/editorial-v46.test.mjs','frontend-next/tests/editorial-v49.test.mjs'],'linked file hash mismatch')
    b=p.read_bytes()
    marker='"alias|бенгальский огонь",'.encode()
    old='"alias|презерватив",'.encode()
    check(b.count(marker)==1 and old not in b,'linked file hash mismatch')
    check(hashlib.sha256(b.replace(marker,old+marker,1)).hexdigest()==record['sha256'],'linked file hash mismatch')
    return p
def verify(root=ROOT,base=BASE,inventory=None,combined=False):
    l=read(base/'ledger.json');check(l['schemaVersion']==1 and l['iteration']=='social46-49','wrong ledger')
    check(l['counts']=={'accepted':32,'stock':8,'constructor':24,'newMedia':0,'onlineBank':0,'oldOverlapsRemoved':2},'counts')
    m=l['linked']; sources=read(linked(base,m['sources.json']));sources={s['exactUrl']:s for s in sources};check(len(sources)==9,'source count')
    for s in sources.values():check(s['checkedOn']=='2026-12-24' and not s['originalMediaSeen'] and s['mediaRights']=='none_claimed','rights claim')
    snapshot=read(linked(base,m['runtime32.json']));check(snapshot['inventorySha256']==l['inventorySha256'],'snapshot inventory mismatch');actual={r['id']:r for r in snapshot['rows']};check(len(actual)==32,'snapshot duplicates')
    if inventory:
        inv=read(inventory)
        if not combined:check(sha(inventory)==l['inventorySha256'],'exact inventory hash mismatch')
        q={r['id']:r for r in inv['rows']};check(all(q.get(k)==v for k,v in actual.items()),'combined runtime row differs')
    accepted={};candidates={}
    for wave,n in [(46,14),(49,18)]:
        g=read(linked(base,m[f'gate{wave}.json']));c=read(linked(base,m[f'candidate{wave}.json']));linked_historical_test(root,m[f'test{wave}']);check(len(g)==n,'accepted count');
        for r in g:
            k=(wave,r['inventoryId']);check(k not in accepted,'duplicate candidate');accepted[k]=r
        for r in c:candidates[wave,r['inventoryId']]=r
    seen=set();used_sources=set()
    for r in l['rows']:
        k=(r['wave'],r['inventoryIdBefore']);check(k not in seen,'duplicate mapped row');seen.add(k);g=accepted[k];c=candidates[k];q=actual[r['runtimeAuditId']]
        check(g['decision']=='pass' and not g['hardFailures'] and g['score']>=8 and g['score']==r['weightedScore']==round(sum(g['scores'][x]*y for x,y in WEIGHTS.items())/100,2),'score/gate mismatch')
        check(g['afterPayload']==c['afterPayload']==q['payload'] and g['beforePayload']==c['beforePayload'],'payload mismatch')
        check(digest(g['afterPayload'])==g['afterDigest']==c['afterDigest']==r['afterDigest'] and digest(g['beforePayload'])==g['beforeDigest']==c['beforeDigest']==r['beforeDigest'],'digest mismatch')
        check(q['promptDigest']==r['runtimePromptDigest'] and q['availability']=='active' and q['adult']==r['adult']==g['adult'] and q['mood']==r['mood']==g['mood'] and q['game']==r['game']==g['game'] and q['scope']==r['scope']==g['scope'],'runtime context mismatch')
        if q['scope']=='constructor':check(q['id']==g['inventoryId'] and q['topics']==g['topics']==r['topics'],'constructor identity/topic mismatch')
        else:check(q['game'] not in ['never','who','spy','sync','flag','imposter'],'online stock unexpected')
        u=c['sourceVerification']['references'];check(r['urls']==u and all(x in sources for x in u),'unlinked source');used_sources.update(u)
        check(r['independentSourceStatus']==g['sourceVerification']['status'],'source disposition mismatch')
        if r['independentSourceStatus']=='verified-current-meme':check(any(sources[x]['role']=='context' for x in u),'meme context absent')
    check(seen==set(accepted) and used_sources==set(sources),'missing accepted/source')
    return {'ok':True,'accepted':32,'runtime':32,'sourcePages':9,'noNewMedia':True,'noOnlineStock':True}
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--inventory',type=Path);p.add_argument('--combined-inventory',type=Path);a=p.parse_args();print(json.dumps(verify(inventory=a.inventory or a.combined_inventory,combined=bool(a.combined_inventory)),ensure_ascii=False))
