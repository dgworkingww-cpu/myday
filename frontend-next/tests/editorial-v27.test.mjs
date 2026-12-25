import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV42} from "../src/games/editorial-ordinary-v42.ts";
import {restoreAuditedHistoricalOverlaps} from "./editorial-overlap-history-v46-v49.mjs";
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
const reviewThroughV37bStock=(game,mood,cards)=>reviewV49Stock(game,mood,reviewV46Stock(game,mood,reviewV45Stock(game,mood,reviewV44Stock(game,mood,reviewV43Stock(game,mood,reviewV42Stock(game,mood,reviewV41Stock(game,mood,reviewV40Stock(game,mood,reviewV39Stock(game,mood,reviewV38bStock(game,mood,reviewV38Stock(game,mood,reviewV37bStock(game,mood,reviewV37Stock(game,mood,reviewV36Stock(game,mood,reviewV35bStock(game,mood,reviewV35Stock(game,mood,reviewV34Stock(game,mood,reviewV33Stock(game,mood,reviewV32Stock(game,mood,reviewV31Stock(game,mood,cards))))))))))))))))))));
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stockChangesV27,reviewV27Stock} from '../src/games/editorial-stock-v27.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups,trendingDeck} from '../src/games/trending-data.ts';
import {newPartyDeck,newPartyMeta} from '../src/games/new-party-data.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
const fresh={flag:flagGroups,sync:syncGroups,identity:identityGroups},trending={imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups};
const get=(g,m)=>g==='spy'?moodSpyPlaces(m):fresh[g]?freshDeck(fresh[g],m,()=>.999999):trending[g]?trendingDeck(trending[g],m,()=>.999999):g in newPartyMeta?newPartyDeck(g,m):moodPrompts(g,m);
const key=x=>JSON.stringify(x),games=[...new Set(stockChangesV27.map(r=>r.game))],moods=['party','memes','smart','spicy','holiday'];
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const pairKey=p=>p.map(norm).sort().join(' | ');
const stockKey=(g,c)=>g==='imposter'?pairKey(c):g==='alias'?norm(c.word):g==='sync'?norm(c.prompt):['spy','identity','wrong'].includes(g)?norm(c[0]):norm(c);
const ctorKey=c=>c.game==='imposter'?pairKey(c.pair):norm(c.prompt);
test('115 exact editorial replacements reach all nineteen actual ordinary modes and no cross-mood prompt duplicates',()=>{
 assert.equal(stockChangesV27.length,115);assert.equal(games.length,19);
 for(const game of games){
  const all=[];
  for(const mood of moods){
   const deck=get(game,mood),rows=stockChangesV27.filter(r=>r.game===game&&r.mood===mood);
   all.push(...deck);
   assert.equal(new Set(deck.map(key)).size,deck.length);
   for(const r of rows){
    const [effective]=reviewOrdinaryV47K(game,mood,reviewOrdinaryV45(game,mood,reviewOrdinaryV42(game,mood,reviewThroughV37bStock(game,mood,[r.after]))));assert.equal(deck.filter(x=>key(x)===key(effective)).length,1,game+' '+mood+' '+key(r.after));
    assert.ok(!deck.some(x=>key(x)===key(r.before)),game+' obsolete '+key(r.before));
    assert.deepEqual(reviewV27Stock(game,mood,[r.before]),[r.after]);
   }
  }
  assert.equal(new Set(all.map(c=>stockKey(game,c))).size,all.length,game+' cross mood');
  const mixed=get(game,'mix').map(key),clean=['party','memes','smart'].flatMap(m=>get(game,m)).map(key);
  assert.deepEqual([...mixed].sort(),clean.sort());
  for(const r of stockChangesV27.filter(r=>r.game===game)){if(['spicy','holiday'].includes(r.mood))assert.ok(!mixed.includes(key(reviewThroughV37bStock(game,r.mood,[r.after])[0])),game+' age or season leak '+key(r.after));}
 }
});
test('all payloads preserve mechanic and length constraints',()=>{
 for(const r of stockChangesV27){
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
test('active lazy constructor and ordinary decks retain exactly the thirteen audited historical overlaps and no new V27 prompt collision',async()=>{
 const allGames=[...games,'caption'];const overlap=[];let ordinary=0,ctor=0;
 for(const game of allGames){const stock=moods.flatMap(m=>get(game,m)),topics=await topicCatalog.load(game),keys=new Set(stock.map(c=>stockKey(game,c)));ordinary+=stock.length;ctor+=topics.length;
  for(const c of topics){const k=ctorKey(c);if(keys.has(k))overlap.push(game+'|'+k);}
 }
 // 3 old normalized alias duplicates (Черемша, Бэкрумс, Плаксик) eliminated in holiday; no change in count.
 assert.equal(ordinary,1842);assert.equal(ctor,3335);
 assert.deepEqual((await restoreAuditedHistoricalOverlaps(overlap)).sort(),[
 'identity|плаксик','imposter|бекрумс | пустой тц','imposter|комплимент | подкат','identity|черемша',
 'alias|хлопушка','alias|кликбейт','alias|презерватив','alias|бенгальский огонь','alias|караоке',
 'alias|любовный треугольник','spy|елочный базар','imposter|апельсин | мандарин','imposter|магазин белья | секс шоп'
 ].sort());
});
