import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {activeTopicCatalogV48Final,activeTopicCatalogV50Final} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,GAME_IDS,validateCatalog} from '../src/games/topics-v15/party-topic-engine.ts';
const read=n=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v49-jl-accepted-only/'+n,import.meta.url)));
const ledger=read('ledger.json'),prior=read('previous-priority-proof.json'),oldWeight=Object.fromEntries(prior.records.map(x=>[x.id.slice(12),x.weight]));
const all=async cat=>(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>cat.load(g)))).flat();
const before=await all(activeTopicCatalogV48Final),after=await all(activeTopicCatalogV50Final),by=new Map(after.map(c=>[c.id,c])),weights=editorialPriorityFor(after),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
test('only 20 independently approved exact J/L replacements; every other card and runtime weight unchanged',()=>{
 assert.equal(before.length,3459);assert.equal(after.length,3459);assert.equal(changes.size,20);validateCatalog(after);
 for(const c of before){const d=changes.get(c.id);if(!d){assert.deepEqual(by.get(c.id),c);assert.equal(weights[c.id],oldWeight[c.id]);}else{
 assert.deepEqual(c,d.before);assert.deepEqual(by.get(c.id),d.after);assert.equal(digest([c.prompt,c,null,null]),d.priorDigest);assert.equal(digest([d.after.prompt,d.after,null,null]),d.runtimeDigest);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([c])[c.id],undefined);
 for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(c[field],d.after[field]);
 }}
 assert.equal(ledger.rows.filter(r=>r.scope==='J').length,12);assert.equal(ledger.rows.filter(r=>r.scope==='L').length,8);
});
test('all unresolved J/L rows, including three minimum blockers and semantic overlap, explicitly deferred/unweighted',()=>{
 assert.equal(ledger.audits.length,2);assert.equal(ledger.deferred.length,43);
 for(const r of ledger.deferred){const c=by.get(r.id.slice(12));assert.ok(c);assert.equal(digest([c.prompt,c,null,null]),r.beforeDigest);assert.equal(weights[c.id],oldWeight[c.id]);assert.ok(!changes.has(c.id));}
 for(const id of ['b03-ch-012','b03-ch-015','b10-id-036','b19-ne-023'])assert.ok(ledger.deferred.some(x=>x.id==='constructor:'+id));
});
test('repaired cards still obey strict selected topics and audience/consent/history',()=>{
 for(const r of changes.values()){const c=r.after,cards=after.filter(x=>x.game===c.game),q={game:c.game,topics:c.topics,mode:'selected',match:'all',count:1,intensity:c.intensity,exactIntensity:true,audience:c.adult?'adult':'safe',adultConsent:c.adult,editorialPriority:weights,seed:'jl49'};
 assert.ok(eligibleCards(cards,q).some(x=>x.id===c.id));assert.ok(!eligibleCards(cards,{...q,history:[c.id]}).some(x=>x.id===c.id));
 if(c.adult){assert.throws(()=>eligibleCards(cards,{...q,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});assert.ok(!eligibleCards(cards,{...q,topics:[],mode:'random',audience:'safe',adultConsent:false}).some(x=>x.id===c.id));}
 }
});
