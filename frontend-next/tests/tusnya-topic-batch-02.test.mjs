import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PARTY_TOPIC_PILOT as pilot} from '../../supabase/functions/_shared/party-topic-pilot.ts';
import {PARTY_TOPIC_BATCH_02 as batch} from '../../supabase/functions/_shared/party-topic-batch-02.ts';
import {TOPICS,GAME_IDS,QUALITY_KEYS,adultTopic,validateCatalog,eligibleCards,selectTopicDeck,TopicSelectionError} from '../../supabase/functions/_shared/party-topic-engine.ts';
const bank=[...pilot,...batch];
test('batch 02 contains 182 authored unique cards, 53 adult; combined bank reaches 307 and all 21 mechanics',()=>{
 assert.equal(batch.length,182);assert.equal(batch.filter(x=>x.adult).length,53);assert.equal(bank.length,307);
 validateCatalog(bank);assert.equal(new Set(bank.map(x=>x.id)).size,307);
 assert.equal(new Set(bank.map(x=>x.prompt.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim())).size,307);
 assert.deepEqual([...new Set(bank.map(c=>c.game))].sort(),[...GAME_IDS].sort());
 assert.ok(batch.every(c=>c.id.startsWith('b02-')&&QUALITY_KEYS.every(k=>Number.isInteger(c.quality[k])&&c.quality[k]>=1&&c.quality[k]<=5)));
});
test('all 57 strict topics now have at least 5 combined cards, underrepresented themes targeted',()=>{
 for(const topic of Object.keys(TOPICS)){
  const old=pilot.filter(c=>c.topics.includes(topic)).length,added=batch.filter(c=>c.topics.includes(topic)).length;
  assert.ok(old+added>=5,topic);
  if(old<5)assert.ok(added>=5-old,topic);
 }
});
test('payloads checked for all game shapes; authored factual clues have primary-source references',()=>{
 for(const c of batch.filter(c=>c.game==='svoyak')){assert.ok(/^https:\/\//.test(c.reference));assert.equal(c.choices.length,4);assert.ok(c.choices.includes(c.answer));}
 assert.equal(batch.filter(c=>c.game==='svoyak').length,8);
 assert.ok(batch.filter(c=>c.game==='charades').every(c=>c.prompt.split(/\s+/).length<=3));
 assert.ok(batch.filter(c=>c.game==='spy').every(c=>c.roles.length===6));
 assert.ok(batch.filter(c=>c.game==='imposter').every(c=>c.pair.length===2));
 assert.ok(batch.filter(c=>c.game==='alias').every(c=>c.forbidden.length===3));
 for(const c of batch.filter(c=>c.adult))assert.ok(c.topics.includes('adult')&&c.topics.some(x=>x!=='adult'&&adultTopic(x))&&!c.topics.includes('family'));
});
test('new batch respects every filter, maintains adult gate and strictly exhausts chosen topic',()=>{
 for(const game of GAME_IDS)for(const topic of Object.keys(TOPICS)){
  const adult=adultTopic(topic);
  const p={game,topics:[topic],exclude:[],intensity:5,seed:'b02',count:1,audience:adult?'adult':'safe',adultConsent:adult};
  const cards=eligibleCards(bank,p);
  for(const c of cards)assert.ok(c.game===game&&c.topics.includes(topic)&&c.adult===adult);
  if(cards.length){assert.ok(selectTopicDeck(bank,p).cards[0].topics.includes(topic));}
 }
 const q={game:'sync',topics:['adult','adultCheating'],intensity:5,seed:'b02',count:1,audience:'adult',adultConsent:true};
 const picked=selectTopicDeck(bank,q).cards[0];assert.ok(picked.adult&&picked.topics.includes('adultCheating'));
 const full=eligibleCards(bank,q).map(c=>c.id);
 assert.throws(()=>selectTopicDeck(bank,{...q,history:full}),e=>e instanceof TopicSelectionError&&e.code==='INSUFFICIENT_CARDS'&&e.available===0);
 assert.throws(()=>selectTopicDeck(bank,{...q,adultConsent:false}),e=>e instanceof TopicSelectionError&&e.code==='ADULT_CONSENT_REQUIRED');
});
