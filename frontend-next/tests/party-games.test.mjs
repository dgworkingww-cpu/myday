import test from "node:test";
import assert from "node:assert/strict";
import {spyPlaces,charadePrompts,whoPrompts,normalizePlayers,shuffleParty,spyDeal,voteLeaders} from "../src/games/party-data.ts";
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
   const matching=spyPlaces.find(p=>p[0]===deal.place);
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
