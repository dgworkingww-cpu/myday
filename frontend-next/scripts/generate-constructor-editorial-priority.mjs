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
// V40 adds only nineteen independently accepted exact, safe sparse-topic cards.
const sparseDir='docs/editorial-sources/iterations/v40-sparse-social19/';
const sparse=load(sparseDir+'ledger.json'),sparseBy=new Map(sparse.rows.map(r=>[r.id,r]));
for(const [file,hash] of Object.entries(sparse.files)){load(sparseDir+file);if(inputs[sparseDir+file]!==hash)throw Error('Sparse source hash mismatch '+file);}
const sparseC=load(sparseDir+'candidate21.json'),sparseG=load(sparseDir+'independent-gate21.json'),sparseA=load(sparseDir+'independent-accepted.json'),sparseH=load(sparseDir+'independent-held.json');
const scBy=new Map(sparseC.map(r=>[r.id,r])),sgBy=new Map(sparseG.rows.filter(r=>r.decision==='pass').map(r=>[r.id,r]));
if(scBy.size!==21||sgBy.size!==19||sparseBy.size!==19||sparseA.length!==19||sparseH.length!==2||sparseG.candidateSha256!==inputs[sparseDir+'candidate21.json']||sparse.afterConstructor-sparse.beforeConstructor!==19)throw Error('Sparse source gate linkage/count');
for(const r of sparseH)if(sparseBy.has(r.id)||by.has(r.id)||!sparseG.rows.some(g=>g.id===r.id&&g.decision!=='pass'&&JSON.stringify(g)===JSON.stringify(r)))throw Error('Held sparse row integrated or altered '+r.id);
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
const rows=[...records.values()].sort((a,b)=>a.id.localeCompare(b.id,'en'));
const totals={pass:rows.filter(r=>r.weight===1.2).length,revise:rows.filter(r=>r.weight===.55).length,hardStop:rows.filter(r=>r.weight===0).length,unreviewed:by.size-rows.length};
const data=rows.map(({payload,weight})=>[payload.id,JSON.stringify(payload),weight]);
const generated='/** Generated from exact independent committed editorial records; do not hand edit. Local constructor only. */\nexport const editorialPriorityRows:readonly (readonly [string,string,0|0.55|1.2])[]='+JSON.stringify(data,null,2)+';\n';
const out='frontend-next/src/games/editorial-priority-data-v37.ts';
writeFileSync(resolve(root,out),generated);
const proof={schemaVersion:1,base:'8029c016d6b68de8fbf2a2a9fe9ea9218b1d1c6e',previousOverlayBase:'1641ab5d9a2e2a75e634fa1fb7f027900c1f0f9e',currentCatalog:inv.version,repairBasePatch:repair.basePatchSHA256,actualInventoryDigest:digest(inv.rows),inputs,totals,stats,policy:{pass:1.2,revise:.55,hardStop:0,unreviewedOrStale:1,conflict:'most restrictive exact independent record wins; duplicate mirrors do not multiply weight'},generatedSHA256:sha(generated),records:rows.map(({payload,...r})=>r)};
writeFileSync(resolve(root,'docs/editorial-sources/iterations/v37-constructor-priority/proof.json'),JSON.stringify(proof,null,2)+'\n');
console.log(JSON.stringify({totals,stats,generatedSHA256:proof.generatedSHA256,bytes:Buffer.byteLength(generated)},null,2));
