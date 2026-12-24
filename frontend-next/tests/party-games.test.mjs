import test from "node:test";
import assert from "node:assert/strict";
import {spyPlaces,charadePrompts,whoPrompts,normalizePlayers,shuffleParty,spyDeal,voteLeaders,moodSpyPlaces} from "../src/games/party-data.ts";
test("party decks contain distinct, compact original prompts and locations",()=>{
 for(const a of [charadePrompts,whoPrompts]){
  assert.ok(a.length>=50);assert.equal(new Set(a).size,a.length);
  assert.ok(a.every(x=>x.length<=80&&x.trim()===x));
  const b=shuffleParty(a);assert.deepEqual([...b].sort(),[...a].sort());
 }
 assert.equal(new Set(spyPlaces.map(x=>x[0])).size,spyPlaces.length);
});
test("setup validates 3–10 unique nonempty player names",()=>{
 assert.equal(normalizePlayers(["A","a","B"]),undefined);
 assert.equal(normalizePlayers(["A","   ","B"]),undefined);
 assert.equal(normalizePlayers(["A","B"]),undefined);
 assert.deepEqual(normalizePlayers([" A ","B","C"]),["A","B","C"]);
});
test("spy game has one secret role, no consecutive location and stable valid roles across sizes",()=>{
 for(let n=3;n<=10;n++){
  let previous;
  let locations=new Set();
  for(let i=0;i<60;i++){
   const deal=spyDeal(Array.from({length:n},(_,i)=>String(i)),previous);
   assert.notEqual(deal.place,previous);
   assert.equal(deal.roles.length,n);
   assert.equal(deal.roles.filter(x=>x==="Шпион").length,1);
   assert.equal(deal.roles[deal.spy],"Шпион");
   const matching=moodSpyPlaces('party').find(p=>p[0]===deal.place);assert.ok(matching,'dealt location is in effective party deck');
   assert.ok(deal.roles.every(r=>r==="Шпион"||matching.includes(r)));
   locations.add(deal.place);previous=deal.place;
  }
  assert.ok(locations.size>10);
 }
});
test("tally supports skip, ties, majority and empty ballots",()=>{
 assert.deepEqual(voteLeaders([0,2,2,-1],3),{scores:[1,0,2],winners:[2]});
 assert.deepEqual(voteLeaders([0,2,1,-1],3),{scores:[1,1,1],winners:[0,1,2]});
 assert.deepEqual(voteLeaders([-1,-1],3),{scores:[0,0,0],winners:[]});
 assert.deepEqual(voteLeaders([6,0.5,-1],3),{scores:[0,0,0],winners:[]});
});

test("five additional party games have unique bounded decks and taboo sets",async()=>{
 const {truthPrompts,darePrompts,fivePrompts,aliasPrompts,neverPrompts}=await import("../src/games/party-data.ts");
 for(const deck of [truthPrompts,darePrompts,fivePrompts,neverPrompts]){
  assert.ok(deck.length>=30);assert.equal(new Set(deck).size,deck.length);assert.ok(deck.every(x=>x.length<=100&&x.trim()===x));
 }
 assert.ok(aliasPrompts.length>=30);
 assert.equal(new Set(aliasPrompts.map(x=>x.word)).size,aliasPrompts.length);
 for(const x of aliasPrompts){assert.equal(x.forbidden.length,3);assert.equal(new Set(x.forbidden).size,3);assert.ok(x.forbidden.every(y=>y.toLowerCase()!==x.word.toLowerCase()));}
});
test("two truths keeps input valid and scores only committed guesses",async()=>{
 const {validStatements,scoreLie}=await import("../src/games/party-data.ts");
 assert.equal(validStatements(["A","B","C"],1),true);
 assert.equal(validStatements(["A","a ","C"],1),false);
 assert.equal(validStatements(["","B","C"],1),false);
 assert.equal(validStatements(["A","B","C"],-1),false);
 assert.deepEqual(scoreLie([0,-1,1,2,-1],1,1),[0,2,1,0,0]);
 assert.deepEqual(scoreLie([2,0,-1],2,2),[1,0,1]);
 assert.deepEqual(scoreLie([-1,-1,-1],0,0),[0,0,0]);
});

test("all modes have at least ten unique cards per game, and adult is only explicit",async()=>{
 const {moodPrompts,moodSpyPlaces}=await import("../src/games/party-data.ts");
 const textKinds=["charades","who","truth","dare","five","never","lie"];
 for(const kind of textKinds){
  for(const mood of ["party","memes","smart","spicy","mix"]){
   const deck=moodPrompts(kind,mood);assert.ok(deck.length>=10,`${kind} ${mood}`);assert.equal(new Set(deck).size,deck.length);assert.ok(deck.every(x=>typeof x==="string"&&x.trim()===x&&x.length<=100),`${kind} ${mood}`);
  }
  assert.equal(moodPrompts(kind).some(x=>moodPrompts(kind,"spicy").includes(x)),false);
  assert.equal(moodPrompts(kind,"mix").some(x=>moodPrompts(kind,"spicy").includes(x)),false);
 }
 for(const mood of ["party","memes","smart","spicy","mix"]){
  const alias=moodPrompts("alias",mood);assert.ok(alias.length>=10);assert.equal(new Set(alias.map(a=>a.word)).size,alias.length);assert.ok(alias.every(a=>a.forbidden.length===3&&new Set(a.forbidden).size===3));
  const places=moodSpyPlaces(mood);assert.ok(places.length>=10);assert.equal(new Set(places.map(p=>p[0])).size,places.length);
  const a=spyDeal(["A","B","C"],undefined,()=>0,mood);assert.equal(a.place,places[0][0]);assert.equal(a.roles.filter(x=>x==="Шпион").length,1);
 }
 const adult=new Set(moodSpyPlaces("spicy").map(p=>p[0]));
 assert.ok(moodSpyPlaces("mix").every(p=>!adult.has(p[0])));
});

test("v6 adds fresh prompts to all mood banks and keeps mixed age gate",async()=>{
 const {moodPrompts,moodSpyPlaces}=await import("../src/games/party-data.ts");
 const expected={charades:86,who:66,truth:46,dare:46,five:46,alias:56,never:46,lie:46};
 for(const [kind,count] of Object.entries(expected)){
  assert.equal(moodPrompts(kind,"party").length,count);
  assert.equal(moodPrompts(kind,"smart").length,13);
  assert.equal(moodPrompts(kind,"spicy").length,13);
  assert.equal(moodPrompts(kind,"mix").length,count+moodPrompts(kind,"memes").length+13);
 }
 assert.equal(moodSpyPlaces("party").length,28);
 assert.equal(moodSpyPlaces("smart").length,12);
 assert.equal(moodSpyPlaces("spicy").length,12);
 assert.equal(moodSpyPlaces("memes").length,14);
 assert.equal(moodSpyPlaces("mix").length,28+14+12);
});
