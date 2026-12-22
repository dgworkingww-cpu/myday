import { test } from "node:test";
import assert from "node:assert/strict";
import { arenaDeck,easyBankCount } from "../../supabase/functions/myday-svoyak/arena.ts";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { easy } from "../../supabase/functions/myday-svoyak/bank/easy.ts";
import { localDeck } from "../src/games/local-youth.ts";
import { newGame,play,restore } from "../src/games/svoyak.ts";

const p={...parseArenaRules(null),catalog:6,variety:true,artwork:true,twists:false};
const createTest=(rules=p,seed=313)=>{
 const deck=arenaDeck(seed,0,rules);
 let state=create("host","DJ",3,-1,rules,seed);
 const step=(actor,type,now,opts={})=>{
  const r=apply(state,actor,{type,round:0,...opts},deck,now);
  state=r.room;return r;
 };
 step("g","join",1000,{name:"Гость"});step("w","join",1100,{name:"Друг"});step("host","start",1200);
 return {deck,step,get state(){return state;},current:(who="g",now=2000)=>view(state,deck,who,"ABC234",0,now)};
};
const find=(deck,predicate)=>deck.rounds.flatMap(g=>g.cells).findIndex(predicate);
test("easy rooms never use the school or synthetic audio bank",()=>{
 assert.ok(easyBankCount>=105);
 for(let i=0;i<32;i++){
  const boards=[0,1,2].map(n=>arenaDeck(117+i*197,n,p));
  assert.ok(boards[0].rounds.some(g=>g.name==="Угадай трек из чартов"));
  const qs=boards.flatMap(b=>b.rounds.flatMap(t=>t.cells));
  assert.ok(boards[0].rounds.some(g=>g.cells.some(q=>q.media||q.photo)));
  assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
  assert.ok(qs.every(q=>q.prompt.length<100&&q.media?.kind!=="audio"));
 }
 for(const rows of Object.values(easy))assert.ok(rows.every(r=>r[0].length<=80&&new Set(r[1]).size===4));
});
test("no countdown or early buzzer during narration; a repeated tap cannot submit the answer",()=>{
 const f=createTest(), cell=find(f.deck,q=>!q.djUrl);
 f.step("host","pick",1500,{cell});
 assert.equal(f.current().reading,true);assert.equal(f.current().deadline,0);
 assert.ok(f.step("g","buzz",100000,{cell,window:1}).error);
 assert.ok(f.step("g","read-done",100001,{cell}).error);
 assert.ok(f.step("host","read-done",100002,{cell:cell+1}).error);
 assert.equal(f.step("host","read-done",100003,{cell}).error,undefined);
 assert.equal(f.current().deadline,100003+20000);
 assert.equal(f.step("g","buzz",100020,{cell,window:1}).error,undefined);
 const choice=f.deck.rounds.flatMap(x=>x.cells)[cell].correct;
 assert.ok(f.step("g","answer",100021,{cell,window:1,choice}).error);
 assert.equal(f.state.players[1].points,0);
 assert.equal(f.step("g","answer",100700,{cell,window:1,choice}).error,undefined);
 assert.ok(f.state.players[1].points>0);
});
test("DJ is the only one with the title-bearing official link, and cannot win that question",()=>{
 const f=createTest({...p,twists:true}),cell=find(f.deck,q=>q.djUrl);
 f.step("host","pick",1500,{cell});
 assert.match(f.current("host").question.djUrl,/^https:\/\/www\.youtube\.com\//);
 assert.equal(f.current().question.djUrl,undefined);assert.equal(f.current().question.choices,undefined);
 assert.ok(f.step("g","dj-start",2000,{cell}).error);
 assert.ok(f.step("g","buzz",2100,{cell,window:1}).error);
 assert.equal(f.step("host","dj-start",2200,{cell}).error,undefined);
 assert.ok(f.step("host","buzz",5500,{cell,window:1}).error);
 assert.equal(f.step("g","buzz",5500,{cell,window:1}).error,undefined);
 assert.equal(f.current().clue.winner,1);
});
test("local clock starts only when its saved question is read",()=>{
 let g=newGame("solo",[],true,13,30,"party-2026");
 g=play(g,{type:"pick",id:0,now:100});
 assert.equal(g.turn.deadline,0);
 assert.equal(g.turn.reading,true);
 assert.equal(restore(JSON.parse(JSON.stringify(g)))?.turn.reading,true);
 assert.equal(play(g,{type:"answer",id:0,player:0,selection:0,correct:0,now:200}),g);
 g=play(g,{type:"read",id:0,player:0,now:750});
 assert.equal(g.turn.deadline,30750);
 assert.equal(localDeck(g).groups.length,6);
});
