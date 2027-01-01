import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,editorial21Available,tusnyaEditorial21Count,tusnyaEditorial21Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {partyEditorial21,partyEditorial21Topics,extension21} from '../../supabase/functions/myday-svoyak/bank/party-editorial-21.ts';
import {partyEditorial20} from '../../supabase/functions/myday-svoyak/bank/party-editorial-20.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
test('exactly 35 opt-in adult questions; pinned old bank unchanged',()=>{
 assert.equal(tusnyaEditorial21Count,371);assert.deepEqual(tusnyaEditorial21Counts,{tracks:10,video:7,photo:19,text:335});
 assert.equal(Object.keys(extension21).length,7);
 const old=new Set(Object.values(partyEditorial20).flat().map(x=>x.q.prompt)),fresh=new Set();
 for(const [name,rows] of Object.entries(extension21)){assert.deepEqual(partyEditorial21Topics[name],["dark","culture"]);assert.deepEqual(rows.map(x=>x.tier),[1,2,3,4,5]);for(const {q} of rows){assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]&&q.explanation);assert.ok(!old.has(q.prompt)&&!fresh.has(q.prompt));fresh.add(q.prompt);}}
 for(const [name,old] of Object.entries(partyEditorial20))assert.equal(partyEditorial21[name],old);
});
test('100 seeds across packs: adult questions strictly excluded from all other modes',()=>{
 const base={...parseArenaRules(null),catalog:21,variety:true,artwork:true};
 for(const pack of ["mix","stream","dark","classic"]){const rules={...base,pack};assert.equal(arenaSetupError(rules),undefined);
  const seen=new Set(),answers=new Set();
  for(let seed=0;seed<100;seed++){const groups=[0,1,2].flatMap(n=>arenaDeck(seed*127,n,rules).rounds),qs=groups.flatMap(g=>g.cells);assert.equal(qs.length,75);assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
  for(const g of groups){const tags=partyEditorial21Topics[g.name];assert.ok(tags);if(pack==="dark")assert.ok(tags.includes("dark"));else assert.ok(!tags.includes("dark"));if(Object.hasOwn(extension21,g.name)){assert.equal(pack,"dark");seen.add(g.name);}}
  qs.forEach(q=>answers.add(q.correct));}
  assert.equal(answers.size,4);if(pack==="dark")assert.equal(seen.size,7);else assert.equal(seen.size,0);
 }
});
test('v9 local adult isolation, save restore, consent guard before mutation',()=>{
 const newThemes=new Set();for(const mood of ["party","stream","hot","smart"])for(let seed=0;seed<100;seed++){
  const g=newGame("solo",["Игрок"],true,seed*127,30,"party-inline-v9",mood);assert.deepEqual(restore(g),g);const d=localDeck(g);assert.deepEqual(localDeck(restore(g)),d);
  for(const group of d.groups){if(Object.hasOwn(extension21,group.title)){assert.equal(mood,"hot");newThemes.add(group.title);}for(const q of group.clues)assert.ok(q.choices[q.answer]);}
 }assert.equal(newThemes.size,7);
 const index=fs.readFileSync(new URL('../../supabase/functions/myday-svoyak/index.ts',import.meta.url),'utf8');assert.match(index,/version:5,catalog:54/);assert.match(index,/editorialCanJoin\(roomCatalog,data\.editorialRevision\)/);assert.match(index,/action==="join"&&tusnya&&\(roomCatalog===21\|\|roomCatalog===22\|\|roomCatalog===23\|\|roomCatalog===24\|\|roomCatalog===25\|\|roomCatalog===26\|\|roomCatalog===27\|\|roomCatalog===28\|\|roomCatalog===29\|\|roomCatalog===30\|\|roomCatalog===31\|\|roomCatalog===32\|\|roomCatalog===33\|\|roomCatalog===34\|\|roomCatalog===35\|\|roomCatalog===36\|\|roomCatalog===37\|\|roomCatalog===38\|\|roomCatalog===39\|\|roomCatalog===40\|\|roomCatalog===41\|\|roomCatalog===42\|\|roomCatalog===43\|\|roomCatalog===44\|\|roomCatalog===45\|\|roomCatalog===46\|\|roomCatalog===47\|\|roomCatalog===48\|\|roomCatalog===49\|\|roomCatalog===50\|\|roomCatalog===51\|\|roomCatalog===52\|\|roomCatalog===53\|\|roomCatalog===54\)&&current\.state\.rules\?\.pack==="dark"&&authSeat\(current\.state,actor\)<0&&data\.acceptedSpicy!==true/);assert.ok(index.indexOf('code:"SPICY_CONSENT"')<index.indexOf('const change=apply('));
});

test('new public game entry points actually select catalog 54 and local v42, without changing MyDay',()=>{
 const local=fs.readFileSync(new URL('../src/games/Games.tsx',import.meta.url),'utf8');
 const online=fs.readFileSync(new URL('../src/games/Online.tsx',import.meta.url),'utf8');
 assert.match(local,/isTusnya\(\)\?"party-inline-v42":"party-inline-2026"/);
 assert.match(online,/editorialRevision:isTusnya\(\)\?54:undefined/);
});
