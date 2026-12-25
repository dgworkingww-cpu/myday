"""Verify frozen independent gate, exact current payloads and no unapproved rows."""
import argparse,pathlib,json,hashlib
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def digest(x):return hashlib.sha256(json.dumps(x,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def verify(root,inventory=None):
 L=root/'docs/editorial-sources/iterations/v37-social-recovery';ledger=json.loads((L/'ledger.json').read_text())
 assert sha(L/'candidate25.json')==ledger['candidateSHA256'] and sha(L/'accepted-only.json')==ledger['acceptedSHA256'] and sha(L/'independent-gate25.json')==ledger['gateSHA256']
 assert sha(root/'frontend-next/src/games/editorial-topics-v37-social.ts')==ledger['moduleSHA256']
 c={r['id']:r for r in json.loads((L/'candidate25.json').read_text())};gate=json.loads((L/'independent-gate25.json').read_text());g={r['id']:r for r in gate['rows'] if r['decision']=='pass'}
 a={r['id']:r for r in json.loads((L/'accepted-only.json').read_text())};assert len(c)==25 and len(g)==len(a)==len(ledger['rows'])==14 and g==a
 assert gate['candidateSha256']==ledger['candidateSHA256'] and gate['inventorySha256']==ledger['baseActualInventorySHA256']
 actual={r['id']:r for r in json.loads(inventory.read_text())['rows']} if inventory else None
 for l in ledger['rows']:
  r=a[l['id']];old=c[l['id']];assert r['scoreMean']>=8 and r['hardStop'] is None and len(r['scores10'])==10
  for k in ('beforeDigest','beforePayload','afterPayload','afterPayloadDigest','afterPromptDigest'):assert r[k]==old[k]
  assert digest(r['afterPayload'])==l['afterPayloadDigest']==r['afterPayloadDigest']
  assert digest([r['afterPrompt'],r['afterPayload'],None,None])==l['afterPromptDigest']==r['afterPromptDigest']
  assert digest([r['beforePrompt'],r['beforePayload'],None,None])==l['beforeDigest']
  assert r['beforePayload']['topics']==r['afterPayload']['topics']==l['topics'] and r['beforePayload']['adult']==r['afterPayload']['adult']==l['adult']
  assert r['beforePayload']['intensity']==r['afterPayload']['intensity'] and r['beforePayload']['quality']==r['afterPayload']['quality']
  if actual:assert actual[r['id']]['promptDigest']==r['afterPromptDigest'] and actual[r['id']]['payload']==r['afterPayload']
  assert l['scores10']==r['scores10'] and l['independentEvidence']==r['independentEvidence']
 assert ledger['exactDiff']['beforeRows']==ledger['exactDiff']['afterRows']==6031 and len(ledger['exactDiff']['changed'])==14
 return {'ok':True,'exact14':14}
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--inventory',type=pathlib.Path);a=p.parse_args();print(json.dumps(verify(pathlib.Path(__file__).resolve().parents[1],a.inventory)))
