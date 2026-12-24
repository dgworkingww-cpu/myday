import test from 'node:test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {factualCohorts28,factualCohortContexts28,factualCohortEvidence28} from '../../supabase/functions/myday-svoyak/bank/factual-cohorts-28.ts';
import {localFactualCohorts28,localFactualCohortContexts28} from '../src/games/local-factual-cohorts-28.ts';
import {pool27} from '../../supabase/functions/myday-svoyak/bank/editorial-27.ts';
import {catalog27} from '../src/games/local-editorial-27.ts';
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const answers=q=>new Set([q.choices[q.correct],...(q.aliases??[])].map(norm));
const evidence=Object.values(factualCohortEvidence28),all=Object.values(factualCohorts28).flat();
test('actual production bank shape, strict complete tiers, 135 distinct cards',()=>{
 assert.equal(all.length,135);assert.equal(Object.keys(factualCohorts28).length,27);
 const seenP=new Set(),seenA=new Set(),positions=[0,0,0,0];
 for(const [theme,rows] of Object.entries(factualCohorts28)){
  assert.deepEqual(rows.map(x=>x.tier),[1,2,3,4,5]);assert.ok(factualCohortContexts28[theme]);assert.ok(new Set(rows.map(r=>r.q.source)).size>=2);
  for(const {q} of rows){
   assert.equal(q.choices.length,4);assert.equal(new Set(q.choices.map(norm)).size,4);assert.ok(q.correct>=0&&q.correct<=3);positions[q.correct]++;
   assert.ok(q.explanation&&q.prompt&&q.reference&&q.source);assert.equal(q.typed,false);assert.equal(q.media,undefined);assert.equal(q.photo,undefined);
   const p=norm(q.prompt);assert.ok(!seenP.has(p));seenP.add(p);
   for(const a of answers(q)){assert.ok(!seenA.has(a),q.prompt+' answer '+a);seenA.add(a);}
  }
 }
 assert.deepEqual(positions,[34,34,34,33]);
});
test('source integrity and independent metadata: each row has a unique reviewed source-mapped ID',()=>{
 assert.equal(new Set(Object.keys(factualCohortEvidence28)).size,135);assert.equal(evidence.length,all.length);
 for(const [theme,rows] of Object.entries(factualCohorts28))for(const {tier,q} of rows){
  const input=evidence.filter(x=>x.theme===theme&&x.tier===tier);assert.equal(input.length,1);
  const x=input[0];assert.equal(q.source,x.source);assert.equal(q.reference,x.source);
  assert.equal(new URL(x.source).protocol,'https:');assert.ok(x.period);assert.match(x.checkedAt,/^2026-12-\d\d$/);
  assert.ok(x.editorialScore>=8&&x.editorialScore<=10);assert.ok(x.category);
 }
});
test('local/server exact parity plus historical staged catalog untouched and no active question or accepted-answer collision',()=>{
 assert.equal(Object.values(pool27).flat().length,788);
 assert.deepEqual(localFactualCohortContexts28,factualCohortContexts28);
 const baseP=new Set(Object.values(pool27).flat().map(x=>norm(x.q.prompt)));
 const baseA=new Set(Object.values(pool27).flat().flatMap(x=>[...answers(x.q)]));
 for(const [theme,rows] of Object.entries(factualCohorts28)){
  assert.ok(!Object.hasOwn(pool27,theme));assert.ok(!Object.hasOwn(catalog27,theme));
  assert.deepEqual(localFactualCohorts28[theme].map(({tier,q})=>{const{answer,...rest}=q;assert.equal(answer,q.correct);return {tier,q:rest}}),rows);
  for(const {q} of rows){assert.ok(!baseP.has(norm(q.prompt)));for(const a of answers(q))assert.ok(!baseA.has(a),q.prompt+' / '+a);}
 }
});
