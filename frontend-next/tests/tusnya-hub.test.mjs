import {arenaDeck} from "../../supabase/functions/myday-svoyak/arena.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHub,readCreate,mutateHub,hubView,attachTrustedMatch,completeTrustedMatch} from '../../supabase/functions/tusnya-hub/engine.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {hubTelegramLink,parseHubInvite,hubWebAppUrl} from '../src/games/hub-invite.ts';
const host="private-telegram-actor-A",a="private-telegram-actor-B",b="private-telegram-actor-C",observer="private-telegram-observer";
const fail=(fn,code)=>assert.throws(fn,e=>e.code===code);
const mutate=(r,actor,action,data={},now=1000)=>mutateHub(r,actor,{action,...data},now);
function room(){return createHub(host,readCreate({name:"Ведущий",max:10}));}
function lobby(){
 let r=room();
 for(const [actor,name] of [[a,"Мандарин"],[b,"Пчела"]])r=mutate(r,actor,"join",{name,role:"player"});
 r=mutate(r,observer,"join",{role:"observer"});
 for(const actor of [host,a,b])r=mutate(r,actor,"ready",{ready:true});
 return r;
}
function noPrivate(v){const text=JSON.stringify(v);for(const s of [host,a,b,observer,'"actor"','"blocked"','"votes"','"ref"','"seats"'])assert.ok(!text.includes(s),s);}
test("create, player pseudonym, observer access, reconnect and explicit host transfer",()=>{
 let r=lobby();assert.deepEqual(r.players.map(x=>x.seat),["p1","p2","p3"]);
 assert.strictEqual(mutate(r,a,"join",{name:"Другое",role:"observer"}),r);
 fail(()=>mutate(r,"extra","join",{name:"мандарин"}),"NAME_TAKEN");
 fail(()=>mutate(r,observer,"ready",{ready:true}),"OBSERVER_ONLY");
 fail(()=>mutate(r,a,"transfer",{target:"p3"}),"HOST_ONLY");
 r=mutate(r,host,"transfer",{target:"p2"});r=mutate(r,host,"rename",{name:"Карамель"});
 assert.equal(hubView(r,observer,"ABC234",2).host,"p2");noPrivate(hubView(r,observer,"ABC234",2));
 r=mutate(r,a,"kick",{target:"p3"});fail(()=>mutate(r,b,"join",{name:"Бан"}),"NOT_FOUND");
 r=mutate(r,a,"leave");assert.equal(r.host,host);assert.equal(r.players.length,1);assert.equal(r.players[0].ready,false);
});
test("ready gating, eligible games, hidden voting, immutable ballots, clear tie and winner",()=>{
 let r=room();fail(()=>mutate(r,host,"poll",{games:["flag"]}),"NOT_READY");
 r=lobby();fail(()=>mutate(r,host,"poll",{games:["unknown"]}),"BAD_INPUT");
 r=mutate(r,host,"poll",{games:["flag","spy","svoyak"]});
 const pid=r.poll.id;
 r=mutate(r,host,"vote",{poll:pid,vote:"flag"});
 assert.equal(hubView(r,a,"ABC234",1,1000).poll.ownVote,undefined);
 assert.equal(hubView(r,observer,"ABC234",1,1000).poll.counts,undefined);noPrivate(hubView(r,observer,"ABC234",1,1000));
 fail(()=>mutate(r,host,"vote",{poll:pid,vote:"spy"}),"ALREADY_VOTED");
 fail(()=>mutate(r,observer,"vote",{poll:pid,vote:"spy"}),"OBSERVER_ONLY");
 fail(()=>mutate(r,host,"resolve",{poll:pid}),"VOTING_OPEN");
 r=mutate(r,a,"vote",{poll:pid,vote:"spy"});r=mutate(r,b,"vote",{poll:pid,vote:"svoyak"});
 assert.deepEqual(hubView(r,a,"ABC234",2).poll.counts,{flag:1,spy:1,svoyak:1});
 fail(()=>mutate(r,host,"resolve",{poll:pid}),"TIE");
 r=mutate(r,host,"resolve",{poll:pid,vote:"spy"});assert.equal(r.selected.game,"spy");
 r=mutate(r,host,"reset");assert.equal(r.phase,"lobby");assert.ok(r.players.every(p=>!p.ready));
 for(const actor of [host,a,b])r=mutate(r,actor,"ready",{ready:true});
 r=mutate(r,host,"poll",{games:["flag","spy"]});
 for(const actor of [host,a])r=mutate(r,actor,"vote",{poll:r.poll.id,vote:"flag"});r=mutate(r,b,"vote",{poll:r.poll.id,vote:"spy"});
 r=mutate(r,host,"resolve",{poll:r.poll.id,vote:"spy"});assert.equal(r.selected.game,"flag");
});
test("trusted-only adapter scoring accumulates exactly once; actors, match ref and internal secrets never leak",()=>{
 let r=lobby();r=mutate(r,host,"poll",{games:["sync"]});
 for(const actor of [host,a,b])r=mutate(r,actor,"vote",{poll:r.poll.id,vote:"sync"});r=mutate(r,host,"resolve",{poll:r.poll.id});
 r=attachTrustedMatch(r,"sync","real-child-room-ref");
 fail(()=>mutate(r,host,"kick",{target:"p2"}),"BAD_PHASE");
 fail(()=>completeTrustedMatch(r,"fake",{p1:1,p2:2,p3:3}),"STALE");
 fail(()=>completeTrustedMatch(r,"real-child-room-ref",{p1:1,p2:2,p3:-1}),"BAD_INPUT");
 const v=hubView(r,observer,"ABC234",3);assert.equal(v.active.game,"sync");assert.ok(!JSON.stringify(v).includes("real-child-room-ref"));noPrivate(v);
 r=completeTrustedMatch(r,"real-child-room-ref",{p1:1,p2:2,p3:3});assert.deepEqual(r.players.map(p=>p.score),[1,2,3]);assert.equal(r.phase,"lobby");
 fail(()=>completeTrustedMatch(r,"real-child-room-ref",{p1:1,p2:2,p3:3}),"STALE");
 for(const actor of [host,a,b])r=mutate(r,actor,"ready",{ready:true});r=mutate(r,host,"poll",{games:["flag"]});
 for(const actor of [host,a,b])r=mutate(r,actor,"vote",{poll:r.poll.id,vote:"flag"});r=mutate(r,host,"resolve",{poll:r.poll.id});
 fail(()=>attachTrustedMatch(r,"flag","real-child-room-ref"),"STALE");
 r=completeTrustedMatch(attachTrustedMatch(r,"flag","ref2"),"ref2",{p1:3,p2:2,p3:1});assert.deepEqual(r.players.map(p=>p.score),[4,4,4]);assert.equal(r.history.length,2);assert.ok(!JSON.stringify(hubView(r,observer,"ABC234",9)).includes("real-child-room-ref"));noPrivate(hubView(r,observer,"ABC234",9));
});
function mock(){const rows=new Map(),admissions=[];let now=1000;const store={
 async health(){return true},async admit(actor,action){admissions.push({actor,action});return true},
 async create(code,state){if(rows.has(code))return null;const row={state:structuredClone(state),rev:0,expires_at:new Date(now+10000).toISOString()};rows.set(code,row);return structuredClone(row)},
 async read(code){return rows.has(code)?structuredClone(rows.get(code)):null},
 async cas(code,rev,state,t){const r=rows.get(code);if(!r||r.rev!==rev||Date.parse(r.expires_at)<=t)return null;const row={...r,rev:rev+1,state:structuredClone(state)};rows.set(code,row);return structuredClone(row)}
};const handler=createHubHandler({store,authenticate:async raw=>{if([host,a,b,observer,"outsider"].includes(raw))return raw;throw Error("bad signature")},now:()=>now,code:()=>"ABC234"});
 return{handler,rows,admissions,step:n=>now+=n,send:async(actor,action,extra={})=>{const response=await handler(new Request("https://example.test",{method:"POST",body:JSON.stringify({initData:actor,action,code:"ABC234",...extra})}));return {status:response.status,...await response.json()}}};}
test("HTTP handler integrates CAS and auth; no score submission, no private actor leaks, expired rooms closed",async()=>{
 const m=mock();
 assert.equal((await m.send("forged","create",{name:"x"})).status,401);
 let q=await m.send(host,"create",{name:"Хост"});assert.equal(q.status,200);noPrivate(q.room);
 assert.equal((await m.send("outsider","state")).status,404);
 for(const [actor,name] of [[a,"Игрок A"],[b,"Игрок B"]])assert.equal((await m.send(actor,"join",{name})).status,200);
 assert.equal((await m.send(observer,"join",{role:"observer"})).status,200);
 await Promise.all([host,a,b].map(actor=>m.send(actor,"ready",{ready:true})));
 q=await m.send(host,"state");assert.ok(q.room.players.every(p=>p.ready));
 assert.equal((await m.send(a,"poll",{games:["flag"],rev:q.room.rev})).status,403);
 assert.equal((await m.send(host,"poll",{games:["flag"],rev:0})).code,"STALE");
 q=await m.send(host,"poll",{games:["flag","sync"],rev:q.room.rev});assert.equal(q.status,200);
 await Promise.all([host,a,b].map(actor=>m.send(actor,"vote",{poll:q.room.poll.id,vote:"flag"})));
 q=await m.send(host,"state");assert.equal(q.room.poll.voted,3);q=await m.send(host,"resolve",{poll:q.room.poll.id,rev:q.room.rev});assert.equal(q.room.selected.game,"flag");
 assert.equal((await m.send(host,"completeTrustedMatch",{awards:{p1:99999}})).status,400);
 noPrivate((await m.send(observer,"state")).room);m.step(10001);assert.equal((await m.send(host,"state")).status,404);
 const health=await m.handler(new Request("https://example.test"));assert.deepEqual(await health.json(),{ok:true,hubVersion:1,gameAdapters:["flag","sync","who","spy","imposter","svoyak","caption","phone","lie"]});
});
test("player, observer invite payloads roundtrip; invalid codes never create launch links",()=>{
 for(const role of ["player","observer"]){const url=new URL(hubTelegramLink({role,code:"ABC234"})),payload=url.searchParams.get("start");assert.equal(url.hostname,"t.me");assert.deepEqual(parseHubInvite(payload),{role,code:"ABC234"});const web=new URL(hubWebAppUrl("https://example.test/next/tusnya.html",payload));assert.equal(web.searchParams.get("hub"),payload);}
 assert.equal(parseHubInvite("hub_admin_ABC234"),undefined);assert.equal(parseHubInvite("hub_player_000000"),undefined);
 assert.throws(()=>hubTelegramLink({role:"player",code:"bad"}));
});
test("hub tables and admission RPC restricted to service role",()=>{
 const sql=readFileSync(new URL("../../supabase/migrations/20261224000415_tusnya_hub_rooms.sql",import.meta.url),"utf8");
 for(const table of ["tusnya_hub_rooms","tusnya_hub_limits"]){assert.match(sql,new RegExp("alter table public."+table+" enable row level security"));assert.match(sql,new RegExp("revoke all on public."+table+" from public, anon, authenticated"));}
 assert.match(sql,/language plpgsql security invoker/);assert.match(sql,/revoke all on function public\.tusnya_hub_admit/);
});

test("real Flag/Sync adapter uses same engine and authenticated seats, TV read-only, authoritative score exactly once",async()=>{
 const m=mock();let q=await m.send(host,"create",{name:"Хост"});
 for(const [actor,name] of [[a,"A"],[b,"B"]])assert.equal((await m.send(actor,"join",{name})).status,200);
 await m.send(observer,"join",{role:"observer"});
 for(const game of ["flag","sync"]){
  for(const actor of [host,a,b])assert.equal((await m.send(actor,"ready",{ready:true})).status,200);
  q=await m.send(host,"state");
  q=await m.send(host,"poll",{games:[game],rev:q.room.rev});assert.equal(q.status,200);
  for(const actor of [host,a,b])assert.equal((await m.send(actor,"vote",{poll:q.room.poll.id,vote:game})).status,200);
  q=await m.send(host,"state");q=await m.send(host,"resolve",{poll:q.room.poll.id,rev:q.room.rev});assert.equal(q.room.selected.game,game);
  assert.equal((await m.send(host,"launch",{mood:"spicy",total:3,rev:q.room.rev})).code,"SPICY_CONSENT");
  q=await m.send(host,"launch",{mood:"holiday",total:3,rev:q.room.rev});assert.equal(q.status,200);assert.equal(q.room.match.game,game);
  assert.equal(m.rows.get("ABC234").state.active.party.players.length,3);
  assert.equal((await m.send(observer,"gameVote",{gameRound:1,choice:0})).code,"OBSERVER_ONLY");
  for(let round=1;round<=3;round++){
   for(const actor of [host,a,b]){let vote=await m.send(actor,"gameVote",{gameRound:round,choice:0});assert.equal(vote.status,200);assert.equal(vote.room.match.ownVote,0);}
   const tv=await m.send(observer,"state");assert.equal(tv.room.match.ownVote,undefined);assert.equal(tv.room.match.result,undefined);noPrivate(tv.room);
   q=await m.send(host,"state");q=await m.send(host,"gameReveal",{rev:q.room.rev,gameRound:round});assert.equal(q.status,200);assert.equal(q.room.match.result.counts[0],3);
   assert.equal((await m.send(observer,"state")).room.match.result.counts[0],3);
   if(round<3){q=await m.send(host,"gameNext",{rev:q.room.rev,gameRound:round});assert.equal(q.status,200);}
  }
  q=await m.send(host,"gameFinish",{rev:q.room.rev,gameRound:3,awards:{p1:99999}});assert.equal(q.status,200);assert.equal(q.room.phase,"lobby");
  assert.deepEqual(q.room.players.map(p=>p.score),game==="flag"?[0,0,0]:[6,6,6]);
  assert.equal((await m.send(host,"gameFinish",{rev:q.room.rev,gameRound:3})).code,"BAD_PHASE");
 }
 assert.equal(q.room.history.length,2);
});

test("Telegram bot deep link routes hub player and observer to isolated hub page; existing game invite and news preserved",async()=>{
 const {tusnyaBotReply}=await import("../../supabase/functions/myday-svoyak/tusnya.ts");
 for(const role of ["player","observer"]){const payload="hub_"+role+"_ABC234";const reply=tusnyaBotReply({message:{chat:{id:123,type:"private"},text:"/start "+payload}});assert.equal(reply.method,"sendMessage");const url=new URL(reply.reply_markup.inline_keyboard[0][0].web_app.url);assert.ok(url.pathname.endsWith("/hub.html"));assert.deepEqual(parseHubInvite(url.searchParams.get("hub")),{role,code:"ABC234"});}
 const standard=tusnyaBotReply({message:{chat:{id:123,type:"private"},text:"/start join_spy_ABC234"}});assert.equal(new URL(standard.reply_markup.inline_keyboard[0][0].web_app.url).searchParams.get("invite"),"join_spy_ABC234");
 assert.equal(tusnyaBotReply({message:{chat:{id:123,type:"private"},text:"/news"}}).method,"sendPhoto");
 assert.deepEqual(tusnyaBotReply({message:{chat:{id:123,type:"group"},text:"/start hub_player_ABC234"}}),{});
});

test("Who/Spy/Imposter child adapters use exact retained membership; TV never receives secret or own vote during play",async()=>{
 for(const game of ["who","spy","imposter"]){const m=mock();let q=await m.send(host,"create",{name:"Хост"});for(const [actor,name] of [[a,"A"],[b,"B"]])await m.send(actor,"join",{name});await m.send(observer,"join",{role:"observer"});
 for(const actor of [host,a,b])await m.send(actor,"ready",{ready:true});q=await m.send(host,"state");q=await m.send(host,"poll",{games:[game],rev:q.room.rev});for(const actor of [host,a,b])await m.send(actor,"vote",{poll:q.room.poll.id,vote:game});q=await m.send(host,"state");q=await m.send(host,"resolve",{poll:q.room.poll.id,rev:q.room.rev});q=await m.send(host,"launch",{mood:"memes",total:3,rev:q.room.rev});
 for(let round=1;round<=3;round++){const state=m.rows.get("ABC234").state.active.party;const tv=await m.send(observer,"state");assert.equal(tv.room.match.role,undefined);assert.equal(tv.room.match.result,undefined);assert.equal(tv.room.match.ownVote,undefined);noPrivate(tv.room);if(game!=="who"){assert.equal(tv.room.match.choices,undefined);assert.equal(q.room.match.phase,"discuss");for(const [i,actor] of [host,a,b].entries()){const v=await m.send(actor,"state");assert.equal(v.room.match.role.kind,game==="imposter"?"word":i===state.card.roleSeat?"spy":"civilian");assert.equal(v.room.match.role.word,game==="imposter"?(i===state.card.roleSeat?state.card.otherSecret:state.card.secret):i===state.card.roleSeat?undefined:state.card.secret);}
 q=await m.send(host,"gameReveal",{rev:q.room.rev,gameRound:round});assert.equal(q.room.match.phase,"vote");}
 for(const actor of [host,a,b])await m.send(actor,"gameVote",{gameRound:round,choice:-1});q=await m.send(host,"state");q=await m.send(host,"gameReveal",{rev:q.room.rev,gameRound:round});assert.equal(q.room.match.phase,"reveal");const after=await m.send(observer,"state");assert.equal(after.room.match.role,undefined);assert.ok(after.room.match.result);if(round<3)q=await m.send(host,"gameNext",{rev:q.room.rev,gameRound:round});}
 q=await m.send(host,"gameFinish",{rev:q.room.rev,gameRound:3});assert.equal(q.room.phase,"lobby");assert.deepEqual(q.room.players.map(p=>p.score),[0,0,0]);
 }
});

test("real Svoyak three boards and final, server clock, narrator authorization, secret wagers and one-time series score",async()=>{
 const m=mock();let q=await m.send(host,"create",{name:"Хост"});m.rows.get("ABC234").expires_at="2099-01-01T00:00:00Z";
 for(const [actor,name] of [[a,"A"],[b,"B"]])await m.send(actor,"join",{name});await m.send(observer,"join",{role:"observer"});
 for(const who of [host,a,b])await m.send(who,"ready",{ready:true});
 q=await m.send(host,"state");q=await m.send(host,"poll",{games:["svoyak"],rev:q.room.rev});assert.equal(q.status,200);
 for(const who of [host,a,b])await m.send(who,"vote",{poll:q.room.poll.id,vote:"svoyak"});q=await m.send(host,"state");q=await m.send(host,"resolve",{poll:q.room.poll.id,rev:q.room.rev});
 assert.equal((await m.send(host,"launch",{mood:"spicy",rev:q.room.rev})).code,"SPICY_CONSENT");
 q=await m.send(host,"launch",{mood:"mix",rules:{size:3,twists:false,typed:false,bonus:false,penalty:false,catalog:25},editorialRevision:25,rev:q.room.rev});assert.equal(q.status,200,JSON.stringify(q));assert.equal(q.room.svoyak.phase,"board");assert.equal(q.room.svoyak.rules.catalog,24,"Hub pins catalog24 even for new clients");const match=q.room.svoyak.match;
 assert.equal((await m.send(host,"transfer",{target:"p2",rev:q.room.rev})).code,"BAD_PHASE");
 const move=(actor,move,round,data={})=>m.send(actor,"svoyakAction",{move,round,match,...data});
 assert.equal((await move(observer,"pick",0,{cell:0})).code,"OBSERVER_ONLY");assert.equal((await move(a,"pick",0,{cell:0})).code,"BAD_MOVE");
 for(let round=0;round<3;round++){
  const board=(await m.send(host,"state")).room.svoyak;assert.equal(board.arena.round,round+1);
  for(let cell=0;cell<board.themes.length*5;cell++){
   q=await move(host,"pick",round,{cell});assert.equal(q.status,200,JSON.stringify(q));const clue=q.room.svoyak;assert.equal(clue.question.correct,undefined);assert.ok(!(clue.question.photo??clue.question.media?.file??"").startsWith("media/v16/"));
   const tv=(await m.send(observer,"state")).room.svoyak;assert.equal(tv.question.correct,undefined);assert.equal(tv.ownWager,undefined);assert.equal(tv.ownFinal,undefined);noPrivate(tv);
   if(clue.reading){assert.equal(clue.deadline,0);assert.equal((await move(a,"read-done",round,{cell})).code,"HOST_ONLY");q=await move(host,"read-done",round,{cell});assert.equal(q.status,200);}
   // Score one real answer, then drive the rest by the actual server clock.
   if(round===0&&cell===0){
    const child=m.rows.get("ABC234").state.active.svoyak,answer=arenaDeck(child.arena.seed,0,child.rules).rounds[0].cells[0].correct;
    q=await move(host,"buzz",round,{cell,window:1});assert.equal(q.status,200);assert.equal((await move(host,"answer",round,{cell,window:1,choice:answer})).code,"BAD_MOVE");m.step(700);
    q=await move(host,"answer",round,{cell,window:1,choice:answer});assert.equal(q.status,200);assert.ok(q.room.svoyak.players[0].points>0);
   }else{m.step(120000);q=await m.send(host,"state");}assert.equal(q.room.svoyak.phase,"reveal");assert.notEqual(q.room.svoyak.question.correct,undefined);
   q=await move(host,"next",round);assert.equal(q.status,200);
  }
  if(round<2){assert.equal(q.room.svoyak.phase,"break");q=await move(host,"round",round);assert.equal(q.status,200);}
 }
 assert.equal(q.room.svoyak.phase,"wager");q=await move(host,"wager",2,{amount:100});assert.equal(q.status,200);assert.equal(q.room.svoyak.ownWager,100);
 const tv=(await m.send(observer,"state")).room.svoyak;assert.equal(tv.ownWager,undefined);assert.ok(tv.players.every(p=>p.stake===undefined));
 for(const who of [a,b])await move(who,"wager",2,{amount:0});q=await m.send(host,"state");assert.equal(q.room.svoyak.phase,"final");assert.equal(q.room.svoyak.reading,true);assert.equal(q.room.svoyak.deadline,0);assert.equal(q.room.svoyak.question.correct,undefined);
 q=await move(host,"read-done",2);assert.equal(q.status,200);const child=m.rows.get("ABC234").state.active.svoyak,correct=arenaDeck(child.arena.seed,2,child.rules).final.correct;
 q=await move(host,"final",2,{choice:correct});assert.equal(q.status,200);assert.equal(q.room.svoyak.ownFinal,true);assert.equal((await m.send(a,"state")).room.svoyak.ownFinal,false);assert.equal((await m.send(observer,"state")).room.svoyak.question.correct,undefined);
 for(const who of [a,b])await move(who,"final",2,{choice:0});q=await m.send(host,"state");assert.equal(q.room.svoyak.phase,"end");assert.notEqual(q.room.svoyak.question.correct,undefined);
 q=await m.send(host,"gameFinish",{rev:q.room.rev,match,awards:{p1:99999}});assert.equal(q.status,200);assert.deepEqual(q.room.players.map(x=>x.score),[3,2,2]);assert.equal(q.room.history.length,1);
 assert.equal((await m.send(host,"gameFinish",{rev:q.room.rev,match})).code,"BAD_PHASE");assert.equal((await m.send(a,"state")).room.phase,"lobby");
});

test("anonymous TV requires high entropy host capability, no private actor/role, no writes, rotate/revoke/transfer/kick/expiry",async()=>{
 const m=mock();let q=await m.send(host,"create",{name:"Хост"});m.rows.get("ABC234").expires_at="2099-01-01T00:00:00Z";
 for(const [actor,name] of [[a,"A"],[b,"B"]])await m.send(actor,"join",{name});
 q=await m.send(host,"state");assert.equal((await m.send(a,"tvPair",{rev:q.room.rev})).status,403);
 q=await m.send(host,"tvPair",{rev:q.room.rev});assert.equal(q.status,200);const pair=q.tvPair;assert.match(pair.token,/^[0-9a-f]{64}$/);assert.equal(pair.expires,1000+3*60*60*1000);assert.ok(!JSON.stringify(m.rows.get("ABC234")).includes(pair.token));assert.ok(!JSON.stringify(q.room).includes(pair.token));
 assert.equal((await m.send(a,"state")).tvPair,undefined);const before=m.rows.get("ABC234").rev;
 let tv=await m.send(undefined,"tvState",{token:pair.token});assert.equal(tv.status,200);assert.equal(tv.room.role,"observer");assert.equal(tv.room.me,undefined);assert.equal(m.rows.get("ABC234").rev,before);noPrivate(tv.room);
 assert.equal((await m.send(undefined,"tvState",{token:"0".repeat(64)})).status,404);assert.deepEqual(m.admissions.at(-1),m.admissions.at(-2));assert.match(m.admissions.at(-1).actor,/^[a-f0-9]{64}$/);
 assert.equal((await m.send(undefined,"ready",{token:pair.token,ready:true})).status,401);assert.equal((await m.send(undefined,"tvPair",{token:pair.token,rev:before})).status,401);
 for(const who of [host,a,b])await m.send(who,"ready",{ready:true});q=await m.send(host,"state");q=await m.send(host,"poll",{games:["spy"],rev:q.room.rev});for(const who of [host,a,b])await m.send(who,"vote",{poll:q.room.poll.id,vote:"spy"});q=await m.send(host,"state");q=await m.send(host,"resolve",{poll:q.room.poll.id,rev:q.room.rev});q=await m.send(host,"launch",{mood:"mix",total:3,rev:q.room.rev});assert.equal(q.status,200);
 tv=await m.send(undefined,"tvState",{token:pair.token});assert.equal(tv.room.match.role,undefined);assert.equal(tv.room.match.ownVote,undefined);assert.equal(tv.room.match.result,undefined);assert.equal(tv.room.poll,undefined);noPrivate(tv.room);
 // Revoke while active: even valid token is immediately dead; a fresh pair can be issued.
 q=await m.send(host,"state");q=await m.send(host,"tvRevoke",{rev:q.room.rev});assert.equal(q.status,200);assert.equal((await m.send(undefined,"tvState",{token:pair.token})).status,404);
 q=await m.send(host,"tvPair",{rev:q.room.rev});const second=q.tvPair.token;assert.notEqual(second,pair.token);q=await m.send(host,"state");q=await m.send(host,"transfer",{target:"p2",rev:q.room.rev});assert.equal(q.status,200);assert.equal((await m.send(undefined,"tvState",{token:second})).status,404);
 q=await m.send(a,"tvPair",{rev:q.room.rev});const third=q.tvPair.token;m.step(3*60*60*1000+1);assert.equal((await m.send(undefined,"tvState",{token:third})).status,404);
});

test("TV capability rotation and kick revoke old links; non-authenticated token is never a mutation credential",async()=>{
 const m=mock();let q=await m.send(host,"create",{name:"Хост"});await m.send(a,"join",{name:"A"});q=await m.send(host,"state");q=await m.send(host,"tvPair",{rev:q.room.rev});const old=q.tvPair.token;q=await m.send(host,"tvPair",{rev:q.room.rev});const current=q.tvPair.token;assert.notEqual(old,current);assert.equal((await m.send(undefined,"tvState",{token:old})).status,404);assert.equal((await m.send(undefined,"tvState",{token:current})).status,200);
 q=await m.send(host,"state");q=await m.send(host,"kick",{target:"p2",rev:q.room.rev});assert.equal(q.status,200);assert.equal((await m.send(undefined,"tvState",{token:current})).status,404);
});
