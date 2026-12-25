import {beforeParty27Imposter} from "./party27-preimage.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {bankV14} from '../../supabase/functions/tusnya-party/bank-v14.ts';
import {bankV15} from '../../supabase/functions/tusnya-party/bank-v15.ts';
import {readCreate,createParty,applyParty,partyView,games,moods} from '../../supabase/functions/tusnya-party/engine.ts';
import {createPartyHandler} from '../../supabase/functions/tusnya-party/api.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {freshDeck,flagGroups,syncGroups} from '../src/games/fresh-data.ts';
import {trendingDeck,imposterGroups} from '../src/games/trending-data.ts';
import {partyMoodCount} from '../src/games/party-online-model.ts';
const rnd=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const key=x=>JSON.stringify(x),keep=()=>.999999;
const actual=(g,m)=>g==='who'?moodPrompts('who',m):g==='spy'?moodSpyPlaces(m):g==='imposter'?beforeParty27Imposter(trendingDeck(imposterGroups,m,keep),m):freshDeck(g==='flag'?flagGroups:syncGroups,m,keep);
test('V15 exact effective V22 editorial 120 replacements in five games, no count inflation or frozen V14 mutation',()=>{
 assert.equal(createHash('sha256').update(readFileSync(new URL('../../supabase/functions/tusnya-party/bank-v14.ts',import.meta.url))).digest('hex'),'d0973d76fcb51d768c028e89737d3413a679ab569767ca35d9b36d75832efc40');
 assert.equal(createHash('sha256').update(readFileSync(new URL('../../supabase/functions/tusnya-party/bank-v15.ts',import.meta.url))).digest('hex'),'1a2365527335d66fc45eeea90ed62e1956558d33fa3a5b5fd1ad6e937fc3a5c4');
 let edited=0,total=0;
 for(const g of games){const seen=new Set();for(const m of moods){const cards=bankV15[g][m];assert.equal(cards.length,bankV14[g][m].length);assert.equal(partyMoodCount(g,m),cards.length);if(m==='mix'){assert.deepEqual(cards,['party','memes','smart'].flatMap(x=>bankV15[g][x]));continue;}for(const [i,c] of cards.entries()){assert.ok(!seen.has(key(c)),g+' '+m);seen.add(key(c));if(key(c)!==key(bankV14[g][m][i]))edited++;total++;}}}
 assert.equal(edited,120);console.log('V15 editorial slots',edited,'of',total,'without mix duplication');
});
test('500 real production engine sessions V15, stable old V14 seed and actor-specific private role projection',()=>{
 let rounds=0,secret=0;
 for(const game of games)for(let k=1;k<=100;k++){const R=rnd(k*123),mood=moods[k%moods.length],n=3+Math.floor(R()*8),actors=Array.from({length:n},(_,i)=>'private-'+i);let now=1000,r=createParty(actors[0],readCreate({game,mood,total:3+Math.floor(R()*8),max:n,name:'Host',partyBankRevision:15,acceptedSpicy:true,ageConfirmed:true}),R);
 assert.equal(r.bankRevision,15);for(const [i,a] of actors.entries())if(i){r=applyParty(r,a,{action:'join',name:'P'+i,acceptedSpicy:true,ageConfirmed:true,partyBankRevision:15},now,R);r=applyParty(r,a,{action:'ready',ready:true},now,R);}r=applyParty(r,actors[0],{action:'start'},now,R);
 while(true){rounds++;const item=bankV15[game][mood][r.deck[r.round-1]];if(game==='spy'||game==='imposter'){secret++;if(game==='spy')assert.equal(r.card.secret,item[0]);else assert.deepEqual(new Set([r.card.secret,r.card.otherSecret]),new Set(item));for(const [i,a] of actors.entries()){let v=partyView(r,a,'ABC234',0,now);assert.equal(v.deck,undefined);assert.equal(v.votes,undefined);assert.equal(v.result,undefined);assert.ok(!JSON.stringify(v).includes('private-'));if(game==='spy'&&i===r.card.roleSeat){assert.equal(v.role.kind,'spy');assert.equal(v.role.word,undefined);}else assert.equal(v.role.word,game==='imposter'&&i===r.card.roleSeat?r.card.otherSecret:r.card.secret);}r=applyParty(r,actors[0],{action:'reveal'},now,R);}else assert.equal(r.card.prompt,game==='sync'?item.prompt:item);
 for(const [i,a] of actors.entries()){r=applyParty(r,a,{action:'vote',round:r.round,choice:game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0},now,R);assert.equal(partyView(r,a,'ABC234',0,now).ownVote,game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0);assert.equal(partyView(r,a,'ABC234',0,now).result,undefined);}
 r=applyParty(r,actors[0],{action:'reveal'},now,R);assert.equal(r.phase,'reveal');assert.ok(partyView(r,actors[0],'ABC234',0,now).result);if(r.round===r.total)break;r=applyParty(JSON.parse(JSON.stringify(r)),actors[0],{action:'next'},now,R);}
 assert.equal(r.bankRevision,15);}
 for(const game of games){const options=readCreate({game,mood:'holiday',max:3,total:3});const old=createParty('h',options,()=>.23);assert.equal(old.bankRevision,14);assert.deepEqual(old.deck,createParty('h',{...options,bankRevision:14},()=>.23).deck);}
 console.log('Party15 500/500',JSON.stringify({rounds,secret}));assert.ok(rounds>=1500&&secret);
});
const code='ABC234',actors=['h','a','b'];function harness(make){let row,now=1000,failCas=false;const store={async health(){return true},async admit(){return true},async create(c,state){row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(failCas||rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:row.rev+1};return structuredClone(row)}};const handler=make({store,now:()=>now,code:()=>code,authenticate:async raw=>raw,random:()=>.999999});const send=async(a,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:a,action,code,partyBankRevision:15,...extra})}));return {status:response.status,...await response.json()};};return{send,row:()=>structuredClone(row),race:x=>failCas=x};}
test('Standalone HTTP: old client creates pinned14, clean15 interoperates, strict adult age+consent and safe revoke/downgrade',async()=>{
 const m=harness(createPartyHandler),s=m.send;let q=await s('h','create',{game:'flag',mood:'party',partyBankRevision:undefined});assert.equal(m.row().state.bankRevision,14);assert.equal(q.room.bankRevision,undefined);
 q=await s('h','create',{game:'flag',mood:'party'});assert.equal(q.room.bankRevision,15);assert.equal((await s('a','join',{game:'flag',name:'Alice',partyBankRevision:undefined})).status,200);assert.equal((await s('a','state',{game:'flag',partyBankRevision:undefined})).status,200);
 assert.equal((await s('h','create',{game:'spy',mood:'spicy',acceptedSpicy:true})).status,403);q=await s('h','create',{game:'spy',mood:'spicy',max:3,total:3,acceptedSpicy:true,ageConfirmed:true});assert.equal(q.status,200);
 for(const a of ['a','b']){assert.equal((await s(a,'join',{game:'spy',name:a,acceptedSpicy:true,ageConfirmed:true,partyBankRevision:undefined})).status,409);assert.equal((await s(a,'join',{game:'spy',name:a,acceptedSpicy:true})).status,403);q=await s(a,'join',{game:'spy',name:a,acceptedSpicy:true,ageConfirmed:true});assert.equal(q.status,200);await s(a,'ready',{game:'spy',ready:true});}
 q=await s('h','state',{game:'spy'});q=await s('h','start',{game:'spy',rev:q.room.rev});assert.equal(q.status,200);assert.equal(q.room.result,undefined);const hidden=await s('a','state',{game:'spy',partyBankRevision:undefined});assert.equal(hidden.status,409);assert.equal(hidden.room,undefined);
 m.race(true);const denied=await s('a','adultRevoke',{game:'spy',partyBankRevision:undefined});assert.equal(denied.status,409);assert.equal(denied.room,undefined);m.race(false);
 q=await s('a','adultRevoke',{game:'spy'});assert.equal(q.status,200);assert.equal(q.room.phase,'closed');assert.equal(q.room.role,undefined);assert.equal(q.room.prompt,undefined);assert.equal(q.room.result,undefined);assert.equal(m.row().state.card,undefined);
});
test('Hub HTTP: V15 opt-in only newly launched adapter, existing consent and TV gating, no private role leak',async()=>{
 const m=harness(createHubHandler),send=m.send,s=(a,act,d={})=>send(a,act,{adultProtocol:1,captionProtocol:1,phoneProtocol:1,lieProtocol:1,...d});let q=await s('h','create',{name:'Host',max:3});await s('a','join',{name:'Alice'});await s('b','join',{name:'Bob'});await s('tv','join',{role:'observer'});
 const select=async(g)=>{for(const a of actors)await s(a,'ready',{ready:true});let q=await s('h','state');q=await s('h','poll',{games:[g],rev:q.room.rev});for(const a of actors)await s(a,'vote',{poll:q.room.poll.id,vote:g});q=await s('h','state');return s('h','resolve',{poll:q.room.poll.id,rev:q.room.rev});};
 q=await select('spy');assert.equal((await s('h','launch',{mood:'spicy',total:3,rev:q.room.rev,matchProtocol:2})).status,403);
 for(const a of actors)await s(a,'adultConsent',{accepted:true,ageConfirmed:true});
 q=await s('h','state');q=await s('h','tvPair',{rev:q.room.rev});const token=q.tvPair.token;q=await s('h','launch',{mood:'spicy',total:3,rev:q.room.rev,matchProtocol:2});assert.equal(q.status,200);assert.equal(m.row().state.active.party.bankRevision,15);assert.equal(q.room.match.bankRevision,15);assert.equal(q.room.match.result,undefined);
 const tv=await s('tv','state');assert.equal(tv.room.adultHidden,true);assert.equal(tv.room.match,undefined);const anon=await s(undefined,'tvState',{token});assert.equal(anon.room.match,undefined);assert.equal((await s('a','state',{adultProtocol:undefined})).room.match,undefined);
 q=await s('b','adultConsent',{accepted:false});assert.equal(q.room.phase,'lobby');assert.equal(m.row().state.active,undefined);
 q=await select('flag');q=await s('h','launch',{mood:'party',total:3,rev:q.room.rev,matchProtocol:2,partyBankRevision:undefined});assert.equal(q.status,200);assert.equal(m.row().state.active.party.bankRevision,14);assert.equal(q.room.match.bankRevision,undefined);
});
