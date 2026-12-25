import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {activeTopicCatalogV43Sparse,activeTopicCatalogV43G} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,GAME_IDS,adultTopic,validateCatalog} from '../src/games/topics-v15/party-topic-engine.ts';
const read=n=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v43-audit-g/'+n,import.meta.url)));
const ledger=read('ledger.json'),prior=read('previous-priority-proof.json'),oldWeight=Object.fromEntries(prior.records.map(x=>[x.id.slice(12),x.weight]));
const all=async cat=>(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>cat.load(g)))).flat();
const before=await all(activeTopicCatalogV43Sparse),after=await all(activeTopicCatalogV43G),by=new Map(after.map(c=>[c.id,c])),weights=Object.fromEntries(JSON.parse(readFileSync(new URL("../../docs/editorial-sources/iterations/v44-sparse-social/previous-priority-proof.json",import.meta.url))).records.map(x=>[x.id.slice(12),x.weight])),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
test('Audit G exact local substitutions only, same IDs/counts/current payload age/intensity/topics, constructor no ordinary or quiz edit',()=>{
 assert.equal(before.length,3349);assert.equal(after.length,3349);assert.equal(changes.size,ledger.rows.length);validateCatalog(after);
 for(const c of before){const d=changes.get(c.id);if(!d)assert.deepEqual(by.get(c.id),c);else{
 assert.deepEqual(c,d.before);assert.deepEqual(by.get(c.id),d.after);assert.equal(digest([c.prompt,c,null,null]),d.priorDigest);assert.equal(digest([d.after.prompt,d.after,null,null]),d.runtimeDigest);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([c])[c.id],undefined);
 for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(c[field],d.after[field]);
 }}
 for(const r of ledger.heldFinalIDs){const id=r.slice(12);assert.deepEqual(by.get(id),before.find(c=>c.id===id));assert.equal(weights[id],0);}
});
test('Audit G 150 independent review evidence, exact historical 870 distinct IDs/digests, only current 77 ctor rows weighted',()=>{
 const audit=read('audit-g-review.json'),ctor=audit.filter(r=>r.reviewContext.scope==='constructor');assert.equal(audit.length,150);assert.equal(ctor.length,77);
 let exact=0,stale=0,hard=0;const proof=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v37-constructor-priority/proof.json',import.meta.url)));
 for(const r of ctor){const c=by.get(r.id.slice(12));assert.ok(c);if(digest([c.prompt,c,null,null])!==r.promptDigest){assert.equal(changes.get(c.id)?.priorDigest,r.promptDigest);stale++;continue;}
 exact++;assert.deepEqual(c,r.actualPayload);const rec=proof.records.find(x=>x.id===r.id);assert.ok(rec.evidence.some(x=>x.path.endsWith('/v43-audit-g/audit-g-review.json')));assert.equal(weights[c.id],r.decision==='pass'?1.2:r.hardFailures.length?0:.55);if(r.hardFailures.length)hard++;}
 assert.equal(exact,77-changes.size);assert.equal(stale,changes.size);assert.equal(hard,ledger.heldFinalIDs.length);
 const priorFiles=['v37-constructor-priority/independent-audit105.json','v38-constructor16/audit-b-review.json','v40-audit-c/audit-c-review.json','v41-audit-d/audit-d-review.json','v41-audit-e/audit-e-review.json','v42-audit-f/audit-f-review.json','v43-audit-g/audit-g-review.json'];
 const reviews=priorFiles.flatMap(f=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/'+f,import.meta.url))));
 assert.equal(reviews.length,870);assert.equal(new Set(reviews.map(r=>r.id)).size,870);assert.equal(new Set(reviews.map(r=>r.promptDigest)).size,870);
});
test('Audit G replacements appear strictly in their own topic/audience, consent and history enforced',()=>{
 for(const r of changes.values()){const c=r.after,cards=after.filter(x=>x.game===c.game),q={game:c.game,topics:c.topics,mode:'selected',match:'all',count:1,intensity:c.intensity,exactIntensity:true,audience:c.adult?'adult':'safe',adultConsent:c.adult,editorialPriority:weights,seed:'f42'};
 assert.ok(eligibleCards(cards,q).some(x=>x.id===c.id));assert.ok(!eligibleCards(cards,{...q,history:[c.id]}).some(x=>x.id===c.id));
 if(c.adult){assert.throws(()=>eligibleCards(cards,{...q,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});assert.ok(!eligibleCards(cards,{...q,topics:[],mode:'random',audience:'safe',adultConsent:false}).some(x=>x.id===c.id));}
 }
});
