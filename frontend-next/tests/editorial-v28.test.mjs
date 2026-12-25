import {restoreV54V55HistoricalRow} from "./editorial-history-v54-v55.mjs";
import {restoreAuditedHistoricalOverlaps} from "./editorial-overlap-history-v46-v49.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {constructorChangesV28,reviewV28Topics} from '../src/games/editorial-topics-v28.ts';
import {constructorChangesV36} from '../src/games/editorial-topics-v36.ts';
import {constructorChangesV37} from '../src/games/editorial-topics-v37.ts';
import {constructorChangesV37b} from '../src/games/editorial-topics-v37b.ts';
import {constructorChangesV39} from '../src/games/editorial-topics-v39.ts';
import {constructorChangesV49} from "../src/games/editorial-topics-v49.ts";
import {constructorChangesV46} from "../src/games/editorial-topics-v46.ts";
import {constructorChangesV45} from "../src/games/editorial-topics-v45.ts";
import {constructorChangesV44} from "../src/games/editorial-topics-v44.ts";
import {constructorChangesV43} from "../src/games/editorial-topics-v43.ts";
import {constructorChangesV42} from "../src/games/editorial-topics-v42.ts";
import {constructorChangesV41} from "../src/games/editorial-topics-v41.ts";
import {constructorChangesV40} from '../src/games/editorial-topics-v40.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups,trendingDeck} from '../src/games/trending-data.ts';
import {newPartyDeck,newPartyMeta} from '../src/games/new-party-data.ts';
const fresh={flag:flagGroups,sync:syncGroups,identity:identityGroups},trending={imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups};
const get=(g,m)=>g==='spy'?moodSpyPlaces(m):fresh[g]?freshDeck(fresh[g],m,()=>.999999):trending[g]?trendingDeck(trending[g],m,()=>.999999):g in newPartyMeta?newPartyDeck(g,m):moodPrompts(g,m);
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const pairKey=p=>p.map(norm).sort().join(' | ');
const stockKey=(g,c)=>g==='imposter'?pairKey(c):g==='alias'?norm(c.word):g==='sync'?norm(c.prompt):['spy','identity','wrong'].includes(g)?norm(c[0]):norm(c);
const ctorKey=c=>c.game==='imposter'?pairKey(c.pair):norm(c.prompt);
const moods=['party','memes','smart','spicy','holiday'];
const by=new Map(constructorChangesV28.map(r=>[r.id,r]));
// On preview baseline, exact original cards exist. On integration, reversible patch values
// reconstruct every prior row so test still proves old fields, all untouched metadata and new values.
// Reverse exact independently accepted later edits in newest-to-oldest order only
// for IDs targeted by this historical revision. Assert each latest active value,
// then require the original historical after/before fields exactly as before.
async function snapshot(){
 const loaded=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();
 const superseded=[["V49",constructorChangesV49],["V46",constructorChangesV46],["V45",constructorChangesV45],["V44",constructorChangesV44],["V43",constructorChangesV43],["V42",constructorChangesV42],["V41",constructorChangesV41],["V40",constructorChangesV40],["V39",constructorChangesV39],["V37b",constructorChangesV37b],["V37",constructorChangesV37],["V36",constructorChangesV36]].map(([label,rows])=>[label,new Map(rows.map(r=>[r.id,r]))]);
 return loaded.map(c=>{const r=by.get(c.id);if(!r)return c;c=restoreV54V55HistoricalRow(c);
  for(const [label,changes] of superseded){const latest=changes.get(c.id);if(!latest)continue;for(const [k,v] of Object.entries(latest.after))assert.deepEqual(c[k],v,c.id+' actual '+label);c={...c,...latest.before};}
  for(const [k,v] of Object.entries(r.after))assert.deepEqual(c[k],v,c.id+' actual lazy selector');return {...c,...r.before};
 });
}
test('150 real stable IDs revised, all metadata and 3335-row count, 81 adult, mechanics and topic filtering retained',async()=>{
 const raw=await snapshot(),reviewed=reviewV28Topics(raw);assert.equal(constructorChangesV28.length,150);assert.equal(by.size,150);assert.equal(raw.length,3335);assert.equal(reviewed.length,raw.length);validateCatalog(reviewed);
 assert.equal(new Set(reviewed.map(c=>norm(c.prompt))).size,reviewed.length);
 let adult=0,changed=0;
 for(let i=0;i<raw.length;i++){
  const c=raw[i],r=by.get(c.id),x=reviewed[i];if(!r){assert.deepEqual(x,c);continue;}
  changed++;if(c.adult)adult++;
  for(const [k,v] of Object.entries(r.before))assert.deepEqual(c[k],v,c.id+' before');
  for(const [k,v] of Object.entries(r.after))assert.deepEqual(x[k],v,c.id+' after');
  assert.deepEqual({...x,...r.before},c,c.id+' metadata');
  if(x.game==='charades')assert.ok(x.prompt.split(/\s+/).length<=3,x.id);
  if(x.game==='alias')assert.equal(new Set(x.forbidden).size,3);
  if(x.game==='sync')assert.equal(new Set(x.choices).size,3);
  if(x.game==='spy')assert.equal(new Set(x.roles).size,6);
  if(x.game==='imposter')assert.equal(new Set(x.pair).size,2);
  if(x.game==='wrong'){assert.ok(x.prompt.endsWith('?'));assert.ok(x.answer);}
  if(x.game==='never')assert.ok(!/^я никогда не/i.test(x.prompt));
  if(x.game==='five')assert.ok(/^(назови )?три /i.test(x.prompt));
  const options={game:x.game,count:1,seed:'v28',topics:x.topics.slice(0,1),mode:'selected',intensity:5,audience:x.adult?'adult':'safe',adultConsent:x.adult};
  assert.ok(eligibleCards(reviewed,options).some(y=>y.id===x.id),x.id);
  if(x.adult)assert.ok(!eligibleCards(reviewed,{...options,audience:'safe',adultConsent:false,topics:[],mode:'random'}).some(y=>y.id===x.id),x.id);
 }
 assert.equal(changed,150);assert.equal(adult,81);assert.equal(new Set(reviewed.filter(c=>by.has(c.id)).map(c=>c.game)).size,19);
});
test('all active ordinary and constructor prompts retain precisely historic overlap set, no new exact collisions',async()=>{
 const reviewed=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();let oldRows=0;const collisions=[];
 for(const game of GAME_IDS.filter(g=>g!=='svoyak')){const stock=moods.flatMap(m=>get(game,m)),keys=new Set(stock.map(c=>stockKey(game,c)));oldRows+=stock.length;
 for(const c of reviewed.filter(c=>c.game===game)){if(keys.has(ctorKey(c)))collisions.push(game+'|'+ctorKey(c));}}
 assert.equal(oldRows,1842);
 assert.deepEqual((await restoreAuditedHistoricalOverlaps(collisions)).sort(),['identity|плаксик','imposter|бекрумс | пустой тц','imposter|комплимент | подкат','identity|черемша','alias|хлопушка','alias|кликбейт','alias|презерватив','alias|бенгальский огонь','alias|караоке','alias|любовный треугольник','spy|елочный базар','imposter|апельсин | мандарин','imposter|магазин белья | секс шоп'].sort());
});
