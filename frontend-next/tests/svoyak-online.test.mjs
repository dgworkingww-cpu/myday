import { test } from "node:test";
import assert from "node:assert/strict";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";
import { DECK } from "../../supabase/functions/myday-svoyak/deck.ts";

const t0=1600000;
const admin="100001",peer="100002",third="100003";
const go=(room,id,type,extra={},time=t0)=>apply(room,id,{type,...extra},DECK,time);
function lobby(){
 let s=create(admin,"Синие",3,1);
 s=go(s,peer,"join",{name:"Красные"}).room;
 s=go(s,third,"join",{name:"Жёлтые"}).room;
 return s;
}
const board=()=>go(lobby(),admin,"start").room;
const pick=(s,cell=0)=>go(s,admin,"pick",{cell},t0).room;

test("room keeps host, enforces capacity, allows same participant to reconnect and preserves identity",()=>{
 const s=lobby();
 assert.equal(s.players.length,3);
 assert.ok(go(s,"100004","join",{name:"Новый"}).error);
 assert.equal(go(s,peer,"join",{name:"Переименовать"}).room.players[1].name,"Красные");
 assert.ok(go(s,peer,"start").error);
 assert.ok(go(board(),"100004","state").error);
 assert.ok(go(board(),peer,"close").error);
 assert.equal(go(board(),admin,"close").room.phase,"closed");
});
test("pre-start buzz ignored; one seat gets the buzzer on a shared revision; unchosen seat cannot score",()=>{
 const s=pick(board(),0);const now=s.openAt;
 assert.ok(go(s,peer,"buzz",{cell:0,window:1},now-1).error);
 let current=s;
 const guessedByTwo=[peer,third].map(id=>go(s,id,"buzz",{cell:0,window:1},now));
 assert.ok(guessedByTwo.every(x=>x.changed)); // candidates on the same initial read
 let rev=0;
 const allowCAS=(candidate,expected)=>{if(rev!==expected)return false;current=candidate.room;rev++;return true;};
 assert.equal(allowCAS(guessedByTwo[0],0),true);assert.equal(allowCAS(guessedByTwo[1],0),false);
 assert.ok(go(current,third,"buzz",{cell:0,window:1},now).error);
 const right=DECK.rounds[0].cells[0].correct;
 assert.ok(go(current,third,"answer",{cell:0,window:1,choice:right},now+5).error);
 current=go(current,peer,"answer",{cell:0,window:1,choice:right},now+5).room;
 assert.equal(current.players[1].points,100);
 assert.ok(go(current,peer,"answer",{cell:0,window:1,choice:right},now+6).error);
 assert.equal(current.phase,"reveal");
});
test("wrong answer and timeout both reopen an exclusive chance; stale buzz ignored",()=>{
 const {room:b}=go(board(),admin,"pick",{cell:1},t0);
 const start=b.openAt;
 const picked=go(b,peer,"buzz",{cell:1,window:1},start).room;
 const right=DECK.rounds[0].cells[1].correct;
 const wrong=go(picked,peer,"answer",{cell:1,window:1,choice:(right+1)%4},start+50).room;
 assert.equal(wrong.phase,"buzz");assert.equal(wrong.players[1].points,-400);
 assert.ok(go(wrong,peer,"buzz",{cell:1,window:2},wrong.openAt).error);
 assert.ok(go(wrong,third,"buzz",{cell:1,window:1},wrong.openAt).error);
 const next=go(wrong,third,"buzz",{cell:1,window:2},wrong.openAt).room;
 const expired=go(next,admin,"state",{},next.deadline).room;
 assert.equal(expired.phase,"buzz");assert.equal(expired.players[2].points,-400);
 assert.equal(expired.clue.window,3);
});
test("private fields and answers are not present in member views until relevant reveal",()=>{
 const s=pick(board(),4);const v=view(s,DECK,peer,"ABC234",1,t0);
 const str=JSON.stringify(v);
 for(const id of [admin,peer,third])assert.equal(str.includes(id),false);
 assert.equal(v.question.choices,undefined);
 assert.equal(v.question.correct,undefined);
 assert.equal(v.question.source,undefined);
 const a=go(s,peer,"buzz",{cell:4,window:1},s.openAt).room;
 assert.equal(view(a,DECK,third,"ABC234",2,t0).question.choices,undefined);
 assert.equal(view(a,DECK,peer,"ABC234",2,t0).question.choices.length,4);
});
test("final hides bets until reveal, expires server-side and scores every player once",()=>{
 let s={...board(),phase:"wager",deadline:t0+1000,seen:Array.from({length:16},(_,i)=>i)};
 s.players.forEach(p=>p.points=400);
 s=go(s,admin,"wager",{amount:100}).room;
 assert.equal(view(s,DECK,peer,"ABC234",1,t0).players[0].stake,undefined);
 assert.ok(go(s,peer,"wager",{amount:401}).error);
 s=go(s,peer,"wager",{amount:100}).room;
 s=go(s,third,"wager",{amount:100}).room;
 const elapsed=s.deadline;
 assert.equal(s.phase,"final");
 s=go(s,admin,"final",{choice:DECK.final.correct},t0+100).room;
 s=go(s,third,"final",{choice:(DECK.final.correct+1)%4},t0+100).room;
 s=go(s,admin,"state",{},elapsed).room;
 assert.deepEqual(s.players.map(p=>p.points),[500,300,300]);
 assert.equal(s.phase,"end");
 assert.equal(go(s,admin,"state",{},elapsed+3000).changed,false);
});
