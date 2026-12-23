import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {bank as legacy} from "../../supabase/functions/tusnya-party/bank.ts";
import {bankV9} from "../../supabase/functions/tusnya-party/bank-v9.ts";
import {bankV11} from "../../supabase/functions/tusnya-party/bank-v11.ts";
import {bankV12} from "../../supabase/functions/tusnya-party/bank-v12.ts";
import {applyParty,createParty,currentPartyBankRevision,games,moods,partyView,readCreate} from "../../supabase/functions/tusnya-party/engine.ts";
import {flagGroups,syncGroups} from "../src/games/fresh-data.ts";
import {imposterGroups} from "../src/games/trending-data.ts";
import {moodPrompts,moodSpyPlaces} from "../src/games/party-data.ts";
const moodsNoAdult=["party","memes","smart"];
const norm=(a)=>new Set(a.map(x=>JSON.stringify(x)));
const uniq=(v)=>[...new Map(v.map(x=>[JSON.stringify(x),x])).values()];
const local=(game,mood)=>{
 if(game==="who")return moodPrompts("who",mood);
 if(game==="spy")return moodSpyPlaces(mood);
 const groups={flag:flagGroups,sync:syncGroups,imposter:imposterGroups}[game];
 return mood==="mix"?moodsNoAdult.flatMap(k=>groups[k]):groups[mood];
};
test("old immutable snapshots retain their exact git SHA",()=>{
 const bytes=readFileSync(new URL("../../supabase/functions/tusnya-party/bank.ts",import.meta.url));
 const sha=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
 assert.equal(sha,"40545e94090b30a6572d916557212173ed87ac21");
 const b9=readFileSync(new URL("../../supabase/functions/tusnya-party/bank-v9.ts",import.meta.url));
 assert.equal(createHash("sha1").update("blob "+b9.length+"\0").update(b9).digest("hex"),"ee347d4512e036f9edbf7c0159c38c92c53a40d0");
 const b11=readFileSync(new URL("../../supabase/functions/tusnya-party/bank-v11.ts",import.meta.url));
 assert.equal(createHash("sha1").update("blob "+b11.length+"\0").update(b11).digest("hex"),"9ebce275be5307b7d946a45ac935488a91134e36");
});
test("revision 12 mirrors the rewritten local decks without duplicate cards or adult content in mix",()=>{
 for(const game of games)for(const mood of moods){
  assert.deepEqual(bankV12[game][mood],uniq(local(game,mood)),game+" "+mood);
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
 for(const game of games)for(const mood of moods){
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
 for(const game of games)for(const mood of moods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  room.bankRevision=9;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);
  expectCard(room,bankV9,0);checkPrivate(room);
  const next=nextRound(JSON.parse(JSON.stringify(room)));
  assert.equal(next.bankRevision,9);expectCard(next,bankV9,5);checkPrivate(next);
 }
});
test("revision 11 lobbies and active rooms retain their old card indices",()=>{
 for(const game of games)for(const mood of moods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  room.bankRevision=11;room.deck=[0,5,9];
  room=applyParty(room,"host",{action:"start"},0,()=>.23);expectCard(room,bankV11,0);checkPrivate(room);
  const next=nextRound(JSON.parse(JSON.stringify(room)));assert.equal(next.bankRevision,11);expectCard(next,bankV11,5);checkPrivate(next);
 }
});

test("new rooms pin editorial revision and all five modes select new unique deck indices",()=>{
 for(const game of games)for(const mood of moods){
  let room=ready(createParty("host",readCreate({game,mood,acceptedSpicy:true,total:3,name:"Host"}),()=>.23));
  assert.equal(room.bankRevision,currentPartyBankRevision);assert.equal(new Set(room.deck).size,room.total);
  room=applyParty(room,"host",{action:"start"},0,()=>.23);expectCard(room,bankV12,room.deck[0]);checkPrivate(room);
  const next=nextRound(room);assert.equal(next.bankRevision,12);expectCard(next,bankV12,next.deck[1]);checkPrivate(next);
 }
});
test("unknown future version cannot be silently reinterpreted",()=>{
 let room=ready(createParty("host",readCreate({game:"flag",total:3,name:"Host"}),()=>.2));
 room.bankRevision=123;
 assert.throws(()=>applyParty(room,"host",{action:"start"},0),e=>e.code==="BANK_VERSION");
});
