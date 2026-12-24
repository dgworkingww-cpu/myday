import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHub,readCreate,mutateHub} from '../../supabase/functions/tusnya-hub/engine.ts';
import {mutateAdapter} from '../../supabase/functions/tusnya-hub/adapter.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {arenaDeck} from '../../supabase/functions/myday-svoyak/arena.ts';
const host='private-host',guest='private-guest',observer='private-observer',now=100_000,code='ABC234';
function auction(){
 let r=createHub(host,readCreate({name:'Host',max:2}));r=mutateHub(r,guest,{action:'join',name:'Guest'},now);r=mutateHub(r,observer,{action:'join',role:'observer'},now);
 for(const actor of [host,guest])r=mutateHub(r,actor,{action:'ready',ready:true},now);
 r=mutateHub(r,host,{action:'poll',games:['svoyak']},now);for(const actor of [host,guest])r=mutateHub(r,actor,{action:'vote',poll:r.poll.id,vote:'svoyak'},now);r=mutateHub(r,host,{action:'resolve',poll:r.poll.id},now);
 r=mutateAdapter(r,host,'launch',{mood:'mix',rules:{size:3,twists:true}},now,()=>0.5);
 const s=r.active.svoyak,deck=arenaDeck(s.arena.seed,s.arena.round,s.rules);
 // Generate a genuine auction from the real board mechanics; do not inject fake state.
 for(let cell=0;cell<deck.rounds.length*5;cell++){
  const next=mutateAdapter(r,host,'svoyakAction',{match:r.pollNumber,round:0,move:'pick',cell},now,()=>.5);
  if(next.active.svoyak.phase==='bid')return next;
 }
 throw Error('auction missing from seeded board');
}
test('real auction: signed observer and anonymous TV see no private stakes and HTTP 200; player bid limit remains available',async()=>{
 let row={state:auction(),rev:0,expires_at:'2099-01-01T00:00:00Z'};
 const store={async health(){return true},async admit(){return true},async read(c){return c===code?structuredClone(row):null},async cas(c,rev,state){if(c!==code||rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:rev+1};return structuredClone(row)},async create(){return null}};
 const handler=createHubHandler({store,now:()=>now,authenticate:async raw=>{if([host,guest,observer].includes(raw))return raw;throw Error('auth');}});
 const send=async(actor,action,extra={})=>{const res=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:actor,action,code,...extra})}));return {status:res.status,...await res.json()};};
 let q=await send(host,'state');assert.equal(q.status,200);assert.equal(q.room.svoyak.phase,'bid');assert.equal(typeof q.room.svoyak.clue.bidMax,'number');
 const playerBidMax=q.room.svoyak.clue.bidMax;const cell=q.room.svoyak.clue.cell;
 q=await send(host,'tvPair',{rev:q.room.rev});assert.equal(q.status,200);const token=q.tvPair.token;
 const project=async()=>{for(const r of [await send(observer,'state'),await send(undefined,'tvState',{token})]){assert.equal(r.status,200,JSON.stringify(r));assert.equal(r.room.role,'observer');assert.equal(r.room.svoyak.phase,'bid');assert.equal(r.room.svoyak.clue.ownBid,undefined);assert.equal(r.room.svoyak.clue.bidMax,undefined);assert.equal(r.room.svoyak.question,null);assert.equal(r.room.svoyak.ownWager,undefined);assert.ok(r.room.svoyak.players.every(p=>p.stake===undefined));assert.ok(!JSON.stringify(r.room).includes(token));}};
 await project();q=await send(host,'svoyakAction',{move:'bid',match:row.state.pollNumber,round:0,cell,amount:0});assert.equal(q.status,200);assert.equal(q.room.svoyak.clue.ownBid,0);assert.equal(q.room.svoyak.clue.bidMax,playerBidMax);assert.equal(q.room.svoyak.clue.offered,1);
 await project();let other=await send(guest,'state');assert.equal(other.room.svoyak.clue.ownBid,null);assert.equal(other.room.svoyak.clue.offered,1);
 assert.equal((await send(observer,'svoyakAction',{move:'bid',match:row.state.pollNumber,round:0,cell,amount:0})).status,403);
 assert.equal((await send(undefined,'svoyakAction',{token,move:'bid',match:row.state.pollNumber,round:0,cell,amount:0})).status,401);
});
