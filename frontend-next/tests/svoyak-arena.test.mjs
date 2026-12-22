import { test } from "node:test";
import assert from "node:assert/strict";
import { arenaDeck,arenaSetupError,arenaBankCount,arenaTopicCounts } from "../../supabase/functions/myday-svoyak/arena.ts";
import { create,apply,view } from "../../supabase/functions/myday-svoyak/engine.ts";
import { parseArenaRules,topicNames } from "../../supabase/functions/myday-svoyak/rules.ts";

test("the bank contains over 1000 distinct valid questions; three boards are reproducible, different and never repeat clues",()=>{
 assert.ok(arenaBankCount>1000,`actual count is ${arenaBankCount}`);
 assert.equal(Object.values(arenaTopicCounts).reduce((a,b)=>a+b,0),arenaBankCount);
 for(const pack of ["mix","stream","dark","classic"])for(const size of [3,4,5])for(const seed of [0,1,7,88743]){
  const rules=parseArenaRules({pack,size});
  assert.equal(arenaSetupError(rules),undefined);
  const rounds=Array.from({length:3},(_,n)=>arenaDeck(seed,n,rules));
  assert.equal(rounds[0].rounds[0].name,"Шлакоблокунь");
  assert.ok(rounds[1].rounds.some(r=>r.name==="Улики на барахолке"));
  const used=new Set();
  for(const d of rounds){
   assert.equal(d.rounds.length,size);
   assert.equal(new Set(d.rounds.map(r=>r.name)).size,size);
   for(const category of d.rounds){
    assert.equal(category.cells.length,5);
    for(const q of category.cells){assert.ok(!used.has(q.prompt));used.add(q.prompt);assert.ok(q.choices[q.correct]);assert.equal(q.choices.length,4);}
   }
  }
  assert.equal(used.size,size*15);
  assert.deepEqual(rounds[2],arenaDeck(seed,2,rules));
  assert.deepEqual(rounds[0].final,rounds[2].final);
 }
 assert.notDeepEqual(arenaDeck(17,0,parseArenaRules(null)),arenaDeck(18,0,parseArenaRules(null)));
});
test("custom topic filters do not secretly fill missing questions or include excluded topics",()=>{
 const tiny=parseArenaRules({size:5,topics:["photo","not-a-topic"]});
 assert.deepEqual(tiny.topics,["photo"]);
 assert.match(arenaSetupError(tiny),/мало разных вопросов/);
 const exclude=parseArenaRules({topics:Object.keys(topicNames).filter(x=>!["sports","dark"].includes(x))});
 for(let r=0;r<3;r++) {
  const d=arenaDeck(144,r,exclude);
  assert.equal(d.rounds.length,5);
  assert.ok(d.rounds.every(g=>!/спорт|олимпи|футбол|физкульт|похорон|могил|некролог|чёрн|этаж/i.test(g.name)));
 }
});
test("all 75 questions, three prices, visible choices and exclusive picker, round summaries, final scoring",()=>{
 const rules=parseArenaRules({size:5,bonus:false,answer:45,twists:false,typed:false});
 const host="01",guest="02",seed=55;
 let s=create(host,"Ведущий",2,-1,rules,seed),now=1000;
 let d=arenaDeck(seed,0,rules);
 const act=(id,type,extra={})=>{const r=apply(s,id,{type,round:s.arena.round,...extra},d,now);s=r.room;return r;};
 const dto=id=>view(s,d,id,"ABC234",1,now);
 act(guest,"join",{name:"Игрок"});act(host,"start");
 const sets=[[100,200,300,400,500],[200,400,600,800,1000],[300,600,900,1200,1500]];
 for(let round=0;round<3;round++){
  assert.deepEqual(dto(host).prices,sets[round]);
  for(let cell=0;cell<25;cell++){
   const picker=s.picker===0?host:guest;
   if(picker!==host)assert.ok(act(host,"pick",{cell}).error,"host cannot steal pick");
   assert.equal(act(picker,"pick",{cell}).error,undefined);
   assert.equal(s.clue.value,sets[round][cell%5]);
   assert.equal(dto(host).question.choices.length,4);
   assert.deepEqual(dto(host).question.choices,dto(guest).question.choices);
   assert.equal(dto(guest).question.correct,undefined);
   assert.equal(dto(guest).question.reference,undefined);
   now=s.openAt;
   const cellAction={cell,window:1};
   assert.equal(act(guest,"buzz",cellAction).error,undefined);
   assert.ok(act(host,"answer",{...cellAction,choice:0}).error);
   assert.equal(s.deadline-now,45000);
   const answer=d.rounds[Math.floor(cell/5)].cells[cell%5].correct;
   act(guest,"answer",{...cellAction,choice:answer});
   assert.equal(dto(host).question.correct,answer);
   assert.equal(s.picker,1);
   now+=1;
   act(host,"next");
  }
  if(round<2){
   assert.equal(s.phase,"break");
   assert.equal(dto(guest).players[1].roundPoints,sets[round].reduce((a,b)=>a+b,0)*5);
   assert.equal(act(host,"round").error,undefined);
   d=arenaDeck(seed,round+1,rules);
   assert.equal(s.phase,"board");
   assert.equal(s.seen.length,0);
   assert.ok(act(guest,"pick",{cell:0,round}).error,"stale prior round cannot pick");
  }
 }
 assert.equal(s.phase,"wager");
 assert.equal(dto(guest).players[1].best,75);
 const before=s.players[1].points;
 act(host,"wager",{amount:0});act(guest,"wager",{amount:200});
 assert.equal(s.phase,"final");
 act(host,"final",{choice:(d.final.correct+1)%4});act(guest,"final",{choice:d.final.correct});
 assert.equal(s.phase,"end");
 assert.equal(s.players[1].points,before+200);
});
