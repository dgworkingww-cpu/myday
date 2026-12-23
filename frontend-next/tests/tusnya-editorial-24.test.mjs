import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pool24,contextByTheme24,availableThemeNames24,editorial24} from '../../supabase/functions/myday-svoyak/bank/editorial-24.ts';
import {arenaDeck,arenaSetupError,tusnyaEditorial24Count} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules,editorialCanJoin} from '../../supabase/functions/myday-svoyak/rules.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
import {catalog24,choices24} from '../src/games/local-editorial-24.ts';
const combos=[['party','mix','party'],['memes','stream','stream'],['smart','classic','smart'],['adult','dark','hot'],['holiday','mix','holiday'],['mix','mix','mix']];
test('catalog24 snapshot matches server precisely; each context has 15 themes, no adult leakage',()=>{
 assert.ok(Object.keys(editorial24).length>=8);assert.equal(tusnyaEditorial24Count,Object.values(pool24).flat().length);
 for(const [n,qs] of Object.entries(pool24))assert.deepEqual(catalog24[n],qs.map(({tier,q})=>({tier,q:{...q,answer:q.correct}})));
 for(const [context,pack,mood] of combos){const names=availableThemeNames24(context);assert.ok(names.length>=15,context);assert.deepEqual(choices24(context),names);assert.ok(names.every(n=>context==='mix'?contextByTheme24[n]!=='adult'&&contextByTheme24[n]!=='holiday':contextByTheme24[n]===context));const select=names.slice(0,9);
  const r={...parseArenaRules({size:3,pack,context24:context,themes24:select}),catalog:24};assert.equal(arenaSetupError(r),undefined);let all=[0,1,2].flatMap(i=>arenaDeck(13,i,r).rounds.map(x=>x.name));assert.equal(all.length,9);assert.ok(all.every(n=>select.includes(n)));
  const g=newGame('solo',[],true,13,30,'party-inline-v12',mood,select);assert.deepEqual(restore(g),g);const d=localDeck(g);assert.equal(d.groups.length,6);assert.ok(d.groups.every(x=>select.includes(x.title)));assert.equal(arenaSetupError({...r,themes24:select.slice(0,2)})!==undefined,true);
 }
});
test('old catalog revision negotiation; old rooms cannot join 24, new clients can join old',()=>{assert.equal(editorialCanJoin(24,23),false);assert.equal(editorialCanJoin(23,24),true);assert.equal(editorialCanJoin(24,24),true)});
