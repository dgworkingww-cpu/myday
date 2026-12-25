import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV43} from "../src/games/editorial-ordinary-v43.ts";
import {reviewV31Stock} from "../src/games/editorial-stock-v31.ts";
import {reviewV32Stock} from "../src/games/editorial-stock-v32.ts";
import {reviewV33Stock} from "../src/games/editorial-stock-v33.ts";
import {reviewV34Stock} from "../src/games/editorial-stock-v34.ts";
import {reviewV35Stock} from "../src/games/editorial-stock-v35.ts";
import {reviewV35bStock} from "../src/games/editorial-stock-v35b.ts";
import {reviewV36Stock} from "../src/games/editorial-stock-v36.ts";
import {reviewV37Stock} from "../src/games/editorial-stock-v37.ts";
import {reviewV37bStock} from "../src/games/editorial-stock-v37b.ts";
import {reviewV38Stock} from "../src/games/editorial-stock-v38.ts";
import {reviewV38bStock} from "../src/games/editorial-stock-v38b.ts";
import {reviewV39Stock} from "../src/games/editorial-stock-v39.ts";
import {reviewV40Stock} from "../src/games/editorial-stock-v40.ts";
import {reviewV41Stock} from "../src/games/editorial-stock-v41.ts";
import {reviewV42Stock} from "../src/games/editorial-stock-v42.ts";
import {reviewV43Stock} from "../src/games/editorial-stock-v43.ts";
import {reviewV44Stock} from "../src/games/editorial-stock-v44.ts";
import {reviewV45Stock} from "../src/games/editorial-stock-v45.ts";
import {reviewV46Stock} from "../src/games/editorial-stock-v46.ts";
import {reviewV49Stock} from "../src/games/editorial-stock-v49.ts";
import {reviewPartyV20} from "../src/games/editorial-party-v20.ts";
const reviewThroughV39Stock=(game,mood,cards)=>reviewV49Stock(game,mood,reviewV46Stock(game,mood,reviewPartyV20(game,mood,reviewV45Stock(game,mood,reviewV44Stock(game,mood,reviewV43Stock(game,mood,reviewV42Stock(game,mood,reviewV41Stock(game,mood,reviewV40Stock(game,mood,reviewV39Stock(game,mood,reviewV38bStock(game,mood,reviewV38Stock(game,mood,reviewV37bStock(game,mood,reviewV37Stock(game,mood,reviewV36Stock(game,mood,reviewV35bStock(game,mood,reviewV35Stock(game,mood,reviewV34Stock(game,mood,reviewV33Stock(game,mood,reviewV32Stock(game,mood,reviewV31Stock(game,mood,cards)))))))))))))))))))));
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
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stockChangesV26,reviewV26Stock} from '../src/games/editorial-stock-v26.ts';
import {constructorChangesV26,reviewV26Topics} from '../src/games/editorial-topics-v26.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups,trendingDeck} from '../src/games/trending-data.ts';
import {newPartyDeck,newPartyMeta} from '../src/games/new-party-data.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {LOCAL_TOPIC_V21} from '../src/games/local-topic-v21.ts';
import {NEVER_TOPIC_V21} from '../src/games/never-topic-v21.ts';
import {refineConstructorV25} from '../src/games/editorial-constructor-v25.ts';
import {reviewRemainingTopics} from '../src/games/editorial-local-remaining-topics-v25.ts';
import {validateCatalog,eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const fresh={flag:flagGroups,sync:syncGroups,identity:identityGroups},trending={imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups};
const get=(g,m)=>g==='spy'?moodSpyPlaces(m):fresh[g]?freshDeck(fresh[g],m,()=>.999999):trending[g]?trendingDeck(trending[g],m,()=>.999999):g in newPartyMeta?newPartyDeck(g,m):moodPrompts(g,m);
const key=x=>JSON.stringify(x),norm=x=>x.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const games=[...new Set(stockChangesV26.map(r=>r.game))],moods=['party','memes','smart','spicy','holiday'];
test('57 precise replacements are delivered by real ordinary deck selectors across all nineteen non-caption local mechanics; no wrong mood leaking',()=>{
 assert.equal(stockChangesV26.length,57);assert.equal(games.length,19);
 for(const game of games){
  const patches=stockChangesV26.filter(r=>r.game===game);assert.equal(patches.length,3);
  assert.deepEqual(patches.map(r=>r.mood),['party','memes','spicy']);
  for(const p of patches){
   const [effective]=reviewOrdinaryV47K(game,p.mood,reviewOrdinaryV45(game,p.mood,reviewOrdinaryV43(game,p.mood,reviewThroughV39Stock(game,p.mood,[p.after]))));const deck=get(game,p.mood).map(key);assert.ok(deck.includes(key(effective)),game+' '+p.mood+' '+key(p.after));
   assert.ok(!deck.includes(key(p.before)),game+' obsolete');
   assert.deepEqual(reviewV26Stock(game,p.mood,[p.before]),[p.after]);assert.deepEqual(reviewV26Stock(game,'holiday',[p.before]),[p.before]);
   assert.deepEqual(reviewV26Stock(game,p.mood,[{unchanged:true}]),[{unchanged:true}]);
   assert.equal(get(game,'mix').map(key).includes(key(effective)),p.mood!=='spicy',game+' mix');
  }
  for(const m of moods){const d=get(game,m);assert.equal(new Set(d.map(key)).size,d.length,game+' '+m);}
  const mixed=get(game,'mix').map(key);assert.ok(get(game,'spicy').every(v=>!mixed.includes(key(v))),game+' adult leakage');
 }
});
test('stock mechanics remain playable and payload-compatible',()=>{
 for(const r of stockChangesV26){
  const c=r.after;
  if(r.game==='spy')assert.ok(c.length===7&&new Set(c).size===7);
  if(r.game==='imposter')assert.ok(c.length===2&&new Set(c).size===2);
  if(r.game==='sync')assert.ok(c.prompt&&c.choices.length===3&&new Set(c.choices).size===3);
  if(r.game==='alias')assert.ok(c.word&&c.forbidden.length===3&&new Set(c.forbidden).size===3);
  if(r.game==='wrong')assert.ok(c.length===2&&c[0].endsWith('?')&&c[1].length>0);
  if(r.game==='identity')assert.ok(c.length===2&&c[0].length>0&&c[1].length>0);
  if(r.game==='charades')assert.ok(c.split(/\s+/).length<=3);
  if(r.game==='five')assert.ok(c.startsWith('Три '));
 }
});
test('19 reviewed constructor IDs preserve metadata and validate entire catalog; all actual lazy selectors use patches',async()=>{
 const base=[...reviewRemainingTopics(refineConstructorV25(LOCAL_TOPIC_V21)),...refineConstructorV25(NEVER_TOPIC_V21)],patch=reviewV26Topics(base),by=new Map(constructorChangesV26.map(r=>[r.id,r]));
 assert.equal(constructorChangesV26.length,19);assert.equal(new Set(constructorChangesV26.map(c=>c.id)).size,19);
 assert.equal(base.length,3335);assert.equal(patch.length,3335);validateCatalog(patch);
 assert.equal(new Set(patch.map(c=>norm(c.prompt))).size,patch.length);
 for(let i=0;i<base.length;i++){
  const old=base[i],fresh=patch[i],p=by.get(old.id);
  if(!p)assert.deepEqual(fresh,old);
  else{
   assert.ok(old.adult);assert.equal(old.id,fresh.id);assert.equal(old.game,fresh.game);assert.deepEqual(old.topics,fresh.topics);assert.equal(old.intensity,fresh.intensity);
   for(const [k,v] of Object.entries(p.before))assert.deepEqual(old[k],v);
   for(const [k,v] of Object.entries(p.after))assert.deepEqual(fresh[k],v);
   assert.deepEqual({...fresh,...p.before},old);
  }
 }
 for(const game of games){const d=await topicCatalog.load(game);assert.deepEqual(d,reviewThroughV39Topics(reviewV30Topics(reviewV29Topics(reviewV28Topics(patch.filter(c=>c.game===game))))));assert.ok(d.some(c=>by.has(c.id)));}
});

import {captionScenes} from "../src/games/caption-visual-data.ts";
import {captionPool} from "../src/games/caption-visual-model.ts";
import {visualChangesV26,reviewV26Visual} from "../src/games/editorial-visual-v26.ts";
test("four local caption-photo prompts reach actual visual game with same scene provenance and age filtering",()=>{
 assert.equal(visualChangesV26.length,4);const fresh=reviewV26Visual(captionScenes);assert.equal(fresh.length,20);
 for(const row of visualChangesV26){let old=captionScenes.find(c=>c.id===row.id),newer=fresh.find(c=>c.id===row.id);assert.equal(old.prompts[row.mood],row.before);assert.equal(newer.prompts[row.mood],row.after);assert.deepEqual({...newer,prompts:old.prompts},old);assert.equal(captionPool(row.mood).find(c=>c.scene.id===row.id).prompt,row.after);if(row.mood==="spicy")assert.ok(captionPool("mix").every(c=>c.prompt!==row.after));}
});
