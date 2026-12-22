import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arenaDeck } from "../../supabase/functions/myday-svoyak/arena.ts";
import { fusionQuestions } from "../../supabase/functions/myday-svoyak/bank/hybrids.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";

test("the illustrated word-fusion category presents one complete, original image per puzzle across all five tiers",()=>{
 assert.equal(fusionQuestions.length,15);
 assert.equal(new Set(fusionQuestions.map(({q})=>q.photo)).size,15);
 assert.deepEqual([...new Set(fusionQuestions.map(x=>x.tier))].sort(),[1,2,3,4,5]);
 for(const {q} of fusionQuestions){
  const image=readFileSync(new URL("../public/svoyak/"+q.photo,import.meta.url));
  assert.equal(image.subarray(0,4).toString("ascii"),"RIFF");
  assert.equal(image.subarray(8,12).toString("ascii"),"WEBP");
  assert.ok(image.length<80000);
  assert.ok(q.alt);
  assert.ok(!q.visual);
  assert.equal(new Set(q.choices.map(x=>x.toLowerCase())).size,4);
 }
 const rules={...parseArenaRules(null),artwork:true};
 const sampled=new Set();
 for(const seed of Array.from({length:64},(_,i)=>i)){
  const {name,cells}=arenaDeck(seed,0,rules).rounds[0];
  assert.equal(name,"Шлакоблокунь");
  assert.equal(cells.length,5);
  for(const q of cells){assert.match(q.photo,/^hybrid\/\d\d\.webp$/);sampled.add(q.photo);}
 }
 assert.equal(sampled.size,15);
});

test("old seeded rooms remain stable and new pictures do not reveal the answer early",()=>{
 const old=parseArenaRules(null),seed=777;
 const kept=arenaDeck(seed,0,old);
 assert.ok(kept.rounds[0].cells.every(q=>!q.photo));
 const rules={...old,artwork:true};
 const deck=arenaDeck(seed,0,rules);
 assert.equal(deck.rounds[0].name,"Шлакоблокунь");
 let room=create("100","Host",2,-1,rules,seed);
 room=apply(room,"200",{type:"join",name:"Guest"},deck,1000).room;
 room=apply(room,"100",{type:"start"},deck,1000).room;
 room=apply(room,"100",{type:"pick",cell:0,round:0},deck,1000).room;
 const visible=view(room,deck,"200","ABC234",2,1000).question;
 assert.match(visible.photo,/^hybrid\//);
 assert.equal(visible.choices.length,4);
 assert.equal(visible.reference,undefined);
 assert.equal(visible.correct,undefined);
 assert.equal(visible.explanation,undefined);
 assert.deepEqual(arenaDeck(seed,0,old),kept);
});
