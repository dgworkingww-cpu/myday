import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdtempSync,mkdirSync,copyFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import * as actual from '../../supabase/functions/tusnya-party/bank-history.ts';
import {historyCards,historyDeltas} from '../../supabase/functions/tusnya-party/bank-history-data.ts';
import {currentPartyBankRevision,createParty,applyParty,partyView} from '../../supabase/functions/tusnya-party/engine.ts';
const root=fileURLToPath(new URL('../..',import.meta.url));
const dir='supabase/functions/tusnya-party/';
const lockRel='docs/editorial-sources/iterations/v49-party-history/lock.json';
const scriptRel='frontend-next/scripts/generate-party-bank-history.mjs';
const dataRel=dir+'bank-history-data.ts';
const lock=JSON.parse(readFileSync(join(root,lockRel),'utf8'));
const sha=x=>createHash('sha256').update(x).digest('hex');
test('every frozen source byte, ordered full serialization and independent deeply frozen snapshot exact',async()=>{
 assert.equal(lock.revisions.length,18);assert.equal(currentPartyBankRevision,lock.revisions.at(-1).revision);
 assert.deepEqual(historyDeltas.map(x=>x.revision),lock.revisions.map(x=>x.revision));
 assert.equal(historyCards.length,lock.dictionaryCards);assert.equal(sha(readFileSync(join(root,dataRel))),lock.generatedSourceSha256);
 const allObjects=new Set();
 const walk=x=>{if(x&&typeof x==='object'){assert.equal(Object.isFrozen(x),true);assert.ok(!allObjects.has(x),'shared object between card occurrences or snapshots');allObjects.add(x);Object.values(x).forEach(walk);}};
 for(const r of lock.revisions){const p=join(root,dir,r.file);assert.equal(sha(readFileSync(p)),r.sourceSha256);
  const old=await import(pathToFileURL(p));const name=r.revision==='legacy'?'bank':'bankV'+r.revision;const data=actual[name];assert.ok(data);
  const oldJson=JSON.stringify(old[name]),newJson=JSON.stringify(data);assert.equal(oldJson,newJson);assert.equal(sha(newJson),r.serializedSha256);assert.equal(Buffer.byteLength(newJson),r.serializedBytes);walk(data);
 }
 assert.equal(allObjects.size,9088);assert.ok(readFileSync(join(root,dir,'engine.ts'),'utf8').includes('from "./bank-history.ts"'));
 assert.ok(!/from "\.\/bank(?:-v\d+)?\.ts"/.test(readFileSync(join(root,dir,'engine.ts'),'utf8')));
 assert.throws(()=>actual.bankV26.sync.party[0].choices.push('mutation'));assert.throws(()=>{actual.bankV25.flag.party[0]='mutation';});
});
const run=(root,flag)=>spawnSync(process.execPath,['--experimental-strip-types',join(root,scriptRel),flag],{encoding:'utf8'});
test('generator check is reproducible and append-only; silent old change and unlocked additions rejected',()=>{
 const exact=run(root,'--check');assert.equal(exact.status,0,exact.stderr);
 const dirTmp=mkdtempSync(join(tmpdir(),'party-history-test-'));
 try{
  for(const name of [lockRel,scriptRel,dataRel,...lock.revisions.map(x=>dir+x.file)]){const to=join(dirTmp,name);mkdirSync(dirname(to),{recursive:true});copyFileSync(join(root,name),to);}
  const historic=join(dirTmp,dir+'bank-v9.ts'),original=readFileSync(historic);
  writeFileSync(historic,Buffer.concat([original,Buffer.from('\n// silent mutation\n')]));const rejected=run(dirTmp,'--check');assert.notEqual(rejected.status,0);assert.match(rejected.stderr,/Historical bank changed: 9/);
  writeFileSync(historic,original);
  const next=join(dirTmp,dir+'bank-v27.ts');writeFileSync(next,'import {bankV26} from "./bank-v26.ts";export const bankV27=structuredClone(bankV26);\n');
  const unlocked=run(dirTmp,'--check');assert.notEqual(unlocked.status,0);assert.match(unlocked.stderr,/Unregistered\/gapped historical source bank/);
  const appended=run(dirTmp,'--append');assert.equal(appended.status,0,appended.stderr);
  const fresh=JSON.parse(readFileSync(join(dirTmp,lockRel),'utf8'));assert.deepEqual(fresh.revisions.slice(0,-1),lock.revisions);assert.equal(fresh.revisions.at(-1).revision,27);
  assert.equal(fresh.revisions.at(-1).serializedSha256,lock.revisions.at(-1).serializedSha256);
  const check=run(dirTmp,'--check');assert.equal(check.status,0,check.stderr);
  // Appending never reindexes, replaces or removes prior dictionary entries or deltas.
  const appendedData=JSON.parse(spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',`import * as d from ${JSON.stringify(pathToFileURL(join(dirTmp,dataRel)).href)};console.log(JSON.stringify({cards:d.historyCards,deltas:d.historyDeltas}))`],{encoding:'utf8'}).stdout);
  assert.deepEqual(appendedData.cards.slice(0,historyCards.length),historyCards);assert.deepEqual(appendedData.deltas.slice(0,historyDeltas.length),historyDeltas);
  assert.notEqual(run(dirTmp,'--initialize').status,0);
 }finally{rmSync(dirTmp,{recursive:true,force:true});}
});
test('legacy absent stored revision uses actual historic bank without unsafe holiday fallback',()=>{
 const row=createParty('h',{game:'sync',mood:'party',max:3,total:3,name:'Host',bankRevision:14},()=>.5);
 delete row.bankRevision;row.deck=[0,1,2];let r=applyParty(row,'a',{action:'join',name:'A'},1,()=>.5);r=applyParty(r,'a',{action:'ready',ready:true},1,()=>.5);r=applyParty(r,'h',{action:'start'},1,()=>.5);
 assert.equal(r.card.prompt,actual.bank.sync.party[0].prompt);assert.deepEqual(r.card.choices,actual.bank.sync.party[0].choices);assert.equal(partyView(r,'h','ABC234',0,1).prompt,r.card.prompt);
});

for(const tamper of ['generated-source','generated-lock'])test('append rejects historical '+tamper+' tampering before overwriting either file',()=>{
 const dirTmp=mkdtempSync(join(tmpdir(),'party-history-append-guard-'));
 try{
  for(const name of [lockRel,scriptRel,dataRel,...lock.revisions.map(x=>dir+x.file)]){const to=join(dirTmp,name);mkdirSync(dirname(to),{recursive:true});copyFileSync(join(root,name),to);}
  const generated=join(dirTmp,dataRel),locked=join(dirTmp,lockRel),originalGenerated=readFileSync(generated),originalLock=readFileSync(locked);
  if(tamper==='generated-source')writeFileSync(generated,Buffer.concat([originalGenerated,Buffer.from('// tampered generated bytes\n')]));
  else writeFileSync(locked,JSON.stringify({...lock,generatedSourceSha256:'0'.repeat(64)},null,2)+'\n');
  const beforeSource=readFileSync(generated),beforeLock=readFileSync(locked);
  writeFileSync(join(dirTmp,dir+'bank-v27.ts'),'import {bankV26} from "./bank-v26.ts";export const bankV27=structuredClone(bankV26);\n');
  const rejected=run(dirTmp,'--append');assert.notEqual(rejected.status,0);assert.match(rejected.stderr,/Historical generated (?:source hash|lock) differs before append/);
  assert.deepEqual(readFileSync(generated),beforeSource);assert.deepEqual(readFileSync(locked),beforeLock);
  writeFileSync(generated,originalGenerated);writeFileSync(locked,originalLock);
  assert.equal(run(dirTmp,'--append').status,0);assert.equal(run(dirTmp,'--check').status,0);
 }finally{rmSync(dirTmp,{recursive:true,force:true});}
});

test('check and append reject changed historical source before its module side effect can execute',()=>{
 const dirTmp=mkdtempSync(join(tmpdir(),'party-history-source-guard-'));
 try{
  for(const name of [lockRel,scriptRel,dataRel,...lock.revisions.map(x=>dir+x.file)]){const to=join(dirTmp,name);mkdirSync(dirname(to),{recursive:true});copyFileSync(join(root,name),to);}
  const historic=join(dirTmp,dir+'bank-v26.ts'),original=readFileSync(historic);
  const marker=join(dirTmp,'historical-side-effect'),generated=join(dirTmp,dataRel),locked=join(dirTmp,lockRel);
  const originalGenerated=readFileSync(generated),originalLock=readFileSync(locked);
  writeFileSync(historic,Buffer.concat([original,Buffer.from(`\nimport {writeFileSync as markHistoricalImport} from 'node:fs';markHistoricalImport(${JSON.stringify(marker)},'executed');\n`)]));
  const checked=run(dirTmp,'--check');assert.notEqual(checked.status,0);assert.match(checked.stderr,/Historical bank changed: 26/);assert.equal(existsSync(marker),false);
  writeFileSync(join(dirTmp,dir+'bank-v27.ts'),'import {bankV26} from "./bank-v26.ts";export const bankV27=structuredClone(bankV26);\n');
  const appended=run(dirTmp,'--append');assert.notEqual(appended.status,0);assert.match(appended.stderr,/Historical bank changed: 26/);assert.equal(existsSync(marker),false);
  assert.deepEqual(readFileSync(generated),originalGenerated);assert.deepEqual(readFileSync(locked),originalLock);
  writeFileSync(historic,original);
  assert.equal(run(dirTmp,'--append').status,0);assert.equal(run(dirTmp,'--check').status,0);assert.equal(existsSync(marker),false);
 }finally{rmSync(dirTmp,{recursive:true,force:true});}
});
