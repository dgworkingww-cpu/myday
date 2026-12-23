import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arenaDeck,partyNarrationPrompts,studioBankCount,studioCounts,studioFinalCount,chooseRemixSeed } from "../../supabase/functions/myday-svoyak/arena.ts";
import { studioMemes,secondHits,moreHits } from "../../supabase/functions/myday-svoyak/bank/late-december.ts";
import { chartExtras } from "../../supabase/functions/myday-svoyak/bank/current-chart-extra.ts";
import { studioPhotos } from "../../supabase/functions/myday-svoyak/bank/studio-photos.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";

test("the party studio adds evidenced short clues without resorting to an old bank",()=>{
 assert.equal(studioBankCount,455);
 assert.deepEqual(studioCounts,{tracks:15,video:60,photo:50,text:330});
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

test("catalog twelve adds distinct finals, rotating new cards, and prioritizes non-repeating finals",async()=>{
 const {partyLoop02,partyFinals}=await import("../../supabase/functions/myday-svoyak/bank/party-loop-02.ts");
 const base={...parseArenaRules(null),catalog:12,variety:true,artwork:true};
 const prompts=new Set(Object.values(partyLoop02).flat().map(x=>x[0]));
 assert.equal(prompts.size,30);
 assert.equal(studioFinalCount,16);
 const allFinals=new Set(partyFinals.map(x=>x.prompt));
 assert.equal(allFinals.size,16);
 const corpus=new Set(partyNarrationPrompts());
 for(const q of partyFinals){assert.ok(q.prompt.length<=81,q.prompt);assert.ok(corpus.has(q.prompt));assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]&&q.explanation);}
 const seen=new Set(),ends=new Set(),seedsByFinal=new Map();
 for(let i=0;i<200;i++){
  const seed=i*127,deck=arenaDeck(seed,0,base);
  ends.add(deck.final.prompt);seedsByFinal.set(deck.final.prompt,seed);
  for(const q of deck.rounds.flatMap(x=>x.cells))if(prompts.has(q.prompt)){seen.add(q.prompt);assert.ok(q.prompt.length<=81,q.prompt);assert.ok(corpus.has(q.prompt));}
 }
 assert.equal(seen.size,30);assert.equal(ends.size,16);
 const [a,b,c]=[...seedsByFinal.values()];
 assert.equal(chooseRemixSeed([a,b,c],base,[{seed:a,rules:base},{seed:b,rules:base}]),c);
 assert.ok([a,b].includes(chooseRemixSeed([a,b],base,[{seed:a,rules:base},{seed:b,rules:base}])));
 for(let seed=0;seed<20;seed++)assert.ok(!allFinals.has(arenaDeck(seed,0,{...base,catalog:11}).final.prompt));
});

test("new final gives two clients identical prompt and choices, hides key until both answer",async()=>{
 const {create,apply,view}=await import("../../supabase/functions/myday-svoyak/engine.ts");
 const rules={...parseArenaRules(null),catalog:12,variety:true,artwork:true};
 const d=arenaDeck(128,2,rules), host="h",guest="g";
 let s=create(host,"Ведущий",2,-1,rules,128);
 s=apply(s,guest,{type:"join",name:"Игрок"},d,1000).room;
 s.phase="wager";s.arena.round=2;s.players.forEach(p=>p.points=1000);
 const act=(id,type,extra={},now=1000)=>{const x=apply(s,id,{type,round:2,...extra},d,now);s=x.room;return x;};
 const dto=id=>view(s,d,id,"ABC234",1,1000);
 act(host,"wager",{amount:100});act(guest,"wager",{amount:200});
 assert.equal(s.phase,"final");assert.equal(dto(host).deadline,0);assert.equal(dto(guest).deadline,0);
 assert.deepEqual(dto(host).question,dto(guest).question);
 assert.equal(dto(guest).question.correct,undefined);
 assert.ok(act(guest,"final",{choice:d.final.correct}).error);
 assert.equal(act(host,"read-done",{},2000).error,undefined);
 assert.equal(dto(host).deadline,2000+rules.final*1000);
 act(host,"final",{choice:d.final.correct},2100);
 assert.equal(dto(guest).question.correct,undefined);
 act(guest,"final",{choice:(d.final.correct+1)%4},2200);
 assert.equal(s.phase,"end");assert.deepEqual(dto(host).question,dto(guest).question);
 assert.equal(dto(guest).question.correct,d.final.correct);
 assert.deepEqual(s.players.map(p=>p.points),[1100,800]);
});

test("catalog thirteen replaces weak themes with curated cards; older rooms still see original themes",async()=>{
 const {partyEditorial13,retiredPartyThemes}=await import("../../supabase/functions/myday-svoyak/bank/party-editorial-13.ts");
 const prompts=new Set(Object.values(partyEditorial13).flat().map(x=>x[0]));
 assert.equal(prompts.size,75);
 const corpus=new Set(partyNarrationPrompts());
 for(const cards of Object.values(partyEditorial13)){
  assert.deepEqual(cards.map(x=>x[4]),[1,2,3,4,5]);
  for(const [prompt,choices,correct,answer] of cards){
   assert.ok(prompt.length<=81,prompt);assert.ok(corpus.has(prompt));assert.equal(new Set(choices).size,4);assert.ok(choices[correct]&&answer);
  }
 }
 const seen=new Set(),prior=new Set();const base={...parseArenaRules(null),variety:true,artwork:true};
 for(let i=0;i<60;i++)for(let r=0;r<3;r++){
  const old=arenaDeck(i*127,r,{...base,catalog:12});
  for(const group of old.rounds){prior.add(group.name);assert.ok(!group.cells.some(q=>prompts.has(q.prompt)));}
  const deck=arenaDeck(i*127,r,{...base,catalog:13});
  for(const group of deck.rounds){
   assert.ok(!retiredPartyThemes.has(group.name));
   assert.ok(!group.cells.some(q=>q.djUrl),"external DJ question must not enter new rooms");
   group.cells.forEach(q=>{if(prompts.has(q.prompt))seen.add(q.prompt);});
  }
 }
 assert.ok([...retiredPartyThemes].every(name=>prior.has(name)));
 assert.equal(seen.size,75);
});

test("new rooms serve local licensed audio and film snippets, not external DJ links",async()=>{
 const {inlineClips}=await import("../../supabase/functions/myday-svoyak/bank/inline-clips.ts");
 const base={...parseArenaRules(null),catalog:13,variety:true,artwork:true};
 const rows=Object.values(inlineClips).flat();
 assert.equal(rows.length,10);
 const files=new Set(rows.map(({q})=>q.media.file));
 assert.equal(files.size,10);
 for(const {q} of rows){
   assert.ok(q.source.startsWith("https://")&&q.license.startsWith("https://creativecommons.org/")&&q.credit);
   assert.ok(!q.djUrl);
   const asset=readFileSync(new URL("../public/svoyak/"+q.media.file,import.meta.url));
   assert.ok(asset.length>4000);
 }
 const observed=new Set();
 for(let seed=0;seed<160;seed++)for(let n=0;n<3;n++){
   const cards=arenaDeck(seed*127,n,base).rounds.flatMap(x=>x.cells);
   assert.ok(cards.every(q=>!q.djUrl));
   for(const q of cards)if(files.has(q.media?.file))observed.add(q.media.file);
 }
 assert.equal(observed.size,10);
 assert.deepEqual(new Set(rows.filter(r=>r.q.media.kind==="audio").map(r=>r.q.media.variant)),new Set(["original","8bit","reverse","slow","fast"]));
});

test("offline party edition rotates its curated board and always includes inline music and film",async()=>{
 const {localDeck}=await import("../src/games/local-youth.ts");
 const {newGame,restore}=await import("../src/games/svoyak.ts");
 const all=new Set();
 for(let seed=0;seed<80;seed++){
  const g=newGame("solo",["Игрок"],true,seed,30,"party-inline-2026");
  assert.deepEqual(restore(g),g); const board=localDeck(g);
  assert.equal(board.groups.length,6);
  assert.equal(board.groups.flatMap(x=>x.clues).length,30);
  const qs=board.groups.flatMap(x=>x.clues);
  assert.ok(qs.every(q=>!q.djUrl));
  assert.equal(qs.filter(q=>q.media?.kind==="audio").length,5);
  assert.equal(qs.filter(q=>q.media?.kind==="video").length,5);
  assert.deepEqual(board,localDeck(g));
  board.groups.forEach(x=>all.add(x.title));
 }
 assert.ok(all.size>=15);
});

test("every default catalog-14 round includes an inline audio and video theme",async()=>{
 const {inlineClips14}=await import("../../supabase/functions/myday-svoyak/bank/inline-clips-14.ts");
 const {partyEditorial14}=await import("../../supabase/functions/myday-svoyak/bank/party-editorial-14.ts");
 const corpus=new Set(partyNarrationPrompts()),fresh=Object.values(inlineClips14).flat().map(x=>x.q);
 assert.equal(fresh.length,15);
 assert.equal(Object.values(partyEditorial14).flat().length,30);
 for(const q of fresh){assert.ok(corpus.has(q.prompt)&&q.credit&&q.source&&q.license);assert.ok(readFileSync(new URL("../public/svoyak/"+q.media.file,import.meta.url)).length>4000);}
 for(const rows of Object.values(partyEditorial14))for(const [prompt,choices,correct,answer] of rows){
  assert.ok(corpus.has(prompt),prompt);assert.ok(prompt.length<=81,prompt);assert.equal(new Set(choices).size,4);assert.ok(choices[correct]&&answer);
 }
 const base={...parseArenaRules(null),catalog:14,variety:true,artwork:true};
 const observed=new Set();
 for(let seed=0;seed<100;seed++)for(let r=0;r<3;r++){
  const groups=arenaDeck(seed*127,r,base).rounds;
  assert.ok(groups.some(g=>g.cells.every(q=>q.media?.kind==="audio")));
  assert.ok(groups.some(g=>g.cells.every(q=>q.media?.kind==="video")));
  groups.flatMap(x=>x.cells).forEach(q=>observed.add(q.prompt));
 }
 for(const q of fresh)assert.ok(observed.has(q.prompt),q.prompt);
});

test("local v2 rotates built-in music categories while preserving old saved editions",async()=>{
 const {localDeck}=await import("../src/games/local-youth.ts");
 const {newGame,restore}=await import("../src/games/svoyak.ts");
 const audioGroups=new Set();
 for(let seed=0;seed<80;seed++){
  const g=newGame("solo",["Игрок"],true,seed,30,"party-inline-v2");
  assert.deepEqual(restore(g),g);
  const groups=localDeck(g).groups;
  assert.equal(groups.length,6);
  assert.deepEqual(groups,localDeck(g).groups);
  const a=groups.find(g=>g.clues.every(q=>q.media?.kind==="audio"));assert.ok(a);audioGroups.add(a.title);
  assert.ok(groups.some(g=>g.clues.every(q=>q.media?.kind==="video")));
 }
 assert.equal(audioGroups.size,3);
});
