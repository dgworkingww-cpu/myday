import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,editorial17Available,tusnyaEditorial17Count,tusnyaEditorial17Counts,editorialFinals17} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial17,partyEditorial17Topics} from '../../supabase/functions/myday-svoyak/bank/party-editorial-17.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('edited catalog17 has playable media, no spoiler alt and four distinct contexts',()=>{
 const base={...parseArenaRules(null),catalog:17,variety:true,artwork:true};
 assert.equal(tusnyaEditorial17Count,271);
 assert.deepEqual(tusnyaEditorial17Counts,{tracks:10,video:7,photo:9,text:245});
 for(const rows of Object.values(partyEditorial17))for(const {q} of rows){
  assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok(q.explanation&&q.choices[q.correct]);
  if(q.media||q.photo)assert.ok(fs.existsSync(new URL('../public/svoyak/'+(q.media?.file??q.photo),import.meta.url)));
  if(q.photo)assert.ok(!q.alt.toLowerCase().includes(q.choices[q.correct].toLowerCase()));
 }
 for(const pack of ["mix","stream","dark","classic"]){
  const rules={...base,pack};assert.equal(arenaSetupError(rules),undefined);
  assert.ok(editorial17Available(rules).length>=(pack==="dark"||pack==="classic"?18:15));
  assert.ok(editorialFinals17[pack].length>=4);
  const configs=new Set(),clueSets=new Set(),finals=new Set();
  for(let seed=0;seed<64;seed++){
   const boards=[0,1,2].map(n=>arenaDeck(seed*127,n,rules));
   assert.deepEqual(boards,[0,1,2].map(n=>arenaDeck(seed*127,n,rules)));
   const groups=boards.flatMap(r=>r.rounds),qs=groups.flatMap(g=>g.cells);
   assert.equal(qs.length,75);assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
   for(const g of groups){const tags=partyEditorial17Topics[g.name];assert.ok(tags);if(pack==="dark")assert.ok(tags.includes("dark"));else assert.ok(!tags.includes("dark"));if(pack==="classic")assert.ok(tags.includes("logic"));else assert.ok(!tags.includes("logic"));}
   configs.add(qs.filter(q=>q.media).map(q=>q.media.file).sort().join("|"));clueSets.add(qs.map(q=>q.prompt).sort().join("|"));finals.add(boards[0].final.prompt);
  }
  assert.ok(clueSets.size>1);assert.ok(finals.size>=3);
  if(pack==="mix"||pack==="stream")assert.ok(configs.size>2);else assert.equal(configs.size,1);
 }
});
test('local v5 mood, images and saved older editions remain stable',()=>{
 for(const mood of ["party","stream","hot","smart"])for(let seed=0;seed<12;seed++){
  const g=newGame("solo",["Игрок"],true,seed,30,"party-inline-v5",mood);
  assert.deepEqual(restore(g),g);const {groups}=localDeck(g);assert.equal(groups.length,6);assert.ok(groups.every(x=>x.clues.length===5&&x.clues.every(Boolean)));
  if(mood==="party"||mood==="stream")assert.ok(groups.some(g=>g.clues.every(q=>q.photo)));
 }
 for(const edition of ["party-inline-v4","party-inline-v3","party-inline-v2","party-inline-2026","party-2026","youth-2026"]){
  const old=newGame("solo",["Игрок"],true,11,30,edition);
  assert.deepEqual(restore(old),old);assert.equal(localDeck(old).groups.length,6);
 }
});
test('revision-specific room creation and stale-client guard retain catalog16,15 and MyDay14',()=>{
 const index=fs.readFileSync(new URL('../../supabase/functions/myday-svoyak/index.ts',import.meta.url),'utf8');
 assert.match(index,/data\.editorialRevision===17\?17 as const:data\.editorialEdition===true\?16 as const:15 as const\):14 as const/);
 assert.match(index,/roomCatalog===17&&data\.editorialRevision!==17&&data\.editorialRevision!==18/);
});
