import {reviewOrdinaryV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV43} from "../src/games/editorial-ordinary-v43.ts";
import {reviewOrdinaryV39} from "../src/games/editorial-ordinary-v39.ts";
import {reviewLatestStock as reviewPriorStock} from "../src/games/editorial-stock-v49.ts";
import {reviewRemainingStock} from "../src/games/editorial-local-remaining-v25.ts";
import test from 'node:test';
import assert from 'node:assert/strict';
import {freshDeck,flagGroups,syncGroups,identityGroups,flagVotes,syncRound,identityScore,validFreshNames} from '../src/games/fresh-data.ts';
const moods=["party","memes","smart","spicy"];
test("three original decks have enough distinct cards per mood and no spicy in mix",()=>{
 for(const bank of [flagGroups,syncGroups,identityGroups]){
  const game=bank===flagGroups?"flag":bank===syncGroups?"sync":"identity",all=moods.flatMap(m=>reviewLatestStock(game,m,reviewRemainingStock(game,bank[m])));
  const expected=bank===identityGroups?10:15;assert.equal(all.length,expected*4);assert.equal(new Set(all.map(JSON.stringify)).size,expected*4);
  for(const mood of moods){const deck=freshDeck(bank,mood);assert.equal(deck.length,expected);assert.ok(deck.every(x=>reviewLatestStock(game,mood,reviewRemainingStock(game,bank[mood])).some(y=>JSON.stringify(y)===JSON.stringify(x))));}
  const mix=freshDeck(bank,"mix");assert.equal(mix.length,expected*3);assert.ok(!mix.some(x=>reviewLatestStock(game,'spicy',reviewRemainingStock(game,bank.spicy)).some(y=>JSON.stringify(y)===JSON.stringify(x))));
 }
 for(const card of Object.values(syncGroups).flat()){assert.equal(card.choices.length,3);assert.equal(new Set(card.choices).size,3)}
 const identity=Object.values(identityGroups).flat();assert.equal(new Set(identity.map(x=>x[0])).size,identity.length);
});
test("flag results aggregate all votes including skip, no player names",()=>{
 assert.deepEqual(flagVotes([0,2,1,-1,0,1]),{red:2,green:2,beige:1,skip:1});
});
test("synchronization scores one point per OTHER matching player, never penalizes skip or creates a compatibility metric",()=>{
 assert.deepEqual(syncRound([0,0,2,-1]),{counts:[2,0,1],points:[1,1,0,0],total:3,max:2});
 assert.deepEqual(syncRound([1,1,1]),{counts:[0,3,0],points:[2,2,2],total:3,max:3});
 assert.deepEqual(syncRound([-1,-1]),{counts:[0,0,0],points:[0,0],total:0,max:0});
});
test("identity points only to correct guesser, never deduct and no duplicate names",()=>{
 assert.deepEqual(identityScore([0,1,0],2,true),[0,1,1]);assert.deepEqual(identityScore([0,1,0],2,false),[0,1,0]);
 assert.equal(validFreshNames(["Дима","дима"]),null);assert.equal(validFreshNames(["  ","Вася"]),null);
 assert.deepEqual(validFreshNames([" Дима ","Вася"]),["Дима","Вася"]);
});

function reviewLatestStock(g,m,c){return reviewOrdinaryV47K(g,m,reviewOrdinaryV43(g,m,reviewOrdinaryV39(g,m,reviewPriorStock(g,m,c))));}
