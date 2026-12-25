import {reviewV31Topics} from "../src/games/editorial-topics-v31.ts";
import {reviewV32Topics} from "../src/games/editorial-topics-v32.ts";
import {reviewV33Topics} from "../src/games/editorial-topics-v33.ts";
import {reviewV34Topics} from "../src/games/editorial-topics-v34.ts";
import {reviewV35Topics} from "../src/games/editorial-topics-v35.ts";
import {reviewV35bTopics} from "../src/games/editorial-topics-v35b.ts";
import {reviewV36Topics} from "../src/games/editorial-topics-v36.ts";
import {reviewV37Topics} from "../src/games/editorial-topics-v37.ts";
import {reviewV37bTopics} from "../src/games/editorial-topics-v37b.ts";
import {reviewV36bTopics} from "../src/games/editorial-topics-v36b.ts";
import {reviewV38Topics} from "../src/games/editorial-topics-v38.ts";
import {reviewV39Topics} from "../src/games/editorial-topics-v39.ts";
import {reviewV40Topics} from "../src/games/editorial-topics-v40.ts";
import {reviewV41Topics} from "../src/games/editorial-topics-v41.ts";
import {reviewV42Topics} from "../src/games/editorial-topics-v42.ts";
import {reviewV43Topics} from "../src/games/editorial-topics-v43.ts";
import {reviewV44Topics} from "../src/games/editorial-topics-v44.ts";
import {reviewV45Topics} from "../src/games/editorial-topics-v45.ts";
import {reviewV46Topics} from "../src/games/editorial-topics-v46.ts";
import {reviewV49Topics} from "../src/games/editorial-topics-v49.ts";
import {reviewV50Topics} from "../src/games/editorial-topics-v50.ts";
import {reviewV53Topics} from "../src/games/editorial-topics-v53.ts";
import {reviewV54V55Topics} from "../src/games/editorial-topics-v54-v55.ts";
import {reviewV56Topics} from "../src/games/editorial-topics-v56.ts";
import {reviewV37SocialTopics} from "../src/games/editorial-topics-v37-social.ts";
const reviewThroughV39Topics=cards=>reviewV37SocialTopics(reviewV56Topics(reviewV54V55Topics(reviewV53Topics(reviewV50Topics(reviewV49Topics(reviewV46Topics(reviewV45Topics(reviewV44Topics(reviewV43Topics(reviewV42Topics(reviewV41Topics(reviewV40Topics(reviewV39Topics(reviewV38Topics(reviewV36bTopics(reviewV37bTopics(reviewV37Topics(reviewV36Topics(reviewV35bTopics(reviewV35Topics(reviewV34Topics(reviewV33Topics(reviewV32Topics(reviewV31Topics(cards)))))))))))))))))))))))));
import {reviewV30Topics} from "../src/games/editorial-topics-v30.ts";
import {reviewV29Topics} from "../src/games/editorial-topics-v29.ts";
import {reviewV28Topics} from "../src/games/editorial-topics-v28.ts";
import {reviewV26Topics} from "../src/games/editorial-topics-v26.ts";
import {refineConstructorV25} from "../src/games/editorial-constructor-v25.ts";
import {reviewRemainingTopics} from "../src/games/editorial-local-remaining-topics-v25.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTopicCatalogLoader,topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {LOCAL_TOPIC_V21} from '../src/games/local-topic-v21.ts';
import {NEVER_TOPIC_V21} from '../src/games/never-topic-v21.ts';
import {GAME_IDS,selectTopicDeck} from '../src/games/topics-v15/party-topic-engine.ts';

test('lazy bank preserves every published ID with explicit editorial overlay and strict per-game selection',async()=>{
 const old=[...LOCAL_TOPIC_V21,...NEVER_TOPIC_V21];assert.equal(new Set(old.map(c=>c.id)).size,3335);
 const collected=[];
 for(const game of GAME_IDS.filter(x=>x!=='svoyak')){
  const actual=await topicCatalog.load(game),expected=reviewThroughV39Topics(reviewV30Topics(reviewV29Topics(reviewV28Topics(reviewV26Topics(game==='never'?refineConstructorV25(NEVER_TOPIC_V21):reviewRemainingTopics(refineConstructorV25(LOCAL_TOPIC_V21)))))));
  assert.deepEqual(actual.filter(c=>c.game===game),expected.filter(c=>c.game===game));collected.push(...actual.filter(c=>c.game===game));
  const wanted=expected.find(c=>c.game===game&&!c.adult&&c.intensity<=3);
  const sel={game,count:1,seed:'lazy-regression',topics:[wanted.topics[0]],mode:'selected',intensity:3,audience:'safe',adultConsent:false,history:[wanted.id]};
  const compare=(catalog)=>{try{return selectTopicDeck(catalog,sel).cards.map(c=>c.id);}catch(e){return e.code;}};
  assert.deepEqual(compare(actual),compare(expected));
 }
 assert.deepEqual(collected.map(c=>c.id).sort(),old.map(c=>c.id).sort());
});
test('loads lazily, shares concurrent requests and keeps successful banks for offline return',async()=>{
 let local=0,never=0,resolve;const row=LOCAL_TOPIC_V21[0];
 const l=createTopicCatalogLoader({local:()=>{local++;return new Promise(r=>resolve=r)},never:async()=>{never++;return NEVER_TOPIC_V21}});
 assert.equal(l.peek('truth'),undefined);assert.equal(local,0);assert.equal(never,0);
 const a=l.load('truth'),b=l.load('dare');await Promise.resolve();assert.equal(local,1);resolve([row]);assert.equal((await a)[0],row);assert.deepEqual(await b,[]);
 assert.equal(l.peek('truth')[0],row);assert.equal((await l.load('truth'))[0],row);assert.equal(local,1);assert.equal(never,0);
 await l.load('never');assert.equal(never,1);assert.equal(local,1);
});
test('failed or empty lazy response does not fall back, retry can recover',async()=>{
 let attempts=0;const l=createTopicCatalogLoader({local:async()=>{attempts++;if(attempts===1)throw Error('offline');if(attempts===2)return [];return LOCAL_TOPIC_V21},never:async()=>NEVER_TOPIC_V21});
 await assert.rejects(l.load('truth'),/offline/);assert.equal(l.peek('truth'),undefined);
 await assert.rejects(l.load('truth'),/Empty/);assert.equal(l.peek('truth'),undefined);
 assert.deepEqual(await l.load('truth'),LOCAL_TOPIC_V21.filter(c=>c.game==='truth'));assert.equal(attempts,3);
});
