import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {arenaDeck,arenaSetupError,editorial16Available,tusnyaEditorial16Count,tusnyaEditorial16Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial16,partyEditorial16Topics} from '../../supabase/functions/myday-svoyak/bank/party-editorial-16.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('four online catalog16 contexts are complete, distinct, stable and random',()=>{
 const base={...parseArenaRules(null),catalog:16,variety:true,artwork:true};
 assert.ok(tusnyaEditorial16Count>=300);
 assert.equal(tusnyaEditorial16Counts.tracks,5);
 assert.equal(tusnyaEditorial16Counts.video,5);
 for(const pack of ["mix","stream","dark","classic"]){
  const rules={...base,pack};
  assert.equal(arenaSetupError(rules),undefined);
  const eligible=new Set(editorial16Available(rules).map(x=>x.name)),seen=new Set();
  assert.ok(eligible.size>=15,pack);
  for(let seed=0;seed<30;seed++){
   const boards=[0,1,2].map(n=>arenaDeck(seed*127,n,rules).rounds);
   assert.deepEqual(boards,[0,1,2].map(n=>arenaDeck(seed*127,n,rules).rounds));
   const clues=boards.flatMap(r=>r.flatMap(g=>g.cells));
   assert.equal(clues.length,75);assert.equal(new Set(clues.map(q=>q.prompt)).size,75);
   for(const g of boards.flat())assert.ok(eligible.has(g.name));
   if(pack==="mix"||pack==="stream"){
    assert.equal(clues.filter(q=>q.media?.kind==="audio").length,5);
    assert.equal(clues.filter(q=>q.media?.kind==="video").length,5);
    assert.ok(boards.flat().some(g=>g.name==="На слух: что изменилось?"));
    assert.ok(!boards.flat().some(g=>g.name==="Фонк 2026: угадай эффект"));
   }else assert.ok(!clues.some(q=>q.media));
   for(const g of boards.flat())if(Object.hasOwn(partyEditorial16Topics,g.name)){
    const tags=partyEditorial16Topics[g.name];
    if(pack==="dark")assert.ok(tags.includes("dark"));
    else assert.ok(!tags.includes("dark"));
    if(pack==="classic")assert.ok(tags.includes("logic"));
    else assert.ok(!tags.includes("logic")||pack==="dark");
   }
   seen.add(boards.map(r=>r.map(g=>g.name).join("|")).join("/"));
  }
  assert.ok(seen.size>25);
 }
});
test('local v4 mood pins deck and old local editions remain unchanged',()=>{
 for(const mood of ["party","stream","hot","smart"]){
  for(let seed=0;seed<10;seed++){
   const g=newGame("solo",["Игрок"],true,seed,30,"party-inline-v4",mood);
   assert.deepEqual(restore(g),g);assert.equal(g.mood,mood);
   const {groups}=localDeck(g);assert.equal(groups.length,6);
   assert.deepEqual(groups,localDeck(g).groups);
   if(mood==="hot"||mood==="smart")assert.ok(!groups.some(g=>g.clues.some(q=>q.media)));
   else assert.ok(groups.some(g=>g.clues.some(q=>q.media?.kind==="audio")));
  }
 }
 assert.equal(restore({...newGame("solo",["Игрок"],true,1,30,"party-inline-v4"),mood:"invalid"}),null);
 for(const edition of ["party-inline-v3","party-inline-v2","party-inline-2026","party-2026","youth-2026"]){
  const old=newGame("solo",["Игрок"],true,11,30,edition);
  assert.deepEqual(restore(old),old);assert.equal(localDeck(old).groups.length,6);
 }
 assert.ok(Object.values(partyEditorial16).flat().length>=150);
});

test('current client opts into editorial catalog; stale clients retain v15',()=>{
 const front=readFileSync(new URL('../src/games/Online.tsx',import.meta.url),'utf8');
 const server=readFileSync(new URL('../../supabase/functions/myday-svoyak/index.ts',import.meta.url),'utf8');
 assert.match(front,/editorialEdition:isTusnya\(\)/);
 assert.match(server,/data\.editorialEdition===true\?16 as const:15 as const/);
 assert.match(server,/>=16&&data\.editorialEdition!==true/);
});
