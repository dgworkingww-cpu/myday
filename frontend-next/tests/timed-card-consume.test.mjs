import test from "node:test";
import assert from "node:assert/strict";
import {consumeExposedCard} from "../src/games/timed-card-consume.ts";
test("manual and expired turn consume the exposed card exactly once",()=>{
 assert.equal(consumeExposedCard(0,0,20),1);
 assert.equal(consumeExposedCard(1,0,20),1);
 assert.equal(consumeExposedCard(3,3,20),4);
 assert.equal(consumeExposedCard(4,3,20),4);
});
test("no card is consumed if none was committed and last shown does not overrun",()=>{
 assert.equal(consumeExposedCard(3,null,20),3);
 assert.equal(consumeExposedCard(3,-1,20),3);
 assert.equal(consumeExposedCard(4,5,5),4);
 assert.equal(consumeExposedCard(4,4,5),5);
 assert.equal(consumeExposedCard(5,4,5),5);
});
test("varying interleavings of answer and finish never consume unseen cards",()=>{
 for(let total=1;total<=100;total++)for(let i=0;i<total;i++){
  const consumed=consumeExposedCard(i,i,total);
  assert.equal(consumed,i+1);
  assert.equal(consumeExposedCard(consumed,i,total),i+1);
  assert.equal(consumeExposedCard(consumed,null,total),i+1);
 }
});
