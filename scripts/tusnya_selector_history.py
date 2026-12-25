"""Immutable historical selector links, with one explicitly authenticated V56 supersession.

Original selector hashes/ledgers are never rewritten. Current tests must equal the
one exact reviewed inverse change, and the independent V56 gate, runtime overlay,
inverse helper, and exact selector test must separately verify before any frozen
selector snapshot is accepted. An unknown future edit is not grandfathered.
"""
from pathlib import Path
import hashlib,json
GATE='docs/editorial-sources/iterations/v56-held-supersession/accepted.json'
GATE_SHA='7e6bdd176a1424823972356c61af5a4ca11f54cae75b87473b2e65a86460807a'
FILES={
 'frontend-next/src/games/editorial-topics-v56.ts':'180602d606758fae8bf2693ee69f27e3fa8de1be7ee5dea4ea1957a395710fa8',
 'frontend-next/tests/editorial-history-v56.mjs':'7bb5a8b31f8f61ee0bbb9b42cbf99abff9c06a75916fc147202cdb79aa3bc97a',
 'frontend-next/tests/editorial-v56.test.mjs':'f84dccedd1e0ba85042483e594e48010ef7b8f4222d30a170a83b3fe51c1016e',
}
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def digest(x):return hashlib.sha256(json.dumps(x,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def require(ok,msg):
 if not ok:raise ValueError(msg)
def verify_selector(root,relative,original_sha,archive_relative,historic_rows):
 root=Path(root);relative=Path(relative)
 p=(root/relative).resolve()
 require(p.is_relative_to(root.resolve()),'unsafe file path')
 if sha(p)==original_sha:return {} # pre-V56 checkout still verifies the actual original
 archive=(root/archive_relative).resolve()
 require(archive.is_relative_to(root.resolve()),'unsafe archived selector path')
 require(sha(archive)==original_sha,'linked historical selector hash mismatch')
 gate=(root/GATE).resolve()
 require(gate.is_relative_to(root.resolve()) and sha(gate)==GATE_SHA,'linked V56 gate hash mismatch')
 for f,h in FILES.items():
  q=(root/f).resolve();require(q.is_relative_to(root.resolve()) and sha(q)==h,'linked V56 overlay file hash mismatch: '+f)
 original=archive.read_text()
 old='c=all.find(x=>x.id===e.id);assert.deepEqual(c,e);'
 new='c=restoreV56HistoricalRow(all.find(x=>x.id===e.id));assert.deepEqual(c,e);'
 require(original.count(old)==1,'historical selector shape mismatch')
 expected='import {restoreV56HistoricalRow} from "./editorial-history-v56.mjs";\n'+original.replace(old,new)
 require(p.read_text()==expected,'linked current selector hash mismatch')
 rows=json.loads(gate.read_text());require(len(rows)==6 and len({r['inventoryId'] for r in rows})==6,'V56 gate row count mismatch')
 by={}
 changes=[]
 for r in rows:
  require(r['decision']=='pass' and r['mean10']>=8 and not r['hardFailures10'],'V56 gate verdict mismatch')
  require(r['scope']=='constructor' and r['afterPayload']=={**r['beforePayload'],'prompt':r['afterPrompt']},'V56 payload metadata mismatch')
  require(digest(r['afterPayload'])==r['afterDigest'] and digest([r['afterPrompt'],r['afterPayload'],None,None])==r['afterInventoryDigest'],'V56 after digest mismatch')
  require(digest([r['beforePrompt'],r['beforePayload'],None,None])==r['beforeDigest'],'V56 before digest mismatch')
  changes.append({'id':r['beforePayload']['id'],'before':{'prompt':r['beforePrompt']},'after':{'prompt':r['afterPrompt']}})
  if r['inventoryId'] in historic_rows:
   oldrow=historic_rows[r['inventoryId']]
   require(oldrow['payload']==r['beforePayload'] and oldrow['promptDigest']==r['beforeDigest'],'V56 historical row mismatch')
   by[r['inventoryId']]=r
 # Also parse actual runtime's change list, not just file hash.
 source=(root/'frontend-next/src/games/editorial-topics-v56.ts').read_text()
 raw=source.split('export const constructorChangesV56:readonly Change[]=',1)[1].split(';\nexport function',1)[0]
 require(json.loads(raw)==changes,'V56 runtime changes mismatch')
 require(len(by)==3,'V56 historical intersection must be exactly three')
 return by
def exact_or_superseded(current,old,approved):
 if current==old:return True
 if not approved or current is None:return False
 # Only approved prompt/payload/digest change; structural flags may be re-derived.
 expected={**old,'prompt':approved['afterPrompt'],'payload':approved['afterPayload'],'promptDigest':approved['afterInventoryDigest']}
 return all(current.get(k)==v for k,v in expected.items() if k not in ('mechanicalFlags','editorial')) and set(current)==set(expected)
