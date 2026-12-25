"""Verify immutable independent gate→runtime payloads, with optional active inventory check."""
import argparse,hashlib,json,pathlib,runpy
history=runpy.run_path(str(pathlib.Path(__file__).with_name("tusnya_selector_history.py")))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def digest(r):return hashlib.sha256(json.dumps([r['prompt'],r['payload'],r.get('media'),r.get('source')],ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def verify(root,inventory=None):
 p=root/'docs/editorial-sources/iterations/social52-53'; ledger=json.loads((p/'ledger.json').read_text())
 for f,h in ledger['linkedSHA256'].items():assert sha(p/f)==h, f
 expected={}
 for n in ('52','53'):
  c={r['inventoryId']:r for r in json.loads((p/f'candidate{n}.json').read_text())}
  for r in json.loads((p/f'gate{n}.json').read_text()):
   i=r['inventoryId'];old=c[i]
   assert r['decision']=='pass' and r['score']>=8 and not r['hardFailures']
   for k in ('beforeDigest','beforePayload','afterPayload'):assert old[k]==r[k], (i,k)
   expected[i]=r
 held=ledger['notIntegrated'];assert len(held)==1 and len(expected[held[0]['id']]['afterPrompt'])>100
 expected.pop(held[0]['id'])
 runtime=json.loads((p/'runtime16.json').read_text())['rows'];rr={r['id']:r for r in runtime}
 assert set(rr)==set(expected)=={r['inventoryId'] for r in ledger['rows']} and len(rr)==16
 superseded=history['verify_selector'](root,'frontend-next/tests/editorial-v53.test.mjs',ledger['selectorTestSHA256'],'docs/editorial-sources/iterations/social52-53/selector-original.test.mjs',rr)
 active={r['id']:r for r in json.loads(inventory.read_text())['rows']} if inventory else rr
 for l in ledger['rows']:
  i=l['inventoryId'];r=rr[i];e=expected[i];assert r['payload']==e['afterPayload'] and r['promptDigest']==l['runtimePromptDigest']==digest(r)
  assert e['beforeDigest']==l['beforeDigest'] and e['afterDigest']==l['approvedAfterDigest']
  assert r['adult']==e['adult']==l['adult'] and r['topics']==e['topics']==l['topics'] and r['scope']=='constructor' and r['availability']=='active'
  assert history['exact_or_superseded'](active.get(i),r,superseded.get(i))
  assert l['mediaRights']=='none_claimed'
  if l['sourceContext'] and l['sourceContext']['source']:assert l['sourceContext']['source']=='https://www.mlg.ru/ratings/research/15270/' and l['sourceVerification']['status']=='verified-context'
 assert ledger['beforeAuditRows']==ledger['afterAuditRows'] and len(ledger['crossOverlap'])==10
 return {'ok':True,'exactIntegrated':16,'heldForLength':1}
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--inventory',type=pathlib.Path);args=parser.parse_args()
 print(json.dumps(verify(pathlib.Path(__file__).resolve().parents[1],args.inventory)))
