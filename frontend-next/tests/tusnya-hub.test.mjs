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
function mock(){const rows=new Map();let now=1000;const store={
 async health(){return true},async admit(){return true},
 async create(code,state){if(rows.has(code))return null;const row={state:structuredClone(state),rev:0,expires_at:new Date(now+10000).toISOString()};rows.set(code,row);return structuredClone(row)},
 async read(code){return rows.has(code)?structuredClone(rows.get(code)):null},
 async cas(code,rev,state,t){const r=rows.get(code);if(!r||r.rev!==rev||Date.parse(r.expires_at)<=t)return null;const row={...r,rev:rev+1,state:structuredClone(state)};rows.set(code,row);return structuredClone(row)}
};const handler=createHubHandler({store,authenticate:async raw=>{if([host,a,b,observer,"outsider"].includes(raw))return raw;throw Error("bad signature")},now:()=>now,code:()=>"ABC234"});
 return{handler,rows,step:n=>now+=n,send:async(actor,action,extra={})=>{const response=await handler(new Request("https://example.test",{method:"POST",body:JSON.stringify({initData:actor,action,code:"ABC234",...extra})}));return {status:response.status,...await response.json()}}};}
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
 q=await m.send(host,"poll",{games:["flag","spy"],rev:q.room.rev});assert.equal(q.status,200);
 await Promise.all([host,a,b].map(actor=>m.send(actor,"vote",{poll:q.room.poll.id,vote:"flag"})));
 q=await m.send(host,"state");assert.equal(q.room.poll.voted,3);q=await m.send(host,"resolve",{poll:q.room.poll.id,rev:q.room.rev});assert.equal(q.room.selected.game,"flag");
 assert.equal((await m.send(host,"completeTrustedMatch",{awards:{p1:99999}})).status,400);
 noPrivate((await m.send(observer,"state")).room);m.step(10001);assert.equal((await m.send(host,"state")).status,404);
 const health=await m.handler(new Request("https://example.test"));assert.deepEqual(await health.json(),{ok:true,hubVersion:1,gameAdapters:false});
});
test("player, observer invite payloads roundtrip; invalid codes never create launch links",()=>{
 for(const role of ["player","observer"]){const url=new URL(hubTelegramLink({role,code:"ABC234"})),payload=url.searchParams.get("start");assert.equal(url.hostname,"t.me");assert.deepEqual(parseHubInvite(payload),{role,code:"ABC234"});const web=new URL(hubWebAppUrl("https://example.test/next/tusnya.html",payload));assert.equal(web.searchParams.get("hub"),payload);}
 assert.equal(parseHubInvite("hub_admin_ABC234"),undefined);assert.equal(parseHubInvite("hub_player_000000"),undefined);
 assert.throws(()=>hubTelegramLink({role:"player",code:"bad"}));
});
test("hub tables and admission RPC restricted to service role",()=>{
 const sql=readFileSync(new URL("../../supabase/migrations/20261224100000_tusnya_hub_rooms.sql",import.meta.url),"utf8");
 for(const table of ["tusnya_hub_rooms","tusnya_hub_limits"]){assert.match(sql,new RegExp("alter table public."+table+" enable row level security"));assert.match(sql,new RegExp("revoke all on public."+table+" from public, anon, authenticated"));}
 assert.match(sql,/language plpgsql security invoker/);assert.match(sql,/revoke all on function public\.tusnya_hub_admit/);
});
