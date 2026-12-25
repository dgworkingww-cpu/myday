import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {activeTopicCatalogV51GrowthA,activeTopicCatalogV51GrowthB,activeTopicCatalogV51MOnly,activeTopicCatalogV52Final as activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,GAME_IDS,validateCatalog} from '../src/games/topics-v15/party-topic-engine.ts';
const read=p=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/'+p,import.meta.url)));
const all=async cat=>(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>cat.load(g)))).flat();
test('actual V52 union contains only 43 independently approved new cards and 11 exact M changes, no held cards or weight drift',async()=>{
 const [base,growth,m,actual]=await Promise.all([all(activeTopicCatalogV51GrowthA),all(activeTopicCatalogV51GrowthB),all(activeTopicCatalogV51MOnly),all(activeTopicCatalog)]);
 const b=new Map(base.map(c=>[c.id,c])),g=new Map(growth.map(c=>[c.id,c])),mOnly=new Map(m.map(c=>[c.id,c])),a=new Map(actual.map(c=>[c.id,c]));
 const gLedger=read('v51-original-growth-b/ledger.json'),mLedger=read('v51-m-accepted-only/ledger.json');
 const repairs=new Map(mLedger.rows.map(r=>[r.after.id,r.after])),additions=new Map(gLedger.rows.map(r=>[r.after.id,r.after]));
 assert.equal(b.size,3501);assert.equal(g.size,3544);assert.equal(mOnly.size,3501);assert.equal(a.size,3544);validateCatalog(actual);
 for(const [id,c] of b){assert.deepEqual(g.get(id),c);assert.deepEqual(mOnly.get(id),repairs.get(id)??c);assert.deepEqual(a.get(id),repairs.get(id)??c);}
 for(const [id,c] of additions){assert.ok(!b.has(id)&&!repairs.has(id));assert.deepEqual(g.get(id),c);assert.deepEqual(a.get(id),c);}
 const prior=read('v51-original-growth-b/previous-priority-proof.json'),proof=read('v53-original-growth-c/previous-priority-proof.json'),w=editorialPriorityFor(actual),by=new Map(proof.records.map(r=>[r.id,r]));
 assert.equal(prior.records.length,1247);assert.equal(proof.records.length,1301);
 for(const r of prior.records)assert.deepEqual(by.get(r.id),r);
 for(const id of [...additions.keys(),...repairs.keys()])assert.equal(w[id],1.2);
 for(const id of Object.keys(gLedger.held))assert.ok(!a.has(id.slice(12)));
 for(const r of mLedger.deferred){assert.deepEqual(a.get(r.id.slice(12)),b.get(r.id.slice(12)));assert.ok(!repairs.has(r.id.slice(12)));}
 // Exact per-card history exclusion and consent still operate in the final, rather than only component pools.
 for(const c of [...additions.values(),...repairs.values()]){
  const d=actual.filter(x=>x.game===c.game),q={game:c.game,topics:c.topics,mode:'selected',match:'all',count:1,intensity:c.intensity,exactIntensity:true,audience:c.adult?'adult':'safe',adultConsent:c.adult,editorialPriority:w,seed:'v52-combined'};
  assert.ok(eligibleCards(d,q).some(x=>x.id===c.id));assert.ok(!eligibleCards(d,{...q,history:[c.id]}).some(x=>x.id===c.id));
 }
});
