import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {activeTopicCatalogV52Final,activeTopicCatalogV53COnly,activeTopicCatalogV53NOnly,activeTopicCatalogV54Final as activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {reviewV53NAccepted} from '../src/games/editorial-v53-n-accepted-only.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,GAME_IDS,validateCatalog} from '../src/games/topics-v15/party-topic-engine.ts';
const read=p=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/'+p,import.meta.url)));
const all=async cat=>(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>cat.load(g)))).flat();
test('actual N then C union commutes exactly with C then N: 21 exact constructor repairs, 26 additions, every other prior payload and weight retained',async()=>{
 const [base,cOnly,nOnly,actual]=await Promise.all([all(activeTopicCatalogV52Final),all(activeTopicCatalogV53COnly),all(activeTopicCatalogV53NOnly),all(activeTopicCatalog)]);
 const b=new Map(base.map(c=>[c.id,c])),c=new Map(cOnly.map(c=>[c.id,c])),n=new Map(nOnly.map(c=>[c.id,c])),a=new Map(actual.map(c=>[c.id,c]));
 const cLedger=read('v53-original-growth-c/ledger.json'),nLedger=read('v53-n-accepted-only/ledger.json');
 const repairs=new Map(nLedger.rows.map(r=>[r.after.id,r.after])),additions=new Map(cLedger.rows.map(r=>[r.after.id,r.after]));
 assert.equal(b.size,3544);assert.equal(c.size,3570);assert.equal(n.size,3544);assert.equal(a.size,3570);validateCatalog(actual);
 assert.deepEqual(reviewV53NAccepted(cOnly),actual);
 for(const [id,x] of b){assert.deepEqual(c.get(id),x);assert.deepEqual(n.get(id),repairs.get(id)??x);assert.deepEqual(a.get(id),repairs.get(id)??x);}
 for(const [id,x] of additions){assert.ok(!b.has(id)&&!repairs.has(id));assert.deepEqual(c.get(id),x);assert.deepEqual(a.get(id),x);}
 const prior=read('v53-original-growth-c/previous-priority-proof.json'),proof=read('v53-o-accepted-only/previous-priority-proof.json'),w=editorialPriorityFor(actual),by=new Map(proof.records.map(r=>[r.id,r]));
 assert.equal(prior.records.length,1301);assert.equal(proof.records.length,1348);
 for(const r of prior.records)assert.deepEqual(by.get(r.id),r);
 for(const id of [...additions.keys(),...repairs.keys()])assert.equal(w[id],1.2);
 for(const id of Object.keys(cLedger.held))assert.ok(!a.has(id.slice(12)));
 for(const r of nLedger.deferred){assert.deepEqual(a.get(r.id.slice(12)),b.get(r.id.slice(12)));assert.ok(!repairs.has(r.id.slice(12)));}
 for(const x of [...additions.values(),...repairs.values()]){
  const d=actual.filter(c=>c.game===x.game),q={game:x.game,topics:x.topics,mode:'selected',match:'all',count:1,intensity:x.intensity,exactIntensity:true,audience:x.adult?'adult':'safe',adultConsent:x.adult,editorialPriority:w,seed:'v54-content'};
  assert.ok(eligibleCards(d,q).some(c=>c.id===x.id));assert.ok(!eligibleCards(d,{...q,history:[x.id]}).some(c=>c.id===x.id));
 }
});
