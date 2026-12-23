import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PARTY_TOPIC_PILOT as p} from '../src/games/topics-v15/party-topic-pilot.ts';
import {PARTY_TOPIC_BATCH_02 as b} from '../src/games/topics-v15/party-topic-batch-02.ts';
import {PARTY_TOPIC_BATCH_03 as c} from '../src/games/topics-v15/party-topic-batch-03.ts';
import {TOPICS,QUALITY_KEYS,adultTopic,validateCatalog,eligibleCards,selectTopicDeck,TopicSelectionError} from '../src/games/topics-v15/party-topic-engine.ts';
const bank=[...p,...b,...c];
test('200 individually authored batch-03 cards; 507 combined unique ids and normalized prompts',()=>{
 assert.equal(c.length,200);assert.equal(c.filter(x=>x.adult).length,102);
 assert.equal(bank.length,507);assert.equal(bank.filter(x=>x.adult).length,191);validateCatalog(bank);
 assert.equal(new Set(bank.map(x=>x.id)).size,507);
 assert.equal(new Set(bank.map(x=>x.prompt.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,507);
 assert.ok(c.every(x=>/^b03-[a-z]{2}-\d{3}$/.test(x.id)&&QUALITY_KEYS.every(k=>Number.isInteger(x.quality[k])&&x.quality[k]>=1&&x.quality[k]<=5)));
 assert.ok([1,2,3,4,5].every(n=>c.some(x=>x.intensity===n)));assert.ok(c.every(x=>!x.adult||x.intensity>=4));
});
test('targets weak topics, maintains at least 8 across mixed catalog, valid short charades and options',()=>{
 for(const topic of Object.keys(TOPICS))assert.ok(bank.filter(x=>x.topics.includes(topic)).length>=8,topic);
 for(const topic of ['students','parties','chats','adultRedFlags','roast','couples','adultCheating','darkHumor','adultJealousy']){
  assert.ok(c.filter(x=>x.topics.includes(topic)).length>=4,topic);
 }
 assert.equal(c.filter(x=>x.game==='charades').length,20);assert.ok(c.filter(x=>x.game==='charades').every(x=>x.prompt.trim().split(/\s+/).length<=3));
 assert.equal(c.filter(x=>x.game==='sync').length,24);assert.ok(c.filter(x=>x.game==='sync').every(x=>x.choices.length===3&&new Set(x.choices).size===3));
});
test('every batch-03 adult card marked 18+ and specific adult topic; clean mode does not leak',()=>{
 for(const x of c.filter(x=>x.adult)){assert.ok(x.topics.includes('adult'));assert.ok(x.topics.some(t=>t!=='adult'&&adultTopic(t)));assert.ok(!x.topics.includes('family'));}
 for(const game of [...new Set(c.map(x=>x.game))]){
  const opts={game,mode:'random',topics:[],intensity:5,seed:'b03',count:1,audience:'safe',adultConsent:false};
  assert.ok(eligibleCards(bank,opts).every(x=>!x.adult));
  const mature={...opts,topics:['adult'],audience:'adult',adultConsent:true,exactIntensity:true,intensity:5};
  assert.ok(eligibleCards(bank,mature).every(x=>x.adult&&x.intensity===5));
  assert.throws(()=>selectTopicDeck(bank,{...mature,adultConsent:false}),e=>e instanceof TopicSelectionError&&e.code==='ADULT_CONSENT_REQUIRED');
 }
});
test('batch 03 strict adult themes and history remain hard gates in runtime',()=>{
 const opts={game:'truth',topics:['adult','adultJealousy'],intensity:5,seed:'b03-strict',count:1,audience:'adult',adultConsent:true};
 const all=eligibleCards(bank,opts);assert.ok(all.length>=3&&all.every(x=>x.adult&&x.topics.includes('adultJealousy')));
 const used=selectTopicDeck(bank,opts).usedIds;
 const other=selectTopicDeck(bank,{...opts,history:used});assert.ok(!used.includes(other.cards[0].id));
 assert.throws(()=>selectTopicDeck(bank,{...opts,history:all.map(x=>x.id)}),e=>e instanceof TopicSelectionError&&e.code==='INSUFFICIENT_CARDS'&&e.available===0);
});
