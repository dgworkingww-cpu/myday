import {reviewOrdinaryV53N} from "../src/games/editorial-ordinary-v53-n.ts";
import {reviewOrdinaryV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV39} from "../src/games/editorial-ordinary-v39.ts";
import {reviewLatestStock as reviewPriorStock} from "../src/games/editorial-stock-v49.ts";
import {reviewRemainingStock} from "../src/games/editorial-local-remaining-v25.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {holidayDecks,quickCharades} from '../src/games/holiday-data.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {freshDeck,flagGroups,syncGroups,identityGroups} from '../src/games/fresh-data.ts';
import {trendingDeck,imposterGroups,phoneGroups,wrongGroups} from '../src/games/trending-data.ts';
test('All 14 festive local games contain 307 unique authored cards in 15 decks',()=>{
  let total=0;
  for(const [name,deck] of Object.entries(holidayDecks)){
    assert.ok(deck.length>=15,name);
    assert.equal(new Set(deck.map(x=>JSON.stringify(x))).size,deck.length,name);
    total+=deck.length;
  }
  assert.equal(total,307);
  for(const row of holidayDecks.spy) assert.equal(row.length,7);
  for(const {prompt,choices} of holidayDecks.sync) assert.ok(prompt && choices.length===3&&new Set(choices).size===3);
  for(const {word,forbidden} of holidayDecks.alias) assert.ok(word&&forbidden.length===3);
});
test('Crocodile across every ordinary mood and holiday is instantly readable',()=>{
 for(const a of [...Object.values(quickCharades),holidayDecks.charades]){
   for(const p of a) assert.ok(p.split(/\s+/).length<=3,p);
 }
 assert.equal(Object.values(quickCharades).flat().length,136);
 for(const mood of ['party','memes','smart','spicy'])assert.ok(moodPrompts('charades',mood).every(p=>p.split(/\s+/).length<=3));
});
test('Holiday actually delivers the selected decks, while ordinary mode stays distinct',()=>{
 for(const key of ['charades','who','truth','dare','five','alias','never','lie'])assert.deepEqual(moodPrompts(key,'holiday'),reviewLatestStock(key,'holiday',reviewRemainingStock(key,holidayDecks[key])),key);
 assert.deepEqual(moodSpyPlaces('holiday'),reviewLatestStock('spy','holiday',reviewRemainingStock('spy',holidayDecks.spy)));
 for(const [bank,key] of [[flagGroups,'flag'],[syncGroups,'sync'],[identityGroups,'identity']]) assert.deepEqual(freshDeck(bank,'holiday',()=>.999),reviewLatestStock(key,'holiday',reviewRemainingStock(key,holidayDecks[key])));
 for(const [bank,key] of [[imposterGroups,'imposter'],[phoneGroups,'phone'],[wrongGroups,'wrong']]) assert.deepEqual(trendingDeck(bank,'holiday',()=>.999),reviewLatestStock(key,'holiday',reviewRemainingStock(key,holidayDecks[key])));
});

function reviewLatestStock(g,m,c){return reviewOrdinaryV53N(g,m,reviewOrdinaryV47K(g,m,reviewOrdinaryV39(g,m,reviewPriorStock(g,m,c))));}
