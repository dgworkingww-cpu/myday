import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPartyHandler} from '../../supabase/functions/tusnya-party/api.ts';
import {bank} from '../../supabase/functions/tusnya-party/bank.ts';
import {applyParty,createParty,generateCode,partyView,readCreate,seatOf,validCode} from '../../supabase/functions/tusnya-party/engine.ts';
import {validateTusnyaInitData} from '../../supabase/functions/tusnya-party/telegram-auth.ts';
import {readFileSync} from 'node:fs';
const actors=["tg-one","tg-two","tg-three","tg-four"];
let now=Date.now();
function request(body){return new Request("https://example.test/tusnya-party",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});}
function mock(){
 const rows=new Map(),limits=new Map();
 let t=now,idx=0;
 const codes=["AAAAAA","AAAAAB","AAAAAC","AAAAAD","AAAAAE","AAAAAF","AAAAAG"];
 const store={
  async health(){return true;},
  async admit(actor,action){const key=actor+":"+action;const n=(limits.get(key)||0)+1;limits.set(key,n);return n<=(action==="create"?3:action==="join"?14:action==="state"?100:60);},
  async create(c,state){if(rows.has(c))return null;const row={state:structuredClone(state),rev:0,expires_at:new Date(t+10800000).toISOString()};rows.set(c,row);return structuredClone(row);},
  async read(c){return rows.has(c)?structuredClone(rows.get(c)):null;},
  async cas(c,revision,state,at){const row=rows.get(c);if(!row||row.rev!==revision||Date.parse(row.expires_at)<=at)return null;const next={...row,rev:revision+1,state:structuredClone(state)};rows.set(c,next);return structuredClone(next);}
 };
 const handler=createPartyHandler({store,now:()=>t,authenticate:async token=>{if(!actors.includes(token)&&token!=="outsider")throw Error("bad signature");return token;},code:()=>codes[idx++%codes.length],random:()=>0.23});
 const send=async(actor,action,data={})=>{const game=data.game??rows.get(data.code)?.state.game??"flag";const r=await handler(request({game,action,initData:actor,...data}));return {status:r.status,...await r.json()};};
 const step=(ms)=>t+=ms;
 return {rows,limits,handler,send,step};
}
async function lobby(m,game,mood="party",n=3){
 let r=await m.send(actors[0],"create",{game,mood,max:4,total:3,name:"Хост",acceptedSpicy:mood==="spicy"});
 assert.equal(r.status,200);const code=r.room.code;
 for(let i=1;i<n;i++){r=await m.send(actors[i],"join",{code,name:"Игрок "+i,acceptedSpicy:mood==="spicy"});assert.equal(r.status,200);r=await m.send(actors[i],"ready",{code,ready:true});assert.equal(r.status,200);}
 return {code,rev:r.room.rev};
}
function assertPrivate(value){
 const serialized=JSON.stringify(value);
 for(const actor of actors)assert.ok(!serialized.includes(actor));
 for(const field of ["\"actor\"","\"deck\"","\"votes\"","\"details\""])assert.ok(!serialized.includes(field));
}
test("five online game banks keep spicy opt-in and enough unique cards",()=>{
 for(const game of Object.keys(bank))for(const mood of Object.keys(bank[game])){
  const cards=bank[game][mood];assert.ok(cards.length>=10);
  assert.equal(new Set(cards.map(c=>JSON.stringify(c))).size,cards.length);
 }
 for(let i=0;i<100;i++)assert.ok(validCode.test(generateCode()));
 assert.throws(()=>readCreate({game:"who",max:2}));
 assert.throws(()=>readCreate({game:"flag",mood:"spicy"}));
});
test("unsigned requests denied; non-member state indistinguishable; admission and expiry",async()=>{
 const m=mock();
 assert.equal((await m.send("bad","create",{game:"flag"})).status,401);
 const {code}=await lobby(m,"flag");
 const denied=await m.send("outsider","state",{code}),missing=await m.send("outsider","state",{code:"ZZZZZZ"});
 assert.deepEqual(denied,missing);assert.equal(denied.status,404);
 for(let i=0;i<12;i++)assert.equal((await m.send("outsider","join",{code:"ZZZZZZ"})).status,404);
 assert.equal((await m.send("outsider","join",{code:"ZZZZZZ"})).status,429);
 m.step(10800001);assert.equal((await m.send(actors[0],"state",{code})).status,404);
});
test("flag: host control, concurrent CAS, abstain, reconnect, late join and exact privacy",async()=>{
 const m=mock(),{code,rev}=await lobby(m,"flag");
 const start=await m.send(actors[0],"start",{code,rev});assert.equal(start.status,200);
 assert.equal(start.room.phase,"vote");assert.equal(start.room.round,1);
 assert.deepEqual(start.room.choices,["Красный флаг","Зелёный флаг","Без разницы"]);
 assert.equal((await m.send(actors[3],"join",{code,name:"late"})).code,"ROOM_STARTED");
 const wrong=await m.send(actors[3],"join",{code,game:"sync",name:"wrong"});assert.equal(wrong.status,404);assert.equal(m.rows.get(code).state.players.length,3);
 const again=await m.send(actors[1],"join",{code,name:"hacker"});assert.equal(again.room.players[1].name,"Игрок 1");
 assert.equal((await m.send(actors[1],"reveal",{code,rev:start.room.rev})).status,403);
 assert.equal((await m.send(actors[0],"reveal",{code,rev:start.room.rev})).code,"VOTING_OPEN");
 const replies=await Promise.all(actors.slice(0,3).map((a,i)=>m.send(a,"vote",{code,round:1,choice:[0,1,-1][i]})));
 replies.forEach((v,i)=>{assert.equal(v.status,200);assert.equal(v.room.ownVote,[0,1,-1][i]);assert.equal(v.room.result,undefined);assertPrivate(v.room);});
 const duplicate=await m.send(actors[1],"vote",{code,round:1,choice:1});
 assert.equal(duplicate.status,200);assert.equal(duplicate.room.voted,3);
 assert.equal((await m.send(actors[1],"vote",{code,round:1,choice:0})).code,"ALREADY_VOTED");
 const latest=await m.send(actors[0],"state",{code});
 assert.equal(latest.room.voted,3);assert.equal(latest.room.ownVote,0);
 const oldRev=await m.send(actors[0],"reveal",{code,rev:start.room.rev});assert.equal(oldRev.code,"STALE");
 const reveal=await m.send(actors[0],"reveal",{code,rev:latest.room.rev});
 assert.deepEqual(reveal.room.result,{counts:[1,1,0],winner:null});
 assertPrivate(reveal.room);assert.ok(reveal.room.players.every(p=>p.points===0));
 const retry=await m.send(actors[0],"reveal",{code,rev:latest.room.rev});assert.equal(retry.code,"STALE");
 const next=await m.send(actors[0],"next",{code,rev:reveal.room.rev});
 assert.equal(next.room.round,2);assert.notEqual(next.room.prompt,reveal.room.prompt);
 assert.equal((await m.send(actors[1],"vote",{code,round:1,choice:0})).code,"STALE");
});
test("sync and who: scoring once, choices and no individual votes disclosed",async()=>{
 for(const game of ["sync","who"]){
  const m=mock(),{code,rev}=await lobby(m,game);
  const started=await m.send(actors[0],"start",{code,rev});
  if(game==="who")assert.equal((await m.send(actors[0],"vote",{code,round:1,choice:0})).code,"SELF_VOTE");
  const values=game==="sync"?[0,0,1]:[1,2,1];
  for(let i=0;i<3;i++)await m.send(actors[i],"vote",{code,round:1,choice:values[i]});
  const current=await m.send(actors[0],"state",{code});
  const revealed=await m.send(actors[0],"reveal",{code,rev:current.room.rev});
  assert.equal(revealed.status,200);assertPrivate(revealed.room);
  assert.deepEqual(revealed.room.players.map(p=>p.points),game==="sync"?[1,1,0]:[0,1,0]);
  const duplicate=await m.send(actors[0],"reveal",{code,rev:current.room.rev});assert.equal(duplicate.code,"STALE");
  assert.deepEqual(duplicate.room.players.map(p=>p.points),revealed.room.players.map(p=>p.points));
 }
});
test("spy and imposter privacy: each phone receives only own role/word; timeout and reveal",async()=>{
 for(const game of ["spy","imposter"]){
  const m=mock(),{code,rev}=await lobby(m,game,"spicy");
  const started=await m.send(actors[0],"start",{code,rev});
  assert.equal(started.status,200);assert.equal(started.room.phase,"discuss");
  const actual=m.rows.get(code).state.card;
  for(let i=0;i<3;i++){
   const v=(await m.send(actors[i],"state",{code})).room;assertPrivate(v);assert.equal(v.result,undefined);assert.equal(v.choices,undefined);
   if(game==="spy"){if(i===actual.roleSeat){assert.deepEqual(v.role,{kind:"spy"});assert.ok(!JSON.stringify(v).includes(actual.secret));}else {assert.equal(v.role.kind,"civilian");assert.equal(v.role.word,actual.secret);assert.equal(v.role.detail,actual.details[i]);}}
   else {assert.deepEqual(v.role,{kind:"word",word:i===actual.roleSeat?actual.otherSecret:actual.secret});assert.ok(!JSON.stringify(v).includes(i===actual.roleSeat?actual.secret:actual.otherSecret));}
  }
  assert.equal((await m.send(actors[1],"vote",{code,round:1,choice:0})).code,"BAD_PHASE");
  const voting=await m.send(actors[0],"reveal",{code,rev:started.room.rev});assert.equal(voting.room.phase,"vote");
  const target=actual.roleSeat;
  for(let i=0;i<3;i++)if(i!==target)assert.equal((await m.send(actors[i],"vote",{code,round:1,choice:target})).status,200);
  assert.equal((await m.send(actors[0],"reveal",{code,rev:(await m.send(actors[0],"state",{code})).room.rev})).code,"VOTING_OPEN");
  m.step(60001);
  const current=await m.send(actors[0],"state",{code});
  const result=await m.send(actors[0],"reveal",{code,rev:current.room.rev});
  assert.equal(result.room.result.roleSeat,target);assert.equal(result.room.result.caught,true);assert.equal(result.room.role,undefined);assertPrivate(result.room);
  assert.deepEqual(result.room.players.map(p=>p.points),actors.slice(0,3).map((_,i)=>i===target?0:1));
 }
});
test("spicy consent, lobby kick/leave, final state and closed room",async()=>{
 const m=mock();
 const a=await m.send(actors[0],"create",{game:"flag",mood:"spicy",acceptedSpicy:true,max:4,total:3});
 const code=a.room.code;
 assert.equal((await m.send(actors[1],"join",{code,name:"A"})).code,"SPICY_CONSENT");
 let joined=await m.send(actors[1],"join",{code,name:"A",acceptedSpicy:true});
 assert.equal((await m.send(actors[1],"kick",{code,target:0,rev:joined.room.rev})).code,"HOST_ONLY");
 let kicked=await m.send(actors[0],"kick",{code,target:1,rev:joined.room.rev});assert.equal(kicked.room.players.length,1);
 joined=await m.send(actors[1],"join",{code,name:"A",acceptedSpicy:true});
 assert.deepEqual(await m.send(actors[1],"leave",{code}),{status:200,left:true});
 joined=await m.send(actors[1],"join",{code,name:"A",acceptedSpicy:true});
 const ready=await m.send(actors[1],"ready",{code,ready:true});
 let r=await m.send(actors[0],"start",{code,rev:ready.room.rev});
 for(let round=1;round<=3;round++){
  await m.send(actors[0],"vote",{code,round,choice:-1});let v=await m.send(actors[1],"vote",{code,round,choice:-1});
  r=await m.send(actors[0],"reveal",{code,rev:v.room.rev});
  assert.equal(r.room.finished,round===3);
  if(round<3)r=await m.send(actors[0],"next",{code,rev:r.room.rev});
 }
 assert.equal((await m.send(actors[0],"next",{code,rev:r.room.rev})).code,"FINISHED");
 const closed=await m.send(actors[0],"close",{code,rev:r.room.rev});assert.equal(closed.room.phase,"closed");assert.equal(closed.room.prompt,undefined);
});
test("Telegram Ed25519 production verifier rejects forged data; no production test bypass",async()=>{
 await assert.rejects(validateTusnyaInitData("user=%7B%22id%22%3A1%7D&auth_date=1760000000&signature=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"));
 const src=readFileSync(new URL("../../supabase/functions/tusnya-party/index.ts",import.meta.url),"utf8");
 assert.match(src,/await validateTusnyaInitData\(raw\)/);
 assert.ok(!src.includes("testToken"));
 const pair=await crypto.subtle.generateKey("Ed25519",true,["sign","verify"]);
 const pub=new Uint8Array(await crypto.subtle.exportKey("raw",pair.publicKey));
 const t=100000;
 const params=new URLSearchParams({auth_date:String(t),user:JSON.stringify({id:42,first_name:"Тест"})});
 const check=["123456","WebAppData"].join(":")+"\n"+Array.from(params.entries()).sort().map(([k,v])=>k+"="+v).join("\n");
 const signed=await crypto.subtle.sign("Ed25519",pair.privateKey,new TextEncoder().encode(check));
 params.set("signature",Buffer.from(signed).toString("base64url"));
 assert.equal(await validateTusnyaInitData(params.toString(),"123456",pub,t),"42");
 await assert.rejects(validateTusnyaInitData(params.toString(),"123456",pub,t+86401));
 await assert.rejects(validateTusnyaInitData(params.toString(),"123457",pub,t));
 await assert.rejects(validateTusnyaInitData(params.toString()));
});
test("migration privileges isolate private rooms and RPC",()=>{
 const sql=readFileSync(new URL("../../supabase/migrations/20261223175333_tusnya_party_rooms.sql",import.meta.url),"utf8");
 for(const table of ["tusnya_party_rooms","tusnya_party_limits"]){assert.match(sql,new RegExp("alter table public."+table+" enable row level security"));assert.match(sql,new RegExp("revoke all on public."+table+" from public, anon, authenticated"));assert.match(sql,new RegExp("grant select, insert, update, delete on public."+table+" to service_role"));}
 assert.match(sql,/language plpgsql security invoker/);
 assert.match(sql,/revoke all on function public\.tusnya_party_admit\(text,text\) from public, anon, authenticated/);
});
test("all six selected moods in five games across three phone identities: every round, strict consent, private votes and roles",async()=>{
 for(const game of ["flag","sync","who","spy","imposter"])for(const mood of ["party","memes","smart","spicy","mix","holiday"]){
  const m=mock(),{code,rev}=await lobby(m,game,mood);
  let reply=await m.send(actors[0],"start",{code,rev});
  assert.equal(reply.status,200);assert.equal(reply.room.mood,mood);
  assert.equal(m.rows.get(code).state.bankRevision,14);
  for(let i=1;i<=3;i++){
   assertPrivate(reply.room);
   if(reply.room.phase==="discuss"){
    reply=await m.send(actors[0],"reveal",{code,rev:reply.room.rev});
    assert.equal(reply.status,200);assert.equal(reply.room.phase,"vote");
   }
   for(const actor of actors.slice(0,3)){
    const v=await m.send(actor,"vote",{code,round:i,choice:-1});
    assert.equal(v.status,200);assert.equal(v.room.result,undefined);assertPrivate(v.room);
   }
   const latest=await m.send(actors[0],"state",{code});
   reply=await m.send(actors[0],"reveal",{code,rev:latest.room.rev});
   assert.equal(reply.status,200);assert.equal(reply.room.finished,i===3);
   if(i<3){reply=await m.send(actors[0],"next",{code,rev:reply.room.rev});assert.equal(reply.status,200);}
  }
 }
});
test("health exposes current strict bank revision",async()=>{
 const m=mock();
 const health=await m.handler(new Request("https://example.test/tusnya-party?health=1"));
 assert.equal(health.status,200);assert.deepEqual(await health.json(),{ok:true,bankRevision:21});
});
test("Who online intentionally differs from local: abstentions and tied plurality award nobody",async()=>{
 for(const values of [[1,2,0],[-1,-1,-1]]){
  const m=mock(),{code,rev}=await lobby(m,"who");
  const started=await m.send(actors[0],"start",{code,rev});assert.equal(started.status,200);
  for(let i=0;i<3;i++){const reply=await m.send(actors[i],"vote",{code,round:1,choice:values[i]});assert.equal(reply.status,200);}
  const current=await m.send(actors[0],"state",{code});const result=await m.send(actors[0],"reveal",{code,rev:current.room.rev});
  assert.equal(result.status,200);assertPrivate(result.room);assert.equal(result.room.result.winner,null);assert.deepEqual(result.room.players.map(p=>p.points),[0,0,0]);
 }
});
