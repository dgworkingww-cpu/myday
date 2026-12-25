import test from 'node:test';
import assert from 'node:assert/strict';
import {ordinaryChangesV53N,reviewOrdinaryV53N} from '../src/games/editorial-ordinary-v53-n.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
import {trendingDeck,phoneGroups} from '../src/games/trending-data.ts';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {readFileSync} from 'node:fs';
import {bankV26} from '../../supabase/functions/tusnya-party/bank-v26.ts';
const get=(g,m)=>g==='court'?newPartyDeck(g,m):g==='phone'?trendingDeck(phoneGroups,m,()=>.99999):moodPrompts(g,m);
const moods=['party','memes','smart','spicy','holiday'];
const key=JSON.stringify,norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('N exact four independent local Lie suggestions, count neutral and age/mood strict, no shared Party26 bank',async()=>{
 assert.equal(ordinaryChangesV53N.length,4);
 for(const x of ordinaryChangesV53N){
  assert.ok(!(x.game in bankV26),x.id);
  const pool=get(x.game,x.mood);
  assert.equal(pool.filter(c=>key(c)===key(x.afterPayload)).length,1,x.id);
  assert.ok(!pool.some(c=>key(c)===key(x.beforePayload)));
  assert.deepEqual(reviewOrdinaryV53N(x.game,x.mood,[x.beforePayload]),[x.afterPayload]);
  for(const m of moods.filter(m=>m!==x.mood))assert.ok(!get(x.game,m).some(c=>key(c)===key(x.afterPayload)),x.id);
  assert.equal(get(x.game,'mix').some(c=>key(c)===key(x.afterPayload)),!x.adult&&x.mood!=='holiday');
  const all=moods.flatMap(m=>get(x.game,m));assert.equal(new Set(all.map(norm)).size,all.length);
  assert.ok(!(await activeTopicCatalog.load(x.game)).some(c=>norm(c.prompt)===norm(x.afterPayload)));
 }
});

test('online Lie remains player-authored without bank prompt state',()=>{const server=readFileSync(new URL('../../supabase/functions/tusnya-hub/lie-engine.ts',import.meta.url),'utf8'),client=readFileSync(new URL('../src/games/HubLie.tsx',import.meta.url),'utf8');assert.ok(server.includes('d.statements'));assert.ok(!server.includes('moodPrompts'));assert.ok(!client.includes('moodPrompts'));assert.ok(!client.includes('reviewOrdinaryV53N'));});
