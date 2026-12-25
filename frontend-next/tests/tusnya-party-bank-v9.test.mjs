import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV43} from "../src/games/editorial-ordinary-v43.ts";
import {reviewOrdinaryV39} from "../src/games/editorial-ordinary-v39.ts";
import {reviewPartyV21} from "../src/games/editorial-party-v21.ts";
import {reviewPartyV20} from "../src/games/editorial-party-v20.ts";
import {reviewLatestStock} from "../src/games/editorial-stock-v33.ts";
import {refineOrdinaryV25} from "../src/games/editorial-local-v25.ts";
import {reviewRemainingStock} from "../src/games/editorial-local-remaining-v25.ts";
import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {bank as legacy} from "../../supabase/functions/tusnya-party/bank.ts";
import {bankV9} from "../../supabase/functions/tusnya-party/bank-v9.ts";
import {bankV11} from "../../supabase/functions/tusnya-party/bank-v11.ts";
import {bankV12} from "../../supabase/functions/tusnya-party/bank-v12.ts";
import {bankV13} from "../../supabase/functions/tusnya-party/bank-v13.ts";
import {bankV14} from "../../supabase/functions/tusnya-party/bank-v14.ts";
import {holidayDecks} from "../src/games/holiday-data.ts";
import {flagGroups,syncGroups} from "../src/games/fresh-data.ts";
import {imposterGroups} from "../src/games/trending-data.ts";
import {partyMoodCount} from "../src/games/party-online-model.ts";
import {moodPrompts,moodSpyPlaces} from "../src/games/party-data.ts";
import {applyParty,createParty,legacyPartyBankRevision,games,moods,partyView,readCreate} from "../../supabase/functions/tusnya-party/engine.ts";
const oldMoods=moods.filter(mood=>mood!=="holiday");
const norm=(a)=>new Set(a.map(x=>JSON.stringify(x)));
const uniq=(v)=>[...new Map(v.map(x=>[JSON.stringify(x),x])).values()];
test("old immutable snapshots retain their exact git SHA",()=>{
 const bytes=readFileSync(new URL("../../supabase/functions/tusnya-party/bank.ts",import.meta.url));
 const sha=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
 assert.equal(sha,"40545e94090b30a6572d916557212173ed87ac21");
 const b9=readFileSync(new URL("../../supabase/functions/tusnya-party/bank-v9.ts",import.meta.url));
 assert.equal(createHash("sha1").update("blob "+b9.length+"\0").update(b9).digest("hex"),"ee347d4512e036f9edbf7c0159c38c92c53a40d0");
 const b11=readFileSync(new URL("../../supabase/functions/tusnya-party/bank-v11.ts",import.meta.url));
 assert.equal(createHash("sha1").update("blob "+b11.length+"\0").update(b11).digest("hex"),"9ebce275be5307b7d946a45ac935488a91134e36");
 const b13=readFileSync(new URL("../../supabase/functions/tusnya-party/bank-v13.ts",import.meta.url));
 assert.equal(createHash("sha1").update("blob "+b13.length+"\0").update(b13).digest("hex"),"822d47e7c2df48a499b929d72417f6755069ce07");
 const b12=readFileSync(new URL("../../supabase/functions/tusnya-party/bank-v12.ts",import.meta.url));
 assert.equal(createHash("sha1").update("blob "+b12.length+"\0").update(b12).digest("hex"),"45cb2afc7e4e448dee8cafab45753cee3e6c6e98");
});
test("revision 12 remains unique and free of adult cards in mix",()=>{
 for(const game of games)for(const mood of oldMoods){

  assert.ok(bankV12[game][mood].length>=10);
  assert.equal(norm(bankV12[game][mood]).size,bankV12[game][mood].length);
  if(mood!=="mix")assert.ok(bankV12[game][mood].every(x=>!norm(bankV11[game][mood]).has(JSON.stringify(x))),game+" "+mood+" previous card overlap");
  if(mood==="mix"){
   const adult=norm(bankV12[game].spicy),mix=norm(bankV12[game].mix);
   assert.ok([...mix].every(x=>!adult.has(x)),game+" mix must omit spicy");
  }
 }
});
const actors=["host","guest1","guest2"];
function ready(room){for(const [i,actor]of actors.entries())if(i>0){room=applyParty(room,actor,{action:"join",name:"G"+i,acceptedSpicy:true},0);room=applyParty(room,actor,{action:"ready",ready:true},0);}return room;}
function expectCard(room,pool,index){
 const c=pool[room.game][room.mood][index],card=room.card;
 if(room.game==="flag"||room.game==="who")assert.equal(card.prompt,c);
 else if(room.game==="sync"){assert.equal(card.prompt,c.prompt);assert.deepEqual(card.choices,c.choices);}
 else if(room.game==="spy")assert.equal(card.secret,c[0]);
 else assert.deepEqual(new Set([card.secret,card.otherSecret]),new Set(c));
}
function checkPrivate(room){
 for(const actor of actors){
  const view=partyView(room,actor,"ABC234",1,100);
  assert.equal(view.bankRevision,undefined);assert.equal(view.deck,undefined);assert.equal(view.votes,undefined);assert.equal(view.result,undefined);
  if(room.game==="spy"){
   assert.equal(view.role.kind,view.me===room.card.roleSeat?"spy":"civilian");
   if(view.me===room.card.roleSeat){assert.equal(view.role.word,undefined);assert.equal(view.role.detail,undefined);}
  }else if(room.game==="imposter")assert.deepEqual(view.role,{kind:"word",word:view.me===room.card.roleSeat?room.card.otherSecret:room.card.secret});
 }
}
function nextRound(room){
 if(room.phase==="discuss")room=applyParty(room,"host",{action:"reveal"},1,()=>.23);
 for(const actor of actors)room=applyParty(room,actor,{action:"vote",round:room.round,choice:-1},2,()=>.23);
 room=applyParty(room,"host",{action:"reveal"},3,()=>.23);
 return applyParty(room,"host",{action:"next"},4,()=>.23);
}
test("every legacy lobby and in-progress room uses its old indices and preserves current card",()=>{
 for(const game of games)for(const mood of oldMoods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  delete room.bankRevision;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);
  expectCard(room,legacy,0);checkPrivate(room);
  const oldCard=structuredClone(room.card);const persisted=JSON.parse(JSON.stringify(room));
  assert.deepEqual(persisted.card,oldCard);expectCard(persisted,legacy,0);
  const next=nextRound(persisted);expectCard(next,legacy,5);checkPrivate(next);
  assert.equal(next.bankRevision,undefined);
 }
});
test("revision 9 lobbies and persisted active rooms retain their old adult and clean card indices",()=>{
 for(const game of games)for(const mood of oldMoods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  room.bankRevision=9;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);
  expectCard(room,bankV9,0);checkPrivate(room);
  const next=nextRound(JSON.parse(JSON.stringify(room)));
  assert.equal(next.bankRevision,9);expectCard(next,bankV9,5);checkPrivate(next);
 }
});
test("revision 11 lobbies and active rooms retain their old card indices",()=>{
 for(const game of games)for(const mood of oldMoods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  room.bankRevision=11;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);expectCard(room,bankV11,0);checkPrivate(room);
  const next=nextRound(JSON.parse(JSON.stringify(room)));assert.equal(next.bankRevision,11);expectCard(next,bankV11,5);checkPrivate(next);
 }
});

test("new rooms pin editorial revision and all six moods select new unique deck indices",()=>{
 for(const game of games)for(const mood of moods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  assert.equal(room.bankRevision,legacyPartyBankRevision);assert.equal(new Set(room.deck).size,room.total);
  room=applyParty(room,"host",{action:"start"},0,()=>.23);expectCard(room,bankV14,room.deck[0]);checkPrivate(room);
  const next=nextRound(room);assert.equal(next.bankRevision,14);expectCard(next,bankV14,next.deck[1]);checkPrivate(next);
 }
});
test("revision 12 stored lobbies and active rooms still use revision-12 indices",()=>{
 for(const game of games)for(const mood of oldMoods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  room.bankRevision=12;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);expectCard(room,bankV12,0);checkPrivate(room);
  const next=nextRound(JSON.parse(JSON.stringify(room)));assert.equal(next.bankRevision,12);expectCard(next,bankV12,5);checkPrivate(next);
 }
});
test("revision 13 stored lobbies and active rooms still use revision-13 indices",()=>{
 for(const game of games)for(const mood of moods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  room.bankRevision=13;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);expectCard(room,bankV13,0);checkPrivate(room);
  const next=nextRound(JSON.parse(JSON.stringify(room)));assert.equal(next.bankRevision,13);expectCard(next,bankV13,5);checkPrivate(next);
 }
});
test("revision 14 stays frozen; explicit local review overlay mirrors current ordinary decks",()=>{
 for(const game of games)for(const mood of oldMoods){
  const groups={flag:flagGroups,sync:syncGroups,imposter:imposterGroups}[game];
  const want=game==="who"?moodPrompts("who",mood):game==="spy"?moodSpyPlaces(mood):mood==="mix"?["party","memes","smart"].flatMap(m=>reviewRemainingStock(game,groups[m])):reviewRemainingStock(game,groups[mood]);
  const cards=bankV14[game][mood];
  const reviewed=mood==="mix"?["party","memes","smart"].flatMap(m=>reviewRemainingStock(game,refineOrdinaryV25(game,m,bankV14[game][m]))):reviewRemainingStock(game,refineOrdinaryV25(game,mood,cards));
  assert.deepEqual(uniq(reviewOrdinaryV45(game,mood,reviewOrdinaryV43(game,mood,reviewOrdinaryV39(game,mood,reviewPartyV21(game,mood,reviewPartyV20(game,mood,reviewLatestStock(game,mood,reviewed))))))),uniq(game==="who"||game==="spy"?want:reviewOrdinaryV43(game,mood,reviewOrdinaryV39(game,mood,reviewPartyV21(game,mood,reviewPartyV20(game,mood,reviewLatestStock(game,mood,want)))))),game+" "+mood);
  assert.equal(norm(cards).size,cards.length);
  if(mood==="mix"){const adult=norm(bankV14[game].spicy);assert.ok(cards.every(x=>!adult.has(JSON.stringify(x))),game);}
 }
});
test("holiday snapshot mirrors the local party decks and does not add adult cards to mix",()=>{
 for(const game of games){
  const cards=bankV14[game].holiday;
  assert.deepEqual(uniq(refineOrdinaryV25(game,"holiday",cards)),uniq(holidayDecks[game]),game);
  assert.ok(cards.length>=10,game);
  assert.equal(norm(cards).size,cards.length);
  assert.deepEqual(bankV14[game].mix,uniq(["party","memes","smart"].flatMap(mood=>bankV14[game][mood])));
  const ad=norm(bankV14[game].spicy);assert.ok(cards.every(x=>!ad.has(JSON.stringify(x))),game);
 }
});
test("invalid legacy holiday rooms fail closed instead of reinterpreting indices",()=>{
 const room=ready(createParty("host",readCreate({game:"flag",mood:"holiday",total:3}),()=>.23));
 for(const rev of [undefined,9,11,12]){const bad={...room,bankRevision:rev};assert.throws(()=>applyParty(bad,"host",{action:"start"},0),e=>e.code==="BANK_VERSION");}
});
test("unknown future version cannot be silently reinterpreted",()=>{
 let room=ready(createParty("host",readCreate({game:"flag",total:3,name:"Host"}),()=>.2));
 room.bankRevision=123;
 assert.throws(()=>applyParty(room,"host",{action:"start"},0),e=>e.code==="BANK_VERSION");
});

test("all current safe contexts are disjoint from adult, and clean Mix is not holiday",()=>{
 for(const game of games){
  const adult=norm(bankV14[game].spicy),holiday=norm(bankV14[game].holiday);
  for(const mood of ["party","memes","smart","holiday","mix"])assert.ok(bankV14[game][mood].every(x=>!adult.has(JSON.stringify(x))),game+" "+mood);
  assert.ok(bankV14[game].mix.every(x=>!holiday.has(JSON.stringify(x))),game);
  const strict=["party","memes","smart","spicy","holiday"];
  for(let i=0;i<strict.length;i++)for(let j=i+1;j<strict.length;j++){const used=norm(bankV14[game][strict[i]]);assert.ok(bankV14[game][strict[j]].every(x=>!used.has(JSON.stringify(x))),game+" "+strict[i]+"/"+strict[j]);}
  assert.throws(()=>readCreate({game,mood:"spicy",total:3}),e=>e.code==="SPICY_CONSENT");
  const room=createParty("host",readCreate({game,mood:"spicy",acceptedSpicy:true,total:3,name:"Host"}),()=>.23);
  assert.throws(()=>applyParty(room,"guest",{action:"join",name:"Guest"},0),e=>e.code==="SPICY_CONSENT");
 }
});

test("online card counts in the setup menu match current bank counts exactly",()=>{
 for(const game of games)for(const mood of moods)assert.equal(partyMoodCount(game,mood),bankV14[game][mood].length,game+" "+mood);
});
