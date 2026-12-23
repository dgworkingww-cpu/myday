import {test} from 'node:test';
import assert from 'node:assert/strict';
import {arenaDeck,arenaSetupError,editorial18Available,tusnyaEditorial18Count,tusnyaEditorial18Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial18,partyEditorial18Topics,extension18} from '../../supabase/functions/myday-svoyak/bank/party-editorial-18.ts';
import {partyEditorial17} from '../../supabase/functions/myday-svoyak/bank/party-editorial-17.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('catalog18 adds exactly sixty original prompts and keeps v17 objects unchanged',()=>{
 assert.equal(tusnyaEditorial18Count,331);
 assert.deepEqual(tusnyaEditorial18Counts,{tracks:10,video:7,photo:9,text:305});
 assert.equal(Object.keys(extension18).length,12);
 const all=Object.values(extension18).flat();
 const old=new Set(Object.values(partyEditorial17).flat().map(({q})=>q.prompt));
 assert.equal(new Set(all.map(({q})=>q.prompt)).size,all.length);
 assert.ok(all.every(({q})=>!old.has(q.prompt)));
 for(const [name,rows] of Object.entries(partyEditorial17)) assert.equal(partyEditorial18[name],rows);
 for(const rows of Object.values(extension18)){
  assert.deepEqual(rows.map(x=>x.tier),[1,2,3,4,5]);
  for(const {q} of rows){assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]&&q.explanation);}
 }
});
test('100 seeds x four moods x three rounds: no repeats, valid answers, rotation',()=>{
 const base={...parseArenaRules(null),catalog:18,variety:true,artwork:true};
 for(const pack of ["mix","stream","dark","classic"]){
  const rules={...base,pack}; assert.equal(arenaSetupError(rules),undefined);
  assert.ok(editorial18Available(rules).length>=19);
  const variants=new Set(),answers=new Set(),newThemes=new Set();
  for(let seed=0;seed<100;seed++){
   const boards=[0,1,2].map(n=>arenaDeck(seed*127,n,rules));
   const groups=boards.flatMap(r=>r.rounds),qs=groups.flatMap(g=>g.cells);
   assert.equal(qs.length,75);assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
   for(const g of groups){const tags=partyEditorial18Topics[g.name];assert.ok(tags);if(extension18[g.name])newThemes.add(g.name);if(pack==="dark")assert.ok(tags.includes("dark"));else assert.ok(!tags.includes("dark"));if(pack==="classic")assert.ok(tags.includes("logic"));else assert.ok(!tags.includes("logic"));}
   qs.forEach(q=>answers.add(q.correct));variants.add(qs.map(q=>q.prompt).sort().join("|"));
  }
  assert.ok(variants.size>1);assert.equal(answers.size,4);assert.ok(newThemes.size>=3);
 }
});
test('local v6 restore, mood and randomized correct index',()=>{
 for(const mood of ["party","stream","hot","smart"]){
  const answers=new Set();
  for(let seed=0;seed<100;seed++){
   const g=newGame("solo",["Игрок"],true,seed,30,"party-inline-v6",mood);assert.deepEqual(restore(g),g);
   const d=localDeck(g);assert.equal(d.groups.length,6);assert.deepEqual(localDeck(restore(g)),d);
   for(const group of d.groups){assert.equal(group.clues.length,5);for(const q of group.clues){assert.ok(q.choices[q.answer]);answers.add(q.answer);}}
  }
  assert.equal(answers.size,4);
 }
});
