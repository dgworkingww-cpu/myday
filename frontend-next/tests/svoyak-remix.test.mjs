import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arenaDeck,chooseRemixSeed } from "../../supabase/functions/myday-svoyak/arena.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";
import { media } from "../../supabase/functions/myday-svoyak/bank/media.ts";
import { shortPrompts } from "../../supabase/functions/myday-svoyak/bank/short.ts";
import { apply,create,view } from "../../supabase/functions/myday-svoyak/engine.ts";

const rules={...parseArenaRules(null),catalog:3,artwork:true,variety:true};
const lead=(seed,r=rules)=>arenaDeck(seed,0,r).rounds;
const rooms=(seed,r=rules)=>[0,1,2].flatMap(n=>arenaDeck(seed,n,r).rounds);
const cards=r=>r.flatMap(x=>x.cells.map(c=>c.photo??c.media?.file??c.prompt));
const overlap=(as,bs)=>{const a=new Set(as);return bs.filter(x=>a.has(x)).length;};

test("a repeat game prioritizes a different opening, even against a prior catalog",()=>{
 for(let i=1;i<=16;i++){
  const prior={seed:i*921,rules:i%2?{...rules,catalog:2}:rules};
  const chosen=chooseRemixSeed([prior.seed,...Array.from({length:17},(_,j)=>i*100003+j*51271)],rules,[prior]);
  const a=lead(prior.seed,prior.rules),b=lead(chosen);
  assert.ok(overlap(a.map(r=>r.name),b.map(r=>r.name))<=1);
  assert.ok(overlap(cards(a),cards(b))<=2);
  assert.equal(new Set(cards(rooms(chosen))).size,75);
  assert.ok(b.some(r=>r.cells.some(q=>q.media)));
  assert.ok(rooms(chosen).filter(r=>r.cells.some(q=>q.photo)).length>=2);
 }
});
test("shorter edits preserve question identity; audio, films and photos have valid unique assets",()=>{
 assert.ok(Object.keys(shortPrompts).length>=100);
 for(const [old,line] of Object.entries(shortPrompts))assert.ok(line.length<old.length&&line.trim());
 const records=Object.values(media).flat();
 const files=new Set();
 assert.ok(records.filter(r=>r.q.media?.kind==="audio").length>=5);
 assert.ok(records.filter(r=>r.q.media?.kind==="video").length>=5);
 assert.ok(records.filter(r=>r.q.photo).length>=8);
 for(const {tier,q} of records){
  const filename=q.media?.file??q.photo;
  assert.ok(filename&&!files.has(filename));files.add(filename);
  const bytes=readFileSync(new URL("../public/svoyak/"+filename,import.meta.url));
  assert.ok(bytes.length>1000);
  if(q.media?.kind==="video")assert.equal(bytes.subarray(4,8).toString(),"ftyp");
  if(q.photo)assert.equal(bytes.subarray(8,12).toString(),"WEBP");
  assert.ok(q.source&&q.credit&&q.license&&q.choices[q.correct]&&q.prompt.length<100);
  assert.equal(new Set(q.choices).size,4);
  assert.ok(tier>=1&&tier<=5);
 }
});
test("the media clue carries playable files, but no credit or answers before reveal",()=>{
 const now=15000;
 const deck=arenaDeck(713,0,rules);
 const cell=deck.rounds.flatMap(r=>r.cells).findIndex(q=>q.media);
 assert.ok(cell>=0);
 let s=create("h","Host",2,-1,{...rules,twists:false},713);
 const act=(actor,type,x={})=>{s=apply(s,actor,{type,round:0,...x},deck,now).room;};
 act("g","join",{name:"Guest"});act("h","start");act("h","pick",{cell});
 const q=view(s,deck,"g","ABC234",0,now).question;
 assert.ok(q.media?.file);
 assert.equal(q.correct,undefined);
 assert.equal(q.source,undefined);
 assert.equal(q.credit,undefined);
});
