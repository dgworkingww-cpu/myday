import {reviewCurrentStock} from "../src/games/editorial-stock-v27.ts";
import test from 'node:test';
import assert from 'node:assert/strict';
import {refineOrdinary,ordinaryRevision13Count} from '../src/games/ordinary-refine-v13.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups} from '../src/games/trending-data.ts';
import {rewriteA} from '../src/games/party-rewrite-v12-a.ts';
import {rewriteC} from '../src/games/party-rewrite-v12-c.ts';
import {holidayDecks} from '../src/games/holiday-data.ts';
test('ordinary editorial corrections affect active decks but not frozen sources',()=>{
 assert.equal(ordinaryRevision13Count,132);
 assert.equal(rewriteC.who.party[0],'Кто закажет ещё соус, а потом будет макать в чужой?');
 assert.equal(moodPrompts('who','party')[0],'Кто съест всё до прихода остальных и закажет вторую доставку?');
 assert.equal(moodPrompts('truth','party').length,rewriteA.truth.party.length);
 assert.deepEqual(refineOrdinary(['new unseen']),['new unseen']);
 assert.match(syncGroups.memes[12].choices[0],/Пчёлок уважать/);
 assert.equal(identityGroups.memes[0][0],'Черемша');
 assert.equal(moodSpyPlaces('memes')[8][0],'Студия смешного YouTube-шоу');
 assert.deepEqual(moodPrompts('who','holiday'),reviewCurrentStock('who','holiday',holidayDecks.who));
});
test('refinement preserves unique card order, group sizes and safe Mix pools',()=>{
 for(const bank of [flagGroups,syncGroups,identityGroups,imposterGroups,phoneGroups,wrongGroups]){
  for(const group of Object.values(bank)){
   assert.equal(new Set(group.map(x=>JSON.stringify(x))).size,group.length);
   assert.ok(group.length>=10);
  }
 }
 for(const game of ['who','truth','dare','never','lie','five','alias']){
  const safe=['party','memes','smart'].flatMap(mood=>moodPrompts(game,mood));
  assert.deepEqual(moodPrompts(game,'mix'),safe);
 }
});
