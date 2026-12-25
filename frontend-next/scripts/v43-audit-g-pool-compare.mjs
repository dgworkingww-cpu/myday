import {readFileSync} from 'node:fs';
import {activeTopicCatalog,activeTopicCatalogV43Sparse} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,selectTopicDeck,GAME_IDS,adultTopic} from '../src/games/topics-v15/party-topic-engine.ts';
import assert from 'node:assert/strict';
const base=JSON.parse(readFileSync(process.argv[2],'utf8'));
const oldWeights=Object.fromEntries(base.records.map(r=>[r.id.slice(12),r.weight]));
const old= (await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV43Sparse.load(g)))).flat();
const next=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalog.load(g)))).flat();
const w=editorialPriorityFor(next),missing=[],below3=[],decreases=[],refills=[],all={singles:0,pairs:0,random:0};
assert.equal(old.length,next.length);assert.equal(new Set(next.map(c=>c.id)).size,next.length);
for(const game of GAME_IDS.filter(g=>g!=='caption'&&g!=='svoyak')){
 const o=old.filter(c=>c.game===game),n=next.filter(c=>c.game===game);if(!o.length)continue;
 const topics=[...new Set(o.flatMap(c=>c.topics))].sort();const ow=Object.fromEntries(o.filter(c=>oldWeights[c.id]!==undefined).map(c=>[c.id,oldWeights[c.id]])),nw=Object.fromEntries(n.filter(c=>w[c.id]!==undefined).map(c=>[c.id,w[c.id]]));
 const selections=[[]];for(const t of topics)selections.push([t]);for(let a=0;a<topics.length;a++)for(let b=a+1;b<topics.length;b++)selections.push([topics[a],topics[b]]);
 for(const chosen of selections)for(const audience of ['safe','mixed','adult'])for(const intensity of [1,2,3,4,5])for(const exactIntensity of [false,true])for(const match of chosen.length===2?['any','all']:['any']){
  if(audience==='safe'&&chosen.some(adultTopic))continue;
  const p={game,topics:chosen,mode:chosen.length?'selected':'random',count:1,intensity,exactIntensity,audience,adultConsent:audience!=='safe',match,seed:'v42-f-audit'};
  const a=eligibleCards(o,{...p,editorialPriority:ow}),b=eligibleCards(n,{...p,editorialPriority:nw});const lid=new Set(a.map(c=>c.id)),nid=new Set(b.map(c=>c.id));
  all[chosen.length===2?'pairs':chosen.length===1?'singles':'random']++;
  const rec={game,topics:chosen,audience,intensity,exactIntensity,match,before:a.length,after:b.length,removed:[...lid].filter(k=>!nid.has(k)),restored:[...nid].filter(k=>!lid.has(k))};
  if(a.length>b.length)decreases.push(rec);
  if(a.length>0&&b.length===0)missing.push(rec);
  if(a.length>=3&&b.length<3)below3.push(rec);
  if(a.length<b.length&&chosen.length===1)refills.push(rec);

 }
}
const reduced=r=>({count:r.length,single:r.filter(x=>x.topics.length<=1).length,examples:r.filter(x=>x.topics.length<=1)});
const quarantineId='b10-wr-020';
const quarantine={id:quarantineId,allDecreasesExactOne:decreases.every(r=>r.game==='wrong'&&r.before-r.after===1&&r.removed.length===1&&r.removed[0]===quarantineId&&r.restored.length===0),priorSmallPoolsReduced:decreases.filter(r=>r.before<3),minimumBefore:Math.min(...decreases.map(r=>r.before)),minimumAfter:Math.min(...decreases.map(r=>r.after)),allDecreases:decreases};
console.log(JSON.stringify({quarantine,total:Object.values(all).reduce((a,b)=>a+b,0),all,oldWeights:Object.keys(oldWeights).length,newWeights:Object.keys(w).length,refills,missing,below3,decreases:reduced(decreases)},null,2));
// Final release gate (diagnostic mode can still report incomplete candidate).
if(process.argv.includes('--gate')){
 assert.equal(missing.length,0,'Newly empty strict filter combinations');
 assert.equal(below3.length,0,'Newly sub-three strict filter combinations');
 assert.equal(decreases.length,0,'New strict eligibility decreases');
}

// Separate proof of an intentionally quarantined hard-failure card. The normal
// --gate remains unchanged and MUST fail on any eligibility decrease.
if(process.argv.includes('--verify-quarantine')){
 assert.equal(decreases.length,590);assert.equal(quarantine.allDecreasesExactOne,true);
 assert.equal(missing.length,0);assert.equal(below3.length,0);assert.equal(quarantine.priorSmallPoolsReduced.length,0);
 const source=next.find(c=>c.id===quarantineId);assert.ok(source);assert.deepEqual(source,old.find(c=>c.id===quarantineId));assert.equal(w[quarantineId],0);assert.notEqual(oldWeights[quarantineId],0);
}
