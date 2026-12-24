import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PARTY_TOPIC_PILOT as p} from '../src/games/topics-v15/party-topic-pilot.ts';
import {PARTY_TOPIC_BATCH_02 as b} from '../src/games/topics-v15/party-topic-batch-02.ts';
import {PARTY_TOPIC_BATCH_03 as c} from '../src/games/topics-v15/party-topic-batch-03.ts';
import {PARTY_TOPIC_BATCH_04 as d} from '../src/games/topics-v15/party-topic-batch-04.ts';
import {PARTY_TOPIC_BATCH_05 as e,PARTY_TOPIC_BATCH_05_CANDIDATES as ec} from '../src/games/topics-v15/party-topic-batch-05.ts';
import {PARTY_TOPIC_BATCH_06 as f,PARTY_TOPIC_BATCH_06_CANDIDATES as fc} from '../src/games/topics-v15/party-topic-batch-06.ts';
import {TOPICS,adultTopic,validateCatalog,eligibleCards,selectTopicDeck,TopicSelectionError} from '../src/games/topics-v15/party-topic-engine.ts';
import {scoreEditorial,passesEditorialThreshold} from '../src/games/topics-v15/party-topic-editorial.ts';
const bank=[...p,...b,...c,...d,...e,...f],candidate=[...p,...b,...c,...d,...ec,...fc];
const normalize=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const games=['spy','imposter','identity','alias','phone','wrong','lie','court','caption','ranking','story','auction'];
test('200 new rows, combined inventory 1107 unique normalized prompts and stable ids',()=>{
 assert.equal(f.length,200);assert.equal(f.filter(x=>x.adult).length,84);
 assert.equal(bank.length,1107);assert.equal(bank.filter(x=>x.adult).length,500);
 validateCatalog(bank);assert.equal(new Set(bank.map(x=>normalize(x.prompt))).size,1107);assert.equal(new Set(bank.map(x=>x.id)).size,1107);
 assert.deepEqual([1,2,3,4,5].map(i=>f.filter(x=>x.intensity===i).length),[24,79,13,60,24]);
 for(const topic of Object.keys(TOPICS))assert.ok(bank.filter(x=>x.topics.includes(topic)).length>=11,topic);
});
test('weighted quality gate holds out 12 lower-scoring safe cards and candidate inventory stays auditable',()=>{
 assert.ok(f.every(x=>x.editorialScore===scoreEditorial(x.editorial)));
 assert.equal(fc.length,188);assert.equal(fc.filter(x=>x.adult).length,84);
 assert.ok(fc.every(x=>passesEditorialThreshold(x.editorial)));
 assert.equal(f.filter(x=>!passesEditorialThreshold(x.editorial)).length,12);
 assert.equal(candidate.length,1085);validateCatalog(candidate);
});
test('12 underserved mechanics, safe and adult levels, and valid payloads with unique unordered pairs',()=>{
 games.forEach((g,i)=>{assert.equal(f.filter(x=>x.game===g).length,i<8?17:16,g);assert.equal(f.filter(x=>x.game===g&&x.adult).length,7,g);});
 const spies=f.filter(x=>x.game==='spy');assert.ok(spies.every(x=>x.roles.length===6&&new Set(x.roles.map(normalize)).size===6));
 const imp=bank.filter(x=>x.game==='imposter');assert.ok(imp.every(x=>x.pair.length===2&&new Set(x.pair.map(normalize)).size===2));
 assert.equal(new Set(imp.map(x=>x.pair.map(normalize).sort().join('|'))).size,imp.length);
 const alias=f.filter(x=>x.game==='alias');assert.ok(alias.every(x=>x.forbidden.length===3&&new Set(x.forbidden.map(normalize)).size===3&&!x.forbidden.map(normalize).includes(normalize(x.prompt))));
 assert.ok(f.filter(x=>x.game==='wrong').every(x=>x.answer&&x.prompt.endsWith('?')));
 assert.ok(f.filter(x=>x.game==='caption').every(x=>x.prompt.includes('воображаемый кадр')));
 for(const g of games){
  const opts={game:g,mode:'random',topics:[],intensity:5,seed:'b06',count:1,audience:'safe',adultConsent:false};
  const safe=eligibleCards(fc,opts);assert.ok(safe.length>0&&safe.every(x=>!x.adult),g);
  const adult={...opts,topics:['adult'],audience:'adult',adultConsent:true,exactIntensity:true,intensity:5};
  const hot=eligibleCards(fc,adult);assert.ok(hot.length>0&&hot.every(x=>x.adult&&x.intensity===5&&x.topics.some(t=>t!=='adult'&&adultTopic(t))),g);
  assert.throws(()=>selectTopicDeck(fc,{...adult,adultConsent:false}),err=>err instanceof TopicSelectionError&&err.code==='ADULT_CONSENT_REQUIRED');
 }
});
test('source references are attached; strict filters never silently relax adult categories',()=>{
 assert.equal(f.filter(x=>x.reference).length,14);
 assert.equal(f.filter(x=>x.topics.includes('memes')).length,12);
 assert.ok(f.filter(x=>x.topics.includes('memes')).every(x=>x.reference==='https://www.mlg.ru/ratings/research/15270/'));
 assert.equal(f.find(x=>x.id==='b06-wr-009').answer,'Три');
 assert.ok(f.find(x=>x.id==='b06-wr-009').reference.startsWith('https://www.noaa.gov/'));
 assert.ok(f.find(x=>x.id==='b06-wr-010').reference.startsWith('https://science.nasa.gov/'));
 const opts={game:'spy',topics:['adult','adultRedFlags'],exclude:['adultFlirt'],intensity:4,exactIntensity:true,seed:'b06-history',count:1,audience:'adult',adultConsent:true};
 const all=eligibleCards(fc,opts);assert.ok(all.length>0&&all.every(x=>x.adult&&x.intensity===4&&x.topics.includes('adultRedFlags')&&!x.topics.includes('adultFlirt')));
 assert.throws(()=>selectTopicDeck(fc,{...opts,history:all.map(x=>x.id)}),err=>err instanceof TopicSelectionError&&err.code==='INSUFFICIENT_CARDS'&&err.available===0);
});
