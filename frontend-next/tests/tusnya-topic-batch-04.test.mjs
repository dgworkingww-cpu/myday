import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PARTY_TOPIC_PILOT as p} from '../src/games/topics-v15/party-topic-pilot.ts';
import {PARTY_TOPIC_BATCH_02 as b} from '../src/games/topics-v15/party-topic-batch-02.ts';
import {PARTY_TOPIC_BATCH_03 as c} from '../src/games/topics-v15/party-topic-batch-03.ts';
import {PARTY_TOPIC_BATCH_04 as d} from '../src/games/topics-v15/party-topic-batch-04.ts';
import {TOPICS,QUALITY_KEYS,adultTopic,validateCatalog,eligibleCards,selectTopicDeck,TopicSelectionError} from '../src/games/topics-v15/party-topic-engine.ts';
const bank=[...p,...b,...c,...d];
const normalize=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('batch 04 is 200 unique authored rows, 115 adult, total 707',()=>{
 assert.equal(d.length,200);assert.equal(d.filter(x=>x.adult).length,115);assert.equal(bank.length,707);assert.equal(bank.filter(x=>x.adult).length,306);
 validateCatalog(bank);assert.equal(new Set(bank.map(x=>normalize(x.prompt))).size,707);assert.equal(new Set(bank.map(x=>x.id)).size,707);
 assert.ok(d.every(x=>/^b04-[a-z]{2}-\d{3}$/.test(x.id)&&QUALITY_KEYS.every(k=>Number.isInteger(x.quality[k])&&x.quality[k]>=3&&x.quality[k]<=5)));
 assert.deepEqual([1,2,3,4,5].map(i=>d.filter(x=>x.intensity===i).length),[37,38,10,70,45]);
});
test('all 57 topics global minimum nine; seven core games have new distinct pools',()=>{
 for(const topic of Object.keys(TOPICS))assert.ok(bank.filter(x=>x.topics.includes(topic)).length>=9,topic);
 const expected={truth:30,dare:30,never:30,who:30,flag:28,sync:28,charades:24};
 for(const [game,count] of Object.entries(expected))assert.equal(d.filter(x=>x.game===game).length,count,game);
 assert.ok(d.filter(x=>x.game==='charades').every(x=>x.prompt.trim().split(/\s+/).length<=3));
 assert.ok(d.filter(x=>x.game==='sync').every(x=>x.choices.length===3&&new Set(x.choices.map(normalize)).size===3));
 assert.ok(d.filter(x=>x.game==='never').every(x=>!x.prompt.startsWith('Я никогда не ')));
 assert.ok(d.filter(x=>x.game==='who').every(x=>x.prompt.startsWith('Кто из нас ')));
});
test('each core mechanic gates adult content and respects exact intensity',()=>{
 for(const game of [...new Set(d.map(x=>x.game))]){
  const opts={game,mode:'random',topics:[],intensity:5,seed:'b04',count:1,audience:'safe',adultConsent:false};
  const safe=eligibleCards(d,opts);assert.ok(safe.length>0&&safe.every(x=>!x.adult),game);
  const adult={...opts,topics:['adult'],audience:'adult',adultConsent:true,exactIntensity:true,intensity:5};
  const hot=eligibleCards(d,adult);assert.ok(hot.length>0&&hot.every(x=>x.adult&&x.intensity===5&&x.topics.includes('adult')&&x.topics.some(t=>t!=='adult'&&adultTopic(t))&&!x.topics.includes('family')),game);
  assert.throws(()=>selectTopicDeck(d,{...adult,adultConsent:false}),e=>e instanceof TopicSelectionError&&e.code==='ADULT_CONSENT_REQUIRED');
 }
});
test('strict included and excluded tags, selected levels and history do not silently relax',()=>{
 const opts={game:'sync',topics:['adult','adultChats'],exclude:['adultCrush'],intensity:4,exactIntensity:true,seed:'b04-history',count:1,audience:'adult',adultConsent:true};
 const all=eligibleCards(d,opts);assert.ok(all.length>0&&all.every(x=>x.adult&&x.intensity===4&&x.topics.includes('adultChats')&&!x.topics.includes('adultCrush')));
 const first=selectTopicDeck(d,opts);assert.equal(first.cards.length,1);
 assert.throws(()=>selectTopicDeck(d,{...opts,history:all.map(x=>x.id)}),e=>e instanceof TopicSelectionError&&e.code==='INSUFFICIENT_CARDS'&&e.available===0);
});
