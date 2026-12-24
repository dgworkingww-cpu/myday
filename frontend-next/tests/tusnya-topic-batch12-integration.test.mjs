import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {LOCAL_TOPIC_V16} from '../src/games/local-topic-v16.ts';
import {NEVER_TOPIC_V15} from '../src/games/never-topic-v15.ts';
import {PARTY_TOPIC_BATCH_11_CANDIDATES as b11} from '../src/games/topics-v15/party-topic-batch-11.ts';
import {PARTY_TOPIC_BATCH_12_CANDIDATES as b12} from '../src/games/topics-v15/party-topic-batch-12.ts';
import {TOPICS,validateCatalog,eligibleCards,selectTopicDeck} from '../src/games/topics-v15/party-topic-engine.ts';
import {passesEditorialThreshold} from '../src/games/topics-v15/party-topic-editorial.ts';
import {topicSelection,initialTopicDraft} from '../src/games/topic-constructor-model.ts';
import {saveFeedbackChoice,clearGameFeedback} from '../src/games/card-feedback-storage.ts';
const all=[...LOCAL_TOPIC_V16,...NEVER_TOPIC_V15], approved=[...b11,...b12], added=all.filter(c=>/^b1[12]-/.test(c.id));
const old=all.filter(c=>!/^b1[12]-/.test(c.id));
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
test('batches 11–12 append precisely 432 new editor-approved local cards',()=>{
 assert.deepEqual([b11.length,b12.length],[216,216]);assert.equal(approved.length,432);assert.ok(approved.every(c=>passesEditorialThreshold(c.editorial)));
 assert.equal(new Set(all.map(c=>c.id)).size,2175);assert.equal(added.length,432);assert.equal(added.filter(c=>c.adult).length,214);assert.equal(all.filter(c=>c.adult).length,1062);
 assert.deepEqual(new Set(added.map(c=>c.id)),new Set(approved.map(c=>c.id)));assert.equal(Object.keys(TOPICS).length,57);assert.equal(new Set(all.flatMap(c=>c.topics)).size,57);
 assert.ok(all.every(c=>c.game!=='svoyak'&&!('quiz' in c)&&(!c.answer||c.game==='wrong')&&(!c.roles||c.game==='spy')&&(!c.choices||c.game==='sync')&&(!c.pair||c.game==='imposter')));validateCatalog(all);
});
test('V17 saved content IDs and payload bytes unchanged',()=>{
 assert.equal(hash(LOCAL_TOPIC_V16.slice(0,1579)),'94359797c073f4e5ca41afee43e1e42cacc1d69f23567db50a88ecc869a074fa');assert.equal(hash(NEVER_TOPIC_V15),'da89e8940b7ad60df65af8271d8239405390b4122b91bcf763c8a62652948b08');assert.equal(old.length,1743);
});
for(const game of new Set(added.map(c=>c.game)))test(game+' new exact filters, age gates, history, feedback and exhaustion',()=>{
 const history=old.filter(c=>c.game===game).map(c=>c.id),base={game,count:1,topics:[],mode:'random',seed:'batch12',intensity:3,audience:'safe',adultConsent:false,history};const safe=eligibleCards(all,base);assert.ok(safe.length>0);const topic=safe[0].topics[0];const filters={...base,mode:'selected',topics:[topic]};const matching=eligibleCards(all,filters);const result=selectTopicDeck(all,filters);assert.ok(matching.includes(result.cards[0]));assert.ok(result.cards[0].topics.includes(topic)&&!result.cards[0].adult);assert.throws(()=>selectTopicDeck(all,{...filters,history:[...history,...matching.map(c=>c.id)]}),{code:'INSUFFICIENT_CARDS'});
 const adult={...base,topics:['adult'],mode:'selected',audience:'adult',adultConsent:true,intensity:5};const hot=eligibleCards(all,adult);assert.ok(hot.length>0&&hot.every(c=>c.adult&&c.game===game));assert.throws(()=>selectTopicDeck(all,{...adult,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 clearGameFeedback(game);for(const row of matching)saveFeedbackChoice(game,row.id,'boring');const draft={...initialTopicDraft,topics:[topic],mode:'selected',count:1};assert.throws(()=>selectTopicDeck(all,topicSelection(game,draft,false,history)),{code:'INSUFFICIENT_CARDS'});clearGameFeedback(game);
});
