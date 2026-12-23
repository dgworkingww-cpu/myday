import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newPartyMeta,newPartyDeck,shuffled,maxVotes,normalizeAuctionWords,rankingDelta} from '../src/games/new-party-data.ts';
test('five new games and 300 separate original cards in strict moods',()=>{
 assert.equal(Object.keys(newPartyMeta).length,5);
 for(const game of Object.keys(newPartyMeta)){
  const modes=['party','memes','smart','spicy','holiday'];
  const decks=modes.map(m=>newPartyDeck(game,m));
  assert.ok(decks.every(d=>d.length===12&&d.every(x=>x.length>3)),game);
  assert.equal(new Set(decks.flat()).size,60,game);
  const mix=newPartyDeck(game,'mix');
  assert.equal(mix.length,36);assert.ok([...decks[3],...decks[4]].every(x=>!mix.includes(x)));
 }
});
test('scoring and shuffle preserve anonymous indices, ties and unique words',()=>{
 assert.deepEqual(maxVotes([0,2,2,0,-1],3),{totals:[2,0,2],winners:[0,2]});
 assert.deepEqual(maxVotes([-1,-1],2),{totals:[0,0],winners:[]});
 assert.deepEqual(normalizeAuctionWords('Чай, чай; кофе\n КОФЕ'),['чай','кофе']);
 assert.equal(rankingDelta(7,6),1);assert.equal(rankingDelta(7,7),0);
 assert.deepEqual(shuffled([1,2,3],()=>0).sort(),[1,2,3]);
});
