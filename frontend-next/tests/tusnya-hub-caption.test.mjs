import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createCaption,advanceCaption,moveCaption,captionView,cleanCaption} from '../../supabase/functions/tusnya-hub/caption-engine.ts';
import {captionBank} from '../../supabase/functions/tusnya-hub/caption-bank.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
function rng(seed){let x=seed>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};}
const throwsCode=(fn,code)=>assert.throws(fn,e=>e.code===code);
test('60 caption prompts are exact existing local bank; clean mix excludes adult and no fake media',()=>{for(const mood of Object.keys(captionBank)){assert.equal(captionBank[mood].length,12);assert.deepEqual([...captionBank[mood]],newPartyDeck('caption',mood));}assert.equal(new Set(Object.values(captionBank).flat()).size,60);throwsCode(()=>cleanCaption('a'.repeat(161)), 'BAD_INPUT');assert.equal(cleanCaption(' А\u202e \nБ '),'А Б');});
test('100 real production caption model sessions with skips/timeouts, shuffled blind votes, ties and score checks',()=>{
 let rounds=0,submissions=0,votes=0,timeouts=0,skipRounds=0,ties=0;
 for(let session=1;session<=100;session++){
  const R=rng(session),n=3+Math.floor(R()*8),total=3+Math.floor(R()*8),seats=Array.from({length:n},(_,i)=>'p'+(i+1)),mood=['party','memes','smart','spicy','holiday','mix'][session%6];let now=1000,state=createCaption(seats,mood,total,now,R),expected=Object.fromEntries(seats.map(s=>[s,0]));assert.equal(new Set(state.prompts).size,total);
  for(let round=1;round<=total;round++){
   assert.equal(state.phase,'submit');assert.equal(state.round,round);assert.equal(captionView(state,undefined,1).entries,undefined);rounds++;
   for(const [i,s] of seats.entries()){
    const chance=R();if(chance<.15)continue;const text=chance<.30?null:`hidden-${session}-${round}-${s}`;const next=moveCaption(state,s,'captionSubmit',text,now,R);submissions++;if(next.phase==='submit'){
     assert.equal(captionView(next,s,1).ownText,text);assert.equal(captionView(next,undefined,1).entries,undefined);const other=seats[(i+1)%n];assert.notEqual(captionView(next,other,1).ownText,text===null?'never':text);assert.equal(moveCaption(next,s,'captionSubmit',text,now,R),next);throwsCode(()=>moveCaption(next,s,'captionSubmit','different',now,R),'ALREADY_SUBMITTED');
    }state=next;
   }
   if(state.phase==='submit'){now=state.deadline;state=advanceCaption(state,now,R);timeouts++;}
   if(state.phase==='vote'){
    assert.equal(captionView(state,undefined,1).entries,undefined);
    for(const s of seats){if(state.phase!=='vote')break;const own=state.entries.find(e=>e.seat===s);if(own)throwsCode(()=>moveCaption(state,s,'captionVote',own.id,now,R),'BAD_INPUT');const view=captionView(state,s,1);assert.ok(view.entries.every(e=>!('seat' in e)));const choices=state.entries.filter(e=>e.seat!==s);const chance=R();if(chance<.15)continue;const choice=chance<.30?null:choices[Math.floor(R()*choices.length)].id;state=moveCaption(state,s,'captionVote',choice,now,R);votes++;}
    if(state.phase==='vote'){now=state.deadline;state=advanceCaption(state,now,R);timeouts++;}
   }else skipRounds++;
   assert.equal(state.phase,'reveal');const max=Math.max(0,...Object.values(state.counts));const winners=max?state.entries.filter(e=>state.counts[e.id]===max):[];if(winners.length>1)ties++;for(const e of winners)expected[e.seat]++;assert.deepEqual(state.points,expected);assert.equal(advanceCaption(state,now,R),state);const observer=captionView(state,undefined,1);assert.ok(observer.entries.every(e=>!('seat' in e)));assert.equal(observer.ownText,undefined);assert.equal(observer.finished,round===total);
   if(round<total){now++;state=moveCaption(state,seats[0],'captionNext',undefined,now,R);assert.deepEqual(state.submissions,{});assert.deepEqual(state.votes,{});assert.deepEqual(state.entries,[]);}
  }
  assert.deepEqual(state.points,expected);
 }
 console.log('Caption model 100/100',JSON.stringify({rounds,submissions,votes,timeouts,skipRounds,ties}));assert.ok(rounds>=300&&timeouts>0&&ties>0);
});
const host='private-h',alice='private-a',bob='private-b',tv='private-tv',code='ABC234',actors=[host,alice,bob];
function harness(){let row,now=1000;const store={async health(){return true},async admit(){return true},async create(c,state){if(row)return null;row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(!row||rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:row.rev+1};return structuredClone(row)}};
 const handler=createHubHandler({store,now:()=>now,code:()=>code,authenticate:async raw=>{if([...actors,tv].includes(raw))return raw;throw Error('auth');}});const send=async(actor,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:actor,action,code,adultProtocol:1,captionProtocol:1,...extra})}));return {status:response.status,...await response.json()};};return{send,row:()=>structuredClone(row),time:x=>{now=x}};}
async function create(m){await m.send(host,'create',{name:'Host',max:3});await m.send(alice,'join',{name:'Alice'});await m.send(bob,'join',{name:'Bob'});await m.send(tv,'join',{role:'observer'});}
async function select(m,lead=host){for(const p of actors)await m.send(p,'ready',{ready:true});let q=await m.send(lead,'state');q=await m.send(lead,'poll',{games:['caption'],rev:q.room.rev});assert.equal(q.status,200,JSON.stringify(q));for(const p of actors)await m.send(p,'vote',{poll:q.room.poll.id,vote:'caption'});q=await m.send(lead,'state');return m.send(lead,'resolve',{poll:q.room.poll.id,rev:q.room.rev});}
const noPrivate=(value)=>{const s=JSON.stringify(value);assert.ok(!s.includes('private-'));assert.ok(!s.includes('submissions'));assert.ok(!s.includes('prompts'));};
test('HTTP: old clients keep six, all seats negotiate, anonymous votes, TV no early answers, host transfer/reconnect, award once',async()=>{
 const m=harness();await create(m);let q=await m.send(host,'state',{captionProtocol:undefined});assert.equal(q.room.implemented.length,6);assert.ok(!q.room.available.includes('caption'));
 for(const p of actors)await m.send(p,'ready',{ready:true,captionProtocol:p===bob?undefined:1});q=await m.send(host,'state');assert.ok(!q.room.available.includes('caption'));assert.equal((await m.send(host,'poll',{games:['caption'],rev:q.room.rev})).status,400);
 q=await select(m);assert.equal(q.status,200);q=await m.send(host,'tvPair',{rev:q.room.rev});let token=q.tvPair.token;q=await m.send(host,'launch',{mood:'holiday',total:3,rev:q.room.rev});assert.equal(q.status,200);const match=q.room.caption.match;
 const old=await m.send(bob,'state',{captionProtocol:undefined});assert.equal(old.status,409);assert.equal(old.code,'UPDATE_REQUIRED');assert.equal(old.room.caption,undefined);assert.equal(old.room.selected,undefined);
 let result;
 for(let round=1;round<=3;round++){
  for(const [i,p] of actors.entries()){q=await m.send(p,'captionSubmit',{match,gameRound:round,text:`secret-${round}-${i}`});assert.equal(q.status,200);noPrivate(q.room);if(i<2){const guest=await m.send(actors[(i+1)%3],'state');assert.ok(!JSON.stringify(guest.room).includes(`secret-${round}-${i}`));}}
  const observer=await m.send(tv,'state'),anon=await m.send(undefined,'tvState',{token});for(const x of [observer,anon]){assert.equal(x.room.caption.phase,'vote');assert.equal(x.room.caption.entries,undefined);assert.ok(!JSON.stringify(x.room).includes(`secret-${round}`));noPrivate(x.room);}
  if(round===1){const curr=await m.send(host,'state');q=await m.send(host,'transfer',{target:'p2',rev:curr.room.rev});assert.equal(q.status,200);assert.equal((await m.send(undefined,'tvState',{token})).status,404);const again=await m.send(alice,'join');assert.equal(again.room.me,'p2');assert.equal(again.room.caption.match,match);q=await m.send(alice,'tvPair',{rev:again.room.rev});token=q.tvPair.token;}
  for(const p of actors){const view=(await m.send(p,'state')).room.caption,own=view.entries.find(e=>e.own);assert.ok(own);assert.equal((await m.send(p,'captionVote',{match,gameRound:round,choice:own.id})).status,400);const choice=view.entries.find(e=>!e.own).id;q=await m.send(p,'captionVote',{match,gameRound:round,choice});assert.equal(q.status,200);}
  result=q.room.caption;assert.equal(result.phase,'reveal');assert.ok(result.entries.every(e=>!('seat' in e)&&e.votes!==undefined));noPrivate(q.room);const pub=(await m.send(tv,'state')).room.caption;assert.deepEqual(pub.entries,result.entries);
  const lead=await m.send(alice,'state');q=await m.send(alice,round===3?'captionFinish':'captionNext',{match,gameRound:round,rev:lead.room.rev,awards:{p1:999,p2:999,p3:999}});assert.equal(q.status,200);
 }
 assert.equal(q.room.phase,'lobby');assert.equal(q.room.history.length,1);assert.equal(q.room.history[0].game,'caption');assert.deepEqual(q.room.players.map(p=>p.score),result.scores.map(p=>p.points));assert.equal((await m.send(alice,'captionFinish',{match,gameRound:3,rev:q.room.rev})).status,409);
});
test('HTTP: correct adult unanimous gate and revoke abort Caption; timer projection does not leak, spectator writes denied',async()=>{
 const m=harness();await create(m);let q=await select(m);assert.equal((await m.send(host,'launch',{mood:'spicy',total:3,rev:q.room.rev})).code,'SPICY_CONSENT');for(const p of actors)await m.send(p,'adultConsent',{accepted:true,ageConfirmed:true});q=await m.send(host,'state');q=await m.send(host,'launch',{mood:'spicy',total:3,rev:q.room.rev});assert.equal(q.status,200);const match=q.room.caption.match;
 assert.equal((await m.send(tv,'state')).room.caption,undefined);assert.equal((await m.send(tv,'captionSubmit',{match,gameRound:1,text:'x'})).status,403);
 await m.send(host,'captionSubmit',{match,gameRound:1,text:'not for television'});q=await m.send(alice,'adultConsent',{accepted:false});assert.equal(q.room.phase,'lobby');assert.equal(q.room.caption,undefined);assert.equal(q.room.history.length,0);assert.ok(q.room.adult.stopped);
 q=await select(m);q=await m.send(host,'launch',{mood:'party',total:3,rev:q.room.rev});assert.equal(q.status,200);m.time(q.room.caption.deadline);q=await m.send(host,'state');assert.equal(q.room.caption.phase,'reveal');assert.equal(q.room.caption.entries.length,0);assert.equal((await m.send(host,'captionNext',{match,gameRound:1,rev:q.room.rev})).code,'STALE');
});
