import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"../..");
const read=(path)=>readFileSync(resolve(root,path));
const manifest=JSON.parse(read("docs/tusnya-v28-rebus35-manifest.json"));
const parse=(path,exportName)=>{
 const s=read(path).toString(); const start=s.indexOf("=",s.indexOf("export const "+exportName));
 return JSON.parse(s.slice(start+1).split(";\n")[0]);
};
const server=parse("supabase/functions/myday-svoyak/bank/fusion-rebus-35-v28.ts","fusionRebus35V28");
const local=parse("frontend-next/src/games/local-rebus-35-v28.ts","localRebus35V28");
const normalize=s=>s.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu,"");
test("one complete independently reviewed original five-tier rebus; strict join and local/server parity",()=>{
 const cards=server[manifest.theme]; assert.deepEqual(cards.map(c=>c.tier),[1,2,3,4,5]);
 assert.deepEqual(local[manifest.theme].map(c=>({...c,q:Object.fromEntries(Object.entries(c.q).filter(([k])=>k!=="answer"))})),cards);
 const seen=new Set();
 cards.forEach((card,i)=>{
  const q=card.q,m=manifest.media[i],a=m.answer;
  assert.equal(q.choices[q.correct],a);assert.equal(q.typed,i>=3);
  assert.match(q.prompt,/общий стык один раз/);assert.match(q.credit,/ИИ-иллюстрация.*не фото мема/);
  assert.ok(m.left.endsWith(m.shared)&&m.right.startsWith(m.shared));
  assert.equal(normalize(m.left+m.right.slice(m.shared.length)),normalize(a));
  assert.ok(q.aliases.every(x=>normalize(x)===normalize(a)));
  assert.equal(new Set(q.choices.map(normalize)).size,4);
  assert.equal(local[manifest.theme][i].q.answer,q.correct);
  assert.ok(m.scoreIndependent>=8);assert.equal(m.actualViralMeme,false);
  assert.ok(!seen.has(m.asset));seen.add(m.asset);
  let b=read("frontend-next/public/svoyak/"+m.asset);
  assert.equal(b.toString("ascii",0,4),"RIFF");assert.equal(b.toString("ascii",8,12),"WEBP");
  assert.equal(b.length,m.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),m.sha256);
 });
});
