import {reviewOrdinaryV55P} from "../src/games/editorial-ordinary-v55-p.ts";
import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV44} from "../src/games/editorial-ordinary-v44.ts";
import {reviewOrdinaryV42} from "../src/games/editorial-ordinary-v42.ts";
import {reviewOrdinaryV39} from "../src/games/editorial-ordinary-v39.ts";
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
import {reviewLatestStock} from "../src/games/editorial-stock-v49.ts";
import {reviewV26Topics} from "../src/games/editorial-topics-v26.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {LOCAL_TOPIC_V21} from '../src/games/local-topic-v21.ts';
import {reviewRemainingTopics,remainingTopicRevisions} from '../src/games/editorial-local-remaining-topics-v25.ts';
import {remainingStockRevisions} from '../src/games/editorial-local-remaining-v25.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {trendingDeck,imposterGroups,phoneGroups,wrongGroups} from '../src/games/trending-data.ts';
import {freshDeck,syncGroups,identityGroups} from '../src/games/fresh-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
const moods=['party','memes','smart','spicy','holiday'];
const get=(g,m)=>g==='spy'?moodSpyPlaces(m):['five','alias','lie'].includes(g)?moodPrompts(g,m):['imposter','phone','wrong'].includes(g)?trendingDeck({imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups}[g],m,()=>.99):['sync','identity'].includes(g)?freshDeck({sync:syncGroups,identity:identityGroups}[g],m,()=>.99):newPartyDeck(g,m);
test('all 209 exact changed stock cards reached from actual public deck entry points; no duplicate cards inside any mood',()=>{
 let total=0;for(const [g,by] of Object.entries(remainingStockRevisions)){const hits=new Set();for(const m of moods){const c=get(g,m),serialized=c.map(x=>JSON.stringify(x));assert.equal(new Set(serialized).size,c.length,g+' '+m);for(const [old,replacement] of Object.entries(by)){const [effective]=reviewOrdinaryV55P(g,m,reviewOrdinaryV47K(g,m,reviewOrdinaryV45(g,m,reviewOrdinaryV44(g,m,reviewOrdinaryV42(g,m,reviewOrdinaryV39(g,m,reviewLatestStock(g,m,[replacement])))))));if(serialized.includes(JSON.stringify(effective)))hits.add(old);assert.ok(!serialized.includes(old),g+' '+old);}}
 assert.equal(hits.size,Object.keys(by).length,g);total+=hits.size;const clean=[...get(g,'party'),...get(g,'memes'),...get(g,'smart')];assert.deepEqual(get(g,'mix').map(x=>JSON.stringify(x)).sort(),clean.map(x=>JSON.stringify(x)).sort());}
 assert.equal(total,209);
});
test('all 182 constructor edits preserve stable IDs and adult flag, unedited cards untouched; no normalized duplicates',()=>{
 const revised=reviewRemainingTopics(LOCAL_TOPIC_V21);validateCatalog(revised);assert.equal(revised.length,LOCAL_TOPIC_V21.length);let n=0;
 for(const [i,c] of LOCAL_TOPIC_V21.entries()){const x=revised[i];if(Object.hasOwn(remainingTopicRevisions,c.id)){assert.equal(x.id,c.id);assert.equal(x.game,c.game);assert.equal(x.adult,c.adult);assert.notDeepEqual(x,c);n++}else assert.equal(x,c);}
 assert.equal(n,182);
});
test('actual lazy constructor exposes repaired cards only under allowed topics/context; no adult leakage in safe filters',async()=>{
 const revised=reviewThroughV39Topics(reviewV30Topics(reviewV29Topics(reviewV28Topics(reviewV26Topics(reviewRemainingTopics(LOCAL_TOPIC_V21))))));
 for(const game of Object.keys(remainingStockRevisions)){const deck=await topicCatalog.load(game),expected=revised.filter(c=>c.game===game&&(game!=='imposter'||!!c.pair)&&(game!=='wrong'||!!c.answer));assert.deepEqual(deck,expected,game);for(const card of deck.filter(c=>remainingTopicRevisions[c.id])){const sel={game,count:1,seed:'audit',mode:'selected',topics:card.topics.slice(0,1),intensity:5,audience:card.adult?'adult':'safe',adultConsent:card.adult};assert.ok(eligibleCards(deck,sel).some(x=>x.id===card.id),card.id);if(card.adult)assert.ok(!eligibleCards(deck,{...sel,audience:'safe',adultConsent:false,topics:[],mode:'random'}).some(x=>x.id===card.id));}}
});
