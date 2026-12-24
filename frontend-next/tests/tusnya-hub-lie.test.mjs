import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createLie,moveLie,advanceLie,lieView} from '../../supabase/functions/tusnya-hub/lie-engine.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
test('100 sessions: correct score, hidden ballots, skips and timeouts',()=>{
 let rounds=0,skips=0,timeouts=0,ballots=0;
 for(let k=1;k<=100;k++){const R=rng(k),n=3+Math.floor(R()*8),seats=Array.from({length:n},(_,i)=>'p'+i);let now=1000,r=createLie(seats,now),expect=Object.fromEntries(seats.map(s=>[s,0]));
 for(let i=0;i<n;i++){rounds++;const owner=seats[i],lie=Math.floor(R()*3);assert.equal(r.round,i+1);assert.equal(lieView(r,undefined,1).statements,undefined);assert.equal(lieView(r,undefined,1).lie,undefined);
 if(R()<.12){r=moveLie(r,owner,'lieSubmit',{statements:null},now);skips++;}else if(R()<.1){now=r.deadline;r=advanceLie(r,now);timeouts++;}else{r=moveLie(r,owner,'lieSubmit',{statements:['one','two','three'],lie},now);assert.equal(lieView(r,undefined,1).lie,undefined);
 for(const seat of seats.filter(s=>s!==owner)){if(R()<.15)continue;const choice=Math.floor(R()*4)-1;r=moveLie(r,seat,'lieVote',{choice},now);ballots++;if(choice===lie)expect[seat]++;else if(choice!==-1)expect[owner]++;if(r.phase==='vote'){assert.equal(lieView(r,undefined,1).lie,undefined);assert.equal(lieView(r,undefined,1).ownVote,undefined);assert.equal(lieView(r,owner,1).counts,undefined);assert.equal(lieView(r,seat,1).ownVote,choice);}}
 if(r.phase==='vote'){now=r.deadline;r=advanceLie(r,now);timeouts++;}assert.equal(lieView(r,undefined,1).lie,lie);}
 assert.equal(r.phase,'reveal');assert.deepEqual(r.points,expect);assert.equal(advanceLie(r,now),r);if(i+1<n)r=moveLie(r,owner,'lieNext',{},now);}
 assert.equal(lieView(r,undefined,1).finished,true);}
 console.log('Lie100/100',JSON.stringify({rounds,skips,timeouts,ballots}));assert.ok(rounds>=300&&skips&&timeouts);
});
test('HTTP full match with capability, secrecy, host transfer and TV',async()=>{
 const code='ABC234',actors=['h','a','b'];let row,now=1000;
 const store={async health(){return true},async admit(){return true},async create(c,state){row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:row.rev+1};return structuredClone(row)}};
 const handler=createHubHandler({store,now:()=>now,code:()=>code,authenticate:async raw=>raw});
 const send=async(a,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:a,action,code,adultProtocol:1,captionProtocol:1,phoneProtocol:1,lieProtocol:1,...extra})}));return {status:response.status,...await response.json()};};
 await send('h','create',{name:'Host',max:3});await send('a','join',{name:'Alice'});await send('b','join',{name:'Bob'});await send('tv','join',{role:'observer'});
 for(const a of actors)await send(a,'ready',{ready:true,lieProtocol:a==='b'?undefined:1});let q=await send('h','state');assert.ok(!q.room.available.includes('lie'));await send('b','ready',{ready:true});q=await send('h','state');assert.ok(q.room.available.includes('lie'));
 q=await send('h','poll',{games:['lie'],rev:q.room.rev});assert.equal(q.status,200);for(const a of actors)await send(a,'vote',{poll:q.room.poll.id,vote:'lie'});q=await send('h','state');q=await send('h','resolve',{poll:q.room.poll.id,rev:q.room.rev});q=await send('h','tvPair',{rev:q.room.rev});let token=q.tvPair.token;q=await send('h','launch',{mood:'mix',rev:q.room.rev});assert.equal(q.status,200);const match=q.room.lie.match;assert.equal((await send('b','state',{lieProtocol:undefined})).status,409);
 assert.equal((await send('a','lieSubmit',{match,gameRound:1,statements:['a','b','c'],lie:0})).status,409);assert.equal((await send('tv','lieVote',{match,gameRound:1,choice:0})).status,403);
 q=await send('h','lieSubmit',{match,gameRound:1,statements:['one','two','three'],lie:1});assert.equal(q.room.lie.lie,undefined);assert.deepEqual((await send(undefined,'tvState',{token})).room.lie.statements,['one','two','three']);
 q=await send('a','lieVote',{match,gameRound:1,choice:1});assert.equal(q.room.lie.ownVote,1);assert.equal((await send('b','state')).room.lie.ownVote,undefined);assert.equal((await send(undefined,'tvState',{token})).room.lie.lie,undefined);
 q=await send('h','state');q=await send('h','transfer',{target:'p2',rev:q.room.rev});assert.equal(q.status,200);assert.equal((await send(undefined,'tvState',{token})).status,404);q=await send('a','join');assert.equal(q.room.me,'p2');q=await send('a','tvPair',{rev:q.room.rev});token=q.tvPair.token;
 q=await send('b','lieVote',{match,gameRound:1,choice:0});assert.equal(q.room.lie.lie,1);assert.deepEqual(q.room.lie.counts,[1,1,0]);assert.deepEqual(q.room.lie.scores.map(s=>s.points),[1,1,0]);
 q=await send('a','state');q=await send('a','lieNext',{match,gameRound:1,rev:q.room.rev});assert.equal(q.room.lie.round,2);q=await send('a','lieSubmit',{match,gameRound:2,statements:null});assert.equal(q.room.lie.skipped,true);q=await send('a','lieNext',{match,gameRound:2,rev:q.room.rev});now=q.room.lie.deadline;q=await send('a','state');assert.equal(q.room.lie.finished,true);q=await send('a','lieFinish',{match,gameRound:3,rev:q.room.rev,awards:{p1:999}});assert.equal(q.room.phase,'lobby');assert.deepEqual(q.room.players.map(p=>p.score),[1,1,0]);assert.equal(q.room.history.length,1);
});
