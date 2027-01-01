import {reviewOrdinaryV55PShared} from "../src/games/editorial-ordinary-v55-p-shared.ts";
import {reviewOrdinaryV53O} from "../src/games/editorial-ordinary-v53-o.ts";
import {reviewOrdinaryV50L} from "../src/games/editorial-ordinary-v50-l.ts";
import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV44} from "../src/games/editorial-ordinary-v44.ts";
import {reviewOrdinaryV43} from "../src/games/editorial-ordinary-v43.ts";
import {reviewOrdinaryV42} from "../src/games/editorial-ordinary-v42.ts";
import {reviewOrdinaryV41} from "../src/games/editorial-ordinary-v41.ts";
import {reviewOrdinaryV39 as priorOrdinaryV39} from "../src/games/editorial-ordinary-v39.ts";
const reviewOrdinaryV39=(g,m,c)=>reviewOrdinaryV42(g,m,reviewOrdinaryV41(g,m,priorOrdinaryV39(g,m,c)));
import {reviewLatestStock as reviewPriorStock} from "../src/games/editorial-stock-v49.ts";
import {reviewRemainingStock} from "../src/games/editorial-local-remaining-v25.ts";
import test from 'node:test';
import assert from 'node:assert/strict';
import {trendingDeck,imposterGroups,phoneGroups,wrongGroups,dealImposter,imposterResult,normalizeTrendingPlayers,nextWrongScore} from '../src/games/trending-data.ts';
const moods=["party","memes","smart","spicy"];
test("each of the new games has 52 original, non-empty entries and mix excludes 18+",()=>{
 for(const bank of [imposterGroups,phoneGroups,wrongGroups]){
  const game=bank===imposterGroups?"imposter":bank===phoneGroups?"phone":"wrong",all=moods.flatMap(m=>reviewLatestStock(game,m,reviewRemainingStock(game,bank[m])));
  assert.equal(all.length,52);assert.equal(new Set(all.map(JSON.stringify)).size,52);
  for(const m of moods){assert.equal(trendingDeck(bank,m).length,13);assert.ok(trendingDeck(bank,m).every(x=>reviewOrdinaryV55PShared(game,m,reviewLatestStock(game,m,reviewRemainingStock(game,bank[m]))).some(y=>JSON.stringify(y)===JSON.stringify(x))));}
  const mix=trendingDeck(bank,"mix");assert.equal(mix.length,39);assert.ok(!mix.some(x=>reviewLatestStock(game,'spicy',reviewRemainingStock(game,bank.spicy)).some(y=>JSON.stringify(y)===JSON.stringify(x))));
 }
 for(const pair of Object.values(imposterGroups).flat()){assert.equal(pair.length,2);assert.notEqual(pair[0],pair[1]);}
 for(const card of Object.values(wrongGroups).flat()){assert.equal(card.length,2);assert.ok(card[0].endsWith("?"));assert.ok(card[1].length>0);}
});
test("deal gives exactly one similar but different word, no undefined seats",()=>{
 for(let n=3;n<=10;n++)for(const r of [0,.001,.12,.43,.89,.999999]){
  const deal=dealImposter(["Шаурма","Буррито"],n,()=>r);
  assert.equal(deal.cards.length,n);assert.equal(deal.cards.filter(x=>x===deal.other).length,1);assert.equal(deal.cards[deal.spy],deal.other);assert.equal(deal.cards.filter(x=>x===deal.word).length,n-1);
 }
});
test("unique leader only catches the imposter; votes for self are ignored and ties are not decisive",()=>{
 assert.equal(imposterResult([2,2,1,2],2,4).caught,true);
 assert.equal(imposterResult([1,0,1,0],1,4).caught,false);
 assert.equal(imposterResult([0,1,2,3],0,4).caught,false);
 assert.equal(imposterResult([-1,-1,-1],1,3).caught,false);
});
test("names must be distinct and nonblank; points only to current seat on deliberate wrong answer",()=>{
 assert.equal(normalizeTrendingPlayers(["Аня","аня","Дима"]),null);
 assert.equal(normalizeTrendingPlayers([" ","Миша","Дима"]),null);
 assert.deepEqual(normalizeTrendingPlayers([" Аня ","Миша","Дима"]),["Аня","Миша","Дима"]);
 assert.deepEqual(nextWrongScore([0,2,0],1,true),[0,3,0]);
 assert.deepEqual(nextWrongScore([0,2,0],1,false),[0,2,0]);
});

test("edited drawing cards describe short visible scenes, wrong-answer anchors are present, meme pairs distinguish concepts",()=>{
 for(const bank of [phoneGroups])for(const cards of Object.values(bank)){
  assert.ok(cards.every(s=>s.length>=20&&s.length<=100&&s.trim()===s));
 }
 for(const cards of Object.values(wrongGroups))for(const [q,a] of cards){
  assert.ok(q.length<=100&&a.length<=70);
 }
 for(const cards of Object.values(imposterGroups))for(const [a,b] of cards){
  assert.ok(a.length<=30&&b.length<=30);
  assert.notEqual(a.toLowerCase(),b.toLowerCase());
 }
 assert.ok(imposterGroups.memes.some(p=>p.includes("Черемша")));
 assert.ok(phoneGroups.memes.some(p=>p.includes("Пухосос")));
 assert.ok(wrongGroups.memes.some(([p])=>p.includes("6–7")));
});

function reviewLatestStock(g,m,c){return reviewOrdinaryV53O(g,m,reviewOrdinaryV50L(g,m,reviewOrdinaryV47K(g,m,reviewOrdinaryV45(g,m,reviewOrdinaryV44(g,m,reviewOrdinaryV43(g,m,reviewOrdinaryV39(g,m,reviewPriorStock(g,m,c))))))));}
