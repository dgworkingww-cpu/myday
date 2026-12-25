import {beforeParty27Imposter} from "./party27-preimage.mjs";
import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {ordinaryChangesV43} from "../src/games/editorial-ordinary-v43.ts";
import {ordinaryChangesV41} from "../src/games/editorial-ordinary-v41.ts";
import {ordinaryChangesV39} from "../src/games/editorial-ordinary-v39.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {bankV20} from '../../supabase/functions/tusnya-party/bank-v20.ts';
import {bankV21} from '../../supabase/functions/tusnya-party/bank-v21.ts';
import {readCreate,createParty,applyParty,partyView,games,moods} from '../../supabase/functions/tusnya-party/engine.ts';
import {createPartyHandler} from '../../supabase/functions/tusnya-party/api.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {freshDeck,flagGroups,syncGroups} from '../src/games/fresh-data.ts';
import {trendingDeck,imposterGroups} from '../src/games/trending-data.ts';
import {partyMoodCount} from '../src/games/party-online-model.ts';
const rnd=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const key=x=>JSON.stringify(x),keep=()=>.999999;
const currentV22=(g,m)=>(((g==='who'?moodPrompts('who',m):g==='spy'?moodSpyPlaces(m):g==='imposter'?beforeParty27Imposter(trendingDeck(imposterGroups,m,keep),m):freshDeck(g==='flag'?flagGroups:syncGroups,m,keep)).map(card=>ordinaryChangesV43.find(x=>x.game===g&&(x.mood===m||m==="mix")&&JSON.stringify(x.afterPayload)===JSON.stringify(card))?.beforePayload??card)).map(card=>ordinaryChangesV45.find(x=>x.game===g&&(x.mood===m||!x.adult&&m==="mix")&&JSON.stringify(x.afterPayload)===JSON.stringify(card))?.beforePayload??card)).map(card=>ordinaryChangesV47K.find(x=>x.game===g&&(x.mood===m||!x.adult&&m==="mix")&&JSON.stringify(x.afterPayload)===JSON.stringify(card))?.beforePayload??card);
const actual=(g,m)=>currentV22(g,m).map(card=>[...ordinaryChangesV39,...ordinaryChangesV41].find(x=>x.game===g&&(x.mood===m||m==='mix'&&['party','memes','smart'].includes(x.mood))&&JSON.stringify(x.afterPayload)===JSON.stringify(card))?.beforePayload??card);
const reviewed=[{"game":"spy","mood":"memes","index":7,"before":["Студия записи смешных голосов","Диктор","Звукорежиссёр","Сценарист","Режиссёр","Монтажёр","Гость"],"after":["Павильон пародии на «Баронессу де Синяк»","Ведущий интервью","Гость в образе","Гримёр","Оператор","Редактор реплик","Фотограф"]},{"game":"who","mood":"memes","index":6,"before":"Кто купит огромные очки ради одного мемного фото?","after":"Кто подпишет фото ржавого чайника «Муся, это ты?» и будет доказывать, что похож?"}];
test('V21 exact two independent gate-approved ordinary changes; immutable V20',()=>{
 assert.equal(createHash('sha256').update(readFileSync(new URL('../../supabase/functions/tusnya-party/bank-v20.ts',import.meta.url))).digest('hex'),'c69eed22d6c948a78c1ea449f2574c3f9adece54ee49c53c6087d546780b7c54');
 let total=0,edited=0;
 for(const g of games){const seen=new Set();for(const m of moods){const cards=bankV21[g][m];assert.equal(cards.length,bankV20[g][m].length);assert.equal(partyMoodCount(g,m),cards.length);if(m==='mix'){assert.deepEqual(cards,['party','memes','smart'].flatMap(x=>bankV21[g][x]));continue;}for(const [i,c] of cards.entries()){assert.ok(!seen.has(key(c)),g+' '+m);seen.add(key(c));if(key(c)!==key(bankV20[g][m][i]))edited++;total++;}}}
 assert.equal(edited,2);assert.equal(total,446);
 assert.equal(bankV20.who.memes[6],reviewed.find(r=>r.game==='who').before);assert.equal(bankV21.who.memes[6],reviewed.find(r=>r.game==='who').after);
 assert.deepEqual(bankV21.imposter.memes[6],bankV20.imposter.memes[6]);
 for(const row of reviewed){assert.deepEqual(bankV20[row.game][row.mood][row.index],row.before);assert.deepEqual(bankV21[row.game][row.mood][row.index],row.after);}
});
test('all 30 V35 effective local decks + gate-approved Party21 overlay equal bank21 (idempotent)',()=>{
 for(const g of games)for(const m of moods){const rows=reviewed.filter(x=>x.game===g&&(x.mood===m||m==='mix'&&['party','memes','smart'].includes(x.mood)));const patched=actual(g,m).map(card=>rows.find(x=>key(x.before)===key(card))?.after??card);assert.deepEqual(patched,bankV21[g][m],g+'/'+m);}
});
test('all 30 directly integrated V36 local decks equal versioned bank21',()=>{
 for(const g of games)for(const m of moods)assert.deepEqual(actual(g,m),bankV21[g][m],g+'/'+m);
});
test('500 real production engine sessions V21, stable old V14 seed and actor-specific private role projection',()=>{
 let rounds=0,secret=0;
 for(const game of games)for(let k=1;k<=100;k++){const R=rnd(k*123),mood=moods[k%moods.length],n=3+Math.floor(R()*8),actors=Array.from({length:n},(_,i)=>'private-'+i);let now=1000,r=createParty(actors[0],readCreate({game,mood,total:3+Math.floor(R()*8),max:n,name:'Host',partyBankRevision:21,acceptedSpicy:true,ageConfirmed:true}),R);
 assert.equal(r.bankRevision,21);for(const [i,a] of actors.entries())if(i){r=applyParty(r,a,{action:'join',name:'P'+i,acceptedSpicy:true,ageConfirmed:true,partyBankRevision:21},now,R);r=applyParty(r,a,{action:'ready',ready:true},now,R);}r=applyParty(r,actors[0],{action:'start'},now,R);
 while(true){rounds++;const item=bankV21[game][mood][r.deck[r.round-1]];if(game==='spy'||game==='imposter'){secret++;if(game==='spy')assert.equal(r.card.secret,item[0]);else assert.deepEqual(new Set([r.card.secret,r.card.otherSecret]),new Set(item));for(const [i,a] of actors.entries()){let v=partyView(r,a,'ABC234',0,now);assert.equal(v.deck,undefined);assert.equal(v.votes,undefined);assert.equal(v.result,undefined);assert.ok(!JSON.stringify(v).includes('private-'));if(game==='spy'&&i===r.card.roleSeat){assert.equal(v.role.kind,'spy');assert.equal(v.role.word,undefined);}else assert.equal(v.role.word,game==='imposter'&&i===r.card.roleSeat?r.card.otherSecret:r.card.secret);}r=applyParty(r,actors[0],{action:'reveal'},now,R);}else assert.equal(r.card.prompt,game==='sync'?item.prompt:item);
 for(const [i,a] of actors.entries()){r=applyParty(r,a,{action:'vote',round:r.round,choice:game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0},now,R);assert.equal(partyView(r,a,'ABC234',0,now).ownVote,game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0);assert.equal(partyView(r,a,'ABC234',0,now).result,undefined);}
 r=applyParty(r,actors[0],{action:'reveal'},now,R);assert.equal(r.phase,'reveal');assert.ok(partyView(r,actors[0],'ABC234',0,now).result);if(r.round===r.total)break;r=applyParty(JSON.parse(JSON.stringify(r)),actors[0],{action:'next'},now,R);}
 assert.equal(r.bankRevision,21);}
 for(const game of games){const options=readCreate({game,mood:'holiday',max:3,total:3});const old=createParty('h',options,()=>.23);assert.equal(old.bankRevision,14);assert.deepEqual(old.deck,createParty('h',{...options,bankRevision:14},()=>.23).deck);}
 console.log('Party21 500/500',JSON.stringify({rounds,secret}));assert.ok(rounds>=1500&&secret);
});
const code='ABC234',actors=['h','a','b'];function harness(make){let row,now=1000,failCas=false;const store={async health(){return true},async admit(){return true},async create(c,state){row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(failCas||rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:row.rev+1};return structuredClone(row)}};const handler=make({store,now:()=>now,code:()=>code,authenticate:async raw=>raw,random:()=>.999999});const send=async(a,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:a,action,code,partyBankRevision:21,...extra})}));return {status:response.status,...await response.json()};};return{send,row:()=>structuredClone(row),race:x=>failCas=x};}
test('Standalone HTTP: old client creates pinned14, clean19 interoperates, strict adult age+consent and safe revoke/downgrade',async()=>{
 const m=harness(createPartyHandler),s=m.send;let q=await s('h','create',{game:'flag',mood:'party',partyBankRevision:undefined});assert.equal(m.row().state.bankRevision,14);assert.equal(q.room.bankRevision,undefined);
 q=await s('h','create',{game:'flag',mood:'party'});assert.equal(q.room.bankRevision,21);assert.equal((await s('a','join',{game:'flag',name:'Alice',partyBankRevision:undefined})).status,200);assert.equal((await s('a','state',{game:'flag',partyBankRevision:undefined})).status,200);
 assert.equal((await s('h','create',{game:'spy',mood:'spicy',acceptedSpicy:true})).status,403);q=await s('h','create',{game:'spy',mood:'spicy',max:3,total:3,acceptedSpicy:true,ageConfirmed:true});assert.equal(q.status,200);
 for(const a of ['a','b']){assert.equal((await s(a,'join',{game:'spy',name:a,acceptedSpicy:true,ageConfirmed:true,partyBankRevision:undefined})).status,409);assert.equal((await s(a,'join',{game:'spy',name:a,acceptedSpicy:true})).status,403);q=await s(a,'join',{game:'spy',name:a,acceptedSpicy:true,ageConfirmed:true});assert.equal(q.status,200);await s(a,'ready',{game:'spy',ready:true});}
 q=await s('h','state',{game:'spy'});q=await s('h','start',{game:'spy',rev:q.room.rev});assert.equal(q.status,200);assert.equal(q.room.result,undefined);const hidden=await s('a','state',{game:'spy',partyBankRevision:undefined});assert.equal(hidden.status,409);assert.equal(hidden.room,undefined);
 m.race(true);const denied=await s('a','adultRevoke',{game:'spy',partyBankRevision:undefined});assert.equal(denied.status,409);assert.equal(denied.room,undefined);m.race(false);
 q=await s('a','adultRevoke',{game:'spy'});assert.equal(q.status,200);assert.equal(q.room.phase,'closed');assert.equal(q.room.role,undefined);assert.equal(q.room.prompt,undefined);assert.equal(q.room.result,undefined);assert.equal(m.row().state.card,undefined);
});
test('Hub HTTP: V19 opt-in only newly launched adapter, existing consent and TV gating, no private role leak',async()=>{
 const m=harness(createHubHandler),send=m.send,s=(a,act,d={})=>send(a,act,{adultProtocol:1,captionProtocol:1,phoneProtocol:1,lieProtocol:1,...d});let q=await s('h','create',{name:'Host',max:3});await s('a','join',{name:'Alice'});await s('b','join',{name:'Bob'});await s('tv','join',{role:'observer'});
 const select=async(g)=>{for(const a of actors)await s(a,'ready',{ready:true});let q=await s('h','state');q=await s('h','poll',{games:[g],rev:q.room.rev});for(const a of actors)await s(a,'vote',{poll:q.room.poll.id,vote:g});q=await s('h','state');return s('h','resolve',{poll:q.room.poll.id,rev:q.room.rev});};
 q=await select('spy');assert.equal((await s('h','launch',{mood:'spicy',total:3,rev:q.room.rev,matchProtocol:2})).status,403);
 for(const a of actors)await s(a,'adultConsent',{accepted:true,ageConfirmed:true});
 q=await s('h','state');q=await s('h','tvPair',{rev:q.room.rev});const token=q.tvPair.token;q=await s('h','launch',{mood:'spicy',total:3,rev:q.room.rev,matchProtocol:2});assert.equal(q.status,200);assert.equal(m.row().state.active.party.bankRevision,21);assert.equal(q.room.match.bankRevision,21);assert.equal(q.room.match.result,undefined);
 const tv=await s('tv','state');assert.equal(tv.room.adultHidden,true);assert.equal(tv.room.match,undefined);const anon=await s(undefined,'tvState',{token});assert.equal(anon.room.match,undefined);assert.equal((await s('a','state',{adultProtocol:undefined})).room.match,undefined);
 q=await s('b','adultConsent',{accepted:false});assert.equal(q.room.phase,'lobby');assert.equal(m.row().state.active,undefined);
 q=await select('flag');q=await s('h','launch',{mood:'party',total:3,rev:q.room.rev,matchProtocol:2,partyBankRevision:undefined});assert.equal(q.status,200);assert.equal(m.row().state.active.party.bankRevision,14);assert.equal(q.room.match.bankRevision,undefined);
});

test('Strict V20/V21 clients interoperate with pinned adult rooms; unknown revision rejected, and V20 state not reindexed',async()=>{
 const m=harness(createPartyHandler),s=m.send;
 for(const revision of [20,21]) {
  const other=revision===20?21:20;
  let q=await s('h','create',{game:'flag',mood:'spicy',total:3,max:3,partyBankRevision:revision,acceptedSpicy:true,ageConfirmed:true});
  assert.equal(q.status,200);assert.equal(q.room.bankRevision,revision);
  for(const a of ['a','b']){assert.equal((await s(a,'join',{game:'flag',partyBankRevision:other,acceptedSpicy:true})).status,403);assert.equal((await s(a,'join',{game:'flag',partyBankRevision:other,acceptedSpicy:true,ageConfirmed:true})).status,200);await s(a,'ready',{game:'flag',ready:true,partyBankRevision:other});}
  q=await s('h','state',{game:'flag',partyBankRevision:other});q=await s('h','start',{game:'flag',rev:q.room.rev,partyBankRevision:other});assert.equal(q.status,200);
  const old=revision===20?bankV20:bankV21;assert.equal(q.room.prompt,old.flag.spicy[m.row().state.deck[0]]);
  assert.equal((await s('a','state',{game:'flag',partyBankRevision:999})).status,409);
  assert.equal((await s('a','adultRevoke',{game:'flag',partyBankRevision:other})).room.phase,'closed');
 }
 assert.equal((await s('h','create',{game:'flag',partyBankRevision:999})).status,409);
});
