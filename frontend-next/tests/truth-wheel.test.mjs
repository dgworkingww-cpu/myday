import test from "node:test";
import assert from "node:assert/strict";
import {wheelPick,wheelSectors,WHEEL_DURATION,WHEEL_SETTLE} from "../src/games/truth-wheel.ts";

test("truth wheel lands at center of the chosen sector, equally split if both decks remain",()=>{
 const sectors=wheelSectors(true,true);
 assert.deepEqual(sectors,["truth","dare","truth","dare"]);
 let balance={truth:0,dare:0};
 for(let i=0;i<1000;i++){
  const choice=wheelPick(sectors,(i+.5)/1000);
  balance[choice.kind]++;
  assert.equal((360-choice.rotation%360)%360,choice.index*90+45);
  assert.equal(sectors[choice.index],choice.kind);
 }
 assert.deepEqual(balance,{truth:500,dare:500});
 assert(WHEEL_DURATION+WHEEL_SETTLE<1700);
});

test("truth wheel never draws from an exhausted deck",()=>{
 for(const rand of [0,.24,.25,.5,.75,.99,1,-1,NaN]){
  assert.equal(wheelPick(wheelSectors(true,false),rand).kind,"truth");
  assert.equal(wheelPick(wheelSectors(false,true),rand).kind,"dare");
  assert.equal(wheelPick(wheelSectors(false,false),rand),null);
 }
});
