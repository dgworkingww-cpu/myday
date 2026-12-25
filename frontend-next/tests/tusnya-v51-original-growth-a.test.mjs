import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {activeTopicCatalogV50Final,activeTopicCatalogV51GrowthA} from '../src/games/lazy-topic-catalog.ts';
import {eligibleCards,selectTopicDeck,GAME_IDS,adultTopic,validateCatalog} from '../src/games/topics-v15/party-topic-engine.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
const read=n=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v51-original-growth-a/'+n,import.meta.url)));
const ledger=read('ledger.json'),prior=read('previous-priority-proof.json'),oldWeight=Object.fromEntries(prior.records.map(x=>[x.id.slice(12),x.weight]));
const all=async cat=>(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>cat.load(g)))).flat();
const before=await all(activeTopicCatalogV50Final),after=await all(activeTopicCatalogV51GrowthA),by=new Map(after.map(c=>[c.id,c])),weights=Object.fromEntries(JSON.parse(readFileSync(new URL("../../docs/editorial-sources/iterations/v51-original-growth-b/previous-priority-proof.json",import.meta.url))).records.map(r=>[r.id.slice(12),r.weight])),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
test('new exact independently approved sparse cards only; immutable previous ctor and strict adult metadata',()=>{
 assert.equal(before.length,ledger.beforeConstructor);assert.equal(after.length,ledger.afterConstructor);assert.equal(after.length-before.length,changes.size);validateCatalog(after);
 for(const c of before){assert.deepEqual(by.get(c.id),c);assert.equal(weights[c.id],oldWeight[c.id]);}
 for(const [id,r] of changes){const c=by.get(id);assert.deepEqual(c,r.after);assert.equal(digest([c.prompt,c,null,null]),r.runtimeDigest);assert.equal(weights[id],1.2);assert.equal(c.adult,c.topics.includes('adult'));assert.equal(c.topics.length,c.adult?2:1);assert.equal(editorialPriorityFor([{...c,prompt:c.prompt+'!'}])[id],undefined);}
 for(const id of Object.keys(ledger.held))assert.ok(!by.has(id.slice(12)),id);
});
test('all targeted narrow topics gain exact eligible approved members without age/category leaks and history fallback',()=>{
 const topics=new Map();
 for(const row of changes.values()){const c=row.after,t=c.topics.find(x=>x!=='adult');topics.set(c.game+'|'+t,{game:c.game,topic:t,adult:c.adult});}
 for(const {game,topic,adult} of topics.values()){
  const source=before.filter(c=>c.game===game),cards=after.filter(c=>c.game===game);
  const added=ledger.rows.map(r=>r.after).filter(c=>c.game===game&&c.topics.includes(topic));
  for(const intensity of [1,2,3,4,5])for(const exactIntensity of [false,true]){
   const p={game,mode:'selected',topics:[topic],match:'any',count:1,intensity,exactIntensity,audience:adult?'adult':'safe',adultConsent:adult,seed:'v51-growth'};
   const old=eligibleCards(source,{...p,editorialPriority:oldWeight}),next=eligibleCards(cards,{...p,editorialPriority:weights});
   const expected=added.filter(c=>exactIntensity?c.intensity===intensity:c.intensity<=intensity);
   assert.deepEqual(next.map(c=>c.id).sort(),[...old,...expected].map(c=>c.id).sort(),game+' '+topic+' '+intensity);
   assert.ok(next.every(c=>c.topics.includes(topic)&&c.adult===adult));
   if(adult){
    assert.throws(()=>eligibleCards(cards,{...p,adultConsent:false,editorialPriority:weights}),{code:'ADULT_CONSENT_REQUIRED'});
    const safe=eligibleCards(cards,{...p,topics:[],mode:'random',audience:'safe',adultConsent:false,editorialPriority:weights});assert.ok(safe.every(c=>!c.adult));
    const broad=eligibleCards(cards,{...p,topics:['adult'],editorialPriority:weights});for(const c of expected)assert.ok(broad.some(x=>x.id===c.id));
   }
   if(next.length){const d=selectTopicDeck(cards,{...p,count:next.length,editorialPriority:weights});assert.deepEqual(d.cards.map(c=>c.id).sort(),next.map(c=>c.id).sort());assert.throws(()=>selectTopicDeck(cards,{...p,count:next.length+1,editorialPriority:weights}),{code:'INSUFFICIENT_CARDS',available:next.length});assert.throws(()=>selectTopicDeck(cards,{...p,history:next.map(c=>c.id),editorialPriority:weights}),{code:'INSUFFICIENT_CARDS',available:0});}
  }
 }
});
