import {readFileSync} from 'node:fs';
import {activeTopicCatalog,activeTopicCatalogV43G} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,selectTopicDeck,GAME_IDS,adultTopic} from '../src/games/topics-v15/party-topic-engine.ts';
import assert from 'node:assert/strict';
const base=JSON.parse(readFileSync(process.argv[2],'utf8'));
const oldWeights=Object.fromEntries(base.records.map(r=>[r.id.slice(12),r.weight]));
const old= (await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalogV43G.load(g)))).flat();
const next=(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>activeTopicCatalog.load(g)))).flat();
const w=editorialPriorityFor(next),missing=[],below3=[],decreases=[],refills=[],all={singles:0,pairs:0,random:0};
const added=next.filter(c=>!old.some(x=>x.id===c.id)),addedIds=new Set(added.map(c=>c.id));assert.equal(old.length,3349);assert.equal(next.length,old.length+67);assert.equal(addedIds.size,67);assert.equal(new Set(next.map(c=>c.id)).size,next.length);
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
const newQuarantine=next.filter(c=>w[c.id]===0&&oldWeights[c.id]!==0).map(c=>c.id).sort(),qSet=new Set(newQuarantine);
const quarantine={added:added.length,ids:newQuarantine,allDecreasesExactQuarantine:decreases.every(r=>r.before-r.after===r.removed.length-r.restored.length&&r.removed.every(id=>qSet.has(id))&&r.restored.every(id=>addedIds.has(id))),priorSmallPoolsReduced:decreases.filter(r=>r.before<3),minimumBefore:Math.min(...decreases.map(r=>r.before)),minimumAfter:Math.min(...decreases.map(r=>r.after)),allDecreases:decreases};
console.log(JSON.stringify({quarantine,total:Object.values(all).reduce((a,b)=>a+b,0),all,oldWeights:Object.keys(oldWeights).length,newWeights:Object.keys(w).length,refills,missing,below3,decreases:reduced(decreases)},null,2));
// Diagnostic proof is separate; --gate remains unchanged and MUST fail on decreases.
if(process.argv.includes('--verify-quarantine')){
 assert.equal(newQuarantine.length,7);assert.equal(quarantine.allDecreasesExactQuarantine,true);
 assert.equal(below3.length,0);assert.equal(missing.length,6);assert.ok(missing.every(r=>r.game==='identity'&&r.before===1&&r.after===0&&r.removed.length===1&&r.removed[0]==='b10-id-024'));
 for(const id of newQuarantine){const source=next.find(c=>c.id===id);assert.ok(source);assert.deepEqual(source,old.find(c=>c.id===id));assert.equal(w[id],0);assert.notEqual(oldWeights[id],0);}
}

// Final release gate (diagnostic mode can still report incomplete candidate).
if(process.argv.includes('--gate')){
 assert.equal(missing.length,0,'Newly empty strict filter combinations');
 assert.equal(below3.length,0,'Newly sub-three strict filter combinations');
 assert.equal(decreases.length,0,'New strict eligibility decreases');
}

