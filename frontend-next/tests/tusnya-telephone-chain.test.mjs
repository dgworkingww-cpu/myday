import test from "node:test";
import assert from "node:assert/strict";
import {appendTelephone,inputFor,constrainPoint} from "../src/games/telephone-chain.ts";
test("strict alternation, no empty steps, limited seats",()=>{
 let c=[{kind:"text",text:"Первый текст"}];
 assert.equal(appendTelephone(c,{kind:"text",text:"не тот шаг"},3),c);
 assert.equal(appendTelephone(c,{kind:"draw",strokes:[]},3),c);
 c=appendTelephone(c,{kind:"draw",strokes:[[{x:1000,y:-4}]]},3);
 assert.deepEqual(c[1].strokes,[[{x:300,y:0}]]);
 assert.equal(appendTelephone(c,{kind:"text",text:" "},3),c);
 c=appendTelephone(c,{kind:"text",text:" Догадка "},3);
 assert.equal(c[2].text,"Догадка");
 c=appendTelephone(c,{kind:"pass",expected:"draw"},3);
 assert.equal(c.length,4);
 assert.equal(appendTelephone(c,{kind:"text",text:"лишнее"},3),c);
});
test("pass stays honest and expected role is preserved",()=>{
 let c=[{kind:"text",text:"Пусть будет рисунок"}];
 assert.equal(appendTelephone(c,{kind:"pass",expected:"text"},4),c);
 c=appendTelephone(c,{kind:"pass",expected:"draw"},4);
 assert.equal(c[1].kind,"pass");
 assert.equal(inputFor(c.length-1),"text");
 assert.deepEqual(constrainPoint(-90,900),{x:0,y:220});
});
