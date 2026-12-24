import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {contextByTheme24} from '../../supabase/functions/myday-svoyak/bank/editorial-24.ts';
const host='private-h',a='private-a',b='private-b',tv='private-tv',fresh='private-new',code='ABC234',now=100_000;
function harness(){let row;const store={async health(){return true},async admit(){return true},async create(c,state){if(row)return null;row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(!row||rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:rev+1};return structuredClone(row)}};
 const handler=createHubHandler({store,now:()=>now,code:()=>code,authenticate:async raw=>{if([host,a,b,tv,fresh].includes(raw))return raw;throw Error('auth');}});
 const send=async(actor,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:actor,action,code,adultProtocol:1,...extra})}));return {status:response.status,...await response.json()};};
 return{send,row:()=>structuredClone(row)};}
const players=[host,a,b];
async function create(m,max=4){const q=await m.send(host,'create',{name:'Host',max,accepted:true,ageConfirmed:true,adultConsent:['p1','p2']});assert.equal(q.status,200);assert.equal(q.room.adult.own,false);for(const [actor,name] of [[a,'A'],[b,'B']])assert.equal((await m.send(actor,'join',{name,accepted:true,ageConfirmed:true})).status,200);await m.send(tv,'join',{role:'observer'});}
async function select(m,game,actors=players,lead=host){for(const p of actors)await m.send(p,'ready',{ready:true});let q=await m.send(lead,'state');q=await m.send(lead,'poll',{games:[game],rev:q.room.rev});assert.equal(q.status,200);for(const p of actors)await m.send(p,'vote',{poll:q.room.poll.id,vote:game});q=await m.send(lead,'state');q=await m.send(lead,'resolve',{poll:q.room.poll.id,rev:q.room.rev});assert.equal(q.status,200);return q;}
const grant=(m,p)=>m.send(p,'adultConsent',{accepted:true,ageConfirmed:true});
function noConsentLeak(room){assert.ok(!JSON.stringify(room).includes('adultConsent'));assert.ok(!JSON.stringify(room).includes('private-'));}
function hidden(room){assert.equal(room.adultHidden,true);assert.equal(room.match,undefined);assert.equal(room.svoyak,undefined);assert.equal(room.adult,undefined);noConsentLeak(room);}
test('room consent is own explicit age acknowledgment, no inheritance or host proxy, join/leave/kick/transfer moderation',async()=>{
 const m=harness();await create(m);let q=await m.send(host,'state');assert.equal(q.room.adult.consented,0);assert.equal(q.room.adult.allowed,false);assert.equal((await m.send(host,'adultConsent',{accepted:true})).code,'AGE_CONFIRMATION');assert.equal((await m.send(host,'adultConsent',{accepted:true,ageConfirmed:true,adultProtocol:undefined})).code,'AGE_CONFIRMATION');assert.equal((await m.send(tv,'adultConsent',{accepted:true,ageConfirmed:true})).code,'OBSERVER_ONLY');
 q=await m.send(host,'adultConsent',{accepted:true,ageConfirmed:true,target:'p2'});assert.equal(q.status,200);assert.equal(q.room.adult.own,true);assert.equal((await m.send(a,'state')).room.adult.own,false);assert.equal(q.room.adult.consented,1);noConsentLeak(q.room);
 assert.equal((await m.send(a,'adultClear',{rev:q.room.rev})).code,'HOST_ONLY');await grant(m,a);q=await grant(m,b);assert.equal(q.room.adult.allowed,true);assert.equal(q.room.adult.consented,3);
 const same=await grant(m,b);assert.equal(same.room.rev,q.room.rev);assert.equal((await m.send(tv,'state')).room.adult,undefined);
 q=await m.send(fresh,'join',{name:'New',accepted:true,ageConfirmed:true});assert.equal(q.room.adult.own,false);assert.equal(q.room.adult.consented,3);assert.equal(q.room.adult.total,4);assert.equal(q.room.adult.allowed,false);
 await m.send(fresh,'leave');q=await m.send(host,'state');assert.equal(q.room.adult.allowed,true);await m.send(a,'leave');q=await m.send(host,'state');assert.equal(q.room.adult.consented,2);q=await m.send(a,'join',{name:'A'});assert.equal(q.room.adult.own,false);assert.equal(q.room.adult.allowed,false);assert.notEqual(q.room.me,'p2');
 q=await m.send(host,'state');const newA=q.room.players.find(p=>p.name==='A').seat;q=await m.send(host,'transfer',{target:newA,rev:q.room.rev});assert.equal(q.status,200);assert.equal((await m.send(a,'state')).room.adult.own,false);q=await m.send(a,'state');q=await m.send(a,'kick',{target:'p3',rev:q.room.rev});assert.equal(q.status,200);assert.equal(q.room.adult.consented,1);assert.equal((await m.send(b,'join',{name:'Back'})).code,'NOT_FOUND');
 q=await m.send(a,'adultClear',{rev:q.room.rev});assert.equal(q.room.adult.consented,0);assert.equal(q.room.adult.allowed,false);
});
test('unanimous explicit consent required for six games; adult projection withheld from signed/anonymous TV and old client, strict Svoyak bank',async()=>{
 for(const game of ['flag','sync','who','spy','imposter','svoyak']){
  const m=harness();await create(m);let q=await select(m,game);assert.equal((await m.send(host,'launch',{mood:'spicy',total:3,rev:q.room.rev,acceptedSpicy:true})).code,'SPICY_CONSENT');await grant(m,host);await grant(m,a);q=await m.send(host,'state');assert.equal(q.room.adult.allowed,false);assert.equal((await m.send(host,'launch',{mood:'spicy',total:3,rev:q.room.rev})).code,'SPICY_CONSENT');await grant(m,b);q=await m.send(host,'state');assert.equal(q.room.adult.allowed,true);
  q=await m.send(host,'tvPair',{rev:q.room.rev});const token=q.tvPair.token;assert.equal((await m.send(host,'launch',{mood:'spicy',total:3,rev:q.room.rev,adultProtocol:undefined})).code,'SPICY_CONSENT');
  q=await m.send(host,'launch',{mood:'spicy',total:3,rules:{size:3},matchProtocol:2,rev:q.room.rev});assert.equal(q.status,200,JSON.stringify(q));assert.equal(q.room.adult.active,true);assert.equal(q.room.adultHidden,undefined);noConsentLeak(q.room);
  if(game==='svoyak'){assert.equal(q.room.svoyak.rules.context24,'adult');assert.equal(q.room.svoyak.rules.pack,'dark');assert.ok(q.room.svoyak.themes.every(n=>contextByTheme24[n]==='adult'));}
  else assert.equal(q.room.match.mood,'spicy');
  hidden((await m.send(tv,'state')).room);hidden((await m.send(undefined,'tvState',{token})).room);
  const old=await m.send(a,'state',{adultProtocol:undefined});assert.equal(old.status,409);assert.equal(old.code,'UPDATE_REQUIRED');assert.equal(old.room.adultHidden,true);assert.equal(old.room.match,undefined);assert.equal(old.room.svoyak,undefined);
  assert.equal((await m.send(undefined,'adultConsent',{accepted:true,ageConfirmed:true,token})).status,401);
  const before=m.row();q=await m.send(a,'adultConsent',{accepted:false,adultProtocol:undefined});assert.equal(q.status,200);assert.equal(q.room.phase,'lobby');assert.equal(q.room.adult.stopped,true);assert.equal(q.room.adult.consented,2);assert.equal(q.room.adult.allowed,false);assert.equal(q.room.match,undefined);assert.equal(q.room.svoyak,undefined);assert.equal(m.row().state.history.length,before.state.history.length);assert.deepEqual(m.row().state.players.map(p=>p.score),before.state.players.map(p=>p.score));
 }
});
test('adult revocation and host clear abort without altering earlier clean score; old movements cannot advance aborted match',async()=>{
 const m=harness();await create(m);let q=await select(m,'sync');q=await m.send(host,'launch',{mood:'mix',total:3,matchProtocol:2,rev:q.room.rev});const cleanMatch=q.room.match.match;
 for(let round=1;round<=3;round++){for(const actor of players)await m.send(actor,'gameVote',{match:cleanMatch,gameRound:round,choice:0});q=await m.send(host,'state');q=await m.send(host,'gameReveal',{match:cleanMatch,gameRound:round,rev:q.room.rev});q=await m.send(host,round===3?'gameFinish':'gameNext',{match:cleanMatch,gameRound:round,rev:q.room.rev});}
 assert.deepEqual(q.room.players.map(p=>p.score),[6,6,6]);assert.equal(q.room.history.length,1);
 for(const actor of players)await grant(m,actor);q=await select(m,'flag');q=await m.send(host,'launch',{mood:'spicy',total:3,matchProtocol:2,rev:q.room.rev});const match=q.room.match.match;await m.send(a,'gameVote',{match,gameRound:1,choice:0});
 q=await m.send(host,'state');q=await m.send(host,'adultClear',{rev:q.room.rev});assert.equal(q.room.phase,'lobby');assert.equal(q.room.adult.consented,0);assert.equal(q.room.adult.stopped,true);assert.deepEqual(q.room.players.map(p=>p.score),[6,6,6]);assert.equal(q.room.history.length,1);assert.equal((await m.send(a,'gameVote',{match,gameRound:1,choice:1})).code,'BAD_PHASE');
});
test('concurrent launch and revoke CAS cannot leave adult match running after revoked consent',async()=>{
 for(let i=0;i<8;i++){const m=harness();await create(m);for(const p of players)await grant(m,p);let q=await select(m,'flag');const rev=q.room.rev;
  const [launch,revoke]=await Promise.all([m.send(host,'launch',{mood:'spicy',total:3,matchProtocol:2,rev}),m.send(a,'adultConsent',{accepted:false})]);assert.equal(revoke.status,200);assert.ok(launch.status===200||launch.status===409||launch.status===403);const state=(await m.send(host,'state')).room;assert.equal(state.adult.allowed,false);assert.equal(state.adult.active,false);assert.equal(state.match,undefined);assert.equal(state.svoyak,undefined);assert.deepEqual(state.players.map(p=>p.score),[0,0,0]);}
});
