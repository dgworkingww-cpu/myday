import {reviewOrdinaryV55P} from "../src/games/editorial-ordinary-v55-p.ts";
import {reviewOrdinaryV53N} from "../src/games/editorial-ordinary-v53-n.ts";
import {reviewOrdinaryV50L} from "../src/games/editorial-ordinary-v50-l.ts";
import {reviewOrdinaryV47K} from "../src/games/editorial-ordinary-v47-k.ts";
import {reviewOrdinaryV46J} from "../src/games/editorial-ordinary-v46-j.ts";
import {reviewOrdinaryV45,ordinaryChangesV45} from "../src/games/editorial-ordinary-v45.ts";
import {reviewOrdinaryV44} from "../src/games/editorial-ordinary-v44.ts";
import {reviewV54Local} from "../src/games/editorial-stock-v54-local.ts";
import {reviewLatestStock} from "../src/games/editorial-stock-v49.ts";
import {refineOrdinaryV25} from "../src/games/editorial-local-v25.ts";
import {reviewRemainingStock} from "../src/games/editorial-local-remaining-v25.ts";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spicy14} from '../src/games/spicy-v14.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups,trendingDeck} from '../src/games/trending-data.ts';
const moods=['party','memes','smart','spicy','holiday'];
const groups={};
for(const k of ['truth','dare','never','lie','who','five','charades','alias'])groups[k]=m=>moodPrompts(k,m);
groups.spy=moodSpyPlaces;
for(const [k,v] of Object.entries({flag:flagGroups,sync:syncGroups,identity:identityGroups}))groups[k]=m=>freshDeck(v,m,()=>.999);
for(const [k,v] of Object.entries({imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups}))groups[k]=m=>trendingDeck(v,m,()=>.999);
test('all adult decks use new explicitly selected cards with previous capacity; clean mix excludes adult cards',()=>{
 assert.equal(Object.keys(groups).length,15);
 assert.equal(Object.values(spicy14).reduce((a,b)=>a+b.length,0),195);
 for(const [k,fn] of Object.entries(groups)){
   assert.equal(fn('spicy').length,spicy14[k].length,k);
   const reviewed=reviewOrdinaryV55P(k,"spicy",reviewOrdinaryV53N(k,"spicy",reviewOrdinaryV50L(k,"spicy",reviewOrdinaryV47K(k,"spicy",reviewOrdinaryV46J(k,"spicy",reviewOrdinaryV45(k,"spicy",reviewOrdinaryV44(k,"spicy",reviewV54Local(k,"spicy",reviewLatestStock(k,"spicy",reviewRemainingStock(k,refineOrdinaryV25(k,"spicy",spicy14[k])))))))))));assert.deepEqual(fn('spicy'),reviewed,k);
   const mix=new Set(fn('mix').map(JSON.stringify));
   for(const c of reviewed)assert.ok(!mix.has(JSON.stringify(c)),k);
 }
});
test('all games have exact disjoint mode decks, short charades, and valid card structures',()=>{
 for(const [k,fn] of Object.entries(groups)){
  const seen=new Set();
  for(const m of moods){
   assert.ok(fn(m).length>=10,k+' '+m);
   for(const c of fn(m)){
    const key=JSON.stringify(c);assert.ok(!seen.has(key),k+' '+m+' '+key);seen.add(key);
    if(k==='charades')assert.ok(c.split(/\s+/).length<=3,c);
    if(k==='spy')assert.equal(c.length,7);
    if(k==='sync'){assert.equal(c.choices.length,3);assert.equal(new Set(c.choices).size,3)}
    if(k==='alias')assert.equal(new Set(c.forbidden).size,3);
   }
  }
 }
});
