import test from 'node:test';
import assert from 'node:assert/strict';
import {LOCAL_TOPIC_V16} from '../src/games/local-topic-v16.ts';
import {NEVER_TOPIC_V15} from '../src/games/never-topic-v15.ts';
import {LOCAL_TOPIC_V20} from '../src/games/local-topic-v20.ts';
import {NEVER_TOPIC_V20} from '../src/games/never-topic-v20.ts';
import {PARTY_TOPIC_BATCH_15_CANDIDATES as b15} from '../src/games/topics-v15/party-topic-batch-15.ts';
import {PARTY_TOPIC_BATCH_16_CANDIDATES as b16} from '../src/games/topics-v15/party-topic-batch-16.ts';
import {validateCatalog,eligibleCards,selectTopicDeck} from '../src/games/topics-v15/party-topic-engine.ts';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {passesEditorialThreshold} from '../src/games/topics-v15/party-topic-editorial.ts';
const old=[...LOCAL_TOPIC_V16,...NEVER_TOPIC_V15],all=[...LOCAL_TOPIC_V20,...NEVER_TOPIC_V20],reserved=new Set(['b16-sp-005','b16-id-005']),added=[...b15,...b16].filter(c=>!reserved.has(c.id));
const norm=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('B15–16 preserve entire frozen V19 projections and add only 461 approved nonduplicate cards',()=>{
 assert.deepEqual(LOCAL_TOPIC_V20.slice(0,LOCAL_TOPIC_V16.length),LOCAL_TOPIC_V16);assert.deepEqual(NEVER_TOPIC_V20.slice(0,NEVER_TOPIC_V15.length),NEVER_TOPIC_V15);
 assert.deepEqual(LOCAL_TOPIC_V20.slice(LOCAL_TOPIC_V16.length),added.filter(c=>c.game!=='never'));assert.deepEqual(NEVER_TOPIC_V20.slice(NEVER_TOPIC_V15.length),added.filter(c=>c.game==='never'));
 assert.equal(old.length,2175);assert.equal(all.length,2636);assert.equal(added.length,461);assert.equal(added.filter(c=>c.adult).length,248);assert.equal(all.filter(c=>c.adult).length,1310);
 assert.equal(new Set(all.map(c=>c.id)).size,all.length);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,all.length);assert.ok(added.every(c=>passesEditorialThreshold(c.editorial)));validateCatalog(all);assert.equal(b16.filter(c=>reserved.has(c.id)).length,2);assert.ok(all.every(c=>!reserved.has(c.id)));
});
test('new active constructor cards add no exact stock overlaps; one independently approved historical Alias overlap removed',()=>{const r=JSON.parse(execFileSync(process.execPath,['--experimental-strip-types',fileURLToPath(new URL('./tusnya-v20-local-active-counts.mjs',import.meta.url))],{encoding:'utf8'}));assert.equal(r.exactOverlap,12);assert.equal(r.constructorRows,2636);assert.equal(r.oldRows,1842);assert.equal(r.oldDistinct,1842);assert.equal(r.localCombinedDistinct,4466);});
for(const game of new Set(added.map(c=>c.game)))test(game+' new cards preserve audience, exact tags, exclusions, history, depletion',()=>{
 const history=old.filter(c=>c.game===game).map(c=>c.id),base={game,count:1,topics:[],mode:'random',seed:'batch16',intensity:3,audience:'safe',adultConsent:false,history};const safe=eligibleCards(all,base);assert.ok(safe.length>0&&safe.every(c=>!c.adult&&c.game===game));const topic=safe[0].topics[0];const filters={...base,mode:'selected',topics:[topic]};const matching=eligibleCards(all,filters);const result=selectTopicDeck(all,filters);assert.ok(matching.includes(result.cards[0]));assert.ok(result.cards[0].topics.includes(topic)&&!result.cards[0].adult);assert.equal(eligibleCards(all,{...base,exclude:[topic]}).some(c=>c.topics.includes(topic)),false);assert.throws(()=>selectTopicDeck(all,{...filters,history:[...history,...matching.map(c=>c.id)]}),{code:'INSUFFICIENT_CARDS'});
 const adult={...base,topics:['adult'],mode:'selected',audience:'adult',adultConsent:true,intensity:5};const hot=eligibleCards(all,adult);assert.ok(hot.length>0&&hot.every(c=>c.adult&&c.game===game));assert.throws(()=>selectTopicDeck(all,{...adult,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
});
