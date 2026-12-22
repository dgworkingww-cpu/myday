import { test } from "node:test";
import assert from "node:assert/strict";
import { arenaDeck,arenaSetupError,chooseRemixSeed,renewedBankCount } from "../../supabase/functions/myday-svoyak/arena.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { renew } from "../../supabase/functions/myday-svoyak/bank/renew.ts";
import { hooks } from "../../supabase/functions/myday-svoyak/bank/renew-hooks.ts";
import { renewPhotos } from "../../supabase/functions/myday-svoyak/bank/renew-photo.ts";
import { youth } from "../../supabase/functions/myday-svoyak/bank/youth.ts";
import { chart2026 } from "../../supabase/functions/myday-svoyak/bank/chart-2026.ts";
import { youthMedia } from "../../supabase/functions/myday-svoyak/bank/youth-media.ts";
import { localDeck } from "../src/games/local-youth.ts";
import { newGame,restore } from "../src/games/svoyak.ts";
import { BANK,FINAL } from "../src/games/bank.ts";

const p={...parseArenaRules(null),catalog:5,variety:true,artwork:true};
const allowed=new Set([...Object.keys(renew),...Object.keys(hooks),...Object.keys(renewPhotos),...Object.keys(youth),...Object.keys(youthMedia),...Object.keys(chart2026),"Шлакоблокунь"]);
test("every new online cell comes from the editorial youth edition, never an old fallback",()=>{
 assert.ok(renewedBankCount>=145);
 for(const pack of ["mix","stream","dark","classic"])for(let s=0;s<12;s++){
  const r={...p,pack}; assert.equal(arenaSetupError(r),undefined);
  const games=[0,1,2].map(n=>arenaDeck(s*1729,n,r));
  const types=games.flatMap(d=>d.rounds);
  assert.ok(types.every(g=>allowed.has(g.name)));
  const all=types.flatMap(g=>g.cells);
  assert.equal(new Set(all.map(q=>q.prompt)).size,75);
  assert.ok(all.every(q=>q.media?.file?.startsWith("media/rev-")!==true));
  assert.ok(types.filter(g=>g.cells.some(c=>c.photo)).length>=2);
  assert.ok(types[0].cells.every(c=>c.media));
 }
 assert.ok(arenaSetupError({...p,topics:["science"]}));
});
test("local solo and pass-the-phone use wholly new boards; prior saves pin the original questions",()=>{
 for(const mode of ["solo","party"]){
  const legacy=newGame(mode,["A","B"],true,317);
  assert.equal(localDeck(restore(JSON.parse(JSON.stringify(legacy)))).groups,BANK);
  assert.equal(localDeck(legacy).final,FINAL);
  const modern=newGame(mode,["A","B"],true,317,30,"youth-2026");
  const deck=localDeck(modern);
  assert.deepEqual(localDeck(restore(JSON.parse(JSON.stringify(modern)))),deck);
  assert.equal(deck.groups.length,6);
  assert.ok(deck.groups.every(t=>t.clues.length===5&&t.clues.every(q=>q.choices.length===4)));
  assert.equal(new Set(deck.groups.flatMap(t=>t.clues.map(q=>q.prompt))).size,30);
  assert.ok(!deck.groups.some(t=>BANK.some(old=>old.title===t.title)));
  assert.ok(deck.groups.some(t=>t.clues.some(c=>c.media)));
  assert.notDeepEqual(localDeck({...modern,seed:9901}).groups.map(t=>t.title),deck.groups.map(t=>t.title));
 }
});
test("second youth match favors other starter themes",()=>{
 const a=337;
 const b=chooseRemixSeed([a,9,47,572,299,811,1064,2312,5419,1248,5410,1117,1345,474512,1819,11654,18,119],p,[{seed:a,rules:p}]);
 assert.ok(arenaDeck(b,0,p).rounds.filter(g=>arenaDeck(a,0,p).rounds.some(o=>o.name===g.name)).length<=2);
});
