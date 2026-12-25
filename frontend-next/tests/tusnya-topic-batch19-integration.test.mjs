import test from 'node:test';
import assert from 'node:assert/strict';
import {LOCAL_TOPIC_V20} from '../src/games/local-topic-v20.ts';
import {NEVER_TOPIC_V20} from '../src/games/never-topic-v20.ts';
import {LOCAL_TOPIC_V21} from '../src/games/local-topic-v21.ts';
import {NEVER_TOPIC_V21} from '../src/games/never-topic-v21.ts';
import {PARTY_TOPIC_BATCH_17_CANDIDATES as b17} from '../src/games/topics-v15/party-topic-batch-17.ts';
import {PARTY_TOPIC_BATCH_18_CANDIDATES as b18} from '../src/games/topics-v15/party-topic-batch-18.ts';
import {PARTY_TOPIC_BATCH_19_CANDIDATES as b19} from '../src/games/topics-v15/party-topic-batch-19.ts';
import {validateCatalog,eligibleCards,selectTopicDeck} from '../src/games/topics-v15/party-topic-engine.ts';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {passesEditorialThreshold} from '../src/games/topics-v15/party-topic-editorial.ts';
const old=[...LOCAL_TOPIC_V20,...NEVER_TOPIC_V20],all=[...LOCAL_TOPIC_V21,...NEVER_TOPIC_V21],added=[...b17,...b18,...b19];
const norm=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('B17–19 preserve entire frozen V20 projections and add only 699 approved nonduplicate cards',()=>{
 assert.deepEqual(LOCAL_TOPIC_V21.slice(0,LOCAL_TOPIC_V20.length),LOCAL_TOPIC_V20);assert.deepEqual(NEVER_TOPIC_V21.slice(0,NEVER_TOPIC_V20.length),NEVER_TOPIC_V20);
 assert.deepEqual(LOCAL_TOPIC_V21.slice(LOCAL_TOPIC_V20.length),added.filter(c=>c.game!=='never'));assert.deepEqual(NEVER_TOPIC_V21.slice(NEVER_TOPIC_V20.length),added.filter(c=>c.game==='never'));
 assert.equal(old.length,2636);assert.equal(all.length,3335);assert.equal(added.length,699);assert.equal(added.filter(c=>c.adult).length,366);assert.equal(all.filter(c=>c.adult).length,1676);
 assert.equal(new Set(all.map(c=>c.id)).size,all.length);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,all.length);assert.ok(added.every(c=>passesEditorialThreshold(c.editorial)));validateCatalog(all);
});
test('new active constructor cards add no exact stock overlaps; one independently approved historical Alias overlap removed',()=>{const r=JSON.parse(execFileSync(process.execPath,['--experimental-strip-types',fileURLToPath(new URL('./tusnya-v21-local-active-counts.mjs',import.meta.url))],{encoding:'utf8'}));assert.equal(r.exactOverlap,12);assert.equal(r.constructorRows,3335);assert.equal(r.oldRows,1842);assert.equal(r.oldDistinct,1842);assert.equal(r.localCombinedDistinct,5165);});
for(const game of new Set(added.map(c=>c.game)))test(game+' new cards preserve audience, exact tags, exclusions, history, depletion',()=>{
 const history=old.filter(c=>c.game===game).map(c=>c.id),base={game,count:1,topics:[],mode:'random',seed:'batch19',intensity:3,audience:'safe',adultConsent:false,history};const safe=eligibleCards(all,base);assert.ok(safe.length>0&&safe.every(c=>!c.adult&&c.game===game));const topic=safe[0].topics[0];const filters={...base,mode:'selected',topics:[topic]};const matching=eligibleCards(all,filters);const result=selectTopicDeck(all,filters);assert.ok(matching.includes(result.cards[0]));assert.ok(result.cards[0].topics.includes(topic)&&!result.cards[0].adult);assert.equal(eligibleCards(all,{...base,exclude:[topic]}).some(c=>c.topics.includes(topic)),false);assert.throws(()=>selectTopicDeck(all,{...filters,history:[...history,...matching.map(c=>c.id)]}),{code:'INSUFFICIENT_CARDS'});
 const adult={...base,topics:['adult'],mode:'selected',audience:'adult',adultConsent:true,intensity:5};const hot=eligibleCards(all,adult);assert.ok(hot.length>0&&hot.every(c=>c.adult&&c.game===game));assert.throws(()=>selectTopicDeck(all,{...adult,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
});

test('current quality overlays introduce no new exact overlap against ordinary decks',()=>{const get=args=>JSON.parse(execFileSync(process.execPath,['--experimental-strip-types',fileURLToPath(new URL('./tusnya-v21-local-active-counts.mjs',import.meta.url)),...args],{encoding:'utf8'}));const old=get([]),current=get(['--quality']);assert.equal(current.constructorRows,3335);assert.deepEqual([...current.overlap].sort(),[...old.overlap].sort());assert.equal(current.oldRows,1842);assert.equal(current.oldDistinct,1842);assert.equal(current.localCombinedDistinct,5165);});
