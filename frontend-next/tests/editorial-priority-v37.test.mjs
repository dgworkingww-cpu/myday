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
 assert.equal(all.length,3570);assert.equal(Object.keys(weights).length,proof.records.length);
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
 const {activeTopicCatalogV38,activeTopicCatalogV38Repair}=await import('../src/games/lazy-topic-catalog.ts');const pinned=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV38Repair.load(g)))).flat();const by=new Map(pinned.map(c=>[c.id,c]));
 const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV38.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v38-strict-repair6/ledger.json',import.meta.url),'utf8'));const changes=new Map(ledger.rows.map(r=>[r.before.id,r]));assert.equal(changes.size,6);assert.equal(previous.length,3211);assert.equal(ledger.rows.filter(r=>r.kind==='initial').length,4);assert.equal(ledger.rows.filter(r=>r.kind==='revised').length,2);
 for(const c of previous){const d=changes.get(c.id);if(!d)assert.deepEqual(by.get(c.id),c);else{assert.deepEqual(c,d.before);assert.deepEqual(by.get(c.id),d.after);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([c])[c.id],undefined);for(const field of ['id','game','topics','adult','intensity'])assert.deepEqual(d.before[field],d.after[field]);}}
 for(const d of ledger.rows)assert.ok(proof.records.find(r=>r.id===d.id)?.evidence.some(e=>e.path.endsWith('/v38-strict-repair6/'+(d.kind==='initial'?'accepted4.json':'accepted2-revised.json'))));
 });
 test('frozen V39 selector keeps all 380 previously regressed strict topic configurations recovered',async()=>{
 const {activeTopicCatalogV39}=await import('../src/games/lazy-topic-catalog.ts');const historical=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV39.load(g)))).flat();const historicalProof=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c/previous-priority-proof.json',import.meta.url),'utf8'));const oldWeights=Object.fromEntries(historicalProof.records.map(r=>[r.id.slice(12),r.weight]));
 const {cases}=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v38-strict-repair6/shortage-regression-cases.json',import.meta.url),'utf8'));assert.equal(cases.length,380);
 for(const {game,topics,audience,intensity,exactIntensity,match,before,removed} of cases){const cards=historical.filter(c=>c.game===game),p=spec(game,{topics,mode:topics.length?'selected':'random',audience,adultConsent:audience!=='safe',intensity,exactIntensity,match,editorialPriority:oldWeights});const pool=eligibleCards(cards,p);assert.ok(pool.length>=before,JSON.stringify({game,topics,audience,intensity,exactIntensity,match,before,after:pool.length}));for(const id of removed)assert.ok(pool.some(c=>c.id===id));}
 });
test('V40 adds exactly nineteen independently accepted sparse-topic cards, preserves all 3211 old cards and never widens scope',async()=>{
 const {activeTopicCatalogV38Repair,activeTopicCatalogV39}=await import('../src/games/lazy-topic-catalog.ts');
 const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV39.load(g)))).flat();const by=new Map(all.map(c=>[c.id,c]));const prior=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c/previous-priority-proof.json',import.meta.url),'utf8'));const weights=Object.fromEntries(prior.records.map(r=>[r.id.slice(12),r.weight]));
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

test('V40 independently approved exact six constructor replacements, one revised Croc and audit C current exact dispositions',async()=>{
 const {activeTopicCatalogV39,activeTopicCatalogV40AuditC}=await import('../src/games/lazy-topic-catalog.ts');
 const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV40AuditC.load(g)))).flat();const by=new Map(all.map(c=>[c.id,c]));const proof=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c-repair4/previous-priority-proof.json',import.meta.url),'utf8'));const weights=Object.fromEntries(proof.records.map(r=>[r.id.slice(12),r.weight]));
 const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV39.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c/ledger.json',import.meta.url),'utf8'));
 const changes=new Map(ledger.rows.map(r=>[r.after.id,r]));assert.equal(previous.length,3230);assert.equal(all.length,3231);assert.equal(changes.size,7);
 for(const old of previous){const d=changes.get(old.id);if(!d)assert.deepEqual(by.get(old.id),old);else{assert.deepEqual(d.before,old);assert.deepEqual(by.get(old.id),d.after);assert.equal(editorialPriorityFor([old])[old.id],undefined);for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(old[field],d.after[field]);}}
 for(const r of ledger.rows){assert.deepEqual(by.get(r.after.id),r.after);assert.equal(weights[r.after.id],1.2);}
 const audit=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c/audit-c-review.json',import.meta.url),'utf8')).filter(r=>r.reviewContext.scope==='constructor');
 assert.equal(audit.length,57);let active=0,stale=0;
 for(const r of audit){const card=by.get(r.id.slice(12));assert.ok(card);if(sha(JSON.stringify([card.prompt,card,null,null]))!==r.promptDigest){assert.equal(changes.get(card.id)?.priorDigest,r.promptDigest);stale++;continue;}
  active++;assert.deepEqual(card,r.actualPayload);const rec=proof.records.find(x=>x.id===r.id);assert.ok(rec.evidence.some(x=>x.path.endsWith('/v40-audit-c/audit-c-review.json')));assert.equal(weights[card.id],r.decision==='pass'?1.2:r.hardFailures.length?0:.55);
 }
 assert.equal(active,51);assert.equal(stale,6);
 const p=spec('charades',{topics:['secondhand'],mode:'selected',intensity:1,editorialPriority:weights});const pool=eligibleCards(all.filter(c=>c.game==='charades'),p);
 assert.deepEqual(pool.map(c=>c.id).sort(),['v40-sparse-charades-secondhand-01','v40-sparse-charades-secondhand-02']);assert.ok(!by.has('v40-sparse-charades-secondhand-03'));
});

test('final exact four independently approved repairs restore original strict categories, preserve stable payload identities, stale held prompts inert',async()=>{
 const {activeTopicCatalogV40AuditC,activeTopicCatalogV40Repair}=await import('../src/games/lazy-topic-catalog.ts');const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV40Repair.load(g)))).flat();const by=new Map(all.map(c=>[c.id,c]));const priorD=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d/previous-priority-proof.json',import.meta.url),'utf8'));const weights=Object.fromEntries(priorD.records.map(r=>[r.id.slice(12),r.weight]));const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV40AuditC.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c-repair4/ledger.json',import.meta.url),'utf8')),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
 const pre=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c-repair4/previous-priority-proof.json',import.meta.url),'utf8'));const oldWeights=Object.fromEntries(pre.records.map(r=>[r.id.slice(12),r.weight]));
 assert.equal(previous.length,3231);assert.equal(all.length,3231);assert.equal(changes.size,4);
 for(const old of previous){const d=changes.get(old.id);if(!d)assert.deepEqual(by.get(old.id),old);else{
  assert.deepEqual(d.before,old);assert.equal(oldWeights[old.id],0);assert.equal(editorialPriorityFor([old])[old.id],undefined);assert.deepEqual(by.get(old.id),d.after);assert.equal(weights[old.id],1.2);
  for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(d.before[field],d.after[field]);
 }}
 const audit=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v40-audit-c/audit-c-review.json',import.meta.url),'utf8')).filter(r=>r.reviewContext.scope==='constructor');
 let active=0,stale=0;for(const r of audit){const card=by.get(r.id.slice(12));if(sha(JSON.stringify([card.prompt,card,null,null]))!==r.promptDigest){assert.equal(weights[card.id],1.2);stale++;continue;}
 active++;assert.deepEqual(card,r.actualPayload);assert.equal(weights[card.id],r.decision==='pass'?1.2:r.hardFailures.length?0:.55);}
 assert.equal(active,47);assert.equal(stale,10);
 const wrong=by.get('b10-wr-001');assert.equal(wrong.prompt,'Кто в сказке потерял хрустальную туфельку?');assert.equal(wrong.answer,'Золушка');
 const p=spec('wrong',{topics:['childhood'],mode:'selected',intensity:1,editorialPriority:weights});
 assert.deepEqual(eligibleCards(all.filter(c=>c.game==='wrong'),p).map(c=>c.id),['b10-wr-001']);
 assert.throws(()=>selectTopicDeck(all.filter(c=>c.game==='wrong'),{...p,count:3}),{code:'INSUFFICIENT_CARDS',available:1,requested:3});
});

test('audit D exact six constructor-only substitutions and fifty-one current reviewed payloads, two held hard-stops remain excluded',async()=>{
 const {activeTopicCatalogV40Repair,activeTopicCatalogV41AuditD}=await import('../src/games/lazy-topic-catalog.ts');const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV41AuditD.load(g)))).flat();const by=new Map(all.map(c=>[c.id,c]));const proof=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d-repair2/previous-priority-proof.json',import.meta.url),'utf8'));const weights=Object.fromEntries(proof.records.map(r=>[r.id.slice(12),r.weight]));const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV40Repair.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d/ledger.json',import.meta.url),'utf8')),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
 assert.equal(previous.length,3231);assert.equal(all.length,3231);assert.equal(changes.size,6);
 for(const old of previous){const d=changes.get(old.id);if(!d)assert.deepEqual(by.get(old.id),old);else{
 assert.deepEqual(d.before,old);assert.equal(editorialPriorityFor([old])[old.id],undefined);assert.deepEqual(by.get(old.id),d.after);assert.equal(weights[old.id],1.2);for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(d.before[field],d.after[field]);
 }}
 const audit=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d/audit-d-review.json',import.meta.url),'utf8')).filter(r=>r.reviewContext.scope==='constructor');
 assert.equal(audit.length,57);let active=0,stale=0,held=0;
 for(const r of audit){const card=by.get(r.id.slice(12));assert.ok(card);if(sha(JSON.stringify([card.prompt,card,null,null]))!==r.promptDigest){assert.equal(changes.get(card.id)?.priorDigest,r.promptDigest);stale++;continue;}
 active++;assert.deepEqual(card,r.actualPayload);const rec=proof.records.find(x=>x.id===r.id);assert.ok(rec.evidence.some(x=>x.path.endsWith('/v41-audit-d/audit-d-review.json')));assert.equal(weights[card.id],r.decision==='pass'?1.2:r.hardFailures.length?0:.55);if(r.hardFailures.length)held++;}
 assert.equal(active,51);assert.equal(stale,6);assert.equal(held,2);assert.equal(weights['b11-wr-011'],0);assert.equal(weights['b10-wr-035'],0);
});

test('final exact two approved D repairs restore held slots with unchanged tags/age and old exact payloads inert',async()=>{
 const {activeTopicCatalogV41AuditD,activeTopicCatalogV40Final}=await import('../src/games/lazy-topic-catalog.ts');const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV40Final.load(g)))).flat();const by=new Map(all.map(c=>[c.id,c]));const priorE=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-e/previous-priority-proof.json',import.meta.url),'utf8'));const weights=Object.fromEntries(priorE.records.map(r=>[r.id.slice(12),r.weight]));const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV41AuditD.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d-repair2/ledger.json',import.meta.url),'utf8')),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
 const pre=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d-repair2/previous-priority-proof.json',import.meta.url),'utf8'));const oldWeights=Object.fromEntries(pre.records.map(r=>[r.id.slice(12),r.weight]));
 assert.equal(previous.length,3231);assert.equal(all.length,3231);assert.equal(changes.size,2);
 for(const old of previous){const d=changes.get(old.id);if(!d)assert.deepEqual(by.get(old.id),old);else{
 assert.deepEqual(d.before,old);assert.equal(oldWeights[old.id],0);assert.equal(editorialPriorityFor([old])[old.id],undefined);assert.deepEqual(by.get(old.id),d.after);assert.equal(weights[old.id],1.2);
 for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(d.before[field],d.after[field]);
 }}
 const audit=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-d/audit-d-review.json',import.meta.url),'utf8')).filter(r=>r.reviewContext.scope==='constructor');
 let active=0,stale=0;for(const r of audit){const card=by.get(r.id.slice(12));if(sha(JSON.stringify([card.prompt,card,null,null]))!==r.promptDigest){assert.equal(weights[card.id],1.2);stale++;continue;}
 active++;assert.deepEqual(card,r.actualPayload);assert.equal(weights[card.id],r.decision==='pass'?1.2:r.hardFailures.length?0:.55);}
 assert.equal(active,49);assert.equal(stale,8);
 const wrong=all.filter(c=>c.game==='wrong'),safe=spec('wrong',{topics:['darkHumor','absurd'],mode:'selected',match:'all',intensity:3,editorialPriority:weights}),adult=spec('wrong',{topics:['dirtyHumor','uncensored'],mode:'selected',match:'all',intensity:5,audience:'adult',adultConsent:true,editorialPriority:weights});
 assert.ok(eligibleCards(wrong,safe).some(c=>c.id==='b11-wr-011'&&c.answer==='Ни одной'));assert.ok(eligibleCards(wrong,adult).some(c=>c.id==='b10-wr-035'&&c.answer==='Нисколько'));
 assert.throws(()=>eligibleCards(wrong,{...adult,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});assert.ok(!eligibleCards(wrong,safe).some(c=>c.adult));
});

test('audit E exact ten constructor-only independently approved replacements, 68 current review rows and 570 historical distinct IDs',async()=>{
 const {activeTopicCatalogV40Final,activeTopicCatalogV41Final}=await import('../src/games/lazy-topic-catalog.ts');const all=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV41Final.load(g)))).flat();const by=new Map(all.map(c=>[c.id,c]));const previous=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV40Final.load(g)))).flat();
 const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-e/ledger.json',import.meta.url),'utf8')),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
 assert.equal(previous.length,3231);assert.equal(all.length,3231);assert.equal(changes.size,10);
 for(const old of previous){const d=changes.get(old.id);if(!d)assert.deepEqual(by.get(old.id),old);else{
 assert.deepEqual(d.before,old);assert.equal(editorialPriorityFor([old])[old.id],undefined);assert.deepEqual(by.get(old.id),d.after);assert.equal(weights[old.id],1.2);for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(d.before[field],d.after[field]);
 }}
 const audit=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v41-audit-e/audit-e-review.json',import.meta.url),'utf8')).filter(r=>r.reviewContext.scope==='constructor');
 assert.equal(audit.length,78);let active=0,stale=0,held=0;
 for(const r of audit){const card=by.get(r.id.slice(12));assert.ok(card);if(sha(JSON.stringify([card.prompt,card,null,null]))!==r.promptDigest){assert.equal(changes.get(card.id)?.priorDigest,r.promptDigest);stale++;continue;}
 active++;assert.deepEqual(card,r.actualPayload);const rec=proof.records.find(x=>x.id===r.id);assert.ok(rec.evidence.some(x=>x.path.endsWith('/v41-audit-e/audit-e-review.json')));assert.equal(weights[card.id],r.decision==='pass'?1.2:r.hardFailures.length?0:.55);if(r.hardFailures.length)held++;}
 assert.equal(active,68);assert.equal(stale,10);assert.equal(held,0);
 const sources=['v37-constructor-priority/independent-audit105.json','v38-constructor16/audit-b-review.json','v40-audit-c/audit-c-review.json','v41-audit-d/audit-d-review.json','v41-audit-e/audit-e-review.json'];
 const reviews=sources.flatMap(f=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/'+f,import.meta.url),'utf8')));
 assert.equal(reviews.length,570);assert.equal(new Set(reviews.map(r=>r.id)).size,570);assert.equal(new Set(reviews.map(r=>r.promptDigest)).size,570);
});
