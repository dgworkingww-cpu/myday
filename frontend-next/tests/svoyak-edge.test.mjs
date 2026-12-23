import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { DECK } from "../../supabase/functions/myday-svoyak/deck.ts";

test("Edge API: two authenticated clients share scores, only one wins a simultaneous buzzer, wrong answer passes the turn", async (t) => {
 let handler, row, conflicts=0, arrive=null, historyReads=0;
 const token="test-only-fixture-token-not-a-credential";
 const env={TELEGRAM_BOT_TOKEN:token,SUPABASE_URL:"https://quiz-db.test",SUPABASE_SERVICE_ROLE_KEY:"test-only-storage"};
 t.mock.method(Date,"now",()=>Date.parse("2026-12-22T21:00:00Z")+offset);
 let offset=0;
 globalThis.Deno={env:{get:k=>env[k]},serve:fn=>{handler=fn;}};
 t.after(()=>delete globalThis.Deno);
 t.mock.method(globalThis,"fetch",async (address,init)=>{
  const u=new URL(address);
  assert.equal(u.host,"quiz-db.test");
  if(u.pathname.endsWith("/myday_svoyak_admit"))return Response.json(true);
  assert.ok(u.pathname.endsWith("/myday_svoyak_rooms"));
  if(init.method==="POST"){row={...JSON.parse(init.body),rev:0,expires_at:new Date(Math.max(Date.now(),+new Date())+3*3600_000).toISOString()};return Response.json([row]);}
  if(u.searchParams.get("limit")==="0")return Response.json([]);
  if(u.searchParams.has("state->players->0->>id")){
   historyReads++;
   assert.equal(u.searchParams.get("state->players->0->>id"),"eq.10001");
   assert.equal(u.searchParams.get("select"),"previous_rules:state->rules,previous_arena:state->arena");
   return Response.json([{previous_rules:row.state.rules,previous_arena:row.state.arena}]);
  }
  assert.equal(u.searchParams.get("code"),"eq."+row.code);
  assert.ok(Date.parse(u.searchParams.get("expires_at").slice(3))<Date.parse(row.expires_at));
  if(init.method==="PATCH"){
   if(u.searchParams.get("rev")!=="eq."+row.rev){conflicts++;return Response.json([]);}
   row={...row,...JSON.parse(init.body)};
  }
  const snapshot=structuredClone(row);
  if(init.method==="GET"&&arrive)await arrive();
  return Response.json([snapshot]);
 });
 await import("../../supabase/functions/myday-svoyak/index.ts");
 const fixture=(id)=>{
  const p=new URLSearchParams({auth_date:String(Date.now()/1000),user:JSON.stringify({id})});
  const secret=createHmac("sha256","WebAppData").update(token).digest();
  p.set("hash",createHmac("sha256",secret).update([...p].map(([k,v])=>k+"="+v).join("\n")).digest("hex"));
  return p.toString();
 };
 const a=fixture(10001),b=fixture(10002);
 const req=(initData,action,extra={})=>handler(new Request("https://quiz.test/",{method:"POST",body:JSON.stringify({initData,action,...extra})}));
 assert.equal((await handler(new Request("https://quiz.test/"))).status,200);
 assert.equal((await req("","create")).status,401);
 const made=await (await req(a,"create",{name:"Дима",max:2})).json(),code=made.room.code;
 const game=(who,action,extra={})=>req(who,action,{code,...extra}).then(r=>r.json());
 assert.equal((await game(b,"join",{name:"Друг"})).room.players.length,2);
 await game(a,"start");
 const q=(await game(a,"pick",{cell:4})).room;
 assert.equal(q.question.photo,"r01.jpg");
 assert.equal(q.question.correct,undefined);
 assert.equal(q.question.choices,undefined);
 offset=3000;
 let release;
 const together=new Promise(resolve=>{release=resolve;});
 let reads=0;
 arrive=()=>{if(++reads===2){arrive=null;release();}return together;};
 const race=await Promise.all([game(a,"buzz",{cell:4,window:1}),game(b,"buzz",{cell:4,window:1})]);
 assert.equal(race.filter(r=>r.room.question.choices).length,1);
 assert.ok(conflicts>=1,"both clients raced against the same revision");
 const first=race[0].room.question.choices?a:b, second=first===a?b:a;
 const right=DECK.rounds[1].cells[0].correct;
 const wrong=await game(first,"answer",{cell:4,window:1,choice:(right+1)%4});
 assert.equal(wrong.room.phase,"buzz");
 offset+=3000;
 assert.equal((await game(second,"buzz",{cell:4,window:2})).room.phase,"answer");
 const win=await game(second,"answer",{cell:4,window:2,choice:right});
 assert.equal(win.room.phase,"reveal");
 assert.equal(win.room.question.correct,right);
 const scores=(await game(first,"state")).room.players.map(p=>p.points);
 assert.deepEqual(scores.slice().sort((x,y)=>x-y),[-q.clue.value,q.clue.value]);
 assert.deepEqual((await game(second,"join")).room.players.map(p=>p.points),scores);
 const custom=await (await req(a,"create",{name:"Дима",max:2,rules:{pack:"stream",length:3,answer:45,buzz:20,penalty:false,bonus:false}})).json();
 assert.equal(custom.room.rules.answer,45);
 assert.equal(custom.room.themes.length,3);
 assert.equal(custom.room.themes[0],"Лента после полуночи");
 const realConfig=(who,action,extra={})=>req(who,action,{code:custom.room.code,...extra}).then(r=>r.json());
 await realConfig(b,"join",{name:"Друг"});
 await realConfig(a,"start");
 const readable=(await realConfig(a,"pick",{cell:0})).room;
 assert.equal(readable.deadline-readable.openAt,20000);
 assert.equal(readable.question.reference,undefined);
 offset+=3000;
 const ready=(await realConfig(b,"buzz",{cell:0,window:1})).room;
 assert.equal(ready.deadline-ready.now,45000);
 assert.equal(ready.clue.big,false);
 assert.equal(ready.question.choices.length,4);
 const mediaEdition={format:"arena",hybridArt:true,partyEdition:true,mediaEdition:true};
 const recent=(await (await req(a,"create",mediaEdition)).json()).room;
 const remix=(await (await req(a,"create",mediaEdition)).json()).room;
 assert.equal(remix.rules.catalog,3);
 assert.equal(historyReads,2);
 assert.ok(remix.themes.filter(n=>recent.themes.includes(n)).length<=2);
 const stale=await req(b,"join",{code:remix.code,format:"arena",partyEdition:true});
 assert.equal(stale.status,409);
 assert.equal((await stale.json()).code,"UPDATE_REQUIRED");
});
