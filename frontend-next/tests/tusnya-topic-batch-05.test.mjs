import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PARTY_TOPIC_PILOT as p} from '../src/games/topics-v15/party-topic-pilot.ts';
import {PARTY_TOPIC_BATCH_02 as b} from '../src/games/topics-v15/party-topic-batch-02.ts';
import {PARTY_TOPIC_BATCH_03 as c} from '../src/games/topics-v15/party-topic-batch-03.ts';
import {PARTY_TOPIC_BATCH_04 as d} from '../src/games/topics-v15/party-topic-batch-04.ts';
import {PARTY_TOPIC_BATCH_05 as e} from '../src/games/topics-v15/party-topic-batch-05.ts';
import {TOPICS,adultTopic,validateCatalog,eligibleCards,selectTopicDeck,TopicSelectionError} from '../src/games/topics-v15/party-topic-engine.ts';
import {EDITORIAL_WEIGHTS,scoreEditorial,assertEditorialRatings,passesEditorialThreshold} from '../src/games/topics-v15/party-topic-editorial.ts';
const bank=[...p,...b,...c,...d,...e];
const normalize=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('batch 05 200 individually authored cards, 907 combined exact unique normalized and ids',()=>{
 assert.equal(e.length,200);assert.equal(e.filter(x=>x.adult).length,110);assert.equal(bank.length,907);assert.equal(bank.filter(x=>x.adult).length,416);
 validateCatalog(bank);assert.equal(new Set(bank.map(x=>normalize(x.prompt))).size,907);assert.equal(new Set(bank.map(x=>x.id)).size,907);
 for(const topic of Object.keys(TOPICS))assert.ok(bank.filter(x=>x.topics.includes(topic)).length>=11,topic);
 assert.deepEqual([1,2,3,4,5].map(i=>e.filter(x=>x.intensity===i).length),[30,46,14,65,45]);
});
test('weighted rubric validates factors, exact formula and genuine editorial holdout',()=>{
 assert.deepEqual(EDITORIAL_WEIGHTS,{emotional:25,category:20,originality:15,relevance:15,natural:10,clarity:10,replay:5});
 assert.equal(Object.values(EDITORIAL_WEIGHTS).reduce((a,b)=>a+b),100);
 const all5={emotional:5,category:5,originality:5,relevance:5,natural:5,clarity:5,replay:5};
 assert.equal(scoreEditorial(all5),10);assert.equal(scoreEditorial({...all5,emotional:1}),8);
 assert.throws(()=>assertEditorialRatings({...all5,clarity:0}),RangeError);
 assert.ok(e.every(x=>x.editorialScore===scoreEditorial(x.editorial)));
 assert.equal(e.filter(x=>passesEditorialThreshold(x.editorial)).length,190);
 assert.equal(e.filter(x=>!passesEditorialThreshold(x.editorial)).length,10);
 assert.ok(!p.some(x=>x.editorial),'historic pilot remains frozen; no retroactive or measured player claims');
});
test('all five mechanics added 40 cards each, no adult leakage, real payloads and legal source context',()=>{
 for(const game of ['who','never','flag','sync','charades']){
  assert.equal(e.filter(x=>x.game===game).length,40);assert.equal(e.filter(x=>x.game===game&&x.adult).length,22);
  const opts={game,mode:'random',topics:[],intensity:5,seed:'b05',count:1,audience:'safe',adultConsent:false};
  const safe=eligibleCards(e,opts);assert.ok(safe.length>0&&safe.every(x=>!x.adult),game);
  const adult={...opts,topics:['adult'],audience:'adult',adultConsent:true,exactIntensity:true,intensity:5};
  assert.ok(eligibleCards(e,adult).every(x=>x.adult&&x.intensity===5&&x.topics.some(t=>t!=='adult'&&adultTopic(t))));
  assert.throws(()=>selectTopicDeck(e,{...adult,adultConsent:false}),err=>err instanceof TopicSelectionError&&err.code==='ADULT_CONSENT_REQUIRED');
 }
 assert.ok(e.filter(x=>x.game==='charades').every(x=>x.prompt.split(/\s+/).length<=3));
 assert.ok(e.filter(x=>x.game==='sync').every(x=>x.choices.length===3&&new Set(x.choices.map(normalize)).size===3));
 assert.ok(e.filter(x=>x.game==='never').every(x=>!x.prompt.startsWith('Я никогда не ')));
 assert.equal(e.filter(x=>x.topics.includes('memes')).length,5);
 assert.ok(e.filter(x=>x.topics.includes('memes')).every(x=>x.reference==='https://www.mlg.ru/ratings/research/15270/'));
});
test('strict included and excluded tags, exact levels, history and exhaustion preserve actual category',()=>{
 const opts={game:'sync',topics:['adult','adultChats'],exclude:['adultCrush'],intensity:4,exactIntensity:true,seed:'b05-history',count:1,audience:'adult',adultConsent:true};
 const all=eligibleCards(e,opts);assert.ok(all.length>0&&all.every(x=>x.adult&&x.intensity===4&&x.topics.includes('adultChats')&&!x.topics.includes('adultCrush')));
 assert.throws(()=>selectTopicDeck(e,{...opts,history:all.map(x=>x.id)}),err=>err instanceof TopicSelectionError&&err.code==='INSUFFICIENT_CARDS'&&err.available===0);
});
