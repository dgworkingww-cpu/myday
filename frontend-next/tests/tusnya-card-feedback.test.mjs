import test from 'node:test';
import assert from 'node:assert/strict';
import {addFeedback,normalizeFeedback,aggregateFeedback,clearCardFeedback,feedbackFilters} from '../src/games/card-feedback.ts';
import {selectTopicDeck,TopicSelectionError} from '../src/games/topics-v15/party-topic-engine.ts';
import {saveFeedbackChoice,readCardFeedback,clearGameFeedback,exportLocalFeedback} from '../src/games/card-feedback-storage.ts';
const plain=x=>JSON.parse(JSON.stringify(x));
test('same button deduplicates, rating can change, reports coexist, optional reset',()=>{
 let s=addFeedback(normalizeFeedback(null),'card-001','laugh');
 assert.equal(addFeedback(s,'card-001','laugh'),s);
 s=addFeedback(s,'card-001','boring');s=addFeedback(s,'card-001','wrong');s=addFeedback(s,'card-001','repeat');
 assert.equal(addFeedback(s,'card-001','wrong'),s);
 assert.deepEqual(plain(s),{'card-001':{rating:'boring',reports:['repeat','wrong']}});
 assert.deepEqual(plain(clearCardFeedback(s,'card-001')),{});
});
test('privacy normalize strips malformed rows and properties, aggregate contains only known keys',()=>{
 const s=normalizeFeedback({'card-001':{rating:'great',reports:['audio','audio','unknown'],name:'private',answer:'private',userId:123},'invalid ID':{rating:'laugh'},'card-002':{rating:'unknown',reports:[]}});
 assert.deepEqual(plain(s),{'card-001':{rating:'great',reports:['audio']}});
 const e=aggregateFeedback({flag:s,secret:s});assert.equal(e.cards.length,1);assert.deepEqual(Object.keys(e.cards[0]),['game','cardId','counts']);assert.equal(e.cards[0].counts.great,1);assert.equal(e.cards[0].counts.audio,1);assert.ok(!JSON.stringify(e).includes('private'));
});
test('strict engine rejects blocked IDs after ordinary seen history cleared, and exhaustion never falls back',()=>{
 const quality={interest:5,originality:5,emotionalReaction:5,relevance:5,naturalness:5};
 const catalog=[{id:'card-001',game:'flag',prompt:'Первая ситуация',topics:['humor'],quality,intensity:2,adult:false},{id:'card-002',game:'flag',prompt:'Вторая ситуация',topics:['humor'],quality,intensity:2,adult:false},{id:'card-003',game:'flag',prompt:'Другая тема',topics:['money'],quality,intensity:2,adult:false}];
 let s=addFeedback(normalizeFeedback(null),'card-001','boring');let p={game:'flag',count:1,topics:['humor'],mode:'selected',seed:'test',intensity:3,audience:'safe',adultConsent:false,history:[],...feedbackFilters(s)};
 assert.deepEqual(selectTopicDeck(catalog,p).usedIds,['card-002']);
 s=addFeedback(s,'card-002','repeat');p={...p,...feedbackFilters(s)};
 assert.throws(()=>selectTopicDeck(catalog,p),e=>e instanceof TopicSelectionError&&e.code==='INSUFFICIENT_CARDS'&&e.available===0);
 s=clearCardFeedback(s,'card-001');assert.deepEqual(selectTopicDeck(catalog,{...p,...feedbackFilters(s)}).usedIds,['card-001']);
});
test('local memory store scopes games, dedup and explicit reset, export does not include player data',()=>{
 clearGameFeedback('flag');clearGameFeedback('sync');
 saveFeedbackChoice('flag','card-001','laugh');saveFeedbackChoice('flag','card-001','laugh');
 saveFeedbackChoice('sync','card-001','boring');
 assert.equal(readCardFeedback('flag')['card-001'].rating,'laugh');assert.equal(readCardFeedback('sync')['card-001'].rating,'boring');
 assert.equal(exportLocalFeedback().cards.length,2);clearGameFeedback('flag');assert.equal(exportLocalFeedback().cards.length,1);
});
