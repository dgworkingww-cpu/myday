import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {activeTopicCatalogV54Final,activeTopicCatalogV55OOnly as activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,GAME_IDS,validateCatalog} from '../src/games/topics-v15/party-topic-engine.ts';
import {ordinaryChangesV53O} from '../src/games/editorial-ordinary-v53-o.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {trendingDeck,wrongGroups} from '../src/games/trending-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
const read=n=>JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v53-o-accepted-only/'+n,import.meta.url)));
const ledger=read('ledger.json'),prior=read('previous-priority-proof.json'),oldWeight=Object.fromEntries(prior.records.map(x=>[x.id.slice(12),x.weight]));
const all=async cat=>(await Promise.all(GAME_IDS.filter(g=>g!=='caption').map(g=>cat.load(g)))).flat();
const before=await all(activeTopicCatalogV54Final),after=await all(activeTopicCatalog),by=new Map(after.map(c=>[c.id,c])),weights=editorialPriorityFor(after),changes=new Map(ledger.rows.map(r=>[r.after.id,r]));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
test('O exact 18 constructor replacements, no additions, all prior other payloads and priority preserved',()=>{
 assert.equal(before.length,3570);assert.equal(after.length,3570);assert.equal(changes.size,18);validateCatalog(after);
 for(const c of before){const d=changes.get(c.id);if(!d){assert.deepEqual(by.get(c.id),c);assert.equal(weights[c.id],oldWeight[c.id]);}else{
 assert.deepEqual(c,d.before);assert.deepEqual(by.get(c.id),d.after);assert.equal(digest([c.prompt,c,null,null]),d.priorDigest);assert.equal(digest([d.after.prompt,d.after,null,null]),d.runtimeDigest);assert.equal(weights[c.id],1.2);assert.equal(editorialPriorityFor([c])[c.id],undefined);
 for(const field of ['id','game','topics','intensity','adult'])assert.deepEqual(c[field],d.after[field]);
 }}
 assert.equal(ledger.ordinaryRows.length,4);assert.equal(ledger.futureQuizRows.length,1);
});
test('O exact cards respect selected topics, history and adult consent',()=>{
 for(const r of changes.values()){const c=r.after,cards=after.filter(x=>x.game===c.game),q={game:c.game,topics:c.topics,mode:'selected',match:'all',count:1,intensity:c.intensity,exactIntensity:true,audience:c.adult?'adult':'safe',adultConsent:c.adult,editorialPriority:weights,seed:'o55'};
 assert.ok(eligibleCards(cards,q).some(x=>x.id===c.id));assert.ok(!eligibleCards(cards,{...q,history:[c.id]}).some(x=>x.id===c.id));
 if(c.adult){assert.throws(()=>eligibleCards(cards,{...q,adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});assert.ok(!eligibleCards(cards,{...q,topics:[],mode:'random',audience:'safe',adultConsent:false}).some(x=>x.id===c.id));}
 }
});
test('4 exact ordinary replacements on actual local selectors; safe Mix contains only non-adult approved corrections',()=>{
 for(const r of ordinaryChangesV53O){const deck=m=>r.game==='wrong'?trendingDeck(wrongGroups,m,()=>.99999):r.game==='auction'?newPartyDeck(r.game,m):moodPrompts(r.game,m),has=(d,x)=>d.some(v=>JSON.stringify(v)===JSON.stringify(x));
 assert.ok(has(deck(r.mood),r.afterPayload));assert.ok(!has(deck(r.mood),r.beforePayload));assert.equal(has(deck('mix'),r.afterPayload),!r.adult);
 for(const m of ['party','memes','smart','spicy','holiday'].filter(m=>m!==r.mood))assert.ok(!has(deck(m),r.afterPayload));
 }
});
