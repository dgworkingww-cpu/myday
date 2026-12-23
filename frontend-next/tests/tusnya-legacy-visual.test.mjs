import test from "node:test";
import assert from "node:assert/strict";
import { BANK } from "../src/games/bank.ts";
import { editorial } from "../../supabase/functions/myday-svoyak/bank/editorial.ts";
import { legacyVisualPhoto, legacyPromptPhoto, tusnyaCluePrompt } from "../src/games/legacy-visual.ts";

test("all historical BANK pictures map to unique image paths in original order",()=>{
 const visual=BANK.flatMap(c=>c.clues).filter(q=>q.visual);
 assert.equal(visual.length,15);
 visual.forEach(({visual},i)=>assert.equal(legacyVisualPhoto(visual),`hybrid/legacy20-local-${String(i+1).padStart(2,"0")}.webp`));
});
test("all eight historical editorial prefixes map to the appropriate hybrid without prompt emoji",()=>{
 const expected=["01","legacy20-01","legacy20-03","02","03","legacy20-02","04","05"];
 const prefixed=editorial["Шлакоблокунь"].filter(([p])=>/^\p{Extended_Pictographic}/u.test(p));
 assert.equal(prefixed.length,expected.length);
 for(const [[prompt],i] of prefixed.map((q,i)=>[q,i])){
  const path="hybrid/"+expected[i]+".webp";
  const prefix=prompt.match(/^((?:\p{Extended_Pictographic}\uFE0F?\s*){2,})\s*(.+)$/u);
  assert.equal(legacyVisualPhoto(prefix[1]),path);
  assert.equal(legacyVisualPhoto(prefix[1].replace(/[\s\uFE0F]/gu,"")),path);
  assert.equal(legacyPromptPhoto(prompt),path);
  assert.equal(tusnyaCluePrompt(prompt),prefix[2].trim());
 }
});
test("unknown visuals do not produce paths or strip unrelated textual prompts",()=>{
 assert.equal(legacyVisualPhoto("☀️ 🌛"),undefined);
 assert.equal(legacyVisualPhoto("../../secret"),undefined);
 assert.equal(legacyPromptPhoto("🌙 🏠 Ночь."),undefined);
 assert.equal(tusnyaCluePrompt("🌙 🏠 Ночь."),"🌙 🏠 Ночь.");
 assert.equal(tusnyaCluePrompt("Какое это кино?"),"Какое это кино?");
});
