import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arenaDeck,arenaSetupError,chooseRemixSeed } from "../../supabase/functions/myday-svoyak/arena.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { youthMedia } from "../../supabase/functions/myday-svoyak/bank/youth-media.ts";
import { chart2026 } from "../../supabase/functions/myday-svoyak/bank/chart-2026.ts";

const youth={...parseArenaRules(null),catalog:4,variety:true,artwork:true};
const rounds=(seed,r=youth)=>[0,1,2].map(n=>arenaDeck(seed,n,r));
const forbidden=/столиц|элемент|математик|физик|режиссёрск|музыка задом|кино в движении|кино на стоп|литератур|ретромем/i;
test("new rooms use only youth mix, with short media and a current chart category on the first board",()=>{
 const openingNames=new Set(),allModes=["mix","stream","dark","classic"];
 for(const pack of allModes)for(let seed=0;seed<12;seed++){
  const r={...youth,pack};
  assert.equal(arenaSetupError(r),undefined);
  const boards=rounds(seed,r);
  const cells=boards.flatMap(b=>b.rounds.flatMap(g=>g.cells));
  assert.equal(new Set(cells.map(q=>q.prompt)).size,75);
  assert.ok(boards.flatMap(b=>b.rounds).every(g=>!forbidden.test(g.name)));
  assert.ok(boards[0].rounds.some(g=>Object.hasOwn(chart2026,g.name)));
  assert.ok(boards[0].rounds.some(g=>g.cells.some(c=>c.media)));
  assert.ok(cells.every(q=>!q.media||!q.media.file.startsWith("media/rev-")));
  openingNames.add(boards[0].rounds.map(g=>g.name).join("|"));
 }
 assert.ok(openingNames.size>12);
});
test("youth filter cannot silently fall back to school trivia; modern media assets work like existing game assets",()=>{
 assert.ok(arenaSetupError({...youth,topics:["science"]}));
 for(const rows of Object.values(youthMedia))for(const {q} of rows){
  const b=readFileSync(new URL("../public/svoyak/"+q.media.file,import.meta.url));
  assert.ok(b.length>1000);
  assert.equal(b.subarray(q.media.kind==="video"?4:0,q.media.kind==="video"?8:3).toString(),q.media.kind==="video"?"ftyp":"ID3");
  assert.ok(q.choices[q.correct]);
 }
 assert.equal(Object.values(youthMedia).flat().length,10);
});
test("a repeat game can rotate away from an identical youth board",()=>{
 const prior={seed:111,rules:youth};
 const n=chooseRemixSeed([111,12,351,489,796,811,1064,2312,5419,1248,5410,1117,1345,474512,1819,11654,18,119],youth,[prior]);
 const a=rounds(prior.seed)[0].rounds.map(t=>t.name),b=rounds(n)[0].rounds.map(t=>t.name);
 assert.ok(b.filter(t=>a.includes(t)).length<=2);
});
