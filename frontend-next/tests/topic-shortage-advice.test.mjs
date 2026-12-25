import {test} from 'node:test';
import assert from 'node:assert/strict';
import {topicShortageAdvice,suggestedValidCount} from '../src/games/topic-shortage-advice.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
const quality={interest:5,originality:5,emotionalReaction:5,relevance:5,naturalness:5};
const card=(id,topics,intensity=2,adult=false)=>({id,game:'identity',topics,intensity,adult,prompt:id,quality});
const draft={topics:['money','humor'],exclude:['newYear'],weights:{money:2,humor:3},mode:'selected',match:'all',count:3,intensity:2,exactIntensity:true,audience:'safe'};
const select=(d,patch={})=>({...d,game:'identity',adultConsent:false,seed:'preview',history:['seen-1'],current:['playing-1'],dislikedIds:['dislike-1'],feedback:{'reported-1':{reported:1}},editorialPriority:{'quarantine-1':0},minimumQuality:3.6,...patch});
test('recommendations are explicit single-filter changes, actual eligible counts, and preserve every nonselected exclusion',()=>{
 const cards=[card('both-1',['money','humor']),card('money-1',['money']),card('humor-1',['humor']),card('money-2',['money']),card('humor-2',['humor']),card('excluded-1',['money','newYear']),card('seen-1',['humor']),card('playing-1',['money']),card('dislike-1',['money']),card('reported-1',['money']),card('quarantine-1',['money']),card('adult-1',['adult','money'],2,true),card('intense-1',['humor'],3),card('lower-1',['money','humor'],1)];
 const p=select(draft),before=JSON.stringify(draft);assert.equal(eligibleCards(cards,p).length,1);
 const choices=topicShortageAdvice(cards,draft,p,1);assert.equal(JSON.stringify(draft),before);assert.equal(choices[0].id,'match-any');assert.equal(choices[0].available,5);
 for(const x of choices){
  const next=eligibleCards(cards,{...p,...x.draft});assert.equal(next.length,x.available);assert.ok(next.every(c=>!c.adult&&c.intensity===2&&!c.topics.includes('newYear')&&!['seen-1','playing-1','dislike-1','reported-1','quarantine-1'].includes(c.id)));
  assert.equal(x.draft.audience,draft.audience);assert.deepEqual(x.draft.exclude,draft.exclude);assert.equal(x.draft.count,3);assert.equal(x.draft.intensity,2);
  if(x.id.startsWith('remove-'))assert.equal(Object.keys(x.draft.weights).length,1);
 }
 assert.equal(topicShortageAdvice(cards,draft,p,3).length,0);
});
test('adult consent never fabricated, removing the last deliberate adult filter is not recommended in mixed mode',()=>{
 const d={...draft,topics:['adultCrush','humor'],weights:{},intensity:4,audience:'mixed'},cards=[card('adult-1',['adult','adultCrush'],4,true),card('adult-2',['adult','adultCrush'],4,true),card('adult-3',['adult','humor'],4,true),card('safe-111',['humor'],4),card('safe-222',['humor'],4)];
 const p=select(d);assert.deepEqual(topicShortageAdvice(cards,d,p,0),[]);
 const yes={...p,adultConsent:true,history:[]};const choices=topicShortageAdvice(cards,d,yes,0);
 assert.ok(choices.every(c=>c.id!=='remove-adultCrush'));assert.ok(choices.every(c=>eligibleCards(cards,{...yes,...c.draft}).every(x=>x.adult)));
 const adult={...d,audience:'adult'},a=topicShortageAdvice(cards,adult,{...yes,audience:'adult'},0);assert.ok(a.every(x=>x.draft.audience==='adult'));
});
test('exact-level relaxation never raises ceiling, no auto count selection, partial results are honest',()=>{
 const d={...draft,topics:['money'],weights:{money:1},count:3};const cards=[card('lower-1',['money'],1),card('lower-2',['money'],1),card('upper-1',['money'],3)];
 const p=select(d);const x=topicShortageAdvice(cards,d,p,0);assert.deepEqual(x.map(x=>[x.id,x.available]),[['up-to-level',2]]);assert.equal(x[0].draft.intensity,2);assert.equal(x[0].draft.exactIntensity,false);
 assert.equal(suggestedValidCount(2,3,[2,4,6,8]),2);assert.equal(suggestedValidCount(4,3,[2,4,6,8]),2);assert.equal(suggestedValidCount(1,3,[2,4,6]),null);assert.equal(suggestedValidCount(10,3,[3,6,9]),null);
});
test('current real Identity, Crocodile, Wrong and Lie shortage recovery counts exact',async()=>{
 for(const [game,topics,intensity,audience,n,m] of [['identity',['money','humor'],2,'safe',2,11],['charades',['adultExes','badDate'],4,'adult',1,27],['wrong',['adultCrush','awkwardConfession'],4,'adult',0,7],['lie',['greenFlags','love'],2,'safe',1,5]]){
  const catalog=await activeTopicCatalog.load(game),d={...draft,topics,exclude:[],weights:{},intensity,audience};const p=select(d,{game,adultConsent:audience==='adult',editorialPriority:editorialPriorityFor(catalog),history:[],current:[],dislikedIds:[],feedback:{}});assert.equal(eligibleCards(catalog,p).length,n);
  const x=topicShortageAdvice(catalog,d,p,n).find(x=>x.id==='match-any');assert.ok(x);assert.equal(x.available,m);assert.equal(x.draft.topics.length,2);
  const eligible=eligibleCards(catalog,{...p,...x.draft});assert.ok(eligible.every(c=>c.adult===(audience==='adult')));
  if(game==='lie')assert.deepEqual(eligible.map(c=>c.id).sort(),['b18-li-012','v47-growth-a-lie-greenflags-01','v47-growth-a-lie-greenflags-02','v50-growth-a-lie-love-01','v50-growth-a-lie-love-02'].sort());
 }
});
