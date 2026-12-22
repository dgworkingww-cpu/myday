import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arenaDeck,partyNarrationPrompts,studioBankCount,studioCounts } from "../../supabase/functions/myday-svoyak/arena.ts";
import { studioMemes,secondHits,moreHits } from "../../supabase/functions/myday-svoyak/bank/late-december.ts";
import { chartExtras } from "../../supabase/functions/myday-svoyak/bank/current-chart-extra.ts";
import { studioPhotos } from "../../supabase/functions/myday-svoyak/bank/studio-photos.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";

test("the party studio adds evidenced short clues without resorting to an old bank",()=>{
 assert.equal(studioBankCount,260);
 assert.deepEqual(studioCounts,{tracks:50,video:50,photo:50,text:110});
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
