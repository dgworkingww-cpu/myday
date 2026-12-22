import { test } from "node:test";
import assert from "node:assert/strict";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";
import { defaults,parseRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { deckFor } from "../../supabase/functions/myday-svoyak/packs.ts";
import { newGame,play,restore } from "../src/games/svoyak.ts";
const admin="1",guest="2";
function setup(rules,bonus=-1){
 const d=deckFor(rules);
 const act=(s,id,type,now,extra={})=>apply(s,id,{type,...extra},d,now).room;
 let s=create(admin,"Ведущий",2,bonus,rules);
 s=act(s,guest,"join",1000,{name:"Гость"});
 s=act(s,admin,"start",1000);
 return {s,d,act};
}
test("settings are bounded and each pack/length has complete, distinct categories and valid answers",()=>{
 assert.equal(parseRules(null).answer,30);
 assert.deepEqual(parseRules({length:99,buzz:900,answer:-4,final:"60",penalty:0,pack:"gibberish",review:"anything",bonus:0}),defaults);
 for(const pack of ["mix","stream","dark","classic"])for(const length of [3,4,6]){
  const d=deckFor(parseRules({pack,length}));
  assert.equal(d.rounds.length,length);
  assert.equal(new Set(d.rounds.map(r=>r.name)).size,length);
  for(const round of d.rounds){
   assert.equal(round.cells.length,4,round.name);
   for(const q of round.cells){assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]);assert.ok(q.explanation);}
  }
 }
 const padded=deckFor(parseRules({pack:"mix",length:6}));
 assert.equal(padded.rounds.map(r=>r.cells.filter(q=>q.photo).length).reduce((a,b)=>a+b),4);
});
test("requested 45-second answer, 20-second buzzer, no penalties and manual review are enforced by the server",()=>{
 const rules=parseRules({answer:45,buzz:20,penalty:false,bonus:false,review:"host"});
 let {s,d,act}=setup(rules);
 s=act(s,admin,"pick",1200,{cell:0});
 assert.equal(s.deadline-s.openAt,20000);
 assert.equal(s.clue.value,100);
 s=act(s,guest,"buzz",s.openAt,{cell:0,window:1});
 assert.equal(s.deadline-4200,45000);
 assert.equal(view(s,d,admin,"ABC234",2,5000).question.choices,undefined);
 assert.equal(view(s,d,guest,"ABC234",2,5000).rules.answer,45);
 s=act(s,guest,"answer",45000,{cell:0,window:1,choice:d.rounds[0].cells[0].correct});
 assert.equal(s.phase,"reveal");
 assert.equal(s.clue.outcome,"right");
 assert.equal(s.deadline,0);
 assert.equal(view(s,d,guest,"ABC234",2,45000).question.reference,"https://www.youtube.com/watch?v=3_S6MxP2NIc");
 s=act(s,admin,"state",90000);
 assert.equal(s.phase,"reveal");
 s=act(s,admin,"next",91000);
 assert.equal(s.phase,"board");
 s=act(s,admin,"pick",92000,{cell:1});
 s=act(s,guest,"buzz",s.openAt,{cell:1,window:1});
 const prior=s.players[1].points;
 s=act(s,guest,"answer",95200,{cell:1,window:1,choice:(d.rounds[0].cells[1].correct+1)%4});
 assert.equal(s.players[1].points,prior);
 assert.equal(s.phase,"buzz");
});
test("short match enters final at 12 and preserves custom final time, auto reveal and ×2",()=>{
 const rules=parseRules({length:3,final:60,review:"auto",bonus:true});
 let {s,d,act}=setup(rules,0);
 s=act(s,admin,"pick",1200,{cell:0});
 assert.equal(s.clue.value,200);
 s=act(s,admin,"buzz",s.openAt,{cell:0,window:1});
 s=act(s,admin,"answer",5200,{cell:0,window:1,choice:d.rounds[0].cells[0].correct});
 assert.equal(s.deadline,15200);
 s.seen=Array.from({length:12},(_,i)=>i);
 s=act(s,guest,"state",15200);
 assert.equal(s.phase,"wager");
 s=act(s,admin,"wager",16000,{amount:100});
 s=act(s,guest,"wager",16001,{amount:0});
 assert.equal(s.phase,"final");
 assert.equal(s.deadline,76001);
});
test("offline answer deadline follows the selected duration and saved older games remain readable",()=>{
 const local=newGame("solo",[],true,1,45);
 const old=newGame("solo",[],true,1);
 assert.equal(restore(old).timer,true);
 assert.equal(restore(local).answerSeconds,45);
 assert.equal(play(local,{type:"pick",id:0,now:1000}).turn.deadline,46000);
 assert.equal(play(old,{type:"pick",id:0,now:1000}).turn.deadline,26000);
});
