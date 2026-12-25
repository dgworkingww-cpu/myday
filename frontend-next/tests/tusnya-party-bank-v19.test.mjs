import {beforeParty27Imposter} from "./party27-preimage.mjs";
import {reviewOrdinaryV47K,ordinaryChangesV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {ordinaryChangesV43} from "../src/games/editorial-ordinary-v43.ts";
import {ordinaryChangesV41} from "../src/games/editorial-ordinary-v41.ts";
import {ordinaryChangesV39} from "../src/games/editorial-ordinary-v39.ts";
import {partyChangesV21} from "../src/games/editorial-party-v21.ts";
import {partyChangesV20} from "../src/games/editorial-party-v20.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {bankV18} from '../../supabase/functions/tusnya-party/bank-v18.ts';
import {bankV19} from '../../supabase/functions/tusnya-party/bank-v19.ts';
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
const current21=(g,m)=>currentV22(g,m).map(card=>[...ordinaryChangesV39,...ordinaryChangesV41].find(x=>x.game===g&&(x.mood===m||m==='mix'&&['party','memes','smart'].includes(x.mood))&&JSON.stringify(x.afterPayload)===JSON.stringify(card))?.beforePayload??card);
const current20=(g,m)=>current21(g,m).map(card=>partyChangesV21.find(r=>r.game===g&&(r.mood===m||m==='mix'&&['party','memes','smart'].includes(r.mood))&&key(r.after)===key(card))?.before??card);
const actual=(g,m)=>current20(g,m).map(card=>partyChangesV20.find(r=>r.game===g&&(r.mood===m||m==='mix'&&['party','memes','smart'].includes(r.mood))&&key(r.after)===key(card))?.before??card);
const reviewed=[{"game": "who", "mood": "party", "before": "Кто займёт лучшее место, пока все разуваются?", "after": "Кто на общем фото попросит переснять, пока остальные выглядят как заложники?", "index": 37}, {"game": "who", "mood": "smart", "before": "Кто объяснит сложное, а потом споткнётся на простом?", "after": "Кто соберёт компьютер с нуля, а потом забудет вставить вилку в розетку?", "index": 10}, {"game": "spy", "mood": "smart", "before": ["Лаборатория безумного учёного", "Учёный", "Лаборант", "Подопытный", "Уборщик", "Стажёр", "Наблюдатель"], "after": ["Мастерская ремонта роботов", "Инженер", "Механик", "Программист", "Приёмщик", "Клиент", "Тестировщик"], "index": 8}, {"game": "spy", "mood": "holiday", "before": ["ТЦ в новогоднюю ночь", "Охранник", "Уборщик", "Продавец", "Покупатель", "Курьер", "Администратор"], "after": ["Магазин подарков 31 декабря", "Продавец", "Кассир", "Покупатель", "Охранник", "Упаковщик", "Управляющий"], "index": 10}, {"game": "flag", "mood": "spicy", "before": "Рассказывает общим друзьям про нюансы вашей интимной жизни без спроса.", "after": "После секса устраивает обсуждение, что получилось, как будто это разбор матча.", "index": 3}, {"game": "sync", "mood": "holiday", "before": {"prompt": "На корпоративе можно заказать один хит из 2016-го. Что выбираем?", "choices": ["Тот, который пели все", "Тот, который стыдно любить", "Тот, под который танцевали"]}, "after": {"prompt": "Что закончится первым за новогодним столом?", "choices": ["Мандарины", "Шутки про прошлый год", "Терпение хозяина"]}, "index": 11}];
test('V19 exact six independent gate-approved ordinary changes; immutable V18',()=>{
 assert.equal(createHash('sha256').update(readFileSync(new URL('../../supabase/functions/tusnya-party/bank-v18.ts',import.meta.url))).digest('hex'),'daf369ef21cbccb697a46d440a3a51e29bc80f75ec88a474a0aaa39e7648641e');
 let total=0,edited=0;
 for(const g of games){const seen=new Set();for(const m of moods){const cards=bankV19[g][m];assert.equal(cards.length,bankV18[g][m].length);assert.equal(partyMoodCount(g,m),cards.length);if(m==='mix'){assert.deepEqual(cards,['party','memes','smart'].flatMap(x=>bankV19[g][x]));continue;}for(const [i,c] of cards.entries()){assert.ok(!seen.has(key(c)),g+' '+m);seen.add(key(c));if(key(c)!==key(bankV18[g][m][i]))edited++;total++;}}}
 assert.equal(edited,6);assert.equal(total,446);
 assert.deepEqual(bankV19.who.memes[6],bankV18.who.memes[6]);
 assert.deepEqual(bankV19.imposter.memes[6],bankV18.imposter.memes[6]);
 for(const row of reviewed){assert.deepEqual(bankV18[row.game][row.mood][row.index],row.before);assert.deepEqual(bankV19[row.game][row.mood][row.index],row.after);}
});
test('all 30 V29 effective local decks + gate-approved V33 overlay equal bank19 (idempotent)',()=>{
 for(const g of games)for(const m of moods){const rows=reviewed.filter(x=>x.game===g&&(x.mood===m||m==='mix'&&['party','memes','smart'].includes(x.mood)));const patched=actual(g,m).map(card=>rows.find(x=>key(x.before)===key(card))?.after??card);assert.deepEqual(patched,bankV19[g][m],g+'/'+m);}
});
test('all 30 directly integrated V33 local decks equal versioned bank19',()=>{
 for(const g of games)for(const m of moods)assert.deepEqual(actual(g,m),bankV19[g][m],g+'/'+m);
});
test('500 real production engine sessions V19, stable old V14 seed and actor-specific private role projection',()=>{
 let rounds=0,secret=0;
 for(const game of games)for(let k=1;k<=100;k++){const R=rnd(k*123),mood=moods[k%moods.length],n=3+Math.floor(R()*8),actors=Array.from({length:n},(_,i)=>'private-'+i);let now=1000,r=createParty(actors[0],readCreate({game,mood,total:3+Math.floor(R()*8),max:n,name:'Host',partyBankRevision:19,acceptedSpicy:true,ageConfirmed:true}),R);
 assert.equal(r.bankRevision,19);for(const [i,a] of actors.entries())if(i){r=applyParty(r,a,{action:'join',name:'P'+i,acceptedSpicy:true,ageConfirmed:true,partyBankRevision:19},now,R);r=applyParty(r,a,{action:'ready',ready:true},now,R);}r=applyParty(r,actors[0],{action:'start'},now,R);
 while(true){rounds++;const item=bankV19[game][mood][r.deck[r.round-1]];if(game==='spy'||game==='imposter'){secret++;if(game==='spy')assert.equal(r.card.secret,item[0]);else assert.deepEqual(new Set([r.card.secret,r.card.otherSecret]),new Set(item));for(const [i,a] of actors.entries()){let v=partyView(r,a,'ABC234',0,now);assert.equal(v.deck,undefined);assert.equal(v.votes,undefined);assert.equal(v.result,undefined);assert.ok(!JSON.stringify(v).includes('private-'));if(game==='spy'&&i===r.card.roleSeat){assert.equal(v.role.kind,'spy');assert.equal(v.role.word,undefined);}else assert.equal(v.role.word,game==='imposter'&&i===r.card.roleSeat?r.card.otherSecret:r.card.secret);}r=applyParty(r,actors[0],{action:'reveal'},now,R);}else assert.equal(r.card.prompt,game==='sync'?item.prompt:item);
 for(const [i,a] of actors.entries()){r=applyParty(r,a,{action:'vote',round:r.round,choice:game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0},now,R);assert.equal(partyView(r,a,'ABC234',0,now).ownVote,game==='who'||game==='spy'||game==='imposter'?(i+1)%n:0);assert.equal(partyView(r,a,'ABC234',0,now).result,undefined);}
 r=applyParty(r,actors[0],{action:'reveal'},now,R);assert.equal(r.phase,'reveal');assert.ok(partyView(r,actors[0],'ABC234',0,now).result);if(r.round===r.total)break;r=applyParty(JSON.parse(JSON.stringify(r)),actors[0],{action:'next'},now,R);}
 assert.equal(r.bankRevision,19);}
 for(const game of games){const options=readCreate({game,mood:'holiday',max:3,total:3});const old=createParty('h',options,()=>.23);assert.equal(old.bankRevision,14);assert.deepEqual(old.deck,createParty('h',{...options,bankRevision:14},()=>.23).deck);}
 console.log('Party19 500/500',JSON.stringify({rounds,secret}));assert.ok(rounds>=1500&&secret);
});
const code='ABC234',actors=['h','a','b'];function harness(make){let row,now=1000,failCas=false;const store={async health(){return true},async admit(){return true},async create(c,state){row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};return structuredClone(row)},async read(c){return c===code&&row?structuredClone(row):null},async cas(c,rev,state){if(failCas||rev!==row.rev)return null;row={...row,state:structuredClone(state),rev:row.rev+1};return structuredClone(row)}};const handler=make({store,now:()=>now,code:()=>code,authenticate:async raw=>raw,random:()=>.999999});const send=async(a,action,extra={})=>{const response=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({initData:a,action,code,partyBankRevision:19,...extra})}));return {status:response.status,...await response.json()};};return{send,row:()=>structuredClone(row),race:x=>failCas=x};}
test('Standalone HTTP: old client creates pinned14, clean19 interoperates, strict adult age+consent and safe revoke/downgrade',async()=>{
 const m=harness(createPartyHandler),s=m.send;let q=await s('h','create',{game:'flag',mood:'party',partyBankRevision:undefined});assert.equal(m.row().state.bankRevision,14);assert.equal(q.room.bankRevision,undefined);
 q=await s('h','create',{game:'flag',mood:'party'});assert.equal(q.room.bankRevision,19);assert.equal((await s('a','join',{game:'flag',name:'Alice',partyBankRevision:undefined})).status,200);assert.equal((await s('a','state',{game:'flag',partyBankRevision:undefined})).status,200);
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
 q=await s('h','state');q=await s('h','tvPair',{rev:q.room.rev});const token=q.tvPair.token;q=await s('h','launch',{mood:'spicy',total:3,rev:q.room.rev,matchProtocol:2});assert.equal(q.status,200);assert.equal(m.row().state.active.party.bankRevision,19);assert.equal(q.room.match.bankRevision,19);assert.equal(q.room.match.result,undefined);
 const tv=await s('tv','state');assert.equal(tv.room.adultHidden,true);assert.equal(tv.room.match,undefined);const anon=await s(undefined,'tvState',{token});assert.equal(anon.room.match,undefined);assert.equal((await s('a','state',{adultProtocol:undefined})).room.match,undefined);
 q=await s('b','adultConsent',{accepted:false});assert.equal(q.room.phase,'lobby');assert.equal(m.row().state.active,undefined);
 q=await select('flag');q=await s('h','launch',{mood:'party',total:3,rev:q.room.rev,matchProtocol:2,partyBankRevision:undefined});assert.equal(q.status,200);assert.equal(m.row().state.active.party.bankRevision,14);assert.equal(q.room.match.bankRevision,undefined);
});

test('Strict V18/V19 clients interoperate with pinned adult rooms; unknown revision rejected, and V18 state not reindexed',async()=>{
 const m=harness(createPartyHandler),s=m.send;
 for(const revision of [18,19]) {
  const other=revision===18?19:18;
  let q=await s('h','create',{game:'flag',mood:'spicy',total:3,max:3,partyBankRevision:revision,acceptedSpicy:true,ageConfirmed:true});
  assert.equal(q.status,200);assert.equal(q.room.bankRevision,revision);
  for(const a of ['a','b']){assert.equal((await s(a,'join',{game:'flag',partyBankRevision:other,acceptedSpicy:true})).status,403);assert.equal((await s(a,'join',{game:'flag',partyBankRevision:other,acceptedSpicy:true,ageConfirmed:true})).status,200);await s(a,'ready',{game:'flag',ready:true,partyBankRevision:other});}
  q=await s('h','state',{game:'flag',partyBankRevision:other});q=await s('h','start',{game:'flag',rev:q.room.rev,partyBankRevision:other});assert.equal(q.status,200);
  const old=revision===18?bankV18:bankV19;assert.equal(q.room.prompt,old.flag.spicy[m.row().state.deck[0]]);
  assert.equal((await s('a','state',{game:'flag',partyBankRevision:999})).status,409);
  assert.equal((await s('a','adultRevoke',{game:'flag',partyBankRevision:other})).room.phase,'closed');
 }
 assert.equal((await s('h','create',{game:'flag',partyBankRevision:999})).status,409);
});
