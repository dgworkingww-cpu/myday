import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { partyPhotos } from "../../supabase/functions/myday-svoyak/bank/real-party.ts";
import { arenaBankCount,partyBankCounts,arenaDeck } from "../../supabase/functions/myday-svoyak/arena.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";

const rules={...parseArenaRules(null),artwork:true,variety:true,twists:true,typed:false};
const host="host",guest="guest",other="other";
function fixture({seed=0,local=rules}={}){
 const deck=arenaDeck(seed,0,local);
 let s=create(host,"Ведущий",3,-1,local,seed);
 let now=1000;
 const act=(id,type,extra={})=>{const r=apply(s,id,{type,round:0,...extra},deck,now);s=r.room;return r;};
 act(guest,"join",{name:"Дима"});act(other,"join",{name:"Друг"});act(host,"start");
 return {deck,act,get s(){return s;},set now(n){now=n;},dto(id){return view(s,deck,id,"ABC234",1,now);}};
}
test("genuine photos are present and credited; each new match mixes new themes without repeating a clue",()=>{
 const photos=Object.values(partyPhotos).flat();
 assert.equal(photos.length,12);
 assert.ok(arenaBankCount>=1450);
 for(const {q} of photos){
  const asset=readFileSync(new URL("../public/svoyak/"+q.photo,import.meta.url));
  assert.equal(asset.subarray(8,12).toString(),"WEBP");
  assert.match(q.source,/^https:\/\//);assert.match(q.license,/^https:\/\//);assert.ok(q.credit&&q.alt);
 }
 const series=new Set();
 for(const seed of Array.from({length:48},(_,i)=>1211+i*113)){
  const boards=[0,1,2].map(n=>arenaDeck(seed,n,rules));
  assert.ok(Object.hasOwn(partyPhotos,boards[1].rounds[0].name));
  const names=boards.flatMap(b=>b.rounds.map(r=>r.name));
  assert.ok(names.filter(n=>Object.hasOwn(partyBankCounts,n)).length>=5);
  series.add(names.join("|"));
  const prompts=boards.flatMap(b=>b.rounds.flatMap(r=>r.cells.map(c=>c.prompt)));
  assert.equal(new Set(prompts).size,75);
  const old=arenaDeck(seed,0,{...rules,variety:undefined});
  assert.ok(old.rounds.every(r=>!Object.hasOwn(partyBankCounts,r.name)));
 }
 assert.ok(series.size>=28);
});
test("hidden modifier slots differ across room seeds; old room with v4 keeps old slots",()=>{
 const enumerate=(seed,local)=>Array.from({length:25},(_,cell)=>{
  const f=fixture({seed,local});assert.equal(f.dto(host).clue,null);
  assert.equal(f.act(host,"pick",{cell}).error,undefined);return f.s.clue.twist;
 });
 const one=enumerate(0,rules),two=enumerate(119,rules);
 assert.equal(one.filter(Boolean).length,6);
 assert.notDeepEqual(one,two);
 const old=enumerate(0,{...rules,variety:undefined});
 assert.deepEqual(old.filter(Boolean),["gift","auction","free"]);
 const clean=enumerate(0,{...rules,twists:false});
 assert.ok(clean.every(x=>x===undefined));
});
test("gift lets only the nominated participant answer; comeback also remains exclusive",()=>{
 const f=fixture();
 f.act(host,"pick",{cell:1}); assert.equal(f.s.phase,"gift");
 assert.ok(!f.dto(guest).question);
 assert.ok(f.act(guest,"gift",{target:2}).error);
 f.act(host,"gift",{target:2});
 assert.equal(f.s.clue.winner,2);
 const choice=f.deck.rounds[0].cells[1].correct;
 assert.ok(f.act(host,"answer",{cell:1,window:1,choice}).error);
 assert.ok(f.act(guest,"answer",{cell:1,window:1,choice}).error);
 f.act(other,"answer",{cell:1,window:1,choice}); assert.equal(f.s.picker,2);
 const c=fixture();c.s.players[1].points=-100;
 c.act(host,"pick",{cell:6});assert.equal(c.s.clue.twist,"comeback");assert.equal(c.s.clue.winner,1);
 assert.ok(c.act(host,"answer",{cell:6,window:1,choice:c.deck.rounds[1].cells[1].correct}).error);
});
test("race waits until the reveal countdown ends, accepts one reply per person, first correct takes points without penalties",()=>{
 const f=fixture();
 f.act(host,"pick",{cell:4});assert.equal(f.s.phase,"race");
 const correct=f.deck.rounds[0].cells[4].correct;
 assert.equal(f.dto(other).question.choices.length,4);assert.equal(f.dto(guest).question.correct,undefined);
 assert.ok(f.act(host,"answer",{cell:4,window:1,choice:correct}).error);
 f.now=f.s.openAt;
 f.act(guest,"answer",{cell:4,window:1,choice:(correct+1)%4});assert.equal(f.s.players[1].points,0);
 assert.ok(f.act(guest,"answer",{cell:4,window:1,choice:correct}).error);
 f.act(other,"answer",{cell:4,window:1,choice:correct});assert.equal(f.s.phase,"reveal");assert.equal(f.s.picker,2);
 assert.equal(f.s.players[2].points,500);assert.ok(f.act(host,"answer",{cell:4,window:1,choice:correct}).error);
 const wild=fixture();wild.act(host,"pick",{cell:5});assert.equal(wild.s.clue.twist,"wild");
 assert.equal(wild.s.clue.rawPrice,100);assert.ok([50,150,200].includes(wild.s.clue.value));
});
