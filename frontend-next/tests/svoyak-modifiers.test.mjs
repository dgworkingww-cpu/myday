import { test } from "node:test";
import assert from "node:assert/strict";
import { arenaDeck } from "../../supabase/functions/myday-svoyak/arena.ts";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";

const host="100",guest="101",other="102";
function fixture(extra={}){
 const rules={...parseArenaRules(null),artwork:true,...extra};
 const deck=arenaDeck(0,0,rules);
 let s=create(host,"Ведущий",3,-1,rules,0);
 let now=1000;
 const act=(id,type,extra={})=>{const r=apply(s,id,{type,round:0,...extra},deck,now);s=r.room;return r;};
 act(guest,"join",{name:"Дима"});act(other,"join",{name:"Друг"});act(host,"start");
 return {deck,act,get s(){return s;},set now(n){now=n;},dto(id){return view(s,deck,id,"ABC234",1,now);}};
}
test("a secret goes to another player only; question stays hidden until assignment; correct responder picks",()=>{
 const f=fixture({typed:false});
 f.act(host,"pick",{cell:3});
 assert.equal(f.s.phase,"gift");assert.equal(f.dto(guest).question,null);
 assert.ok(f.act(guest,"gift",{target:2}).error);assert.ok(f.act(host,"gift",{target:0}).error);
 f.act(host,"gift",{target:1});
 assert.equal(f.s.phase,"answer");assert.equal(f.s.clue.winner,1);
 assert.equal(f.dto(other).question.choices.length,4);assert.equal(f.dto(other).question.correct,undefined);
 const choice=f.deck.rounds[0].cells[3].correct;
 assert.ok(f.act(other,"answer",{cell:3,window:1,choice}).error);
 f.act(guest,"answer",{cell:3,window:1,choice});
 assert.equal(f.s.picker,1);assert.equal(f.s.players[1].points,400);
});
test("sealed point auction hides rivals' bids, rejects out-of-range points, and awards a single answer",()=>{
 const f=fixture({typed:false});
 f.act(host,"pick",{cell:7});assert.equal(f.s.phase,"bid");
 assert.equal(f.dto(other).question,null);
 assert.ok(f.act(host,"bid",{amount:100000}).error);
 assert.ok(f.act(host,"bid",{amount:1}).error);
 f.act(host,"bid",{amount:300});
 assert.equal(f.dto(host).clue.ownBid,300);assert.equal(f.dto(guest).clue.ownBid,null);
 assert.equal(f.dto(guest).clue.offered,1);
 f.act(guest,"bid",{amount:300});f.act(other,"bid",{amount:0});
 assert.equal(f.s.clue.winner,0,"ties prioritise picker");assert.equal(f.s.clue.value,300);
 f.act(host,"answer",{cell:7,window:1,choice:(f.deck.rounds[1].cells[2].correct+1)%4});
 assert.equal(f.s.phase,"reveal");assert.equal(f.s.players[0].points,-300);
 const pass=fixture({typed:false});pass.act(host,"pick",{cell:7});pass.act(host,"bid",{amount:0});pass.act(guest,"bid",{amount:0});pass.act(other,"bid",{amount:0});
 assert.equal(pass.s.phase,"buzz");assert.equal(pass.s.clue.twist,undefined);
});
test("insurance gives another chance without subtracting points; strict written answers hide options",()=>{
 const f=fixture({typed:false});
 f.act(host,"pick",{cell:11});assert.equal(f.s.clue.twist,"free");
 f.now=f.s.openAt;f.act(guest,"buzz",{cell:11,window:1});
 f.act(guest,"answer",{cell:11,window:1,choice:(f.deck.rounds[2].cells[1].correct+1)%4});
 assert.equal(f.s.players[1].points,0);assert.equal(f.s.phase,"buzz");
 const w=fixture({twists:false,typed:true});w.act(host,"pick",{cell:4});
 assert.equal(w.s.clue.typed,true);assert.equal(w.dto(guest).question.choices,undefined);
 w.now=w.s.openAt;w.act(guest,"buzz",{cell:4,window:1});
 const q=w.deck.rounds[0].cells[4];
 assert.ok(w.act(guest,"answer",{cell:4,window:1,choice:q.correct}).error);
 assert.ok(w.act(host,"answer",{cell:4,window:1,text:q.choices[q.correct]}).error);
 assert.equal(w.dto(host).question.answer,undefined);
 const asTyped=q.choices[q.correct].toUpperCase().replace(/Ё/g,"Е").slice(0,2)+" "+q.choices[q.correct].slice(2);
 w.act(guest,"answer",{cell:4,window:1,text:asTyped});
 assert.equal(w.s.players[1].points,500);assert.equal(w.s.phase,"reveal");
 assert.equal(w.dto(host).question.answer,q.choices[q.correct]);
 assert.equal(w.dto(host).question.choices,undefined);
});
