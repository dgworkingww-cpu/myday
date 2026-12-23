import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arenaDeck,partyNarrationPrompts,studioBankCount,studioCounts } from "../../supabase/functions/myday-svoyak/arena.ts";
import { studioMemes,secondHits,moreHits } from "../../supabase/functions/myday-svoyak/bank/late-december.ts";
import { chartExtras } from "../../supabase/functions/myday-svoyak/bank/current-chart-extra.ts";
import { studioPhotos } from "../../supabase/functions/myday-svoyak/bank/studio-photos.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";

test("the party studio adds evidenced short clues without resorting to an old bank",()=>{
 assert.equal(studioBankCount,470);
 assert.deepEqual(studioCounts,{tracks:75,video:50,photo:50,text:295});
 const options={...parseArenaRules(null),catalog:7,variety:true,artwork:true};
 const leads=new Set();
 const corpus=new Set(partyNarrationPrompts());
 for(let seed=0;seed<80;seed++){
  const decks=[0,1,2].map(n=>arenaDeck(seed*127,n,options));
  const names=decks[0].rounds.map(r=>r.name);
  leads.add(names.find(t=>t.includes("Хиты")||t.includes("чартов")||Object.hasOwn(moreHits,t)||Object.hasOwn(chartExtras,t)));
  const all=decks.flatMap(d=>d.rounds.flatMap(r=>r.cells));
  assert.equal(new Set(all.map(q=>q.djUrl??q.prompt)).size,75);
  assert.ok(all.every(q=>corpus.has(q.prompt)&&q.media?.kind!=="audio"));
 }
 assert.equal(leads.size,10);
 assert.equal(Object.values(chartExtras).flat().length,25);
 for(const x of Object.values(studioMemes).flat())assert.ok(x[0].length<=70&&x[5]?.startsWith("https://"));
 assert.equal(Object.values(moreHits).flat().length,15);
 for(const {q} of secondHits)assert.match(q.djUrl,/^https:\/\/zvuk\.com\/track\//);
 for(const {q} of Object.values(studioPhotos).flat()){
  const data=readFileSync(new URL("../public/svoyak/"+q.photo,import.meta.url));
  assert.equal(data.subarray(8,12).toString(),"WEBP");
  assert.match(q.credit,/иллюстрация/i);
 }
});

test("chart import deduplicates titles and requires direct official playable track URLs",async()=>{
 const {importChart}=await import("../../supabase/functions/myday-svoyak/bank/import-chart.ts");
 const {dec23Chart}=await import("../../supabase/functions/myday-svoyak/bank/dec23-chart.ts");
 const added=Object.values(dec23Chart).flat().map(x=>x.q);
 assert.equal(added.length,25);
 const addedUrls=new Set(added.map(q=>q.djUrl));
 const normalizeName=s=>s.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const addedNames=new Set(added.map(q=>normalizeName(q.choices[q.correct])));
 assert.equal(addedUrls.size,25);
 for(const q of added){
  assert.match(q.djUrl,/^https:\/\/zvuk\.com\/track\/\d+$/);
  assert.equal(q.reference,q.djUrl);
  assert.match(q.explanation,/23\.12\.2026/);
 }
 const rows=added.slice(0,5).map(q=>[q.choices[0],"Artist",q.djUrl]);
 assert.throws(()=>importChart([["Invalid",rows.slice(0,4)]],"23.12.2026"));
 assert.throws(()=>importChart([["Invalid",[rows[0],...rows.slice(0,4)]]],"23.12.2026"));
 assert.throws(()=>importChart([["Invalid",rows.map((entry,i)=>i===0?["a","Artist","https://zvuk.com/top100"]:entry)]],"23.12.2026"));
 const observed=new Set();
 const base={...parseArenaRules(null),variety:true,artwork:true};
 for(let seed=0;seed<240;seed++){
  const get=(catalog)=>arenaDeck(seed*127,0,{...base,catalog}).rounds.flatMap(r=>r.cells);
  assert.ok(get(7).every(q=>!addedUrls.has(q.djUrl)&&(!q.djUrl||!addedNames.has(normalizeName(q.choices[q.correct])))));
  const cards=get(8);
  assert.equal(new Set(cards.map(q=>q.djUrl??q.prompt)).size,cards.length);
  for(const q of cards)if(addedUrls.has(q.djUrl))observed.add(q.djUrl);
 }
 assert.equal(observed.size,25);
});

test("fifty fresh party clues fully rotate in new rooms without changing old rooms",async()=>{
 const {partyFresh}=await import("../../supabase/functions/myday-svoyak/bank/party-fresh.ts");
 assert.equal(Object.keys(partyFresh).length,10);
 const prompts=new Set(Object.values(partyFresh).flat().map(c=>c[0]));
 assert.equal(prompts.size,50);
 const voices=new Set(partyNarrationPrompts());
 for(const rows of Object.values(partyFresh)){
  assert.deepEqual(rows.map(row=>row[4]),[1,2,3,4,5]);
  for(const [prompt,choices,correct,answer] of rows){
   assert.ok(prompt.length<=81);
   assert.ok(voices.has(prompt));
   assert.equal(new Set(choices).size,4);
   assert.ok(choices[correct]&&answer);
  }
 }
 const observed=new Set();
 const base={...parseArenaRules(null),variety:true,artwork:true};
 for(let seed=0;seed<160;seed++){
  const get=(catalog)=>arenaDeck(seed*127,0,{...base,catalog}).rounds.flatMap(r=>r.cells);
  assert.ok(get(8).every(q=>!prompts.has(q.prompt)));
  const cards=get(9);
  assert.equal(new Set(cards.map(q=>q.djUrl??q.prompt)).size,cards.length);
  for(const q of cards)if(prompts.has(q.prompt))observed.add(q.prompt);
 }
 assert.equal(observed.size,50);
});

test("fifteen new themes have full sets, unique short cards and real rotation",async()=>{
 const {partyExtra}=await import("../../supabase/functions/myday-svoyak/bank/party-extra-themes.ts");
 const {partyFresh}=await import("../../supabase/functions/myday-svoyak/bank/party-fresh.ts");
 assert.equal(Object.keys(partyExtra).length,15);
 assert.ok(Object.keys(partyExtra).every(k=>!Object.hasOwn(partyFresh,k)));
 const prompts=new Set(Object.values(partyExtra).flat().map(c=>c[0]));
 assert.equal(prompts.size,75);
 const voices=new Set(partyNarrationPrompts());
 for(const cards of Object.values(partyExtra)){
  assert.deepEqual(cards.map(c=>c[4]),[1,2,3,4,5]);
  for(const [prompt,choices,correct,answer] of cards){
   assert.ok(prompt.length<=81,prompt);
   assert.ok(voices.has(prompt));
   assert.equal(new Set(choices).size,4);
   assert.ok(choices[correct]&&answer);
  }
 }
 const observed=new Set();
 const base={...parseArenaRules(null),variety:true,artwork:true};
 for(let seed=0;seed<220;seed++){
  const get=(catalog)=>arenaDeck(seed*127,0,{...base,catalog}).rounds.flatMap(r=>r.cells);
  assert.ok(get(9).every(q=>!prompts.has(q.prompt)));
  const cards=get(10);
  assert.equal(new Set(cards.map(q=>q.djUrl??q.prompt)).size,cards.length);
  for(const q of cards)if(prompts.has(q.prompt))observed.add(q.prompt);
 }
 assert.equal(observed.size,75);
});

test("repeatable party batch adds 60 short, complete cards to new rooms only",async()=>{
 const {partyLoop}=await import("../../supabase/functions/myday-svoyak/bank/party-loop-01.ts");
 assert.equal(Object.keys(partyLoop).length,12);
 const prompts=new Set();
 const corpus=new Set(partyNarrationPrompts());
 for(const cards of Object.values(partyLoop)){
  assert.deepEqual(cards.map(c=>c[4]),[1,2,3,4,5]);
  for(const [prompt,choices,correct,answer] of cards){
   assert.ok(prompt.length<=81,prompt);
   assert.ok(corpus.has(prompt));
   assert.ok(!prompts.has(prompt));prompts.add(prompt);
   assert.equal(new Set(choices).size,4);
   assert.ok(choices[correct]&&answer);
  }
 }
 assert.equal(prompts.size,60);
 const seen=new Set(),base={...parseArenaRules(null),variety:true,artwork:true};
 for(let i=0;i<240;i++){
  const get=(catalog)=>arenaDeck(i*127,0,{...base,catalog}).rounds.flatMap(r=>r.cells);
  assert.ok(get(10).every(c=>!prompts.has(c.prompt)));
  const deck=get(11);
  assert.equal(new Set(deck.map(c=>c.djUrl??c.prompt)).size,deck.length);
  for(const c of deck)if(prompts.has(c.prompt))seen.add(c.prompt);
 }
 assert.equal(seen.size,60);
});
