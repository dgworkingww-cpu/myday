import test from 'node:test';
import assert from 'node:assert/strict';
import {ordinaryChangesV50L,reviewOrdinaryV50L} from '../src/games/editorial-ordinary-v50-l.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
import {trendingDeck,phoneGroups} from '../src/games/trending-data.ts';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {bankV26} from '../../supabase/functions/tusnya-party/bank-v26.ts';
const get=(g,m)=>g==='court'?newPartyDeck(g,m):g==='phone'?trendingDeck(phoneGroups,m,()=>.99999):moodPrompts(g,m);
const moods=['party','memes','smart','spicy','holiday'];
const key=JSON.stringify,norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('L exact seven independent local cards, count neutral and age/mood strict, no shared Party26 bank',async()=>{
 assert.equal(ordinaryChangesV50L.length,7);
 for(const x of ordinaryChangesV50L){
  assert.ok(!(x.game in bankV26),x.id);
  const pool=get(x.game,x.mood);
  assert.equal(pool.filter(c=>key(c)===key(x.afterPayload)).length,1,x.id);
  assert.ok(!pool.some(c=>key(c)===key(x.beforePayload)));
  assert.deepEqual(reviewOrdinaryV50L(x.game,x.mood,[x.beforePayload]),[x.afterPayload]);
  for(const m of moods.filter(m=>m!==x.mood))assert.ok(!get(x.game,m).some(c=>key(c)===key(x.afterPayload)),x.id);
  assert.equal(get(x.game,'mix').some(c=>key(c)===key(x.afterPayload)),!x.adult);
  const all=moods.flatMap(m=>get(x.game,m));assert.equal(new Set(all.map(norm)).size,all.length);
  assert.ok(!(await activeTopicCatalog.load(x.game)).some(c=>norm(c.prompt)===norm(x.afterPayload)));
 }
});
