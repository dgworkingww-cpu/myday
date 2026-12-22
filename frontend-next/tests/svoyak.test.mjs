import test from "node:test";
import assert from "node:assert/strict";
import { BANK, FINAL } from "../src/games/bank.ts";
import { auctionMax, CLUE_COUNT, eventAt, newGame, optionsOrder, play, restore } from "../src/games/svoyak.ts";
const now=123450;
const answer=(g,selection,correct=0,more={})=>play(g,{type:"answer",id:g.turn.id,player:g.turn.player,now,selection,correct,...more});
const pick=(g,id)=>play(g,{type:"pick",id,now});
const start=(g,options={})=>play(g,{type:"startClue",now,...options});
const advance=g=>play(g,{type:"continue"});
const fresh=(mode="solo",timer=true)=>newGame(mode,["Красные","Синие"],timer,85);
test("there are six complete categories and an independent finale",()=>{
 assert.equal(BANK.length,6);
 const all=BANK.flatMap(c=>{assert.equal(c.clues.length,5);return c.clues;});
 assert.equal(all.length,CLUE_COUNT);
 for(const q of [...all,FINAL]){
  assert.ok(q.prompt&&q.explanation&&q.choices[q.answer]);
  assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
  if(q.visual)assert.ok(q.label);
 }
 assert.equal(new Set(all.map(q=>q.prompt)).size,CLUE_COUNT);
});
test("ordinary clues award once, wrong subtracts, skip and timeout are free",()=>{
 let g=pick(fresh(),0);
 assert.equal(g.phase,"clue");
 g=answer(g,0);assert.equal(g.teams[0].score,100);
 assert.strictEqual(answer(g,0),g);
 g=advance(g);assert.strictEqual(pick(g,0),g);
 g=advance(answer(pick(g,1),2));assert.equal(g.teams[0].score,-100);
 g=advance(answer(pick(g,5),null,0,{skip:true}));assert.equal(g.teams[0].score,-100);
 g=pick(g,6);const timed=answer(g,0,0,{now:g.turn.deadline});
 assert.equal(timed.turn.outcome,"timeout");assert.equal(timed.teams[0].score,-100);
 assert.ok(restore(JSON.parse(JSON.stringify(timed))));
});
test("specials are distinct; passed question belongs to the selected team",()=>{
 let g=fresh("party");const specials=Array.from({length:30},(_,i)=>eventAt(i,g.seed));
 assert.equal(specials.filter(Boolean).length,3); assert.ok(specials.includes("mystery"));
 g=start(pick(g,specials.indexOf("mystery")),{player:1});assert.equal(g.turn.player,1);
 g=answer(g,0);assert.equal(g.teams[0].score,0);assert.ok(g.teams[1].score>0);
 g=advance(g);assert.equal(g.active,1);
 const id=specials.indexOf("auction"),max=auctionMax(g,id);
 g=start(pick(g,id),{stake:999999});assert.equal(g.turn.stake,max);
});
test("all prices, resumption, no stale answer, bounded final wagers, both teams score",()=>{
 let g=fresh("party",false);
 for(let id=0;id<30;id++){
  g=pick(g,id);if(g.phase==="special")g=start(g);
  assert.notStrictEqual(g,null);assert.ok(restore(g));assert.equal(g.turn.deadline,0);
  assert.strictEqual(answer(g,0,0,{id:(id+1)%30}),g);
  g=advance(answer(g,0));
 }
 assert.equal(g.phase,"finalStake");
 g=play(g,{type:"final",stake:125,now});const first=g.teams[0].score;
 g=answer(g,FINAL.answer,FINAL.answer);
 assert.equal(g.teams[0].score,first+125);assert.equal(g.phase,"finalStake");
 g=play(g,{type:"final",stake:80,now});const second=g.teams[1].score;
 g=answer(g,0,FINAL.answer);
 assert.equal(g.teams[1].score,second-80);assert.equal(g.phase,"end");assert.ok(restore(g));
});
test("invalid saved state doesn't break the tab; option order is stable per board",()=>{
 const g=fresh(); assert.equal(restore({...g,seen:[30]}),null);
 assert.equal(restore({...g,phase:"finalStake"}),null);
 assert.equal(restore({...g,phase:"clue"}),null);
 const order=optionsOrder(g,4);
 assert.deepEqual(order,optionsOrder(restore(g),4));
 assert.deepEqual([...order].sort(),[0,1,2,3]);
});
