import test from 'node:test';
import assert from 'node:assert/strict';
import {ordinaryChangesV46J,reviewOrdinaryV46J} from '../src/games/editorial-ordinary-v46-j.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
const get=(g,m)=>g==='ranking'?newPartyDeck(g,m):moodPrompts(g,m);
const moods=['party','memes','smart','spicy','holiday'];
const key=JSON.stringify, prompt=c=>typeof c==='string'?c:c.word;
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('J exact three independent local cards, count neutral, no adult leakage or duplicate',async()=>{
 assert.equal(ordinaryChangesV46J.length,3);
 for(const x of ordinaryChangesV46J){
  const pool=get(x.game,x.mood);
  assert.equal(pool.filter(c=>key(c)===key(x.afterPayload)).length,1,x.id);
  assert.ok(!pool.some(c=>key(c)===key(x.beforePayload)));
  assert.deepEqual(reviewOrdinaryV46J(x.game,x.mood,[x.beforePayload]),[x.afterPayload]);
  for(const m of moods.filter(m=>m!==x.mood))assert.ok(!get(x.game,m).some(c=>key(c)===key(x.afterPayload)),x.id);
  assert.equal(get(x.game,'mix').some(c=>key(c)===key(x.afterPayload)),!x.adult);
  const all=moods.flatMap(m=>get(x.game,m));assert.equal(new Set(all.map(c=>norm(prompt(c)))).size,all.length);
  assert.ok(!(await activeTopicCatalog.load(x.game)).some(c=>norm(c.prompt)===norm(prompt(x.afterPayload))));
 }
 const alias=ordinaryChangesV46J.find(x=>x.game==='alias').afterPayload;
 assert.equal(new Set(alias.forbidden).size,3);
 assert.ok(ordinaryChangesV46J.find(x=>x.game==='charades').afterPayload.split(/\s+/).length<=3);
});
