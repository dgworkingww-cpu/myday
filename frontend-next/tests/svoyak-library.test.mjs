import { test } from "node:test";
import assert from "node:assert/strict";
import { arenaDeck,secondCatalogCount,libraryBankCount,chaosBankCount,arenaSetupError } from "../../supabase/functions/myday-svoyak/arena.ts";
import { afterHours } from "../../supabase/functions/myday-svoyak/bank/after-hours.ts";
import { filmCredits } from "../../supabase/functions/myday-svoyak/bank/film-credits.ts";
import { chaos } from "../../supabase/functions/myday-svoyak/bank/chaos.ts";
import { partyPhotos } from "../../supabase/functions/myday-svoyak/bank/real-party.ts";
import { parseArenaRules } from "../../supabase/functions/myday-svoyak/rules.ts";

const old={...parseArenaRules(null),artwork:true,variety:true};
const current={...old,catalog:1};
const books={...afterHours,...filmCredits};
const boards=(seed,rules)=>[0,1,2].flatMap(n=>arenaDeck(seed,n,rules).rounds);
test("catalog counts only distinct playable cards and valid options",()=>{
  assert.equal(secondCatalogCount,1478+libraryBankCount+chaosBankCount);
  let rows=Object.values(books).flat();
  assert.equal(rows.length,libraryBankCount);
  assert.equal(new Set(rows.map(r=>r[0])).size,rows.length);
  for(const [prompt,options,correct,why,tier] of rows){
    assert.ok(prompt.endsWith("?")&&why&&options[correct]);
    assert.equal(new Set(options).size,4);
    assert.ok(tier>=1&&tier<=5);
  }
  for(const rows of Object.values(filmCredits))for(const r of rows)assert.match(r[5],/^https:\/\/www\.(wikidata\.org|mosfilm\.ru)\//);
});
test("new rooms mix editorial topics and have 75 nonrepeating questions; old rooms do not see new themes",()=>{
  let films=0;
  assert.equal(arenaSetupError(current),undefined);
  for(let seed=0;seed<64;seed++){
    const prev=boards(seed,old);
    const next=boards(seed,current);
    assert.ok(prev.every(g=>!Object.hasOwn(books,g.name)));
    assert.ok(next.some(g=>Object.hasOwn(afterHours,g.name)));
    const n=next.filter(g=>Object.hasOwn(filmCredits,g.name)).length;
    assert.ok(n<=1);films+=n;
    const prompts=next.flatMap(g=>g.cells.map(c=>c.prompt));
    assert.equal(prompts.length,75);assert.equal(new Set(prompts).size,75);
    assert.ok(next[0].name==="Шлакоблокунь");
  }
  assert.ok(films>20);
});
test("new content respects narrow topic filters",()=>{
  const rules={...current,size:3,topics:["science"]};
  assert.equal(arenaSetupError(rules),undefined);
  for(const g of boards(1199,rules))assert.ok(!Object.hasOwn(books,g.name));
});

test("chaos rooms feature all new themes across seeds with no repeats and keep media anchors",()=>{
  assert.equal(chaosBankCount,40);
  const seen=new Set();
  for(let seed=0;seed<64;seed++){
    const current=boards(seed,{...old,catalog:2});
    const oldNames=new Set(boards(seed,{...old,catalog:1}).map(g=>g.name));
    assert.equal(current[0].name,"Шлакоблокунь");
    assert.ok(Object.hasOwn(partyPhotos,current[5].name));
    const prompts=current.flatMap(g=>g.cells.map(c=>c.prompt));
    assert.equal(new Set(prompts).size,75);
    for(const g of current)if(!oldNames.has(g.name)&&Object.hasOwn(chaos,g.name))seen.add(g.name);
  }
  assert.equal(seen.size,8);
});
