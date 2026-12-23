import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,editorial22Available,tusnyaEditorial22Count,tusnyaEditorial22Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial22,partyEditorial22Topics} from '../../supabase/functions/myday-svoyak/bank/party-editorial-22.ts';
import {partyEditorial21} from '../../supabase/functions/myday-svoyak/bank/party-editorial-21.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('exactly 381 cards; fresh wording, real media and intact credits',()=>{
 assert.equal(tusnyaEditorial22Count,381);assert.deepEqual(tusnyaEditorial22Counts,{tracks:10,video:7,photo:24,text:340});
 const old=new Set(Object.values(partyEditorial21).flat().map(x=>x.q.prompt)),fresh=new Set();
 const oldMedia=new Map(Object.values(partyEditorial21).flat().filter(x=>x.q.media||x.q.photo).map(({q})=>[q.photo??q.media.file,q]));
 for(const [name,rows] of Object.entries(partyEditorial22)){assert.ok(partyEditorial22Topics[name]?.length);for(const {q} of rows){
  assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]&&q.explanation);
  assert.ok(!old.has(q.prompt)&&!fresh.has(q.prompt),name+": "+q.prompt);fresh.add(q.prompt);
  const file=q.photo??q.media?.file;if(file){assert.ok(fs.existsSync(new URL('../public/svoyak/'+file,import.meta.url)));if(oldMedia.has(file)){const prev=oldMedia.get(file);assert.equal(q.choices[q.correct],prev.choices[prev.correct]);assert.equal(q.license,prev.license);assert.equal(q.credit,prev.credit);}}
 }}
});
test('100 spread seeds per context: 75 unique prompts, adult guards, images rotate',()=>{
 const base={...parseArenaRules(null),catalog:22,variety:true,artwork:true};
 for(const pack of ["mix","stream","dark","classic"]){const rules={...base,pack};assert.equal(arenaSetupError(rules),undefined);
  assert.ok(editorial22Available(rules).length>=19);
  const photos=new Set(),answers=new Set(),boards=new Set(),finals=new Set();
  for(let seed=0;seed<100;seed++){const groups=[0,1,2].flatMap(n=>arenaDeck(seed*127,n,rules).rounds),qs=groups.flatMap(g=>g.cells);assert.equal(qs.length,75);assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
  for(const g of groups){const tags=partyEditorial22Topics[g.name];assert.ok(tags);if(pack==="dark")assert.ok(tags.includes("dark"));else assert.ok(!tags.includes("dark"));if(pack==="classic")assert.ok(tags.includes("logic"));else assert.ok(!tags.includes("logic"));}
  finals.add(arenaDeck(seed*127,0,rules).final.prompt);qs.forEach(q=>{answers.add(q.correct);if(q.photo)photos.add(q.photo);});boards.add(qs.map(q=>q.prompt).sort().join("|"));}
  assert.equal(answers.size,4);assert.equal(finals.size,4);assert.ok(boards.size>1);if(pack==="mix"||pack==="stream")assert.equal(photos.size,24);
 }
});
test('v10 local isolation, restore and compatibility guard',()=>{
 for(const mood of ["party","stream","hot","smart"])for(let seed=0;seed<100;seed++){
  const g=newGame("solo",["Игрок"],true,seed*127,30,"party-inline-v10",mood);assert.deepEqual(restore(g),g);const d=localDeck(g);assert.deepEqual(localDeck(restore(g)),d);assert.equal(d.groups.length,6);
  for(const group of d.groups){const tags=partyEditorial22Topics[group.title];assert.ok(tags);assert.equal(tags.includes("dark"),mood==="hot");for(const q of group.clues)assert.ok(q.choices[q.answer]);}
 }
 const index=fs.readFileSync(new URL('../../supabase/functions/myday-svoyak/index.ts',import.meta.url),'utf8');assert.match(index,/version:5,catalog:22/);assert.match(index,/roomCatalog===22&&data\.editorialRevision!==22/);assert.match(index,/roomCatalog===21&&data\.editorialRevision!==21&&data\.editorialRevision!==22/);assert.match(index,/roomCatalog===21\|\|roomCatalog===22/);
});
