import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,editorial19Available,tusnyaEditorial19Count,tusnyaEditorial19Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial19,partyEditorial19Topics,replacement19,retired19} from '../../supabase/functions/myday-svoyak/bank/party-editorial-19.ts';
import {partyEditorial18} from '../../supabase/functions/myday-svoyak/bank/party-editorial-18.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('catalog19 retire 75 stale text cards, replace 70, and add five real image cards, leaves older catalogs untouched',()=>{
 assert.equal(tusnyaEditorial19Count,331);
 assert.deepEqual(tusnyaEditorial19Counts,{tracks:10,video:7,photo:14,text:300});
 assert.equal(retired19.length,15);assert.equal(Object.keys(replacement19).length,15);
 for(const name of retired19){assert.ok(partyEditorial18[name]);assert.equal(partyEditorial19[name],undefined);}
 for(const rows of Object.values(replacement19)){
  assert.deepEqual(rows.map(x=>x.tier),[1,2,3,4,5]);
  for(const {q} of rows){assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]&&q.explanation);if(q.photo){assert.ok(fs.existsSync(new URL('../public/svoyak/'+q.photo,import.meta.url)));assert.ok(!q.alt.toLowerCase().includes(q.choices[q.correct].toLowerCase()));}}
 }
});
test('100 seeds x four moods x three rounds: unique boards and correct indices',()=>{
 const base={...parseArenaRules(null),catalog:19,variety:true,artwork:true};
 for(const pack of ["mix","stream","dark","classic"]){
  const rules={...base,pack};assert.equal(arenaSetupError(rules),undefined);assert.ok(editorial19Available(rules).length>=19);
  const variants=new Set(),answers=new Set(),photos=new Set();
  for(let seed=0;seed<100;seed++){
   const boards=[0,1,2].map(n=>arenaDeck(seed*127,n,rules));const groups=boards.flatMap(r=>r.rounds),qs=groups.flatMap(g=>g.cells);
   assert.equal(qs.length,75);assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
   for(const g of groups){const tags=partyEditorial19Topics[g.name];assert.ok(tags);if(pack==="dark")assert.ok(tags.includes("dark"));else assert.ok(!tags.includes("dark"));if(pack==="classic")assert.ok(tags.includes("logic"));else assert.ok(!tags.includes("logic"));}
   qs.forEach(q=>{answers.add(q.correct);if(q.photo)photos.add(q.photo);});variants.add(qs.map(q=>q.prompt).sort().join("|"));
  }
  assert.ok(variants.size>1);assert.equal(answers.size,4);if(pack==="mix"||pack==="stream")assert.equal(photos.size,14);
 }
});
test('local v7 restore and shuffled correct indices; API protocol remains version5',()=>{
 for(const mood of ["party","stream","hot","smart"]){const answers=new Set();for(let seed=0;seed<100;seed++){
  const g=newGame("solo",["Игрок"],true,seed,30,"party-inline-v7",mood);assert.deepEqual(restore(g),g);const d=localDeck(g);assert.equal(d.groups.length,6);assert.deepEqual(localDeck(restore(g)),d);
  for(const group of d.groups){assert.equal(group.clues.length,5);for(const q of group.clues){assert.ok(q.choices[q.answer]);answers.add(q.answer);}}
 }assert.equal(answers.size,4);}
 const index=fs.readFileSync(new URL('../../supabase/functions/myday-svoyak/index.ts',import.meta.url),'utf8');assert.match(index,/version:5,catalog:19/);assert.match(index,/roomCatalog===19&&data\.editorialRevision!==19/);assert.match(index,/roomCatalog===18&&data\.editorialRevision!==18&&data\.editorialRevision!==19/);
});
