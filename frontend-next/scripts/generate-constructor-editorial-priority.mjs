/** Build a local-only moderation signal from frozen independent exact records.
 * Usage: node scripts/generate-constructor-editorial-priority.mjs actual-inventory.json
 * Never grade or reinterpret unreviewed content; stale and absent exact digests
 * are inert. Hard-stop decisions are explicit manual flags, not length heuristics.
 */
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {weightedScore} from './quality-review-gate.mjs';
import {checkReviewV2,meanScore,checkLedgerV2} from './quality-review-v2.mjs';
const root=fileURLToPath(new URL('../..',import.meta.url));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const digest=x=>sha(JSON.stringify(x));
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const inv=read(process.argv[2]??'');
const by=new Map(inv.rows.filter(r=>r.scope==='constructor'&&r.availability==='active').map(r=>[r.id,r]));
const records=new Map(),inputs={},stats={stale:0,invalid:0,nonConstructor:0,duplicateEvidence:0};
function load(path){const file=resolve(root,path),buf=readFileSync(file);inputs[path]=sha(buf);return JSON.parse(buf.toString('utf8'));}
function exact(id,hash,context){if(!id?.startsWith('constructor:')){stats.nonConstructor++;return;}
 const row=by.get(id);if(!row||row.promptDigest!==hash||context&&Object.entries(context).some(([k,v])=>JSON.stringify(row[k])!==JSON.stringify(v))){stats.stale++;return;}
 if(digest([row.prompt,row.payload,null,null])!==hash)throw Error('Inventory digest mismatch '+id);return row;}
function add(row,decision,score,hard,reason,path,index){
 if(!row)return;
 if(!['pass','revise','retire'].includes(decision)||!Number.isFinite(score)||score<0||score>10||!Array.isArray(hard)||typeof reason!=='string'||!reason.trim()||decision==='pass'&&(score<8||hard.length)){stats.invalid++;return;}
 const weight=decision==='retire'||hard.length?0:decision==='revise'?.55:1.2;
 const ev={path,index,decision,score,hardFailures:hard,reason};
 const old=records.get(row.id);
 if(old){if(old.evidence.some(x=>x.decision===decision&&x.reason===reason&&x.score===score&&JSON.stringify(x.hardFailures)===JSON.stringify(hard)))stats.duplicateEvidence++;
  old.weight=Math.min(old.weight,weight);old.evidence.push(ev);return;}
 records.set(row.id,{id:row.id,promptDigest:row.promptDigest,payloadDigest:digest(row.payload),game:row.game,adult:row.adult,topics:row.topics,weight,payload:row.payload,evidence:[ev]});
}
// Explicitly allow only frozen independently reviewed files. No wildcard
// promotion of author drafts, historical self-scored quality, source-only logs.
const legacy=[
 'docs/tusnya-editorial-baseline-current128.json','docs/tusnya-editorial-baseline-v29-sample100.json',
 'docs/tusnya-v30-baseline-audit-A.json','docs/tusnya-v30-baseline-audit-B.json','docs/tusnya-v30-baseline-C-after-independent.json','docs/tusnya-v30-baseline-audit-105.json',
 'docs/tusnya-quality-ledger-v28-v31.json','docs/tusnya-v29-accepted-ledger.json','docs/tusnya-v29-local-accepted-ledger.json',
 'docs/tusnya-v30-accepted-ledger.json','docs/tusnya-v30-new-accepted-ledger.json','docs/tusnya-v30-content-final-accepted-ledger.json'
];
for(const path of legacy)load(path).forEach((r,i)=>{
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)return;
 let score;try{score=weightedScore(r.scores);}catch{stats.invalid++;return;}
 add(row,r.decision??r.status,score,r.hardFailures??[],r.reason,path,i);
});
const v2='docs/editorial-sources/iterations/protocol2-simplification/accepted-all70.json';
for(const [i,r] of load(v2).entries()){
 const row=exact(r.id,r.promptDigest);if(!row)continue;
 const checked=checkReviewV2(row,r);if(!checked.pass){stats.invalid++;continue;}
 add(row,r.decision,checked.mean,r.hardFailures,r.reason,v2,i);
}
// Real independently accepted current subset with the exact source gate+runtime
// proof already committed. Require the exact full runtime selector row + digest.
const iterations=[['social43','runtime16.json'],['social44','runtime21.json'],['social45','runtime25.json'],['social46-49','runtime32.json'],['social50-constructor','runtime8.json'],['social52-53','runtime16.json']];
for(const [dir,rt] of iterations){
 const path='docs/editorial-sources/iterations/'+dir+'/ledger.json';
 const ledger=load(path),runtime=load('docs/editorial-sources/iterations/'+dir+'/'+rt).rows;
 const run=new Map(runtime.map(r=>[r.id,r]));
 for(const [i,r] of ledger.rows.entries()){
  const id=r.runtimeAuditId??r.inventoryId;if(!id?.startsWith('constructor:'))continue;
  const old=run.get(id);if(!old)throw Error('Missing historical selector row '+id);
  const row=exact(id,old.promptDigest);if(!row)continue;
  if(JSON.stringify(old.payload)!==JSON.stringify(row.payload)||r.runtimePromptDigest&&r.runtimePromptDigest!==row.promptDigest)throw Error('Frozen runtime mismatch '+id);
  add(row,'pass',r.weightedScore??r.score,[],'Previously independently accepted exact local runtime payload with frozen linked gate '+dir,path,i);
 }
}
// V37 exact accepted14: independently approved new current payloads. Validate
// frozen candidate/gate/accepted hashes and full runtime identity; no score
// conversion, no transfer of old decisions to a changed payload.
const socialDir='docs/editorial-sources/iterations/v37-social-recovery/';
const socialLedger=load(socialDir+'ledger.json'),socialCandidates=load(socialDir+'candidate25.json'),socialGate=load(socialDir+'independent-gate25.json'),socialAccepted=load(socialDir+'accepted-only.json');
for(const [f,h] of [['candidate25.json',socialLedger.candidateSHA256],['independent-gate25.json',socialLedger.gateSHA256],['accepted-only.json',socialLedger.acceptedSHA256]])if(inputs[socialDir+f]!==h)throw Error('Social source digest '+f);
const socialBy=new Map(socialCandidates.map(r=>[r.id,r])),gateBy=new Map(socialGate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r])),ledgerBy=new Map(socialLedger.rows.map(r=>[r.id,r]));
if(socialBy.size!==25||gateBy.size!==14||socialAccepted.length!==14||ledgerBy.size!==14)throw Error('Social source counts');
for(const [i,r] of socialAccepted.entries()){
 const c=socialBy.get(r.id),g=gateBy.get(r.id),l=ledgerBy.get(r.id);
 if(!c||!g||!l||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardStop!==null||Object.keys(r.scores10).length!==10||r.scoreMean<8||Math.abs(Object.values(r.scores10).reduce((a,b)=>a+b,0)/10-r.scoreMean)>.0001)throw Error('Social invalid independent gate '+r.id);
 for(const key of ['beforeDigest','beforePayload','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Social candidate mismatch '+r.id+' '+key);
 if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||l.afterPromptDigest!==r.afterPromptDigest)throw Error('Social after mismatch '+r.id);
 const row=exact(r.id,r.afterPromptDigest);if(!row)continue;
 if(JSON.stringify(row.payload)!==JSON.stringify(r.afterPayload))throw Error('Social active payload mismatch '+r.id);
 add(row,'pass',r.scoreMean,[],r.independentReason,socialDir+'accepted-only.json',i);
}
// Successor source gate: exact accepted constructor-only replacements and nine
// new safe cards. Verify frozen candidate/gate/accepted links and runtime bytes.
const successorDir='docs/editorial-sources/iterations/v37-refill-catalog/';
const successor=load(successorDir+'ledger.json'),succBy=new Map(successor.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(successor.files)){load(successorDir+file);if(inputs[successorDir+file]!==hash)throw Error('Successor source hash mismatch '+file);}
if(succBy.size!==17||successor.rows.filter(r=>r.kind==='new').length!==9)throw Error('Successor counts');
for(const kind of ['catalog','refill']){
 const candidates=load(successorDir+kind+'-candidate.json'),gate=load(successorDir+kind+'-gate.json'),accepted=load(successorDir+kind+'-accepted.json');
 if(gate.candidateSha256!==inputs[successorDir+kind+'-candidate.json'])throw Error('Candidate gate linkage');
 const cs=new Map(candidates.map(r=>[r.id,r])),gs=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(gs.size!==accepted.length)throw Error('Gate count mismatch');
 for(const [i,r] of accepted.entries()){
  const c=cs.get(r.id),g=gs.get(r.id),l=succBy.get(r.id);
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardStop!==null||Object.keys(r.scores10).length!==10||r.scoreMean<8||Math.abs(Object.values(r.scores10).reduce((a,b)=>a+b,0)/10-r.scoreMean)>.0001)throw Error('Invalid successor review '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('Nonconstructor unexpectedly integrated');continue;}
  if(!l||l.source!==kind||l.score!==r.scoreMean)throw Error('Missing successor local ledger '+r.id);
  for(const key of kind==='catalog'?['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest']:['payloadProposal','payloadProposalDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Source changed '+r.id+' '+key);
  if(kind==='catalog'){
   if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest)throw Error('Replacement linkage '+r.id);
  }else{
   const {quality,...draft}=l.after,s=r.scores10,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
   const expected={interest:half((s.mechanicFit+s.replayDesire)/4),originality:half(s.originality/2),emotionalReaction:half(s.emotionalReaction/2),relevance:half((s.categoryFit+s.relevance)/4),naturalness:half(s.naturalness/2)};
   if(digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(draft)!==JSON.stringify(r.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected))throw Error('New card linkage '+r.id);
  }
  if(digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Runtime digest '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Successor runtime mismatch '+r.id);
  add(row,'pass',r.scoreMean,[],r.independentReason,successorDir+kind+'-accepted.json',i);
 }
}
// V38 exact sixteen accepted local replacements (two frozen independently
// reviewed source batches). New/old roles, intensity, consent and IDs are fixed.
const v38Dir='docs/editorial-sources/iterations/v38-constructor16/';
const v38=load(v38Dir+'ledger.json'),v38By=new Map(v38.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(v38.files)){load(v38Dir+file);if(inputs[v38Dir+file]!==hash)throw Error('V38 source hash mismatch '+file);}
if(v38.base!=='1641ab5d9a2e2a75e634fa1fb7f027900c1f0f9e'||v38By.size!==16||v38.rows.filter(r=>r.kind==='catalog').length!==7||v38.rows.filter(r=>r.kind==='adult').length!==9)throw Error('V38 exact counts');
for(const kind of ['catalog','adult']){
 const candidates=load(v38Dir+kind+'-candidate.json'),gateRaw=load(v38Dir+kind+'-gate.json'),accepted=load(v38Dir+kind+'-accepted.json'),gate=kind==='catalog'?gateRaw.rows:gateRaw;
 if(kind==='catalog'&&gateRaw.candidateSha256!==inputs[v38Dir+kind+'-candidate.json'])throw Error('V38 catalog gate linkage');
 const cs=new Map(candidates.map(r=>[r.id,r])),gs=new Map(gate.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(gs.size!==accepted.length)throw Error('V38 gate count mismatch');
 for(const [i,r] of accepted.entries()){
  const c=cs.get(r.id),g=gs.get(r.id),l=v38By.get(r.id),score=kind==='catalog'?r.scoreMean:r.mean10,hard=kind==='catalog'?(r.hardStop===null?[]:[r.hardStop]):r.hardFailures10;
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||!Array.isArray(hard)||hard.length||Object.keys(r.scores10).length!==10||score<8||Math.abs(Object.values(r.scores10).reduce((a,b)=>a+b,0)/10-score)>.0001)throw Error('Invalid V38 independent gate '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('V38 nonconstructor unexpectedly integrated');continue;}
  if(!l||l.kind!==kind||l.score!==score)throw Error('Missing V38 local ledger '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('V38 source changed '+r.id+' '+key);
  for(const key of ['id','game','topics','adult','intensity'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('V38 scope changed '+r.id+' '+key);
  if(kind==='adult'&&(!r.adult||r.adultGate?.required!==true||r.candidateDigestVerified!==true))throw Error('V38 adult gate '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('V38 replacement linkage '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('V38 runtime mismatch '+r.id);
  add(row,'pass',score,[],kind==='catalog'?r.independentReason:r.reviewReason10,v38Dir+kind+'-accepted.json',i);
 }
}
// Strict shortage repair successor. Preserve original independent hold gates,
// accept only exact current reviewed after payload, never revive old hard-stop.
const repairDir='docs/editorial-sources/iterations/v38-strict-repair6/';
const repair=load(repairDir+'ledger.json'),repairBy=new Map(repair.rows.map(r=>[r.id,r]));
if(repair.basePatchSHA256!=='0779bfc4c8bbb1356478652b1a3a063ec2615af889265ddbe354848fe9d6f5b7'||repairBy.size!==6||repair.rows.some(r=>v38By.has(r.id)))throw Error('Strict repair exact counts/base');
for(const [file,hash] of Object.entries(repair.files)){load(repairDir+file);if(inputs[repairDir+file]!==hash)throw Error('Strict repair source hash mismatch '+file);}
const repairInitialCandidates=load(repairDir+'candidate6.json'),repairInitialGate=load(repairDir+'gate6.json');
const repairHeldBy=new Map(repairInitialGate.rows.filter(r=>r.decision!=='pass').map(r=>[r.id,r])),initialBy=new Map(repairInitialCandidates.map(r=>[r.id,r]));
if(repairInitialCandidates.length!==6||repairHeldBy.size!==2||repairInitialGate.candidateSha256!==inputs[repairDir+'candidate6.json'])throw Error('Strict repair initial gate linkage');
for(const [kind,candidateName,gateName,approvedName] of [['initial','candidate6.json','gate6.json','accepted4.json'],['revised','candidate2-revised.json','gate2-revised.json','accepted2-revised.json']]){
 const candidates=load(repairDir+candidateName),gate=load(repairDir+gateName),accepted=load(repairDir+approvedName),cs=new Map(candidates.map(r=>[r.id,r])),gs=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(gate.candidateSha256!==inputs[repairDir+candidateName]||gs.size!==accepted.length||accepted.length!==(kind==='initial'?4:2))throw Error('Strict repair source gate count/linkage');
 for(const [i,r] of accepted.entries()){
  const c=cs.get(r.id),g=gs.get(r.id),l=repairBy.get(r.id);
  if(!c||!g||!l||l.kind!==kind||l.score!==r.scoreMean||r.scope!=='constructor'||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardStop!==null||Object.keys(r.scores10).length!==10||r.scoreMean<8||Math.abs(Object.values(r.scores10).reduce((a,b)=>a+b,0)/10-r.scoreMean)>.0001)throw Error('Invalid strict repair independent gate '+r.id);
  if(kind==='revised'&&(!repairHeldBy.has(r.id)||r.supersedesCandidateDigest!==initialBy.get(r.id)?.afterPromptDigest||JSON.stringify(initialBy.get(r.id)?.beforePayload)!==JSON.stringify(r.beforePayload)))throw Error('Strict repair hold supersession '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Strict repair candidate mismatch '+r.id+' '+key);
  for(const key of ['id','game','topics','adult','intensity'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Strict repair scope changed '+r.id+' '+key);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Strict repair payload linkage '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Strict repair runtime mismatch '+r.id);
  add(row,'pass',r.scoreMean,[],r.independentReason,repairDir+approvedName,i);
 }
}
const preV38={...inv,rows:inv.rows.map(r=>{const l=v38By.get(r.id)??repairBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
// Independent Protocol10 review exact 105 supplied on Dec25 as a separate
// audited batch. No ordinary/quiz/caption policy change, all exact payloads.
const fresh='docs/editorial-sources/iterations/v37-constructor-priority/independent-audit105.json';
const audited=load(fresh),auditMirror='docs/editorial-sources/iterations/protocol2-audit-v37-catalog/review105.json';load(auditMirror);if(inputs[auditMirror]!==inputs[fresh])throw Error('Audit105 mirror mismatch');
const historicalInv={...preV38,rows:preV38.rows.filter(r=>succBy.get(r.id)?.kind!=='new').map(r=>{const l=succBy.get(r.id);return l?.kind==='replacement'?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const verified=checkLedgerV2(historicalInv,audited.filter(r=>r.reviewContext.scope==='constructor'));if(!verified.ok)throw Error('Independent audit105 not valid: '+JSON.stringify(verified.issues));
for(const [i,r] of audited.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Independent audit105 payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,fresh,i);
}
// Protocol2 audit B, exact independent second batch. Validate its complete
// original constructor evidence (including old slots replaced in V38), then
// activate only identical current payload+ordered context. No stale boost or hold.
const auditB=load(v38Dir+'audit-b-review.json'),sampleB=load(v38Dir+'audit-b-sample.json'),checkB=load(v38Dir+'audit-b-check.json'),summaryB=load(v38Dir+'audit-b-summary.json');
if(auditB.length!==105||sampleB.rows.length!==105||!checkB.ok||summaryB.ledgerSha256!==inputs[v38Dir+'audit-b-review.json']||summaryB.sampleSha256!==inputs[v38Dir+'audit-b-sample.json'])throw Error('V38 audit B linkage');
const sampleBy=new Map(sampleB.rows.map(r=>[r.id,r]));
for(const r of auditB){const sample=sampleBy.get(r.id);if(!sample||sample.promptDigest!==r.promptDigest||JSON.stringify(sample.payload)!==JSON.stringify(r.actualPayload)||sample.prompt!==r.actualPrompt)throw Error('V38 audit B sample mismatch '+r.id);}
const verifyB=checkLedgerV2(preV38,auditB.filter(r=>r.reviewContext.scope==='constructor'));if(!verifyB.ok)throw Error('Independent audit B invalid: '+JSON.stringify(verifyB.issues));
for(const [i,r] of auditB.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('V38 audit B exact payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit B row '+r.id);add(row,r.decision,v.mean,r.hardFailures,r.reason,v38Dir+'audit-b-review.json',i);
}
// Exact audit-C successor and independently re-reviewed formerly held Croc.
const auditCDir='docs/editorial-sources/iterations/v40-audit-c/';
const auditCLedger=load(auditCDir+'ledger.json'),auditCBy=new Map(auditCLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditCLedger.files)){load(auditCDir+file);if(inputs[auditCDir+file]!==hash)throw Error('Audit-C source mismatch '+file);}
if(auditCBy.size!==7||auditCLedger.rows.filter(r=>r.kind==='replacement').length!==6||auditCLedger.rows.filter(r=>r.kind==='new').length!==1)throw Error('Audit-C exact counts');
const auditCCandidates=load(auditCDir+'catalog-candidate12.json'),auditCGate=load(auditCDir+'catalog-gate12.json'),auditCAccepted=load(auditCDir+'catalog-accepted7.json'),cCBy=new Map(auditCCandidates.map(r=>[r.id,r])),gCBy=new Map(auditCGate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(cCBy.size!==12||gCBy.size!==7||auditCAccepted.length!==7||auditCGate.candidateSha256!==inputs[auditCDir+'catalog-candidate12.json'])throw Error('Audit-C catalog gate linkage');
for(const [i,r] of auditCAccepted.entries()){
 const c=cCBy.get(r.id),g=gCBy.get(r.id),l=auditCBy.get(r.id);
 if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||Object.keys(r.scores10).length!==10||r.mean<8||Math.abs(Object.values(r.scores10).filter(x=>x!==null).reduce((a,b)=>a+b,0)/Object.values(r.scores10).filter(x=>x!==null).length-r.mean)>.0001)throw Error('Audit-C invalid independent verdict '+r.id);
 if(r.scope!=='constructor'){if(l)throw Error('Nonconstructor unexpectedly integrated');continue;}
 if(!l||l.kind!=='replacement'||l.score!==r.mean)throw Error('Audit-C replacement missing '+r.id);
 for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-C source mismatch '+r.id+' '+key);
 for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(l.before[key])!==JSON.stringify(l.after[key]))throw Error('Audit-C scope changed '+r.id);
 if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-C replacement linkage '+r.id);
 const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-C runtime mismatch '+r.id);
 add(row,'pass',r.mean,[],r.independentReason,auditCDir+'catalog-accepted7.json',i);
}
const crocC=load(auditCDir+'croc-candidate2.json'),crocG=load(auditCDir+'croc-gate2.json'),crocA=load(auditCDir+'croc-accepted1.json');
if(crocC.length!==2||crocG.candidateSha256!==inputs[auditCDir+'croc-candidate2.json']||crocG.rows.filter(r=>r.decision==='pass').length!==1||crocA.length!==1)throw Error('Croc gate linkage');
const approvedCroc=crocA[0],cc=crocC.find(r=>r.id===approvedCroc.id),cg=crocG.rows.find(r=>r.id===approvedCroc.id),cl=auditCBy.get(approvedCroc.id);
if(!cc||!cg||!cl||cl.kind!=='new'||JSON.stringify(cg)!==JSON.stringify(approvedCroc)||approvedCroc.decision!=='pass'||approvedCroc.hardFailures.length||Object.keys(approvedCroc.scores10).length!==10||approvedCroc.mean<8||Math.abs(Object.values(approvedCroc.scores10).reduce((a,b)=>a+b,0)/10-approvedCroc.mean)>.0001||cl.score!==approvedCroc.mean)throw Error('Croc gate invalid');
for(const key of ['payloadProposal','payloadProposalDigest','supersedesCandidateDigest'])if(JSON.stringify(cc[key])!==JSON.stringify(approvedCroc[key]))throw Error('Croc frozen source mismatch '+key);
const {quality:cq,...cdraft}=cl.after,cs=approvedCroc.scores10,chalf=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
const cExpected={interest:chalf((cs.mechanicFit+cs.replayDesire)/4),originality:chalf(cs.originality/2),emotionalReaction:chalf(cs.emotionalReaction/2),relevance:chalf((cs.categoryFit+cs.relevance)/4),naturalness:chalf(cs.naturalness/2)};
if(digest(approvedCroc.payloadProposal)!==approvedCroc.payloadProposalDigest||JSON.stringify(cdraft)!==JSON.stringify(approvedCroc.payloadProposal)||JSON.stringify(cq)!==JSON.stringify(cExpected)||digest([cl.after.prompt,cl.after,null,null])!==cl.runtimeDigest||cl.after.game!=='charades'||cl.after.adult||cl.after.topics.length!==1||cl.after.topics[0]!=='secondhand')throw Error('Croc payload linkage');
const crow=exact(approvedCroc.id,cl.runtimeDigest);if(!crow||JSON.stringify(crow.payload)!==JSON.stringify(cl.after))throw Error('Croc runtime mismatch');
add(crow,'pass',approvedCroc.mean,[],approvedCroc.independentReason,auditCDir+'croc-accepted1.json',0);
// Four exact independent repairs of residual audit-C hard stops. Only the
// revised Wrong preimage is accepted; first answer-echo candidate stays held.
const cRepairDir='docs/editorial-sources/iterations/v40-audit-c-repair4/';
const cRepair=load(cRepairDir+'ledger.json'),cRepairBy=new Map(cRepair.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(cRepair.files)){load(cRepairDir+file);if(inputs[cRepairDir+file]!==hash)throw Error('C repair source hash '+file);}
if(cRepairBy.size!==4||cRepair.rows.some(r=>auditCBy.has(r.id))||cRepair.beforeConstructor!==cRepair.afterConstructor)throw Error('C repair exact counts');
const crInitial=load(cRepairDir+'candidate4.json'),crGate=load(cRepairDir+'independent-gate4.json'),crHeld=crGate.rows.find(r=>r.decision!=='pass');
if(crInitial.length!==4||crGate.candidateSha256!==inputs[cRepairDir+'candidate4.json']||crGate.rows.filter(r=>r.decision!=='pass').length!==1)throw Error('C repair first gate');
for(const [kind,candName,gateName,approvedName] of [['initial','candidate4.json','independent-gate4.json','accepted-only.json'],['revised','candidate1-wrong-revised.json','independent-gate1-wrong-revised.json','accepted-wrong-revised.json']]){
 const candidates=load(cRepairDir+candName),gate=load(cRepairDir+gateName),accepted=load(cRepairDir+approvedName),ccBy=new Map(candidates.map(r=>[r.id,r])),cgBy=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(gate.candidateSha256!==inputs[cRepairDir+candName]||cgBy.size!==accepted.length||accepted.length!==(kind==='initial'?3:1))throw Error('C repair gate linkage');
 for(const [i,r] of accepted.entries()){
  const c=ccBy.get(r.id),g=cgBy.get(r.id),l=cRepairBy.get(r.id),scores=Object.values(r.scores10),rated=scores.filter(x=>x!==null),mean=Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100;
  if(!c||!g||!l||l.kind!==kind||l.score!==r.mean||r.scope!=='constructor'||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||rated.some(x=>!Number.isFinite(x)||x<0||x>10)||r.mean<8||mean!==r.mean)throw Error('C repair independent verdict '+r.id);
  if(rated.length!==10&&!(rated.length===9&&r.game==='wrong'&&r.scores10.humor===null&&r.independentReason.includes('Юмор N/A')))throw Error('C repair unsupported N/A '+r.id);
  if(kind==='revised'&&(r.id!==crHeld.id||r.supersedesCandidateDigest!==crHeld.afterPromptDigest||JSON.stringify(crHeld.beforePayload)!==JSON.stringify(r.beforePayload)||r.afterPayload.answer!=='Золушка'||r.sourceContext.factSource.status!=='verified'))throw Error('C repair held supersession invalid');
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('C repair candidate mismatch '+r.id+' '+key);
  for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('C repair scope changed '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('C repair exact payload mismatch '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('C repair active selector mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,cRepairDir+approvedName,i);
 }
}
// Third disjoint exact audit: validate all 105 original source rows, then
// use only current exact constructor payloads, with replaced old slots inert.
const auditC=load(auditCDir+'audit-c-review.json'),sampleC=load(auditCDir+'audit-c-sample.json'),checkC=load(auditCDir+'audit-c-check.json'),summaryC=load(auditCDir+'audit-c-summary.json');
if(auditC.length!==105||sampleC.rows.length!==105||!checkC.ok||summaryC.ledgerSha256!==inputs[auditCDir+'audit-c-review.json']||summaryC.sampleSha256!==inputs[auditCDir+'audit-c-sample.json'])throw Error('Audit-C history linkage');
const sampleCBy=new Map(sampleC.rows.map(r=>[r.id,r]));
for(const r of auditC){const sr=sampleCBy.get(r.id);if(!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-C sample mismatch '+r.id);}
const origC=checkLedgerV2(sampleC,auditC);if(!origC.ok)throw Error('Audit-C original evidence invalid '+JSON.stringify(origC.issues));
const beforeC={...inv,rows:inv.rows.filter(r=>auditCBy.get(r.id)?.kind!=='new').map(r=>{const l=auditCBy.get(r.id)??cRepairBy.get(r.id);return l&&(l.kind==='replacement'||cRepairBy.has(r.id))?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentC=checkLedgerV2(beforeC,auditC.filter(r=>r.reviewContext.scope==='constructor'));if(!currentC.ok)throw Error('Audit-C original constructor mismatch '+JSON.stringify(currentC.issues));
for(const [i,r] of auditC.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-C exact runtime mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-C row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditCDir+'audit-c-review.json',i);
}
// V40 adds only nineteen independently accepted exact, safe sparse-topic cards.
const sparseDir='docs/editorial-sources/iterations/v40-sparse-social19/';
const sparse=load(sparseDir+'ledger.json'),sparseBy=new Map(sparse.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(sparse.files)){load(sparseDir+file);if(inputs[sparseDir+file]!==hash)throw Error('Sparse source hash mismatch '+file);}
const sparseC=load(sparseDir+'candidate21.json'),sparseG=load(sparseDir+'independent-gate21.json'),sparseA=load(sparseDir+'independent-accepted.json'),sparseH=load(sparseDir+'independent-held.json');
const scBy=new Map(sparseC.map(r=>[r.id,r])),sgBy=new Map(sparseG.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(scBy.size!==21||sgBy.size!==19||sparseBy.size!==19||sparseA.length!==19||sparseH.length!==2||sparseG.candidateSha256!==inputs[sparseDir+'candidate21.json']||sparse.afterConstructor-sparse.beforeConstructor!==19)throw Error('Sparse source gate linkage/count');
for(const r of sparseH){const approvedSuccessor=r.id===approvedCroc.id&&r.payloadProposalDigest===approvedCroc.supersedesCandidateDigest&&by.get(r.id)?.promptDigest===cl.runtimeDigest;if(sparseBy.has(r.id)||(!approvedSuccessor&&by.has(r.id))||!sparseG.rows.some(g=>g.id===r.id&&g.decision!=='pass'&&JSON.stringify(g)===JSON.stringify(r)))throw Error('Held sparse row integrated or altered '+r.id);}
for(const [i,r] of sparseA.entries()){
 const c=scBy.get(r.id),g=sgBy.get(r.id),l=sparseBy.get(r.id);
 if(!c||!g||!l||JSON.stringify(g)!==JSON.stringify(r)||r.scope!=='constructor'||r.adult!==false||r.topics.length!==1||r.decision!=='pass'||r.hardStop!==null||Object.keys(r.scores10).length!==10||r.scoreMean<8||Math.abs(Object.values(r.scores10).reduce((a,b)=>a+b,0)/10-r.scoreMean)>.0001||l.score!==r.scoreMean)throw Error('Sparse independent gate mismatch '+r.id);
 for(const key of ['payloadProposal','payloadProposalDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Sparse candidate mismatch '+r.id);
 const {quality,...draft}=l.after,s=r.scores10,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
 const expected={interest:half((s.mechanicFit+s.replayDesire)/4),originality:half(s.originality/2),emotionalReaction:half(s.emotionalReaction/2),relevance:half((s.categoryFit+s.relevance)/4),naturalness:half(s.naturalness/2)};
 if(digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(draft)!==JSON.stringify(r.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Sparse payload mismatch '+r.id);
 const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Sparse runtime mismatch '+r.id);
 add(row,'pass',r.scoreMean,[],r.independentReason,sparseDir+'independent-accepted.json',i);
}
// Fourth disjoint audit D: exact approved local constructor changes and
// current exact audit evidence. Ordinary/quiz/caption remain unchanged.
const auditDDir='docs/editorial-sources/iterations/v41-audit-d/';
const auditDLedger=load(auditDDir+'ledger.json'),auditDBy=new Map(auditDLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditDLedger.files)){load(auditDDir+file);if(inputs[auditDDir+file]!==hash)throw Error('Audit-D source mismatch '+file);}
if(auditDBy.size!==6||auditDLedger.rows.some(r=>auditCBy.has(r.id)||cRepairBy.has(r.id))||auditDLedger.beforeConstructor!==auditDLedger.afterConstructor)throw Error('Audit-D exact counts');
const auditDCandidates=load(auditDDir+'catalog-candidate11.json'),auditDGate=load(auditDDir+'catalog-gate11.json'),auditDAccepted=load(auditDDir+'catalog-accepted7.json'),cDBy=new Map(auditDCandidates.map(r=>[r.id,r])),gDBy=new Map(auditDGate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(cDBy.size!==11||gDBy.size!==7||auditDAccepted.length!==7||auditDGate.candidateSha256!==inputs[auditDDir+'catalog-candidate11.json'])throw Error('Audit-D gate linkage');
for(const [i,r] of auditDAccepted.entries()){
 const c=cDBy.get(r.id),g=gDBy.get(r.id),l=auditDBy.get(r.id),rated=Object.values(r.scores10).filter(x=>x!==null);
 if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||Object.keys(r.scores10).length!==10||rated.some(x=>!Number.isFinite(x)||x<0||x>10)||r.mean<8||Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100!==r.mean)throw Error('Audit-D verdict '+r.id);
 if(r.scope!=='constructor'){if(l)throw Error('Nonconstructor unexpectedly integrated');continue;}
 if(!l||l.kind!=='replacement'||l.score!==r.mean||rated.length!==10)throw Error('Audit-D constructor mismatch '+r.id);
 for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-D candidate changed '+r.id);
 for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-D scope changed '+r.id);
 if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-D linkage '+r.id);
 const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-D selector mismatch '+r.id);
 add(row,'pass',r.mean,[],r.independentReason,auditDDir+'catalog-accepted7.json',i);
}
// Two approved exact local Wrong repairs for residual D hard stops.
const dRepairDir='docs/editorial-sources/iterations/v41-audit-d-repair2/';
const dRepair=load(dRepairDir+'ledger.json'),dRepairBy=new Map(dRepair.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(dRepair.files)){load(dRepairDir+file);if(inputs[dRepairDir+file]!==hash)throw Error('D repair source hash '+file);}
const drCandidates=load(dRepairDir+'candidate2.json'),drGate=load(dRepairDir+'independent-gate2.json'),drAccepted=load(dRepairDir+'accepted-only.json'),drCBy=new Map(drCandidates.map(r=>[r.id,r])),drGBy=new Map(drGate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(dRepairBy.size!==2||dRepair.rows.some(r=>auditDBy.has(r.id))||dRepair.beforeConstructor!==dRepair.afterConstructor||drCBy.size!==2||drGBy.size!==2||drAccepted.length!==2||drGate.candidateSha256!==inputs[dRepairDir+'candidate2.json'])throw Error('D repair exact gate linkage/count');
for(const [i,r] of drAccepted.entries()){
 const c=drCBy.get(r.id),g=drGBy.get(r.id),l=dRepairBy.get(r.id),scores=Object.values(r.scores10),mean=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length*100)/100;
 if(!c||!g||!l||l.score!==r.mean||r.scope!=='constructor'||r.game!=='wrong'||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||scores.some(x=>!Number.isFinite(x)||x<0||x>10)||r.mean<8||mean!==r.mean)throw Error('D repair independent verdict '+r.id);
 for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('D repair candidate mismatch '+r.id);
 for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('D repair scope changed '+r.id);
 if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('D repair payload linkage '+r.id);
 const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('D repair selector mismatch '+r.id);
 add(row,'pass',r.mean,[],r.independentReason,dRepairDir+'accepted-only.json',i);
}
const auditD=load(auditDDir+'audit-d-review.json'),sampleD=load(auditDDir+'audit-d-sample.json'),checkD=load(auditDDir+'audit-d-check.json'),summaryD=load(auditDDir+'audit-d-summary.json');
if(auditD.length!==105||sampleD.rows.length!==105||!checkD.ok||summaryD.ledgerSha256!==inputs[auditDDir+'audit-d-review.json']||summaryD.sampleSha256!==inputs[auditDDir+'audit-d-sample.json'])throw Error('Audit-D history linkage');
const priorIds=new Set([...audited,...auditB,...auditC].map(r=>r.id)),sampleDBy=new Map(sampleD.rows.map(r=>[r.id,r]));
for(const r of auditD){const sr=sampleDBy.get(r.id);if(priorIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-D disjoint/sample mismatch '+r.id);}
const origD=checkLedgerV2(sampleD,auditD);if(!origD.ok)throw Error('Audit-D original evidence invalid '+JSON.stringify(origD.issues));
const beforeD={...inv,rows:inv.rows.map(r=>{const l=auditDBy.get(r.id)??dRepairBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentD=checkLedgerV2(beforeD,auditD.filter(r=>r.reviewContext.scope==='constructor'));if(!currentD.ok)throw Error('Audit-D original constructor mismatch '+JSON.stringify(currentD.issues));
for(const [i,r] of auditD.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-D current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-D row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditDDir+'audit-d-review.json',i);
}
// Fifth disjoint audit E (150): only ten exact independently accepted local
// replacements across three gate rounds. Ordinary Imposter is not activated.
const auditEDir='docs/editorial-sources/iterations/v41-audit-e/';
const auditELedger=load(auditEDir+'ledger.json'),auditEBy=new Map(auditELedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditELedger.files)){load(auditEDir+file);if(inputs[auditEDir+file]!==hash)throw Error('Audit-E source mismatch '+file);}
if(auditEBy.size!==10||auditELedger.rows.some(r=>auditDBy.has(r.id)||dRepairBy.has(r.id)||auditCBy.has(r.id)||cRepairBy.has(r.id))||auditELedger.beforeConstructor!==auditELedger.afterConstructor)throw Error('Audit-E exact counts');
let previousHolds=null;
for(const [kind,candidateFile,gateFile,approvedFile,count,passCount] of [['initial','catalog-candidate11.json','catalog-gate11.json','catalog-accepted3.json',11,3],['reround8','reround8-candidate.json','reround8-gate.json','reround8-accepted5.json',8,5],['reround3','reround3-candidate.json','reround3-gate.json','reround3-accepted3.json',3,3]]){
 const candidates=load(auditEDir+candidateFile),gate=load(auditEDir+gateFile),accepted=load(auditEDir+approvedFile),cBy=new Map(candidates.map(r=>[r.id,r])),gBy=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cBy.size!==count||gBy.size!==passCount||accepted.length!==passCount||gate.candidateSha256!==inputs[auditEDir+candidateFile])throw Error('Audit-E gate linkage '+kind);
 if(previousHolds){if(previousHolds.size!==cBy.size)throw Error('Audit-E reround count '+kind);for(const r of candidates){const old=previousHolds.get(r.id);if(!old||old.beforeDigest!==r.beforeDigest||JSON.stringify(old.beforePayload)!==JSON.stringify(r.beforePayload))throw Error('Audit-E reround preimage '+r.id);}}
 for(const [i,r] of accepted.entries()){
  const c=cBy.get(r.id),g=gBy.get(r.id),l=auditEBy.get(r.id),scores=Object.values(r.scores10),rated=scores.filter(x=>x!==null);
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||rated.some(x=>!Number.isFinite(x)||x<0||x>10)||r.mean<8||Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100!==r.mean)throw Error('Audit-E invalid verdict '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('Audit-E nonconstructor unexpectedly integrated');continue;}
  if(!l||l.kind!==kind||l.score!==r.mean||rated.length!==10&&!(rated.length===9&&r.game==='wrong'&&r.scores10.humor===null))throw Error('Audit-E constructor mismatch '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-E candidate changed '+r.id);
  for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-E scope changed '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-E exact linkage '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-E selector mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,auditEDir+approvedFile,i);
 }
 previousHolds=new Map(gate.rows.filter(r=>r.decision!=='pass').map(r=>[r.id,r]));
}
if(previousHolds.size!==0)throw Error('Audit-E unresolved rerounds');
const auditE=load(auditEDir+'audit-e-review.json'),sampleE=load(auditEDir+'audit-e-sample.json'),checkE=load(auditEDir+'audit-e-check.json'),summaryE=load(auditEDir+'audit-e-summary.json');
if(auditE.length!==150||sampleE.rows.length!==150||!checkE.ok||summaryE.ledgerSha256!==inputs[auditEDir+'audit-e-review.json']||summaryE.sampleSha256!==inputs[auditEDir+'audit-e-sample.json'])throw Error('Audit-E history linkage');
const priorEIds=new Set([...audited,...auditB,...auditC,...auditD].map(r=>r.id)),sampleEBy=new Map(sampleE.rows.map(r=>[r.id,r]));
if(priorEIds.size!==420||new Set(auditE.map(r=>r.id)).size!==150)throw Error('Audit-E historical disjoint count');
for(const r of auditE){const sr=sampleEBy.get(r.id);if(priorEIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-E disjoint/sample mismatch '+r.id);}
const origE=checkLedgerV2(sampleE,auditE);if(!origE.ok)throw Error('Audit-E original evidence invalid '+JSON.stringify(origE.issues));
const beforeE={...inv,rows:inv.rows.map(r=>{const l=auditEBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentE=checkLedgerV2(beforeE,auditE.filter(r=>r.reviewContext.scope==='constructor'));if(!currentE.ok)throw Error('Audit-E original constructor mismatch '+JSON.stringify(currentE.issues));
for(const [i,r] of auditE.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-E current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-E row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditEDir+'audit-e-review.json',i);
}

// V42 independently gate-approved NEW single-topic cards; no draft/held promotions.
const sparse42Dir='docs/editorial-sources/iterations/v42-sparse-social/';
const sparse42Ledger=load(sparse42Dir+'ledger.json'),sparse42By=new Map(sparse42Ledger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(sparse42Ledger.files)){load(sparse42Dir+file);if(inputs[sparse42Dir+file]!==hash)throw Error('Sparse42 exact source mismatch '+file);}
const sparse42Seen=new Set(),sparse42All=new Map(),sparse42PriorAdults=new Map();
for(const batch of sparse42Ledger.batches){
 const candidates=load(sparse42Dir+batch.candidate),gate=load(sparse42Dir+batch.gate),accepted=load(sparse42Dir+batch.accepted),cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||gate.candidateSHA256!==inputs[sparse42Dir+batch.candidate])throw Error('Sparse42 gate linkage '+batch.batch);
 for(const c of candidates){if(digest(c.payloadProposal)!==c.payloadProposalDigest)throw Error('Sparse42 author digest '+c.id);const r=gate.rows.find(x=>x.id===c.id);if(!r||r.payloadProposalDigest!==c.payloadProposalDigest||JSON.stringify(r.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Sparse42 gate exact preimage '+c.id);sparse42All.set(c.id,(sparse42All.get(c.id)??[]).concat(r));}
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=sparse42By.get(r.id);
  if(r.adult&&batch.batch!=='adult-tag-metadata7'){if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(c.payloadProposal)!==JSON.stringify(r.payloadProposal)||r.topics.length!==1)throw Error('Sparse42 broad-tag preimage mismatch '+r.id);sparse42PriorAdults.set(r.id,r);continue;}
  if(batch.batch==='adult-tag-metadata7'){const prior=sparse42PriorAdults.get(r.id);if(!prior||prior.payloadProposalDigest!==r.metadataCorrection.priorPayloadProposalDigest||JSON.stringify({...prior.payloadProposal,topics:['adult',...prior.payloadProposal.topics]})!==JSON.stringify(r.payloadProposal))throw Error('Sparse42 adult corrected preimage '+r.id);}
  if(!c||!g||!l||sparse42Seen.has(r.id)||JSON.stringify(g)!==JSON.stringify(r)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.decision!=='pass'||r.hardFailures.length||r.mean<8||l.score!==r.mean||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==r.payloadProposalDigest)throw Error('Sparse42 independent gate mismatch '+r.id);
  const values=Object.values(r.scores10).filter(x=>x!==null);if(Object.keys(r.scores10).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-r.mean)>.006)throw Error('Sparse42 invalid score '+r.id);
  const {quality,...draft}=l.after,s=r.scores10,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
  const expected={interest:half((s.mechanicFit+s.replayDesire)/4),originality:half(s.originality/2),emotionalReaction:half(s.emotionalReaction/2),relevance:half((s.categoryFit+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(draft)!==JSON.stringify(r.payloadProposal)||JSON.stringify(c.payloadProposal)!==JSON.stringify(r.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Sparse42 payload mismatch '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Sparse42 runtime mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,sparse42Dir+batch.accepted,i);sparse42Seen.add(r.id);
 }
}
if(sparse42Seen.size!==sparse42By.size||sparse42Ledger.afterConstructor-sparse42Ledger.beforeConstructor!==sparse42Seen.size)throw Error('Sparse42 count linkage');
for(const [id,versions] of sparse42All)if(!sparse42Seen.has(id)&&by.has(id))throw Error('Sparse42 held id integrated '+id);


// Sixth disjoint audit F: exact independently accepted local replacements only.
const auditFDir='docs/editorial-sources/iterations/v42-audit-f/';
const auditFLedger=load(auditFDir+'ledger.json'),auditFBy=new Map(auditFLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditFLedger.files)){load(auditFDir+file);if(inputs[auditFDir+file]!==hash)throw Error('Audit-F exact source mismatch '+file);}
if(auditFBy.size!==auditFLedger.rows.length||auditFLedger.beforeConstructor!==auditFLedger.afterConstructor)throw Error('Audit-F exact counts');
let previousFHolds=null;
for(const batch of auditFLedger.batches){
 const candidates=load(auditFDir+batch.candidate),gate=load(auditFDir+batch.gate),accepted=load(auditFDir+batch.accepted),cBy=new Map(candidates.map(r=>[r.id,r])),gBy=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cBy.size!==batch.candidateCount||gBy.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||gate.candidateSha256!==inputs[auditFDir+batch.candidate])throw Error('Audit-F gate linkage '+batch.kind);
 if(previousFHolds){if(previousFHolds.size!==cBy.size)throw Error('Audit-F reround count '+batch.kind);for(const r of candidates){const old=previousFHolds.get(r.id);if(!old||old.beforeDigest!==r.beforeDigest||JSON.stringify(old.beforePayload)!==JSON.stringify(r.beforePayload))throw Error('Audit-F reround preimage '+r.id);}}
 for(const [i,r] of accepted.entries()){
  const c=cBy.get(r.id),g=gBy.get(r.id),l=auditFBy.get(r.id),scores=Object.values(r.scores10),rated=scores.filter(x=>x!==null);
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||rated.some(x=>!Number.isFinite(x)||x<8||x>10)||r.mean<8||Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100!==r.mean)throw Error('Audit-F invalid verdict '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('Audit-F nonconstructor unexpectedly integrated');continue;}
  if(!l||l.kind!==batch.kind||l.score!==r.mean||rated.length!==10&&!(rated.length===9&&r.game==='wrong'&&r.scores10.humor===null))throw Error('Audit-F constructor mismatch '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-F candidate changed '+r.id);
  for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-F scope changed '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-F exact linkage '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-F selector mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,auditFDir+batch.accepted,i);
 }
 previousFHolds=new Map(gate.rows.filter(r=>r.decision!=='pass').map(r=>[r.id,r]));
}
if(JSON.stringify([...previousFHolds.keys()])!==JSON.stringify(auditFLedger.heldFinalIDs))throw Error('Audit-F hold list mismatch');
for(const id of previousFHolds.keys()){if(auditFBy.has(id))throw Error('Audit-F held proposal integrated');}
const auditF=load(auditFDir+'audit-f-review.json'),sampleF=load(auditFDir+'audit-f-sample.json'),checkF=load(auditFDir+'audit-f-check.json'),summaryF=load(auditFDir+'audit-f-summary.json');
if(auditF.length!==150||sampleF.rows.length!==150||!checkF.ok||summaryF.ledgerSha256!==inputs[auditFDir+'audit-f-review.json']||summaryF.sampleSha256!==inputs[auditFDir+'audit-f-sample.json'])throw Error('Audit-F history linkage');
const priorFIds=new Set([...audited,...auditB,...auditC,...auditD,...auditE].map(r=>r.id)),sampleFBy=new Map(sampleF.rows.map(r=>[r.id,r]));
if(priorFIds.size!==570||new Set(auditF.map(r=>r.id)).size!==150)throw Error('Audit-F historical disjoint count');
for(const r of auditF){const sr=sampleFBy.get(r.id);if(priorFIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-F disjoint/sample mismatch '+r.id);}
const origF=checkLedgerV2(sampleF,auditF);if(!origF.ok)throw Error('Audit-F original evidence invalid '+JSON.stringify(origF.issues));
const beforeF={...inv,rows:inv.rows.map(r=>{const l=auditFBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentF=checkLedgerV2(beforeF,auditF.filter(r=>r.reviewContext.scope==='constructor'));if(!currentF.ok)throw Error('Audit-F original constructor mismatch '+JSON.stringify(currentF.issues));
for(const [i,r] of auditF.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-F current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-F row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditFDir+'audit-f-review.json',i);
}


// V43 independently accepted NEW strict single-topic (plus compulsory adult umbrella) cards.
const sparse43Dir='docs/editorial-sources/iterations/v43-sparse-social/';
const sparse43Ledger=load(sparse43Dir+'ledger.json'),sparse43By=new Map(sparse43Ledger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(sparse43Ledger.files)){load(sparse43Dir+file);if(inputs[sparse43Dir+file]!==hash)throw Error('Sparse43 exact source mismatch '+file);}
const sparse43Seen=new Set(),sparse43All=new Map();
for(const batch of sparse43Ledger.batches){
 const candidates=load(sparse43Dir+batch.candidate),gate=load(sparse43Dir+batch.gate),accepted=load(sparse43Dir+batch.accepted),cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||gate.candidateSHA256!==inputs[sparse43Dir+batch.candidate])throw Error('Sparse43 gate linkage '+batch.batch);
 for(const c of candidates){if(digest(c.payloadProposal)!==c.payloadProposalDigest)throw Error('Sparse43 author digest '+c.id);const r=gate.rows.find(x=>x.id===c.id);if(!r||r.payloadProposalDigest!==c.payloadProposalDigest||JSON.stringify(r.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Sparse43 gate exact preimage '+c.id);const earlier=sparse43All.get(c.id)??[];if(c.reroundOf&&!earlier.some(x=>x.decision!=='pass'&&x.payloadProposalDigest===c.reroundOf.originalPayloadDigest))throw Error('Sparse43 missing prior held preimage '+c.id);sparse43All.set(c.id,earlier.concat(r));}
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=sparse43By.get(r.id);
  if(!c||!g||!l||sparse43Seen.has(r.id)||JSON.stringify(g)!==JSON.stringify(r)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.topics.includes('adult')!==r.adult||r.decision!=='pass'||r.hardFailures.length||r.mean<8||l.score!==r.mean||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==r.payloadProposalDigest)throw Error('Sparse43 independent gate mismatch '+r.id);
  const values=Object.values(r.scores10).filter(x=>x!==null);if(Object.keys(r.scores10).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-r.mean)>.006)throw Error('Sparse43 invalid score '+r.id);
  const {quality,...draft}=l.after,s=r.scores10,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
  const expected={interest:half((s.mechanicFit+s.replayDesire)/4),originality:half(s.originality/2),emotionalReaction:half(s.emotionalReaction/2),relevance:half((s.categoryFit+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(draft)!==JSON.stringify(r.payloadProposal)||JSON.stringify(c.payloadProposal)!==JSON.stringify(r.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Sparse43 payload mismatch '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Sparse43 runtime mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,sparse43Dir+batch.accepted,i);sparse43Seen.add(r.id);
 }
}
if(sparse43Seen.size!==sparse43By.size||sparse43Ledger.afterConstructor-sparse43Ledger.beforeConstructor!==sparse43Seen.size)throw Error('Sparse43 exact count');
for(const [id,versions] of sparse43All)if(!sparse43Seen.has(id)&&by.has(id))throw Error('Sparse43 held id integrated '+id);


// Seventh disjoint audit G: exact independently accepted local replacements only.
const auditGDir='docs/editorial-sources/iterations/v43-audit-g/';
const auditGLedger=load(auditGDir+'ledger.json'),auditGBy=new Map(auditGLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditGLedger.files)){load(auditGDir+file);if(inputs[auditGDir+file]!==hash)throw Error('Audit-G exact source mismatch '+file);}
if(auditGBy.size!==auditGLedger.rows.length||auditGLedger.beforeConstructor!==auditGLedger.afterConstructor)throw Error('Audit-G exact counts');
const previousGHolds=new Map();
for(const batch of auditGLedger.batches){
 const candidates=load(auditGDir+batch.candidate),gate=load(auditGDir+batch.gate),accepted=load(auditGDir+batch.accepted),cBy=new Map(candidates.map(r=>[r.id,r])),gBy=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cBy.size!==batch.candidateCount||gBy.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[auditGDir+batch.candidate])throw Error('Audit-G gate linkage '+batch.kind);
 if(!['g1','g2'].includes(batch.kind)){for(const r of candidates){const old=previousGHolds.get(r.id);if(!old||old.beforeDigest!==r.beforeDigest||JSON.stringify(old.beforePayload)!==JSON.stringify(r.beforePayload))throw Error('Audit-G reround preimage '+r.id);}}
 for(const [i,r] of accepted.entries()){
  const c=cBy.get(r.id),g=gBy.get(r.id),l=auditGBy.get(r.id),scores=Object.values(r.scores10),rated=scores.filter(x=>x!==null);
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||rated.some(x=>!Number.isFinite(x)||x<8||x>10)||r.mean<8||Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100!==r.mean)throw Error('Audit-G invalid verdict '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('Audit-G nonconstructor unexpectedly integrated');continue;}
  if(!l||l.kind!==batch.kind||l.score!==r.mean||rated.length!==10&&!(rated.length===9&&r.game==='wrong'&&r.scores10.humor===null))throw Error('Audit-G constructor mismatch '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-G candidate changed '+r.id);
  for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-G scope changed '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-G exact linkage '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-G selector mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,auditGDir+batch.accepted,i);
 }
 for(const r of gate.rows){if(r.decision==='pass')previousGHolds.delete(r.id);else previousGHolds.set(r.id,r);}
}
if(JSON.stringify([...previousGHolds.keys()])!==JSON.stringify(auditGLedger.heldFinalIDs))throw Error('Audit-G hold list mismatch');
for(const id of previousGHolds.keys()){if(auditGBy.has(id))throw Error('Audit-G held proposal integrated');}
const auditG=load(auditGDir+'audit-g-review.json'),sampleG=load(auditGDir+'audit-g-sample.json'),checkG=load(auditGDir+'audit-g-check.json'),summaryG=load(auditGDir+'audit-g-summary.json');
if(auditG.length!==150||sampleG.rows.length!==150||!checkG.ok||summaryG.ledgerSha256!==inputs[auditGDir+'audit-g-review.json']||summaryG.sampleSha256!==inputs[auditGDir+'audit-g-sample.json'])throw Error('Audit-G history linkage');
const priorGIds=new Set([...audited,...auditB,...auditC,...auditD,...auditE,...auditF].map(r=>r.id)),sampleGBy=new Map(sampleG.rows.map(r=>[r.id,r]));
if(priorGIds.size!==720||new Set(auditG.map(r=>r.id)).size!==150)throw Error('Audit-G historical disjoint count');
for(const r of auditG){const sr=sampleGBy.get(r.id);if(priorGIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-G disjoint/sample mismatch '+r.id);}
const origG=checkLedgerV2(sampleG,auditG);if(!origG.ok)throw Error('Audit-G original evidence invalid '+JSON.stringify(origG.issues));
const beforeG={...inv,rows:inv.rows.map(r=>{const l=auditGBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentG=checkLedgerV2(beforeG,auditG.filter(r=>r.reviewContext.scope==='constructor'));if(!currentG.ok)throw Error('Audit-G original constructor mismatch '+JSON.stringify(currentG.issues));
for(const [i,r] of auditG.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-G current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-G row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditGDir+'audit-g-review.json',i);
}


// V44 independently accepted NEW strict single-topic (plus compulsory adult umbrella) cards.
const sparse44Dir='docs/editorial-sources/iterations/v44-sparse-social/';
const sparse44Ledger=load(sparse44Dir+'ledger.json'),sparse44By=new Map(sparse44Ledger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(sparse44Ledger.files)){load(sparse44Dir+file);if(inputs[sparse44Dir+file]!==hash)throw Error('Sparse44 exact source mismatch '+file);}
const sparse44Seen=new Set(),sparse44All=new Map();
for(const batch of sparse44Ledger.batches){
 const candidates=load(sparse44Dir+batch.candidate),gate=load(sparse44Dir+batch.gate),accepted=load(sparse44Dir+batch.accepted),cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||gate.candidateSHA256!==inputs[sparse44Dir+batch.candidate])throw Error('Sparse44 gate linkage '+batch.batch);
 for(const c of candidates){if(digest(c.payloadProposal)!==c.payloadProposalDigest)throw Error('Sparse44 author digest '+c.id);const r=gate.rows.find(x=>x.id===c.id);if(!r||r.payloadProposalDigest!==c.payloadProposalDigest||JSON.stringify(r.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Sparse44 gate exact preimage '+c.id);const earlier=sparse44All.get(c.id)??[];if(c.priorHold&&!earlier.some(x=>x.decision!=='pass'&&x.payloadProposalDigest===c.priorHold.candidatePayloadDigest))throw Error('Sparse44 missing prior held preimage '+c.id);if(c.priorReroundHold&&!earlier.some(x=>x.decision!=='pass'&&x.payloadProposalDigest===c.priorReroundHold.candidatePayloadDigest))throw Error('Sparse44 missing prior reround preimage '+c.id);sparse44All.set(c.id,earlier.concat(r));}
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=sparse44By.get(r.id);
  if(!c||!g||!l||sparse44Seen.has(r.id)||JSON.stringify(g)!==JSON.stringify(r)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.topics.includes('adult')!==r.adult||r.decision!=='pass'||r.hardFailures.length||r.mean<8||l.score!==r.mean||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==r.payloadProposalDigest)throw Error('Sparse44 independent gate mismatch '+r.id);
  const values=Object.values(r.scores10).filter(x=>x!==null);if(Object.keys(r.scores10).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-r.mean)>.006)throw Error('Sparse44 invalid score '+r.id);
  const {quality,...draft}=l.after,s=r.scores10,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
  const expected={interest:half((s.mechanicFit+s.replayDesire)/4),originality:half(s.originality/2),emotionalReaction:half(s.emotionalReaction/2),relevance:half((s.categoryFit+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(draft)!==JSON.stringify(r.payloadProposal)||JSON.stringify(c.payloadProposal)!==JSON.stringify(r.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Sparse44 payload mismatch '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Sparse44 runtime mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,sparse44Dir+batch.accepted,i);sparse44Seen.add(r.id);
 }
}
if(sparse44Seen.size!==sparse44By.size||sparse44Ledger.afterConstructor-sparse44Ledger.beforeConstructor!==sparse44Seen.size)throw Error('Sparse44 exact count');
for(const [id,versions] of sparse44All)if(!sparse44Seen.has(id)&&by.has(id))throw Error('Sparse44 held id integrated '+id);


// Eighth disjoint audit H: exact independently accepted local replacements only.
const auditHDir='docs/editorial-sources/iterations/v44-audit-h/';
const auditHLedger=load(auditHDir+'ledger.json'),auditHBy=new Map(auditHLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditHLedger.files)){load(auditHDir+file);if(inputs[auditHDir+file]!==hash)throw Error('Audit-H exact source mismatch '+file);}
if(auditHBy.size!==auditHLedger.rows.length||auditHLedger.beforeConstructor!==auditHLedger.afterConstructor)throw Error('Audit-H exact counts');
const previousHHolds=new Map();
for(const batch of auditHLedger.batches){
 const candidates=load(auditHDir+batch.candidate),gate=load(auditHDir+batch.gate),accepted=load(auditHDir+batch.accepted),cBy=new Map(candidates.map(r=>[r.inventoryId,r])),gBy=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.inventoryId,r]));
 if(cBy.size!==batch.candidateCount||gBy.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[auditHDir+batch.candidate])throw Error('Audit-H gate linkage '+batch.kind);
 if(!['h1','h2','h3','h4'].includes(batch.kind)){for(const r of candidates){const old=previousHHolds.get(r.inventoryId);if(!old||old.beforeDigest!==r.beforeDigest||JSON.stringify(old.beforePayload)!==JSON.stringify(r.beforePayload))throw Error('Audit-H reround preimage '+r.id);}}
 for(const [i,r] of accepted.entries()){
  const c=cBy.get(r.inventoryId),g=gBy.get(r.inventoryId),l=auditHBy.get(r.inventoryId),scores=Object.values(r.scores10),rated=scores.filter(x=>x!==null);
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||rated.some(x=>!Number.isFinite(x)||x<8||x>10)||r.mean<8||Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100!==r.mean)throw Error('Audit-H invalid verdict '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('Audit-H nonconstructor unexpectedly integrated');continue;}
  if(!l||l.kind!==batch.kind||l.score!==r.mean||rated.length!==10&&!(rated.length===9&&r.scores10.humor===null&&(r.game==='wrong'||typeof r.humorNotApplicableReason==='string'&&r.humorNotApplicableReason.length>0)))throw Error('Audit-H constructor mismatch '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-H candidate changed '+r.id);
  for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-H scope changed '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-H exact linkage '+r.id);
  const row=exact(r.inventoryId,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-H selector mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,auditHDir+batch.accepted,i);
 }
 for(const r of gate.rows){if(r.decision==='pass')previousHHolds.delete(r.inventoryId);else previousHHolds.set(r.inventoryId,r);}
}
if(JSON.stringify([...previousHHolds.keys()])!==JSON.stringify(auditHLedger.heldFinalIDs))throw Error('Audit-H hold list mismatch');
for(const id of previousHHolds.keys()){if(auditHBy.has(id))throw Error('Audit-H held proposal integrated');}
const auditH=load(auditHDir+'audit-h-review.json'),sampleH=load(auditHDir+'audit-h-sample.json'),checkH=load(auditHDir+'audit-h-check.json'),summaryH=load(auditHDir+'audit-h-summary.json');
if(auditH.length!==150||sampleH.rows.length!==150||!checkH.ok||summaryH.ledgerSha256!==inputs[auditHDir+'audit-h-review.json']||summaryH.sampleSha256!==inputs[auditHDir+'audit-h-sample.json'])throw Error('Audit-H history linkage');
const priorHIds=new Set([...audited,...auditB,...auditC,...auditD,...auditE,...auditF,...auditG].map(r=>r.id)),sampleHBy=new Map(sampleH.rows.map(r=>[r.id,r]));
if(priorHIds.size!==870||new Set(auditH.map(r=>r.id)).size!==150)throw Error('Audit-H historical disjoint count');
for(const r of auditH){const sr=sampleHBy.get(r.id);if(priorHIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-H disjoint/sample mismatch '+r.id);}
const origH=checkLedgerV2(sampleH,auditH);if(!origH.ok)throw Error('Audit-H original evidence invalid '+JSON.stringify(origH.issues));
const beforeH={...inv,rows:inv.rows.map(r=>{const l=auditHBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentH=checkLedgerV2(beforeH,auditH.filter(r=>r.reviewContext.scope==='constructor'));if(!currentH.ok)throw Error('Audit-H original constructor mismatch '+JSON.stringify(currentH.issues));
for(const [i,r] of auditH.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-H current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-H row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditHDir+'audit-h-review.json',i);
}


// Ninth disjoint audit I: exact independently accepted local replacements only.
const auditIDir='docs/editorial-sources/iterations/v45-audit-i/';
const auditILedger=load(auditIDir+'ledger.json'),auditIBy=new Map(auditILedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditILedger.files)){load(auditIDir+file);if(inputs[auditIDir+file]!==hash)throw Error('Audit-I exact source mismatch '+file);}
if(auditIBy.size!==auditILedger.rows.length||auditILedger.beforeConstructor!==auditILedger.afterConstructor)throw Error('Audit-I exact counts');
const previousIHolds=new Map();
for(const batch of auditILedger.batches){
 const allCandidates=load(auditIDir+batch.candidate),gate=load(auditIDir+batch.gate),accepted=load(auditIDir+batch.accepted);
 const candidates=batch.kind==='singleton'?allCandidates.filter(r=>r.alternative==='a'):allCandidates;
 if(batch.kind==='singleton'&&(allCandidates.length!==3||new Set(allCandidates.map(r=>r.alternative)).size!==3||new Set(allCandidates.map(r=>r.inventoryId)).size!==1||gate.rows.length!==3||gate.rows.filter(r=>r.alternative!=='a').some(r=>r.decision!=='hold')||accepted.length!==1||accepted[0].alternative!=='a'))throw Error('Singleton exact mutually exclusive gate');
 const cBy=new Map(candidates.map(r=>[r.inventoryId,r])),gBy=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.inventoryId,r]));
 if(allCandidates.length!==batch.candidateCount||cBy.size!==candidates.length||gBy.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[auditIDir+batch.candidate])throw Error('Audit-I gate linkage '+batch.kind);
 if(!['i1','i2','i3'].includes(batch.kind)){for(const r of candidates){const old=previousIHolds.get(r.inventoryId);if(!old||old.beforeDigest!==r.beforeDigest||JSON.stringify(old.beforePayload)!==JSON.stringify(r.beforePayload))throw Error('Audit-I reround preimage '+r.id);}}
 for(const [i,r] of accepted.entries()){
  const c=cBy.get(r.inventoryId),g=gBy.get(r.inventoryId),l=auditIBy.get(r.inventoryId),scores=Object.values(r.scores10),rated=scores.filter(x=>x!==null);
  if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||rated.some(x=>!Number.isFinite(x)||x<8||x>10)||r.mean<8||Math.round(rated.reduce((a,b)=>a+b,0)/rated.length*100)/100!==r.mean)throw Error('Audit-I invalid verdict '+r.id);
  if(r.scope!=='constructor'){if(l)throw Error('Audit-I nonconstructor unexpectedly integrated');continue;}
  if(!l||l.kind!==batch.kind||l.score!==r.mean||rated.length!==10&&!(rated.length===9&&r.scores10.humor===null&&(r.game==='wrong'||typeof r.humorNotApplicableReason==='string'&&r.humorNotApplicableReason.length>0)))throw Error('Audit-I constructor mismatch '+r.id);
  for(const key of ['beforePayload','beforeDigest','afterPayload','afterPayloadDigest','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-I candidate changed '+r.id);
  for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-I scope changed '+r.id);
  if(digest(r.afterPayload)!==r.afterPayloadDigest||digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforeDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforeDigest)throw Error('Audit-I exact linkage '+r.id);
  const row=exact(r.inventoryId,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-I selector mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,auditIDir+batch.accepted,i);
 }
 for(const r of gate.rows){if(batch.kind==='singleton'&&r.alternative!=='a')continue;if(r.decision==='pass')previousIHolds.delete(r.inventoryId);else previousIHolds.set(r.inventoryId,r);}
}
if(JSON.stringify([...previousIHolds.keys()])!==JSON.stringify(auditILedger.heldFinalIDs))throw Error('Audit-I hold list mismatch');
for(const id of previousIHolds.keys()){if(auditIBy.has(id))throw Error('Audit-I held proposal integrated');}
const auditI=load(auditIDir+'audit-i-review.json'),sampleI=load(auditIDir+'audit-i-sample.json'),checkI=load(auditIDir+'audit-i-check.json'),summaryI=load(auditIDir+'audit-i-summary.json');
if(auditI.length!==150||sampleI.rows.length!==150||!checkI.ok||summaryI.ledgerSha256!==inputs[auditIDir+'audit-i-review.json']||summaryI.sampleSha256!==inputs[auditIDir+'audit-i-sample.json'])throw Error('Audit-I history linkage');
const priorIIds=new Set([...audited,...auditB,...auditC,...auditD,...auditE,...auditF,...auditG,...auditH].map(r=>r.id)),sampleIBy=new Map(sampleI.rows.map(r=>[r.id,r]));
if(priorIIds.size!==1020||new Set(auditI.map(r=>r.id)).size!==150)throw Error('Audit-I historical disjoint count');
for(const r of auditI){const sr=sampleIBy.get(r.id);if(priorIIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-I disjoint/sample mismatch '+r.id);}
const origI=checkLedgerV2(sampleI,auditI);if(!origI.ok)throw Error('Audit-I original evidence invalid '+JSON.stringify(origI.issues));
const beforeI={...inv,rows:inv.rows.map(r=>{const l=auditIBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentI=checkLedgerV2(beforeI,auditI.filter(r=>r.reviewContext.scope==='constructor'));if(!currentI.ok)throw Error('Audit-I original constructor mismatch '+JSON.stringify(currentI.issues));
for(const [i,r] of auditI.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-I current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-H row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditIDir+'audit-i-review.json',i);
}


// Eleventh disjoint audit K: exact independent constructor review. Held J excluded from runtime.
const auditKDir='docs/editorial-sources/iterations/v47-audit-k/';
const auditKLedger=load(auditKDir+'ledger.json'),auditKBy=new Map(auditKLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(auditKLedger.files)){load(auditKDir+file);if(inputs[auditKDir+file]!==hash)throw Error('Audit-K exact source mismatch '+file);}
const candidatesK=load(auditKDir+'candidate15.json').rows,gateK=load(auditKDir+'independent-gate15.json'),acceptedK=load(auditKDir+'accepted-only.json');
const cK=new Map(candidatesK.map(r=>[r.id,r])),gK=new Map(gateK.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(cK.size!==15||gK.size!==12||acceptedK.length!==12||auditKBy.size!==7||gateK.candidateSha256!==inputs[auditKDir+'candidate15.json'])throw Error('Audit-K exact counts/gate linkage');
for(const [i,r] of acceptedK.entries()){
 const c=cK.get(r.id),g=gK.get(r.id),l=auditKBy.get(r.id),scores=Object.values(r.scores10);
 if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||scores.some(x=>!Number.isFinite(x)||x<8||x>10)||r.mean<8||Math.round(scores.reduce((a,b)=>a+b,0)/scores.length*100)/100!==r.mean)throw Error('Audit-K invalid verdict '+r.id);
 if(r.scope!=='constructor'){if(l)throw Error('Audit-K nonconstructor unexpectedly integrated');continue;}
 if(!l||l.score!==r.mean)throw Error('Audit-K constructor mismatch '+r.id);
 for(const key of ['beforePayload','beforePromptDigest','afterPayload','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-K candidate changed '+r.id);
 for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-K scope changed '+r.id);
 if(digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest)throw Error('Audit-K exact linkage '+r.id);
 const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-K selector mismatch '+r.id);
 add(row,'pass',r.mean,[],r.independentReason,auditKDir+'accepted-only.json',i);
}
const minimumCK=load(auditKDir+'minimum-candidate5.json').rows,minimumGK=load(auditKDir+'minimum-independent-gate5.json'),minimumAK=load(auditKDir+'minimum-accepted-only.json');
const cmK=new Map(minimumCK.map(r=>[r.id,r])),gmK=new Map(minimumGK.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(cmK.size!==5||gmK.size!==4||minimumAK.length!==4||minimumGK.candidateSha256!==inputs[auditKDir+'minimum-candidate5.json'])throw Error('Audit-K second batch linkage');
for(const [i,r] of minimumAK.entries()){
 const c=cmK.get(r.id),g=gmK.get(r.id),l=auditKBy.get(r.id),scores=Object.values(r.scores10);
 if(!c||!g||JSON.stringify(g)!==JSON.stringify(r)||r.scope!=='constructor'||r.decision!=='pass'||r.hardFailures.length||scores.length!==10||scores.some(x=>!Number.isFinite(x)||x<8||x>10)||r.mean<8||Math.round(scores.reduce((a,b)=>a+b,0)/scores.length*100)/100!==r.mean||!l||l.score!==r.mean)throw Error('Audit-K invalid minimum verdict '+r.id);
 for(const key of ['beforePayload','beforePromptDigest','afterPayload','afterPromptDigest'])if(JSON.stringify(c[key])!==JSON.stringify(r[key]))throw Error('Audit-K minimum candidate changed '+r.id);
 for(const key of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[key])!==JSON.stringify(r.afterPayload[key]))throw Error('Audit-K minimum scope changed '+r.id);
 if(digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest)throw Error('Audit-K minimum exact linkage '+r.id);
 const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Audit-K minimum selector mismatch '+r.id);
 add(row,'pass',r.mean,[],r.independentReason,auditKDir+'minimum-accepted-only.json',i);
}
const originalK=load(auditKDir+'audit-k-review.json'),sampleK=load(auditKDir+'audit-k-sample150.json'),adaptK=load(auditKDir+'audit-k-protocol2-adapter.json'),summaryK=load(auditKDir+'audit-k-summary.json'),auditK=adaptK.rows,heldJIds=load(auditKDir+'prior-held-j-disjoint-ids.json');
if(originalK.length!==150||auditK.length!==150||sampleK.rows.length!==150||summaryK.ledgerSha256!==inputs[auditKDir+'audit-k-review.json']||summaryK.sampleSha256!==inputs[auditKDir+'audit-k-sample150.json']||adaptK.originalSHA256!==summaryK.ledgerSha256||heldJIds.rows.length!==150)throw Error('Audit-K history linkage');
const priorKIds=new Set([...audited,...auditB,...auditC,...auditD,...auditE,...auditF,...auditG,...auditH,...auditI,...heldJIds.rows].map(r=>r.id)),sampleKBy=new Map(sampleK.rows.map(r=>[r.id,r]));
if(priorKIds.size!==1320||new Set(auditK.map(r=>r.id)).size!==150)throw Error('Audit-K historical disjoint count');
for(const [i,r] of auditK.entries()){
 const o=originalK[i],sr=sampleKBy.get(r.id),adapt=structuredClone(o);adapt.hardFailures=adapt.hardFailures.map(x=>adaptK.hardFailureAliases[x]??x);adapt.readability.reason=adapt.reason;if(adapt.source)adapt.source.status=adaptK.statusAliases[adapt.source.status]??adapt.source.status;if(adapt.media)adapt.media.status=adaptK.statusAliases[adapt.media.status]??adapt.media.status;if(adapt.fact)adapt.fact.status=adaptK.statusAliases[adapt.fact.status]??adapt.fact.status;
 if(JSON.stringify(adapt)!==JSON.stringify(r)||priorKIds.has(r.id)||!sr||sr.promptDigest!==r.promptDigest||JSON.stringify(sr.payload)!==JSON.stringify(r.actualPayload)||sr.prompt!==r.actualPrompt)throw Error('Audit-K exact protocol adapter/sample mismatch '+r.id);
}
const validatedK=checkLedgerV2(sampleK,auditK);if(!validatedK.ok)throw Error('Audit-K evidence invalid '+JSON.stringify(validatedK.issues));
const beforeK={...inv,rows:inv.rows.map(r=>{const l=auditKBy.get(r.id);return l?{...r,prompt:l.before.prompt,payload:l.before,promptDigest:l.priorDigest}:r;})};
const currentK=checkLedgerV2(beforeK,auditK.filter(r=>r.reviewContext.scope==='constructor'));if(!currentK.ok)throw Error('Audit-K original constructor mismatch '+JSON.stringify(currentK.issues));
for(const [i,r] of auditK.entries()){
 const row=exact(r.id,r.promptDigest,r.reviewContext);if(!row)continue;
 if(JSON.stringify(r.actualPayload)!==JSON.stringify(row.payload)||r.actualPrompt!==row.prompt)throw Error('Audit-K current payload mismatch '+r.id);
 const v=checkReviewV2(row,r);if(v.issues.length)throw Error('Invalid audit-K row '+r.id);
 add(row,r.decision,v.mean,r.hardFailures,r.reason,auditKDir+'audit-k-protocol2-adapter.json',i);
}


// V48 independently accepted NEW strict single-topic (plus compulsory adult umbrella) cards.
const growth48Dir='docs/editorial-sources/iterations/v48-original-growth/';
const growth48Ledger=load(growth48Dir+'ledger.json'),growth48By=new Map(growth48Ledger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(growth48Ledger.files)){load(growth48Dir+file);if(inputs[growth48Dir+file]!==hash)throw Error('Growth48 exact source mismatch '+file);}
const growth48Seen=new Set(),growth48All=new Map();
for(const batch of growth48Ledger.batches){
 const raw=load(growth48Dir+batch.candidate),candidates=Array.isArray(raw)?raw:raw.rows,gate=load(growth48Dir+batch.gate),accepted=load(growth48Dir+batch.accepted),cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[growth48Dir+batch.candidate])throw Error('Growth48 gate linkage '+batch.batch);
 for(const c of candidates){if(digest(c.payloadProposal)!==c.payloadProposalDigest)throw Error('Growth48 author digest '+c.id);const r=gate.rows.find(x=>x.id===c.id);if(!r||r.payloadProposalDigest!==c.payloadProposalDigest||JSON.stringify(r.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Growth48 gate exact preimage '+c.id);const earlier=growth48All.get(c.id)??[];if(c.priorHold&&!earlier.some(x=>x.decision!=='pass'&&x.payloadProposalDigest===c.priorHold.candidatePayloadDigest))throw Error('Growth48 missing prior held preimage '+c.id);if(c.priorReroundHold&&!earlier.some(x=>x.decision!=='pass'&&x.payloadProposalDigest===c.priorReroundHold.candidatePayloadDigest))throw Error('Growth48 missing prior reround preimage '+c.id);if(c.priorHeldPayloadDigest&&(digest(c.priorHeldPayload)!==c.priorHeldPayloadDigest||!earlier.some(x=>x.decision!=='pass'&&x.payloadProposalDigest===c.priorHeldPayloadDigest)))throw Error('Growth48 missing prior held preimage '+c.id);growth48All.set(c.id,earlier.concat(r));}
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=growth48By.get(r.id);
  if(!c||!g||!l||growth48Seen.has(r.id)||JSON.stringify(g)!==JSON.stringify(r)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.topics.includes('adult')!==r.adult||r.decision!=='pass'||r.hardFailures.length||r.mean<8||l.score!==r.mean||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==r.payloadProposalDigest)throw Error('Growth48 independent gate mismatch '+r.id);
  const values=Object.values(r.scores10).filter(x=>x!==null);if(Object.keys(r.scores10).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-r.mean)>.006)throw Error('Growth48 invalid score '+r.id);
  const {quality,...draft}=l.after,s=r.scores10,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5)));
  const expected={interest:half((s.mechanicFit+s.replayDesire)/4),originality:half(s.originality/2),emotionalReaction:half(s.emotionalReaction/2),relevance:half((s.categoryFit+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(digest(r.payloadProposal)!==r.payloadProposalDigest||JSON.stringify(draft)!==JSON.stringify(r.payloadProposal)||JSON.stringify(c.payloadProposal)!==JSON.stringify(r.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Growth48 payload mismatch '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('Growth48 runtime mismatch '+r.id);
  add(row,'pass',r.mean,[],r.independentReason,growth48Dir+batch.accepted,i);growth48Seen.add(r.id);
 }
}
if(growth48Seen.size!==growth48By.size||growth48Ledger.afterConstructor-growth48Ledger.beforeConstructor!==growth48Seen.size)throw Error('Growth48 exact count');
for(const [id,versions] of growth48All)if(!growth48Seen.has(id)&&by.has(id))throw Error('Growth48 held id integrated '+id);


// Exact independently accepted repair subset only. Original J/L audit files are retained as evidence, not applied as runtime weighting.
const jlDir='docs/editorial-sources/iterations/v49-jl-accepted-only/';
const jlLedger=load(jlDir+'ledger.json'),jlBy=new Map(jlLedger.rows.map(r=>[r.id,r])),jlSeen=new Set();
for(const [file,hash] of Object.entries(jlLedger.files)){load(jlDir+file);if(inputs[jlDir+file]!==hash)throw Error('JL source hash '+file);}
if(jlBy.size!==20||jlLedger.beforeConstructor!==jlLedger.afterConstructor)throw Error('JL exact repair scope');
for(const batch of jlLedger.batches){
 const raw=load(jlDir+batch.candidate),gate=load(jlDir+batch.gate),ar=load(jlDir+batch.accepted),candidates=Array.isArray(raw)?raw:raw.rows,accepted=Array.isArray(ar)?ar:ar.rows;
 if(candidates.length!==batch.candidateCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[jlDir+batch.candidate]||(!Array.isArray(ar)&&(ar.candidateSHA256!==inputs[jlDir+batch.candidate]||ar.gateSHA256!==inputs[jlDir+batch.gate])))throw Error('JL exact batch linkage');
 for(const [i,r] of accepted.entries()){
  const l=jlBy.get(r.id),g=gate.rows.find(x=>x.id===r.id),c=candidates.find(x=>x.id===r.id);
  if(!g||!c||g.decision!=='pass'||g.hardFailures.length||Object.values(g.scores10).length!==10||Object.values(g.scores10).some(x=>!Number.isFinite(x)||x<8||x>10))throw Error('JL invalid independent outcome');
  if(g.exactCandidate){if(JSON.stringify(g.exactCandidate)!==JSON.stringify(r)||JSON.stringify(c)!==JSON.stringify(r))throw Error('JL exact candidate');}
  else {if(JSON.stringify(g)!==JSON.stringify(r))throw Error('JL exact accepted');for(const k of ['beforePayload','beforePromptDigest','afterPayload','afterPromptDigest'])if(JSON.stringify(c[k])!==JSON.stringify(r[k]))throw Error('JL author payload');}
  if(r.scope!=='constructor'){if(l)throw Error('JL nonconstructor');continue;}
  if(!l){if(r.id!=='constructor:b19-ne-023'||!jlLedger.deferred.some(x=>x.id===r.id&&x.candidateDigest===r.afterPromptDigest))throw Error('JL omitted accepted row');continue;}
  if(jlSeen.has(r.id)||l.batch!==batch.gate||l.acceptedIndex!==i||l.scope!==batch.scope||l.score!==(g.mean??g.mean10)||l.score<8||Math.round(Object.values(g.scores10).reduce((a,b)=>a+b,0)/10*100)/100!==l.score)throw Error('JL linkage '+r.id);
  for(const k of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[k])!==JSON.stringify(r.afterPayload[k]))throw Error('JL scope changed');
  if(digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest)throw Error('JL exact digest');
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after))throw Error('JL actual runtime');
  if(records.has(r.id))throw Error('JL pre-existing runtime weighted row');
  add(row,'pass',l.score,[],g.independentReason??g.reason,jlDir+batch.gate,gate.rows.indexOf(g));jlSeen.add(r.id);
 }
}
if(jlSeen.size!==jlBy.size)throw Error('JL missing exact approved repairs');
for(const r of jlLedger.deferred)if(jlSeen.has(r.id))throw Error('JL deferred row mistakenly weighted');

// V51 original growth A: exact independent approvals only, with prior held rerounds and untouched stable historical cards.
const growth51Dir='docs/editorial-sources/iterations/v51-original-growth-a/';
const growth51Ledger=load(growth51Dir+'ledger.json'),growth51By=new Map(growth51Ledger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(growth51Ledger.files)){load(growth51Dir+file);if(inputs[growth51Dir+file]!==hash)throw Error('Growth51 exact source mismatch '+file);}
const growth51Seen=new Set(),growth51History=new Map();
for(const batch of growth51Ledger.batches){
 const raw=load(growth51Dir+batch.candidate),gate=load(growth51Dir+batch.gate),ar=load(growth51Dir+batch.accepted),candidates=Array.isArray(raw)?raw:raw.rows,accepted=Array.isArray(ar)?ar:ar.rows,cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gate.rows.length!==batch.gateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[growth51Dir+batch.candidate]||(!Array.isArray(ar)&&(ar.candidateSHA256!==inputs[growth51Dir+batch.candidate]||ar.gateSHA256!==inputs[growth51Dir+batch.gate])))throw Error('Growth51 gate linkage '+batch.batch);
 for(const g of gate.rows){
  const c=cb.get(g.id);if(!c||digest(c.payloadProposal)!==c.payloadProposalDigest||g.payloadProposalDigest!==c.payloadProposalDigest||digest([c.prompt,c.payloadProposal,null,null])!==c.prospectivePromptDigest)throw Error('Growth51 author digest '+g.id);
  if(g.exactCandidate){if(JSON.stringify(g.exactCandidate)!==JSON.stringify(c))throw Error('Growth51 exact first candidate '+g.id);}
  else if(JSON.stringify(g.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Growth51 candidate payload '+g.id);
  const old=growth51History.get(g.id);
  if(old){if(old.decision==='pass'||batch.batch!=='reround'||c.priorHeldProposalDigest!==old.payloadProposalDigest)throw Error('Growth51 invalid reround '+g.id);}
  else if(batch.batch==='reround')throw Error('Growth51 missing prior held '+g.id);
  growth51History.set(g.id,g);
 }
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=growth51By.get(r.id);
  if(!c||!g||!l||growth51Seen.has(r.id)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.topics.includes('adult')!==r.adult||g.hardFailures.length||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==c.payloadProposalDigest)throw Error('Growth51 exact linkage '+r.id);
  if(g.exactCandidate){if(JSON.stringify(r)!==JSON.stringify(g.exactCandidate))throw Error('Growth51 exact first accepted '+r.id);}
  else if(JSON.stringify(g)!==JSON.stringify(r))throw Error('Growth51 exact accepted '+r.id);
  const s=g.scores10,values=Object.values(s).filter(x=>x!==null),mean=g.mean??g.mean10;
  if(Object.keys(s).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-mean)>.006||l.score!==mean||mean<8)throw Error('Growth51 invalid score '+r.id);
  const {quality,...draft}=l.after,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5))),get=(a,b)=>s[a]??s[b];
  const expected={interest:half((get('mechanicFit','mechanic')+get('replayDesire','replay'))/4),originality:half(s.originality/2),emotionalReaction:half(get('emotionalReaction','reaction')/2),relevance:half((get('categoryFit','category')+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(JSON.stringify(draft)!==JSON.stringify(c.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Growth51 runtime payload '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('Growth51 actual runtime mismatch '+r.id);
  add(row,'pass',mean,[],g.independentReason??g.reason,growth51Dir+batch.gate,gate.rows.indexOf(g));growth51Seen.add(r.id);
 }
}
if(growth51Seen.size!==growth51By.size||growth51Ledger.afterConstructor-growth51Ledger.beforeConstructor!==growth51Seen.size||growth51History.size!==48)throw Error('Growth51 exact count');
for(const [id,g] of growth51History)if(!growth51Seen.has(id)&&(by.has(id)||growth51Ledger.held[id]!==g.payloadProposalDigest))throw Error('Growth51 held id integrated '+id);

// V51 original growth B: exact independent approvals only, with prior held rerounds and untouched stable historical cards.
const growth51BDir='docs/editorial-sources/iterations/v51-original-growth-b/';
const growth51BLedger=load(growth51BDir+'ledger.json'),growth51BBy=new Map(growth51BLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(growth51BLedger.files)){load(growth51BDir+file);if(inputs[growth51BDir+file]!==hash)throw Error('Growth51B exact source mismatch '+file);}
const growth51BSeen=new Set(),growth51BHistory=new Map();
for(const batch of growth51BLedger.batches){
 const raw=load(growth51BDir+batch.candidate),gate=load(growth51BDir+batch.gate),ar=load(growth51BDir+batch.accepted),candidates=Array.isArray(raw)?raw:raw.rows,accepted=Array.isArray(ar)?ar:ar.rows,cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gate.rows.length!==batch.gateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[growth51BDir+batch.candidate]||(!Array.isArray(ar)&&(ar.candidateSHA256!==inputs[growth51BDir+batch.candidate]||ar.gateSHA256!==inputs[growth51BDir+batch.gate])))throw Error('Growth51B gate linkage '+batch.batch);
 for(const g of gate.rows){
  const c=cb.get(g.id);if(!c||digest(c.payloadProposal)!==c.payloadProposalDigest||g.payloadProposalDigest!==c.payloadProposalDigest||digest([c.prompt,c.payloadProposal,null,null])!==c.prospectivePromptDigest)throw Error('Growth51B author digest '+g.id);
  if(g.exactCandidate){if(JSON.stringify(g.exactCandidate)!==JSON.stringify(c))throw Error('Growth51B exact first candidate '+g.id);}
  else if(JSON.stringify(g.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Growth51B candidate payload '+g.id);
  const old=growth51BHistory.get(g.id);
  if(old){if(old.decision==='pass'||batch.batch!=='reround'||c.priorHold.candidatePayloadDigest!==old.payloadProposalDigest)throw Error('Growth51B invalid reround '+g.id);}
  else if(batch.batch==='reround')throw Error('Growth51B missing prior held '+g.id);
  growth51BHistory.set(g.id,g);
 }
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=growth51BBy.get(r.id);
  if(!c||!g||!l||growth51BSeen.has(r.id)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.topics.includes('adult')!==r.adult||g.hardFailures.length||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==c.payloadProposalDigest)throw Error('Growth51B exact linkage '+r.id);
  if(g.exactCandidate){if(JSON.stringify(r)!==JSON.stringify(g.exactCandidate))throw Error('Growth51B exact first accepted '+r.id);}
  else if(JSON.stringify(g)!==JSON.stringify(r))throw Error('Growth51B exact accepted '+r.id);
  const s=g.scores10,values=Object.values(s).filter(x=>x!==null),mean=g.mean??g.mean10;
  if(Object.keys(s).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-mean)>.006||l.score!==mean||mean<8)throw Error('Growth51B invalid score '+r.id);
  const {quality,...draft}=l.after,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5))),get=(a,b)=>s[a]??s[b];
  const expected={interest:half((get('mechanicFit','mechanic')+get('replayDesire','replay'))/4),originality:half(s.originality/2),emotionalReaction:half(get('emotionalReaction','reaction')/2),relevance:half((get('categoryFit','category')+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(JSON.stringify(draft)!==JSON.stringify(c.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Growth51B runtime payload '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('Growth51B actual runtime mismatch '+r.id);
  add(row,'pass',mean,[],g.independentReason??g.reason,growth51BDir+batch.gate,gate.rows.indexOf(g));growth51BSeen.add(r.id);
 }
}
if(growth51BSeen.size!==growth51BBy.size||growth51BLedger.afterConstructor-growth51BLedger.beforeConstructor!==growth51BSeen.size||growth51BHistory.size!==48)throw Error('Growth51B exact count');
for(const [id,g] of growth51BHistory)if(!growth51BSeen.has(id)&&(by.has(id)||growth51BLedger.held[id]!==g.payloadProposalDigest))throw Error('Growth51B held id integrated '+id);

// Exact independently accepted M repairs only; original M audit is archived, not applied as broad weighting.
const m51Dir='docs/editorial-sources/iterations/v51-m-accepted-only/';
const m51Ledger=load(m51Dir+'ledger.json'),m51By=new Map(m51Ledger.rows.map(r=>[r.id,r])),m51Seen=new Set();
for(const [file,hash] of Object.entries(m51Ledger.files)){load(m51Dir+file);if(inputs[m51Dir+file]!==hash)throw Error('M51 source hash '+file);}
// Original independent gate digests are immutable; public audit copy differs only by three repository-relative media filenames.
const m51Sanitation=m51Ledger.auditReviewSanitation,m51PublicAudit=load(m51Dir+'audit-m-review.json');
if(!m51Sanitation||m51Sanitation.sanitizedAuditSHA256!==inputs[m51Dir+'audit-m-review.json']||m51Sanitation.originalAuditSHA256===m51Sanitation.sanitizedAuditSHA256||m51Sanitation.fields.length!==3||m51PublicAudit.length!==150)throw Error('M51 public audit sanitation linkage');
for(const f of m51Sanitation.fields)if(f.field!=='media.ffprobe.format.filename'||!f.repositoryRelative.startsWith('frontend-next/public/svoyak/media/v16/')||m51PublicAudit[f.index]?.media?.ffprobe?.format?.filename!==f.repositoryRelative)throw Error('M51 public audit sanitation field');
if(m51By.size!==11||m51Ledger.beforeConstructor!==m51Ledger.afterConstructor)throw Error('M51 exact repair scope');
let m51PriorGate;
for(const batch of m51Ledger.batches){
 const raw=load(m51Dir+batch.candidate),gate=load(m51Dir+batch.gate),ar=load(m51Dir+batch.accepted),candidates=Array.isArray(raw)?raw:raw.rows,accepted=ar.rows;
 if(candidates.length!==batch.candidateCount||accepted.length!==batch.acceptedCount||gate.candidateSHA256!==inputs[m51Dir+batch.candidate]||ar.candidateSHA256!==inputs[m51Dir+batch.candidate]||ar.gateSHA256!==inputs[m51Dir+batch.gate])throw Error('M51 exact batch linkage');
 if(gate.auditMSHA256!==m51Sanitation.originalAuditSHA256)throw Error('M51 original independent audit linkage');
 if(batch.batch==='reround'&&gate.priorGateSHA256!==m51PriorGate)throw Error('M51 prior gate linkage');
 for(const [i,r] of accepted.entries()){
  const l=m51By.get(r.id),g=gate.rows.find(x=>x.id===r.id),c=candidates.find(x=>x.id===r.id);
  if(!g||!c||g.decision!=='pass'||g.hardFailures.length||Object.values(g.scores10).length!==10||Object.values(g.scores10).filter(x=>x!==null).some(x=>!Number.isFinite(x)||x<8||x>10)||JSON.stringify(g.exactCandidate)!==JSON.stringify(r)||JSON.stringify(c)!==JSON.stringify(r))throw Error('M51 invalid independent outcome');
  if(r.scope!=='constructor'){if(l||!m51Ledger.nonConstructorAcceptedExcluded.includes(r.id))throw Error('M51 nonconstructor');continue;}
  if(Object.values(g.scores10).some(x=>x===null)||!l||m51Seen.has(r.id)||l.batch!==batch.gate||l.acceptedIndex!==i||l.score!==g.mean10||l.score<8||Math.round(Object.values(g.scores10).reduce((a,b)=>a+b,0)/10*100)/100!==l.score)throw Error('M51 linkage '+r.id);
  for(const k of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[k])!==JSON.stringify(r.afterPayload[k]))throw Error('M51 scope changed');
  if(digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest)throw Error('M51 exact digest');
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('M51 actual runtime or preweighted row');
  add(row,'pass',l.score,[],g.reason,m51Dir+batch.gate,gate.rows.indexOf(g));m51Seen.add(r.id);
 }
 m51PriorGate=inputs[m51Dir+batch.gate];
}
if(m51Seen.size!==m51By.size)throw Error('M51 missing exact approved repairs');
for(const r of m51Ledger.deferred)if(m51Seen.has(r.id))throw Error('M51 deferred row mistakenly weighted');

// V53 original growth C: exact independent approvals only, with prior held rerounds and untouched stable historical cards.
const growth53CDir='docs/editorial-sources/iterations/v53-original-growth-c/';
const growth53CLedger=load(growth53CDir+'ledger.json'),growth53CBy=new Map(growth53CLedger.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(growth53CLedger.files)){load(growth53CDir+file);if(inputs[growth53CDir+file]!==hash)throw Error('Growth53C exact source mismatch '+file);}
const growth53CSeen=new Set(),growth53CHistory=new Map();
 const growth53CFirst=load(growth53CDir+'independent-gate-first.json'),growth53CReround=load(growth53CDir+'independent-gate-reround.json');
 if(growth53CFirst.authorHeldSha256!==inputs[growth53CDir+'author-held-first.json']||growth53CReround.priorCandidateSha256!==inputs[growth53CDir+'candidate-first.json']||growth53CReround.priorGateSha256!==inputs[growth53CDir+'independent-gate-first.json']||growth53CReround.priorAcceptedSha256!==inputs[growth53CDir+'accepted-first.json']||growth53CFirst.currentInventorySha256!==growth53CReround.currentInventorySha256)throw Error('Growth53C independent prior gate linkage');

for(const batch of growth53CLedger.batches){
 const raw=load(growth53CDir+batch.candidate),gate=load(growth53CDir+batch.gate),ar=load(growth53CDir+batch.accepted),candidates=Array.isArray(raw)?raw:raw.rows,accepted=Array.isArray(ar)?ar:ar.rows,cb=new Map(candidates.map(r=>[r.id,r])),gb=new Map(gate.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
 if(cb.size!==batch.candidateCount||gate.rows.length!==batch.gateCount||gb.size!==batch.acceptedCount||accepted.length!==batch.acceptedCount||(gate.candidateSha256??gate.candidateSHA256)!==inputs[growth53CDir+batch.candidate]||(!Array.isArray(ar)&&(ar.candidateSHA256!==inputs[growth53CDir+batch.candidate]||ar.gateSHA256!==inputs[growth53CDir+batch.gate])))throw Error('Growth53C gate linkage '+batch.batch);
 for(const g of gate.rows){
  const c=cb.get(g.id);if(!c||digest(c.payloadProposal)!==c.payloadProposalDigest||g.payloadProposalDigest!==c.payloadProposalDigest||digest([c.prompt,c.payloadProposal,null,null])!==c.prospectivePromptDigest)throw Error('Growth53C author digest '+g.id);
  if(g.exactCandidate){if(JSON.stringify(g.exactCandidate)!==JSON.stringify(c))throw Error('Growth53C exact first candidate '+g.id);}
  else if(JSON.stringify(g.payloadProposal)!==JSON.stringify(c.payloadProposal))throw Error('Growth53C candidate payload '+g.id);
  const old=growth53CHistory.get(g.id);
  if(old){if(old.decision==='pass'||batch.batch!=='reround'||c.priorHeld.payloadProposalDigest!==old.payloadProposalDigest||JSON.stringify(c.priorHeld.payloadProposal)!==JSON.stringify(old.payloadProposal))throw Error('Growth53C invalid reround '+g.id);}
  else if(batch.batch==='reround')throw Error('Growth53C missing prior held '+g.id);
  growth53CHistory.set(g.id,g);
 }
 for(const [i,r] of accepted.entries()){
  const c=cb.get(r.id),g=gb.get(r.id),l=growth53CBy.get(r.id);
  if(!c||!g||!l||growth53CSeen.has(r.id)||r.scope!=='constructor'||r.topics.length!==(r.adult?2:1)||r.topics.includes('adult')!==r.adult||g.hardFailures.length||l.batch!==batch.batch||l.acceptedIndex!==i||l.proposalDigest!==c.payloadProposalDigest)throw Error('Growth53C exact linkage '+r.id);
  if(g.exactCandidate){if(JSON.stringify(r)!==JSON.stringify(g.exactCandidate))throw Error('Growth53C exact first accepted '+r.id);}
  else if(JSON.stringify(g)!==JSON.stringify(r))throw Error('Growth53C exact accepted '+r.id);
  const s=g.scores10,values=Object.values(s).filter(x=>x!==null),mean=g.mean??g.mean10;
  if(Object.keys(s).length!==10||values.some(x=>!Number.isFinite(x)||x<8||x>10)||Math.abs(values.reduce((a,b)=>a+b,0)/values.length-mean)>.006||l.score!==mean||mean<8)throw Error('Growth53C invalid score '+r.id);
  const {quality,...draft}=l.after,half=n=>Math.min(5,Math.max(1,Math.floor(n+.5))),get=(a,b)=>s[a]??s[b];
  const expected={interest:half((get('mechanicFit','mechanic')+get('replayDesire','replay'))/4),originality:half(s.originality/2),emotionalReaction:half(get('emotionalReaction','reaction')/2),relevance:half((get('categoryFit','category')+s.relevance)/4),naturalness:half(s.naturalness/2)};
  if(JSON.stringify(draft)!==JSON.stringify(c.payloadProposal)||JSON.stringify(quality)!==JSON.stringify(expected)||digest([l.after.prompt,l.after,null,null])!==l.runtimeDigest)throw Error('Growth53C runtime payload '+r.id);
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('Growth53C actual runtime mismatch '+r.id);
  add(row,'pass',mean,[],g.independentReason??g.reason,growth53CDir+batch.gate,gate.rows.indexOf(g));growth53CSeen.add(r.id);
 }
}
if(growth53CSeen.size!==growth53CBy.size||growth53CLedger.afterConstructor-growth53CLedger.beforeConstructor!==growth53CSeen.size||growth53CHistory.size!==30)throw Error('Growth53C exact count');
for(const [id,g] of growth53CHistory)if(!growth53CSeen.has(id)&&(by.has(id)||growth53CLedger.held[id]!==g.payloadProposalDigest))throw Error('Growth53C held id integrated '+id);

// Exact independently accepted N repairs only; original N audit is archived, not applied as broad weighting.
const n53Dir='docs/editorial-sources/iterations/v53-n-accepted-only/';
const n53Ledger=load(n53Dir+'ledger.json'),n53By=new Map(n53Ledger.rows.map(r=>[r.id,r])),n53Seen=new Set();
for(const [file,hash] of Object.entries(n53Ledger.files)){load(n53Dir+file);if(inputs[n53Dir+file]!==hash)throw Error('N53 source hash '+file);}
if(n53By.size!==21||n53Ledger.beforeConstructor!==n53Ledger.afterConstructor)throw Error('N53 exact repair scope');
let n53PriorGate;
for(const batch of n53Ledger.batches){
 const raw=load(n53Dir+batch.candidate),gate=load(n53Dir+batch.gate),ar=load(n53Dir+batch.accepted),candidates=Array.isArray(raw)?raw:raw.rows,accepted=ar.rows;
 if(candidates.length!==batch.candidateCount||accepted.length!==batch.acceptedCount||gate.candidateSHA256!==inputs[n53Dir+batch.candidate]||ar.candidateSHA256!==inputs[n53Dir+batch.candidate]||ar.gateSHA256!==inputs[n53Dir+batch.gate])throw Error('N53 exact batch linkage');
 if(batch.batch==='reround'&&gate.priorGateSHA256!==n53PriorGate)throw Error('N53 prior gate linkage');
 for(const [i,r] of accepted.entries()){
  const l=n53By.get(r.id),g=gate.rows.find(x=>x.id===r.id),c=candidates.find(x=>x.id===r.id);
  if(!g||!c||g.decision!=='pass'||g.hardFailures.length||Object.values(g.scores10).length!==10||Object.values(g.scores10).filter(x=>x!==null).some(x=>!Number.isFinite(x)||x<8||x>10)||JSON.stringify(g.exactCandidate)!==JSON.stringify(r)||JSON.stringify(c)!==JSON.stringify(r))throw Error('N53 invalid independent outcome');
  if(r.scope!=='constructor'){const o=n53Ledger.ordinaryRows.find(x=>x.id===r.id);if(l||!o||r.scope!=='ordinary'||r.game!=='lie'||JSON.stringify(o.beforePayload)!==JSON.stringify(r.beforePayload)||JSON.stringify(o.afterPayload)!==JSON.stringify(r.afterPayload)||o.priorDigest!==r.beforePromptDigest||o.runtimeDigest!==r.afterPromptDigest)throw Error('N53 nonconstructor');continue;}
  const rated=Object.values(g.scores10).filter(x=>x!==null);if(Object.entries(g.scores10).some(([k,x])=>x===null&&k!=='humor')||(rated.length===9&&!(g.scores10.humor===null&&typeof g.reason==='string'&&g.reason.length>40))||!l||n53Seen.has(r.id)||l.batch!==batch.gate||l.acceptedIndex!==i||l.score!==g.mean10||l.score<8||Math.abs(rated.reduce((a,b)=>a+b,0)/rated.length-l.score)>1e-10)throw Error('N53 linkage '+r.id);
  for(const k of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[k])!==JSON.stringify(r.afterPayload[k]))throw Error('N53 scope changed');
  if(digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest)throw Error('N53 exact digest');
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('N53 actual runtime or preweighted row');
  add(row,'pass',l.score,[],g.reason,n53Dir+batch.gate,gate.rows.indexOf(g));n53Seen.add(r.id);
 }
 n53PriorGate=inputs[n53Dir+batch.gate];
}
if(n53Seen.size!==n53By.size)throw Error('N53 missing exact approved repairs');
for(const r of n53Ledger.deferred)if(n53Seen.has(r.id))throw Error('N53 deferred row mistakenly weighted');

// V55 independent O exact accepted repairs, no blanket audit/quarantine.
const o53Dir='docs/editorial-sources/iterations/v53-o-accepted-only/';
const o53Ledger=load(o53Dir+'ledger.json'),o53By=new Map(o53Ledger.rows.map(r=>[r.id,r])),o53Seen=new Set();
for(const [file,hash] of Object.entries(o53Ledger.files)){load(o53Dir+file);if(inputs[o53Dir+file]!==hash)throw Error('O53 exact source hash '+file);}
if(o53By.size!==18||o53Ledger.beforeConstructor!==o53Ledger.afterConstructor||o53Ledger.ordinaryRows.length!==4||o53Ledger.futureQuizRows.length!==1)throw Error('O53 scope');
let o53FirstGate;
for(const batch of o53Ledger.batches){
 const prefix=o53Dir+batch.batch+'-',raw=load(prefix+'candidate.json'),gate=load(prefix+'gate.json'),ar=load(prefix+'accepted.json'),held=load(prefix+'held.json');
 const candidates=raw.rows,accepted=ar.rows;
 if(gate.candidateSHA256!==inputs[prefix+'candidate.json']||ar.candidateSHA256!==inputs[prefix+'candidate.json']||candidates.length!==batch.candidateCount||accepted.length!==batch.acceptedCount||gate.rows.filter(r=>r.decision==='pass').length!==accepted.length)throw Error('O53 gate linkage');
 if(batch.batch==='first')o53FirstGate=gate;
 if(batch.batch==='reround'&&(gate.priorOAcceptedSHA256!==inputs[o53Dir+'first-accepted.json']||gate.priorOHeldSHA256!==inputs[o53Dir+'first-held.json']))throw Error('O53 prior gate linkage');
 for(const [i,r] of accepted.entries()){
  const g=gate.rows.find(x=>x.id===r.id),c=candidates.find(x=>x.id===r.id);
  if(!g||!c||JSON.stringify(g)!==JSON.stringify(r)||g.decision!=='pass'||g.hardFailures.length||Object.keys(g.scores10).length!==10||Object.values(g.scores10).filter(x=>x!==null).some(x=>!Number.isFinite(x)||x<8||x>10))throw Error('O53 independent decision');
  for(const k of ['id','beforePayload','afterPayload','beforePromptDigest','afterPromptDigest'])if(JSON.stringify(c[k])!==JSON.stringify(r[k]))throw Error('O53 author exact payload');
  if(batch.batch==='reround'){const h=o53FirstGate?.rows.find(x=>x.id===r.id);if(!h||h.decision==='pass'||h.afterPromptDigest!==r.priorHeld.afterPromptDigest||JSON.stringify(h.afterPayload)!==JSON.stringify(r.priorHeld.afterPayload)||h.beforePromptDigest!==r.beforePromptDigest)throw Error('O53 exact prior held reround linkage');}
  if(digest([r.beforePrompt,r.beforePayload,r.beforeMedia,r.beforeSource])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,r.afterMedia,r.afterSource])!==r.afterPromptDigest)throw Error('O53 exact digest');
  if(r.scope!=='constructor'){const l=[...o53Ledger.ordinaryRows,...o53Ledger.futureQuizRows].find(x=>x.id===r.id);if(!l||l.runtimeDigest!==r.afterPromptDigest||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.batch!==batch.batch)throw Error('O53 non-constructor linkage');continue;}
  const l=o53By.get(r.id),rated=Object.values(g.scores10);
  if(!l||o53Seen.has(r.id)||l.batch!==batch.batch||l.acceptedIndex!==i||Object.entries(g.scores10).some(([k,x])=>x===null&&(k!=='humor'||!g.humorNotApplicableReason))||Math.abs(rated.filter(x=>x!==null).reduce((a,b)=>a+b,0)/rated.filter(x=>x!==null).length-g.mean)>.006||l.score!==g.mean)throw Error('O53 score linkage');
  for(const k of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[k])!==JSON.stringify(r.afterPayload[k]))throw Error('O53 scope changed');
  if(l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload))throw Error('O53 ledger payload');
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('O53 actual runtime mismatch');
  add(row,'pass',l.score,[],g.independentReason,prefix+'gate.json',gate.rows.indexOf(g));o53Seen.add(r.id);
 }
}
if(o53Seen.size!==18)throw Error('O53 missing exact approved repairs');

// Exact independently accepted P repairs, original audit remains unweighted.
const p55Dir='docs/editorial-sources/iterations/v55-p-local/';
const p55Ledger=load(p55Dir+'ledger.json'),p55By=new Map(p55Ledger.rows.map(r=>[r.id,r])),p55Seen=new Set();
for(const [file,hash] of Object.entries(p55Ledger.files)){load(p55Dir+file);if(inputs[p55Dir+file]!==hash)throw Error('P55 source hash '+file);}
if(p55By.size!==13||p55Ledger.beforeConstructor!==p55Ledger.afterConstructor)throw Error('P55 exact repair scope');
for(const batch of p55Ledger.batches){
 const raw=load(p55Dir+batch.candidate),gate=load(p55Dir+batch.gate),ar=load(p55Dir+batch.accepted);
 if(raw.rows.length!==batch.candidateCount||ar.rows.length!==batch.acceptedCount||gate.candidateSHA256!==inputs[p55Dir+batch.candidate]||ar.candidateSHA256!==inputs[p55Dir+batch.candidate])throw Error('P55 batch linkage');
 for(const [i,r] of ar.rows.entries()){
  const l=p55By.get(r.id),g=gate.rows.find(x=>x.id===r.id),c=raw.rows.find(x=>x.id===r.id);
  if(!g||!c||g.decision!=='pass'||g.hardFailures.length||Object.values(g.scores10).length!==10||Object.values(g.scores10).filter(x=>x!==null).some(x=>!Number.isFinite(x)||x<8||x>10)||JSON.stringify(g)!==JSON.stringify(r)||Object.keys(c).some(k=>JSON.stringify(c[k])!==JSON.stringify(r[k])))throw Error('P55 invalid independent outcome');
  if(r.scope!=='constructor'){if(l||!p55Ledger.ordinaryRows.some(x=>x.id===r.id)&&!p55Ledger.externalApprovedIDs.includes(r.id))throw Error('P55 nonconstructor');continue;}
  if(!l||p55Seen.has(r.id)||l.batch!==batch.gate||l.acceptedIndex!==i||l.score!==g.mean||l.score<8)throw Error('P55 linkage '+r.id);
  for(const k of ['id','game','topics','intensity','adult'])if(JSON.stringify(r.beforePayload[k])!==JSON.stringify(r.afterPayload[k]))throw Error('P55 scope changed');
  if(digest([r.beforePrompt,r.beforePayload,null,null])!==r.beforePromptDigest||digest([r.afterPrompt,r.afterPayload,null,null])!==r.afterPromptDigest||JSON.stringify(l.before)!==JSON.stringify(r.beforePayload)||JSON.stringify(l.after)!==JSON.stringify(r.afterPayload)||l.runtimeDigest!==r.afterPromptDigest||l.priorDigest!==r.beforePromptDigest)throw Error('P55 exact digest');
  const row=exact(r.id,l.runtimeDigest);if(!row||JSON.stringify(row.payload)!==JSON.stringify(l.after)||records.has(r.id))throw Error('P55 actual runtime or preweighted row');
  add(row,'pass',l.score,[],g.independentReason,p55Dir+batch.gate,gate.rows.indexOf(g));p55Seen.add(r.id);
 }
}
if(p55Seen.size!==p55By.size)throw Error('P55 missing exact approved repairs');
for(const r of p55Ledger.deferred)if(p55Seen.has(r.id))throw Error('P55 deferred row mistakenly weighted');

const rows=[...records.values()].sort((a,b)=>a.id.localeCompare(b.id,'en'));
const totals={pass:rows.filter(r=>r.weight===1.2).length,revise:rows.filter(r=>r.weight===.55).length,hardStop:rows.filter(r=>r.weight===0).length,unreviewed:by.size-rows.length};
const data=rows.map(({payload,weight})=>[payload.id,JSON.stringify(payload),weight]);
const generated='/** Generated from exact independent committed editorial records; do not hand edit. Local constructor only. */\nexport const editorialPriorityRows:readonly (readonly [string,string,0|0.55|1.2])[]='+JSON.stringify(data,null,2)+';\n';
const out='frontend-next/src/games/editorial-priority-data-v37.ts';
writeFileSync(resolve(root,out),generated);
const proof={schemaVersion:1,base:'8029c016d6b68de8fbf2a2a9fe9ea9218b1d1c6e',previousOverlayBase:'1641ab5d9a2e2a75e634fa1fb7f027900c1f0f9e',currentCatalog:inv.version,repairBasePatch:repair.basePatchSHA256,actualInventoryDigest:digest(inv.rows),inputs,totals,stats,policy:{pass:1.2,revise:.55,hardStop:0,unreviewedOrStale:1,conflict:'most restrictive exact independent record wins; duplicate mirrors do not multiply weight'},generatedSHA256:sha(generated),records:rows.map(({payload,...r})=>r)};
writeFileSync(resolve(root,'docs/editorial-sources/iterations/v37-constructor-priority/proof.json'),JSON.stringify(proof,null,2)+'\n');
console.log(JSON.stringify({totals,stats,generatedSHA256:proof.generatedSHA256,bytes:Buffer.byteLength(generated)},null,2));
