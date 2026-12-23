import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,editorial20Available,tusnyaEditorial20Count,tusnyaEditorial20Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial20,partyEditorial20Topics,extension20} from '../../supabase/functions/myday-svoyak/bank/party-editorial-20.ts';
import {partyEditorial19} from '../../supabase/functions/myday-svoyak/bank/party-editorial-19.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('catalog20 adds exactly one new five-image theme, preserves v19',()=>{
 assert.equal(tusnyaEditorial20Count,336);
 assert.deepEqual(tusnyaEditorial20Counts,{tracks:10,video:7,photo:19,text:300});
 assert.equal(Object.keys(extension20).length,1);const rows=Object.values(extension20)[0];
 assert.deepEqual(rows.map(x=>x.tier),[1,2,3,4,5]);
 assert.deepEqual(rows.map(({q})=>q.choices[q.correct]),["Пандартс","Капибарабан","Бегемотор","Ламашина","Крабажур"]);
 for(const [name,old] of Object.entries(partyEditorial19))assert.equal(partyEditorial20[name],old);
 for(const {q} of rows){assert.equal(new Set(q.choices).size,4);assert.ok(q.photo&&!q.alt.toLowerCase().includes(q.choices[q.correct].toLowerCase()));}
});
test('100 new seeds per context rotate all 19 image questions and preserve scores',()=>{
 const base={...parseArenaRules(null),catalog:20,variety:true,artwork:true};
 for(const pack of ["mix","stream","dark","classic"]){
  const rules={...base,pack};assert.equal(arenaSetupError(rules),undefined);
  assert.ok(editorial20Available(rules).length>=19);
  const photos=new Set(),answers=new Set();
  for(let seed=0;seed<100;seed++){const groups=[0,1,2].flatMap(n=>arenaDeck(seed*127,n,rules).rounds),qs=groups.flatMap(g=>g.cells);
   assert.equal(qs.length,75);assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
   for(const g of groups){const tags=partyEditorial20Topics[g.name];assert.ok(tags);if(pack==="dark")assert.ok(tags.includes("dark"));else assert.ok(!tags.includes("dark"));if(pack==="classic")assert.ok(tags.includes("logic"));else assert.ok(!tags.includes("logic"));}
   qs.forEach(q=>{answers.add(q.correct);if(q.photo)photos.add(q.photo);});
  }
  assert.equal(answers.size,4);if(pack==="mix"||pack==="stream")assert.equal(photos.size,19);
 }
});
test('local v8 restore, varied pictures and compatibility',()=>{
 const photos=new Set();
 for(const mood of ["party","stream","hot","smart"]){for(let seed=0;seed<100;seed++){
  const g=newGame("solo",["Игрок"],true,seed*127,30,"party-inline-v8",mood);assert.deepEqual(restore(g),g);const d=localDeck(g);assert.equal(d.groups.length,6);assert.deepEqual(localDeck(restore(g)),d);
  for(const group of d.groups){assert.equal(group.clues.length,5);for(const q of group.clues){assert.ok(q.choices[q.answer]);if(q.photo)photos.add(q.photo);}}
 }}
 assert.equal(photos.size,19);
 const index=fs.readFileSync(new URL('../../supabase/functions/myday-svoyak/index.ts',import.meta.url),'utf8');assert.match(index,/version:5,catalog:22/);assert.match(index,/roomCatalog===20&&data\.editorialRevision!==20/);assert.match(index,/roomCatalog===19&&data\.editorialRevision!==19&&data\.editorialRevision!==20/);
});
