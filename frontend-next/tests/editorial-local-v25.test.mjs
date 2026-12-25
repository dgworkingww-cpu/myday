import {reviewOrdinaryV50L} from "../src/games/editorial-ordinary-v50-l.ts";
import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV46J} from "../src/games/editorial-ordinary-v46-j.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV44} from "../src/games/editorial-ordinary-v44.ts";
import {reviewOrdinaryV43} from "../src/games/editorial-ordinary-v43.ts";
import {reviewOrdinaryV39} from "../src/games/editorial-ordinary-v39.ts";
import {reviewV54Local} from "../src/games/editorial-stock-v54-local.ts";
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
import {ORDINARY_EDITORIAL_V25} from "../src/games/editorial-local-v25.ts";
import {CONSTRUCTOR_EDITORIAL_V25,refineConstructorV25} from "../src/games/editorial-constructor-v25.ts";
import {moodPrompts} from '../src/games/party-data.ts';
import {flagGroups,freshDeck} from '../src/games/fresh-data.ts';
import {LOCAL_TOPIC_V21} from '../src/games/local-topic-v21.ts';
import {NEVER_TOPIC_V21} from '../src/games/never-topic-v21.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const moods=['party','memes','smart','spicy','holiday'];
const groups=Object.keys(ORDINARY_EDITORIAL_V25);
const norm=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const actual=(g,m)=>g==='flag'?freshDeck(flagGroups,m,()=>.999999):moodPrompts(g,m);
test('all 266 reviewed stock substitutions reach actual six-game mood selectors; no age leakage and exact distinctness',()=>{
 let count=0,total=0;
 for(const g of groups){
  for(const m of moods){
   const deck=actual(g,m);total+=deck.length;
   assert.equal(new Set(deck.map(norm)).size,deck.length,g+' '+m);
   const map=ORDINARY_EDITORIAL_V25[g][m]??{};
   for(const [old,fresh] of Object.entries(map)){const [effective]=reviewOrdinaryV50L(g,m,reviewOrdinaryV47K(g,m,reviewOrdinaryV46J(g,m,reviewOrdinaryV45(g,m,reviewOrdinaryV44(g,m,reviewOrdinaryV43(g,m,reviewOrdinaryV39(g,m,reviewV54Local(g,m,reviewLatestStock(g,m,[fresh])))))))));assert.ok(deck.includes(effective),g+' '+m+' '+effective);assert.ok(!deck.includes(old),g+' obsolete '+old);count++;}
  }
  const ordinary=actual(g,'mix');
  assert.ok(actual(g,'spicy').every(v=>!ordinary.includes(v)));
  assert.ok(actual(g,'holiday').every(v=>!ordinary.includes(v)));
 }
 assert.equal(count,266);assert.equal(total,733);
});
test('187 reviewed constructor IDs rewrite only prompts, all real payload fields unchanged; strict filter and short crocodile',async()=>{
 const raw=[...LOCAL_TOPIC_V21,...NEVER_TOPIC_V21],reviewed=refineConstructorV25(raw);
 const patches=Object.entries(CONSTRUCTOR_EDITORIAL_V25);
 assert.equal(patches.length,187);
 assert.equal(reviewed.length,raw.length);assert.equal(new Set(reviewed.map(c=>norm(c.prompt))).size,reviewed.length);validateCatalog(reviewed);
 for(let i=0;i<raw.length;i++){
  const before=raw[i],after=reviewed[i],patch=CONSTRUCTOR_EDITORIAL_V25[before.id];
  if(!patch)assert.deepEqual(before,after);
  else{assert.equal(before.prompt,patch.before);assert.equal(after.prompt,patch.after);assert.deepEqual({...after,prompt:before.prompt},before);}
 }
 for(const game of groups){
  const cards=await topicCatalog.load(game);
  assert.deepEqual(cards,reviewThroughV39Topics(reviewV30Topics(reviewV29Topics(reviewV28Topics(reviewV26Topics(reviewed.filter(c=>c.game===game)))))));
  const options={game,count:1,seed:'editorial-v25',topics:[],mode:'random',intensity:5,audience:'safe',adultConsent:false};
  assert.ok(eligibleCards(cards,options).every(c=>!c.adult),game);
  const adult={...options,audience:'adult',adultConsent:true,topics:['adult']};
  assert.ok(eligibleCards(cards,adult).every(c=>c.adult),game);
 }
 for(const m of moods)assert.ok(moodPrompts('charades',m).every(x=>x.split(/\s+/).length<=3));
 assert.ok((await topicCatalog.load('charades')).every(c=>c.prompt.split(/\s+/).length<=3));
});
