import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {editorialPriorityRows} from '../src/games/editorial-priority-data-v37.ts';
import {eligibleCards,selectTopicDeck,GAME_IDS,TOPICS,adultTopic} from '../src/games/topics-v15/party-topic-engine.ts';
const proof=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v37-constructor-priority/proof.json',import.meta.url),'utf8'));
const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalog.load(g)))).flat();
const weights=editorialPriorityFor(all),by=new Map(all.map(c=>[c.id,c]));
const sha=x=>createHash('sha256').update(x).digest('hex');
const spec=(game,more={})=>({game,count:1,topics:[],mode:'random',intensity:5,audience:'safe',adultConsent:false,seed:'v37',...more});
test('exact source ledger and generated weights, stale payloads neutral and all unreviewed content intact',()=>{
 assert.equal(all.length,3230);assert.equal(Object.keys(weights).length,proof.records.length);
 assert.equal(sha(readFileSync(new URL('../src/games/editorial-priority-data-v37.ts',import.meta.url))),proof.generatedSHA256);
 for(const [path,digest] of Object.entries(proof.inputs))assert.equal(sha(readFileSync(new URL('../../'+path,import.meta.url))),digest,path);
 for(const r of proof.records){
  const c=by.get(r.id.slice('constructor:'.length));assert.ok(c);assert.equal(sha(JSON.stringify(c)),r.payloadDigest);assert.equal(weights[c.id],r.weight);
  assert.equal(sha(JSON.stringify([c.prompt,c,null,null])),r.promptDigest);
  const stale={...c,prompt:c.prompt+'!'};assert.equal(editorialPriorityFor([stale])[c.id],undefined);
  assert.equal(editorialPriorityFor([{...c,intensity:c.intensity===5?4:5}])[c.id],undefined);
 }
 const w=Object.values(weights);assert.deepEqual({pass:w.filter(x=>x===1.2).length,revise:w.filter(x=>x===.55).length,hardStop:w.filter(x=>x===0).length,unreviewed:all.length-w.length},proof.totals);
 for(const c of all.filter(c=>weights[c.id]===undefined))assert.ok(!editorialPriorityRows.some(x=>x[0]===c.id));
});
test('all strict topic and audience combinations preserve exact membership/count and reject exhausted/hard-stop without fallback',()=>{
 let checked=0;
 for(const game of GAME_IDS.filter(g=>g!=='caption'&&g!=='svoyak')){
  const cards=all.filter(c=>c.game===game);if(!cards.length)continue;
  const topics=[...new Set(cards.flatMap(c=>c.topics))];
  for(const topic of topics)for(const intensity of [1,3,5]){
   const adult=adultTopic(topic),p=spec(game,{topics:[topic],mode:'selected',intensity,audience:adult?'adult':'safe',adultConsent:adult});
   const baseline=eligibleCards(cards,p),next=eligibleCards(cards,{...p,editorialPriority:weights});
   assert.deepEqual(next,baseline.filter(c=>weights[c.id]!==0),game+' '+topic);
   if(adult)assert.throws(()=>eligibleCards(cards,{...p,adultConsent:false,editorialPriority:weights}),{code:'ADULT_CONSENT_REQUIRED'});
   if(next.length===0)assert.throws(()=>selectTopicDeck(cards,{...p,editorialPriority:weights}),{code:'INSUFFICIENT_CARDS',available:0,requested:1});
   else{
    const drawn=selectTopicDeck(cards,{...p,editorialPriority:weights});assert.equal(drawn.available,next.length);assert.ok(next.includes(drawn.cards[0]));
    assert.throws(()=>selectTopicDeck(cards,{...p,history:next.map(c=>c.id),editorialPriority:weights}),{code:'INSUFFICIENT_CARDS',available:0});
    assert.ok(!eligibleCards(cards,{...p,dislikedIds:[drawn.cards[0].id],editorialPriority:weights}).some(c=>c.id===drawn.cards[0].id));
   }
   checked++;
  }
 }
 assert.ok(checked>1200,checked);
});
test('seeded same-input reproducibility, legacy untouched and priority modest without eliminating unreviewed content',()=>{
 const make=(id)=>({id,game:'truth',prompt:id,topics:['humor'],adult:false,intensity:1,quality:{interest:4,originality:4,emotionalReaction:4,relevance:4,naturalness:4}});
 const cards=['pass','weak','stop','unknown'].map(make),editorialPriority={pass:1.2,weak:.55,stop:0},counts={pass:0,weak:0,stop:0,unknown:0},base={...counts};
 for(let i=0;i<4000;i++){
  const p=spec('truth',{seed:'simulation-'+i});
  const old=selectTopicDeck(cards,p).cards[0].id;assert.equal(old,selectTopicDeck(cards,{...p,editorialPriority:{}}).cards[0].id);
  const a=selectTopicDeck(cards,{...p,editorialPriority}),b=selectTopicDeck(cards,{...p,editorialPriority});assert.deepEqual(a,b);counts[a.cards[0].id]++;base[old]++;
 }
 assert.equal(counts.stop,0);assert.ok(counts.pass>counts.unknown&&counts.unknown>counts.weak);assert.ok(counts.unknown>1000&&counts.weak>500);assert.ok(Object.values(base).every(x=>x>800&&x<1200));
 assert.throws(()=>selectTopicDeck(cards,{...spec('truth'),editorialPriority:{pass:42}}),{code:'INVALID_FILTER'});
 // Even clearing history/complaints cannot reintroduce a confirmed hard-stop.
 assert.deepEqual(eligibleCards(cards,{...spec('truth'),editorialPriority,history:[],current:[],dislikedIds:[]}).map(c=>c.id),['pass','unknown','weak']);
});
test('combined V37 exact 14 accepted current payloads receive independent boost; all old digests inert and audit105 mirror not double-counted',()=>{
 const accepted=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v37-social-recovery/accepted-only.json',import.meta.url),'utf8'));
 assert.equal(accepted.length,14);
 for(const r of accepted){const c=by.get(r.afterPayload.id);assert.deepEqual(c,r.afterPayload);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([r.beforePayload])[c.id],undefined);const rec=proof.records.find(x=>x.id===r.id);assert.ok(rec.evidence.some(x=>x.path.endsWith('/v37-social-recovery/accepted-only.json')&&x.score===r.scoreMean));}
 assert.equal(proof.inputs['docs/editorial-sources/iterations/v37-constructor-priority/independent-audit105.json'],proof.inputs['docs/editorial-sources/iterations/protocol2-audit-v37-catalog/review105.json']);
 assert.ok(!proof.records.some(r=>r.evidence.some(e=>e.path.endsWith('/protocol2-audit-v37-catalog/review105.json'))));
});
test('successor preserves historical selector and only exact 8 ctor replacements +9 new safe cards',async()=>{
 const {topicCatalog,activeTopicCatalogV37}=await import('../src/games/lazy-topic-catalog.ts');
 const v37All=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV37.load(g)))).flat();const v37By=new Map(v37All.map(c=>[c.id,c]));
 const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>topicCatalog.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v37-refill-catalog/ledger.json',import.meta.url),'utf8'));
 assert.equal(previous.length,3202);assert.equal(v37All.length,3211);
 const delta=new Map(ledger.rows.map(r=>[r.after.id,r]));
 assert.equal(delta.size,17);assert.equal(ledger.rows.filter(r=>r.kind==='replacement').length,8);
 for(const old of previous){const d=delta.get(old.id);if(!d)assert.deepEqual(v37By.get(old.id),old);else{assert.deepEqual(d.before,old);assert.deepEqual(v37By.get(old.id),d.after);assert.equal(editorialPriorityFor([old])[old.id],undefined);}}
 const expected={phone:'secondhand',court:'memes',flag:'chats'};
 for(const game of Object.keys(expected)){
  const added=ledger.rows.filter(r=>r.kind==='new'&&r.after.game===game);assert.equal(added.length,3);
  const p=spec(game,{topics:[expected[game]],mode:'selected',intensity:1,count:3,editorialPriority:weights});
  const cards=all.filter(c=>c.game===game),pool=eligibleCards(cards,p);
  assert.deepEqual(pool.map(c=>c.id).sort(),added.map(r=>r.after.id).sort());
  assert.equal(selectTopicDeck(cards,p).cards.length,3);
  for(const a of added){assert.deepEqual(by.get(a.after.id),a.after);assert.equal(weights[a.after.id],1.2);assert.equal(a.after.adult,false);assert.equal(a.after.intensity,1);}
  assert.throws(()=>selectTopicDeck(cards,{...p,history:pool.map(c=>c.id)}),{code:'INSUFFICIENT_CARDS',available:0});
 }
 for(const r of ledger.rows)assert.equal(weights[r.after.id],1.2);
});

 test('V38 exact accepted16, old V37 payload/signature preserved and all unrelated active selector IDs unchanged',async()=>{
 const {activeTopicCatalogV37,activeTopicCatalogV38}=await import('../src/games/lazy-topic-catalog.ts');
 const currentV38=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV38.load(g)))).flat();const v38Map=new Map(currentV38.map(c=>[c.id,c]));
 const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV37.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v38-constructor16/ledger.json',import.meta.url),'utf8'));
 const changes=new Map(ledger.rows.map(r=>[r.before.id,r]));assert.equal(changes.size,16);assert.equal(previous.length,currentV38.length);assert.equal(ledger.rows.filter(r=>r.kind==='catalog').length,7);assert.equal(ledger.rows.filter(r=>r.kind==='adult').length,9);
 for(const c of previous){const d=changes.get(c.id);if(!d)assert.deepEqual(v38Map.get(c.id),c);else{assert.deepEqual(c,d.before);assert.deepEqual(v38Map.get(c.id),d.after);assert.deepEqual(by.get(c.id),d.after);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([c])[c.id],undefined);for(const field of ['id','game','topics','adult','intensity'])assert.deepEqual(d.before[field],d.after[field]);}}
 for(const d of ledger.rows)assert.ok(proof.records.find(r=>r.id===d.id)?.evidence.some(e=>e.path.endsWith('/v38-constructor16/'+d.kind+'-accepted.json')));
 });
 test('exact ordered array review context no longer silently stales independent audit A or B',()=>{
 for(const [suffix,expected] of [['/v37-constructor-priority/independent-audit105.json',40],['/v38-constructor16/audit-b-review.json',42]]){
 const matched=proof.records.filter(r=>r.evidence.some(e=>e.path.endsWith(suffix)));assert.equal(matched.length,expected);
 for(const x of matched){const c=by.get(x.id.slice('constructor:'.length));assert.equal(x.promptDigest,sha(JSON.stringify([c.prompt,c,null,null])));assert.equal(editorialPriorityFor([{...c,topics:[...c.topics].reverse()}])[c.id],c.topics.length<=1?weights[c.id]:undefined);}
 }
 });

 test('strict repair6 exact approved current selector; old hard-stop payload cannot inherit new score',async()=>{
 const {activeTopicCatalogV38}=await import('../src/games/lazy-topic-catalog.ts');
 const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV38.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v38-strict-repair6/ledger.json',import.meta.url),'utf8'));const changes=new Map(ledger.rows.map(r=>[r.before.id,r]));assert.equal(changes.size,6);assert.equal(previous.length,3211);assert.equal(ledger.rows.filter(r=>r.kind==='initial').length,4);assert.equal(ledger.rows.filter(r=>r.kind==='revised').length,2);
 for(const c of previous){const d=changes.get(c.id);if(!d)assert.deepEqual(by.get(c.id),c);else{assert.deepEqual(c,d.before);assert.deepEqual(by.get(c.id),d.after);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([c])[c.id],undefined);for(const field of ['id','game','topics','adult','intensity'])assert.deepEqual(d.before[field],d.after[field]);}}
 for(const d of ledger.rows)assert.ok(proof.records.find(r=>r.id===d.id)?.evidence.some(e=>e.path.endsWith('/v38-strict-repair6/'+(d.kind==='initial'?'accepted4.json':'accepted2-revised.json'))));
 });
 test('all 380 previously regressed strict topic configurations recover prior capacity with new exact payloads only',()=>{
 const {cases}=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v38-strict-repair6/shortage-regression-cases.json',import.meta.url),'utf8'));assert.equal(cases.length,380);
 for(const {game,topics,audience,intensity,exactIntensity,match,before,removed} of cases){const cards=all.filter(c=>c.game===game),p=spec(game,{topics,mode:topics.length?'selected':'random',audience,adultConsent:audience!=='safe',intensity,exactIntensity,match,editorialPriority:weights});const pool=eligibleCards(cards,p);assert.ok(pool.length>=before,JSON.stringify({game,topics,audience,intensity,exactIntensity,match,before,after:pool.length}));for(const id of removed)assert.ok(pool.some(c=>c.id===id));}
 });
test('V40 adds exactly nineteen independently accepted sparse-topic cards, preserves all 3211 old cards and never widens scope',async()=>{
 const {activeTopicCatalogV38Repair}=await import('../src/games/lazy-topic-catalog.ts');
 const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV38Repair.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-sparse-social19/ledger.json',import.meta.url),'utf8'));
 const pools=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-sparse-social19/pool-before.json',import.meta.url),'utf8'));
 const added=new Map(ledger.rows.map(r=>[r.after.id,r.after]));assert.equal(previous.length,3211);assert.equal(all.length,3230);assert.equal(added.size,19);
 for(const old of previous)assert.deepEqual(by.get(old.id),old);
 for(const [id,c] of added){assert.deepEqual(by.get(id),c);assert.equal(c.adult,false);assert.equal(c.topics.length,1);assert.equal(weights[id],1.2);}
 assert.deepEqual(all.filter(c=>added.has(c.id)).map(c=>c.id).sort(),[...added.keys()].sort());
 for(const {game,topic,beforeCounts} of pools){
  const cards=all.filter(c=>c.game===game),old=previous.filter(c=>c.game===game);
  for(const intensity of [1,2,3,4,5]){
   const p=spec(game,{topics:[topic],mode:'selected',intensity,editorialPriority:weights});
   const base=eligibleCards(old,p),after=eligibleCards(cards,p),newEligible=[...added.values()].filter(c=>c.game===game&&c.topics.includes(topic)&&c.intensity<=intensity);
   assert.equal(base.length,beforeCounts[intensity]);assert.deepEqual(after.map(c=>c.id).sort(),[...base,...newEligible].map(c=>c.id).sort());
   assert.throws(()=>eligibleCards(cards,{...p,exclude:[topic]}),{code:'INVALID_FILTER'});assert.ok(eligibleCards(cards,{...p,topics:[],mode:'random',exclude:[topic]}).every(c=>!c.topics.includes(topic)));
   if(after.length){const d=selectTopicDeck(cards,{...p,count:after.length});assert.deepEqual(d.cards.map(c=>c.id).sort(),after.map(c=>c.id).sort());assert.throws(()=>selectTopicDeck(cards,{...p,count:after.length+1}),{code:'INSUFFICIENT_CARDS',available:after.length});}
  }
 }
});
