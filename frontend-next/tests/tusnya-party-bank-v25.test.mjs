import {beforeParty27Imposter} from "./party27-preimage.mjs";
import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {bankV24 as bankV21} from '../../supabase/functions/tusnya-party/bank-v24.ts';
import {bankV21 as adultBank} from '../../supabase/functions/tusnya-party/bank-v21.ts';
import {bankV25 as bankV22} from '../../supabase/functions/tusnya-party/bank-v25.ts';
import {currentPartyBankRevision,readCreate,createParty,applyParty,partyView,games,moods} from '../../supabase/functions/tusnya-party/engine.ts';
import {createPartyHandler} from '../../supabase/functions/tusnya-party/api.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {freshDeck,flagGroups,syncGroups,identityGroups} from '../src/games/fresh-data.ts';
import {trendingDeck,imposterGroups,wrongGroups} from '../src/games/trending-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
import {ordinaryChangesV45} from '../src/games/editorial-ordinary-v45.ts';
import {partyMoodCount} from '../src/games/party-online-model.ts';
const rnd=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const key=x=>JSON.stringify(x),keep=()=>.999999;
const actual=(g,m)=>(g==='who'?moodPrompts('who',m):g==='spy'?moodSpyPlaces(m):g==='imposter'?beforeParty27Imposter(trendingDeck(imposterGroups,m,keep),m):freshDeck(g==='flag'?flagGroups:syncGroups,m,keep)).map(card=>ordinaryChangesV47K.find(x=>x.game===g&&(x.mood===m||!x.adult&&m==="mix")&&JSON.stringify(x.afterPayload)===JSON.stringify(card))?.beforePayload??card);
const online=ordinaryChangesV45.filter(x=>['spy'].includes(x.game));


const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v45-ordinary-i/ledger.json',import.meta.url)));
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
test('13 exact I approved repairs, shared safe Spy slot only, all 30 Party25 local/server decks, adult pin21',()=>{
 assert.equal(ordinaryChangesV45.length,13);assert.equal(online.length,1);let changed=0,mix=0,total=0;
 for(const [name,sha] of Object.entries(ledger.pinnedBankHashes))assert.equal(createHash('sha256').update(readFileSync(new URL('../../supabase/functions/tusnya-party/'+name,import.meta.url))).digest('hex'),sha);
 for(const g of games)for(const m of moods){const old=bankV21[g][m],now=bankV22[g][m];assert.equal(old.length,now.length);assert.equal(partyMoodCount(g,m),now.length);assert.deepEqual(actual(g,m),now);assert.equal(new Set(now.map(key)).size,now.length);if(m==='mix')assert.deepEqual(now,['party','memes','smart'].flatMap(x=>bankV22[g][x]));else total+=now.length;for(let i=0;i<now.length;i++) if(key(old[i])!==key(now[i])){const accepted=online.find(x=>x.game===g&&(x.mood===m||m==='mix')&&key(x.beforePayload)===key(old[i]));assert.ok(accepted,g+'/'+m+'/'+i);assert.deepEqual(now[i],accepted.afterPayload);m==='mix'?mix++:changed++;}}
 assert.equal(total,446);assert.equal(changed,1);assert.equal(mix,1);for(const g of games)assert.deepEqual(bankV22[g].spicy,bankV21[g].spicy);assert.equal(currentPartyBankRevision,27);assert.equal(readCreate({game:'spy',mood:'spicy',partyBankRevision:25,acceptedSpicy:true,ageConfirmed:true}).bankRevision,21);assert.throws(()=>readCreate({game:'spy',mood:'spicy',partyBankRevision:25,acceptedSpicy:true}),{code:'SPICY_CONSENT'});
 for(const r of ordinaryChangesV45){const source=ledger.sources.find(x=>x.id===r.id);assert.equal(source.decision,'pass');assert.equal(digest(r.afterPayload),source.afterPayloadDigest);assert.equal(digest([source.afterPrompt,r.afterPayload,undefined,undefined]),source.afterPromptDigest);if(online.includes(r))continue;for(const m of moods){const cards=r.game==='wrong'?trendingDeck(wrongGroups,m,keep):['auction','court','ranking','story'].includes(r.game)?newPartyDeck(r.game,m):moodPrompts(r.game,m);const expected=m===r.mood||!r.adult&&m==='mix';assert.equal(cards.filter(x=>key(x)===key(r.afterPayload)).length,expected?1:0,r.game+' '+m);assert.ok(!expected||!cards.some(x=>key(x)===key(r.beforePayload)));}}
 for(const held of ledger.heldSharedAdult){const deck=actual(held.game,'spicy');assert.ok(deck.some(x=>key(x)===key(held.beforePayload)));assert.ok(!deck.some(x=>key(x)===key(held.afterPayload)));}
 assert.throws(()=>readCreate({game:'spy',mood:'party',partyBankRevision:28}),{code:'UPDATE_REQUIRED'});assert.equal(ledger.actualInventory.before,6295);assert.equal(ledger.actualInventory.after,6295);assert.equal(ledger.actualInventory.removed.length,13);assert.equal(ledger.actualInventory.commonChanged,0);
});
test('500 real production engine sessions, all new safe and spicy pinned21, roles private and 24 old indices unchanged',()=>{
 let rounds=0;for(const game of games)for(let k=1;k<=100;k++){const R=rnd(k*123),mood=moods[k%moods.length],n=3+Math.floor(R()*8),actors=Array.from({length:n},(_,i)=>'private-'+i);let now=1000;
 let r=createParty(actors[0],readCreate({game,mood,total:3+Math.floor(R()*8),max:n,name:'Host',partyBankRevision:25,acceptedSpicy:true,ageConfirmed:true}),R);const bank=mood==='spicy'?adultBank:bankV22; assert.equal(r.bankRevision,mood==='spicy'?21:25);
 for(const [i,a] of actors.entries())if(i){r=applyParty(r,a,{action:'join',name:'P'+i,acceptedSpicy:true,ageConfirmed:true,partyBankRevision:24},now,R);r=applyParty(r,a,{action:'ready',ready:true},now,R);}r=applyParty(r,actors[0],{action:'start'},now,R);
 while(true){rounds++;const item=bank[game][mood][r.deck[r.round-1]];if(game==='spy'||game==='imposter'){if(game==='spy')assert.equal(r.card.secret,item[0]);else assert.deepEqual(new Set([r.card.secret,r.card.otherSecret]),new Set(item));for(const [i,a] of actors.entries()){let v=partyView(r,a,'ABC234',0,now);assert.equal(v.deck,undefined);assert.equal(v.votes,undefined);assert.equal(v.result,undefined);assert.ok(!JSON.stringify(v).includes('private-'));if(game==='spy'&&i===r.card.roleSeat){assert.equal(v.role.kind,'spy');assert.equal(v.role.word,undefined);}else assert.equal(v.role.word,game==='imposter'&&i===r.card.roleSeat?r.card.otherSecret:r.card.secret);}r=applyParty(r,actors[0],{action:'reveal'},now,R);}else assert.equal(r.card.prompt,game==='sync'?item.prompt:item);
 for(const [i,a] of actors.entries()){r=applyParty(r,a,{action:'vote',round:r.round,choice:game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0},now,R);assert.equal(partyView(r,a,'ABC234',0,now).ownVote,game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0);assert.equal(partyView(r,a,'ABC234',0,now).result,undefined);}
 r=applyParty(r,actors[0],{action:'reveal'},now,R);assert.equal(r.phase,'reveal');assert.ok(partyView(r,actors[0],'ABC234',0,now).result);if(r.round===r.total)break;r=applyParty(JSON.parse(JSON.stringify(r)),actors[0],{action:'next'},now,R);}
 }
 assert.ok(rounds>=1500);console.log('Party25 500/500',rounds);
 for(const x of online){const opt=readCreate({game:x.game,mood:x.mood,total:3,max:3,partyBankRevision:24,name:'Host'});assert.equal(opt.bankRevision,24);let r=createParty('h',opt,keep);r.deck=[bankV21[x.game][x.mood].findIndex(y=>key(y)===key(x.beforePayload)),0,1];for(const actor of ['a','b']){r=applyParty(r,actor,{action:'join',name:actor,partyBankRevision:25},0,keep);r=applyParty(r,actor,{action:'ready',ready:true},0,keep)}r=applyParty(r,'h',{action:'start'},0,keep);if(x.game==='imposter')assert.deepEqual(new Set([r.card.secret,r.card.otherSecret]),new Set(x.beforePayload));else if(x.game==='spy')assert.equal(r.card.secret,x.beforePayload[0]);else assert.equal(r.card.prompt,x.beforePayload);assert.equal(r.bankRevision,24);}
});
const code='ABC234',actors=['h','a','b'];
function harness(make){let row;const store={async health(){return true},async admit(){return true},async create(c,state){row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:row.rev+1};return structuredClone(row)}};const handler=make({store,now:()=>1000,code:()=>code,authenticate:async raw=>raw,random:keep});const send=async(a,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:a,action,code,partyBankRevision:25,...extra})}));return {status:response.status,...await response.json()};};return{send,row:()=>structuredClone(row)};}
test('standalone HTTP supports old clients joining new safe25, old24 pinned, new adult uses21 so old revoke visible',async()=>{
 const m=harness(createPartyHandler),s=m.send;let q=await s('h','create',{game:'flag',mood:'memes',total:3,max:3});assert.equal(q.room.bankRevision,25);
 assert.equal((await s('a','join',{game:'flag',partyBankRevision:24,name:'A'})).status,200);assert.equal((await s('b','join',{game:'flag',partyBankRevision:undefined,name:'B'})).status,200);
 for(const a of ['a','b'])await s(a,'ready',{game:'flag',ready:true});q=await s('h','state',{game:'flag'});q=await s('h','start',{game:'flag',rev:q.room.rev});assert.equal(q.status,200);assert.equal(q.room.prompt,bankV22.flag.memes[m.row().state.deck[0]]);
 q=await s('h','create',{game:'flag',mood:'spicy',total:3,max:3,acceptedSpicy:true});assert.equal(q.status,403);
 q=await s('h','create',{game:'flag',mood:'spicy',total:3,max:3,acceptedSpicy:true,ageConfirmed:true});assert.equal(q.room.bankRevision,21);
 for(const a of ['a','b']){assert.equal((await s(a,'join',{game:'flag',partyBankRevision:24,acceptedSpicy:true,ageConfirmed:true})).status,200);await s(a,'ready',{game:'flag',ready:true,partyBankRevision:24});}
 q=await s('h','state',{game:'flag'});q=await s('h','start',{game:'flag',rev:q.room.rev});assert.equal(q.status,200);assert.equal((await s('a','adultRevoke',{game:'flag',partyBankRevision:24})).room.phase,'closed');
});
test('Hub HTTP host launches exact safe25, existing24 client and anonymous TV receive only correct actor projection',async()=>{
 const m=harness(createHubHandler),send=m.send,s=(a,act,d={})=>send(a,act,{adultProtocol:1,captionProtocol:1,phoneProtocol:1,lieProtocol:1,...d});
 let q=await s('h','create',{name:'Host',max:3});await s('a','join',{name:'Alice',partyBankRevision:24});await s('b','join',{name:'Bob'});await s('tv','join',{role:'observer',partyBankRevision:24});
 for(const a of actors)await s(a,'ready',{ready:true});q=await s('h','state');q=await s('h','poll',{games:['imposter'],rev:q.room.rev});for(const a of actors)await s(a,'vote',{poll:q.room.poll.id,vote:'imposter'});q=await s('h','state');q=await s('h','resolve',{poll:q.room.poll.id,rev:q.room.rev});q=await s('h','launch',{mood:'smart',total:3,rev:q.room.rev,matchProtocol:2});assert.equal(q.status,200);assert.equal(q.room.match.bankRevision,25);const child=m.row().state.active.party;assert.equal(child.bankRevision,25);
 for(const a of actors){const v=(await s(a,'state',{partyBankRevision:a==='a'?24:25})).room.match;assert.ok(v.role);assert.equal(v.result,undefined);assert.equal(v.deck,undefined);}
 const tv=(await s('tv','state',{partyBankRevision:24})).room.match;assert.equal(tv.role,undefined);assert.equal(tv.result,undefined);
});

