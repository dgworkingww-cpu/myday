import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
import {activeTopicCatalogV51GrowthA,activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const d='../docs/editorial-sources/iterations/v51-original-growth-b/',ledger=JSON.parse(readFileSync(d+'ledger.json')),w0=Object.fromEntries(JSON.parse(readFileSync(d+'previous-priority-proof.json')).records.map(r=>[r.id.slice(12),r.weight])),groups=new Map();
for(const r of ledger.rows){const c=r.after,k=[c.game,c.topics.at(-1),c.adult?'adult':'safe'].join('|');groups.set(k,[...(groups.get(k)??[]),r]);}
const out=[];
for(const [key,rows] of groups){const [game,topic,audience]=key.split('|'),old=await activeTopicCatalogV51GrowthA.load(game),next=await activeTopicCatalog.load(game),w=editorialPriorityFor(next),before=[],after=[],beforeExact=[],afterExact=[];
 for(const intensity of [1,2,3,4,5]){const p={game,topics:[topic],mode:'selected',count:1,intensity,audience,adultConsent:audience==='adult',match:'any',seed:'growth51b'};
  before.push(eligibleCards(old,{...p,editorialPriority:w0}).length);after.push(eligibleCards(next,{...p,editorialPriority:w}).length);beforeExact.push(eligibleCards(old,{...p,exactIntensity:true,editorialPriority:w0}).length);afterExact.push(eligibleCards(next,{...p,exactIntensity:true,editorialPriority:w}).length);}
 assert.deepEqual(before,rows[0].poolBefore);assert.deepEqual(beforeExact,rows[0].poolBeforeExactIntensity);assert.equal(after[4]-before[4],rows.length);out.push({game,topic,audience,before,after,beforeExact,afterExact,added:rows.map(r=>r.id)});}
assert.equal(groups.size,23);assert.equal(out.filter(r=>r.after[4]>=3).length,20);console.log(JSON.stringify(out,null,2))
