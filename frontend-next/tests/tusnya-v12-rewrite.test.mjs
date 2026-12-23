import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rewriteA} from '../src/games/party-rewrite-v12-a.ts';
import {rewriteB} from '../src/games/party-rewrite-v12-b.ts';
import {rewriteC} from '../src/games/party-rewrite-v12-c.ts';
import {flagGroups,syncGroups,identityGroups} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups} from '../src/games/trending-data.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
const moods=['party','memes','smart','spicy'];
const banks={...rewriteA,...rewriteB,...rewriteC,flagGroups,syncGroups,identityGroups,imposterGroups,phoneGroups,wrongGroups};
const expected={truth:94,dare:95,never:98,lie:95,charades:136,five:97,alias:123,who:115,spy:66,flagGroups:60,syncGroups:60,identityGroups:40,imposterGroups:52,phoneGroups:52,wrongGroups:52};
test('all 14 local games use 1235 independently authored cards, not repeated mood permutations',()=>{
 let total=0;
 for(const [k,d] of Object.entries(banks)){
  const values=moods.flatMap(m=>d[m]);total+=values.length;
  assert.equal(values.length,expected[k],k);
  assert.equal(new Set(values.map(x=>JSON.stringify(x))).size,values.length,k);
 }
 assert.equal(total,1235);
});
test('Mix includes all three clean contexts and not the spicy context',()=>{
 for(const k of ['truth','dare','never','lie','charades','five','alias','who']){
  const want=['party','memes','smart'].flatMap(m=>moodPrompts(k,m));assert.deepEqual(moodPrompts(k,'mix'),want,k);
 }
 assert.deepEqual(moodSpyPlaces('mix'),['party','memes','smart'].flatMap(m=>moodSpyPlaces(m)));
});
