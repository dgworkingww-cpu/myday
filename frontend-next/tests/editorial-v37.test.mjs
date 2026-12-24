import {restoreAuditedHistoricalOverlaps} from "./editorial-overlap-history-v46-v49.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stockChangesV37,reviewV37Stock} from '../src/games/editorial-stock-v37.ts';
import {constructorChangesV37,reviewV37Topics} from '../src/games/editorial-topics-v37.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups,trendingDeck} from '../src/games/trending-data.ts';
import {newPartyDeck,newPartyMeta} from '../src/games/new-party-data.ts';
const fresh={flag:flagGroups,sync:syncGroups,identity:identityGroups},trending={imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups};
const get=(g,m)=>g==='spy'?moodSpyPlaces(m):fresh[g]?freshDeck(fresh[g],m,()=>.999999):trending[g]?trendingDeck(trending[g],m,()=>.999999):g in newPartyMeta?newPartyDeck(g,m):moodPrompts(g,m);
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim(),key=JSON.stringify;
const pairKey=p=>p.map(norm).sort().join(' | ');
const stockKey=(g,c)=>g==='imposter'?pairKey(c):g==='alias'?norm(c.word):g==='sync'?norm(c.prompt):['spy','identity','wrong'].includes(g)?norm(c[0]):norm(c);
const ctorKey=c=>c.game==='imposter'?pairKey(c.pair):norm(c.prompt);
const moods=['party','memes','smart','spicy','holiday'];
test('7 gate-approved ordinary replacements across exact mood pools, same payloads/counts, strict context',()=>{
 assert.equal(stockChangesV37.length,7);assert.equal(stockChangesV37.filter(r=>r.mood==='party').length,2);assert.equal(stockChangesV37.filter(r=>r.mood==='smart').length,1);assert.equal(stockChangesV37.filter(r=>r.mood==='memes').length,2);
 for(const game of new Set(stockChangesV37.map(r=>r.game))){
  const all=moods.flatMap(m=>get(game,m));assert.equal(new Set(all.map(c=>stockKey(game,c))).size,all.length,game);
  const mix=get(game,'mix').map(key),clean=['party','memes','smart'].flatMap(m=>get(game,m)).map(key);assert.deepEqual([...mix].sort(),clean.sort());
  for(const r of stockChangesV37.filter(r=>r.game===game)){
   const deck=get(game,r.mood).map(key);assert.equal(deck.filter(x=>x===key(r.after)).length,1,game+' '+key(r.after));assert.ok(!deck.includes(key(r.before)));
   assert.deepEqual(reviewV37Stock(game,r.mood,[r.before]),[r.after]);
   assert.equal(mix.includes(key(r.after)),['party','memes','smart'].includes(r.mood));
   for(const m of moods.filter(m=>m!==r.mood))assert.ok(!get(game,m).map(key).includes(key(r.after)),game+' '+m+' leakage');
   const c=r.after;if(game==='spy')assert.equal(new Set(c).size,7);if(game==='imposter')assert.equal(new Set(c).size,2);if(game==='sync')assert.equal(new Set(c.choices).size,3);
   if(game==='alias')assert.equal(new Set(c.forbidden).size,3);if(game==='wrong')assert.ok(c[0].endsWith('?')&&c[1]);if(game==='charades')assert.ok(c.split(/\s+/).length<=3);if(game==='five')assert.ok(/^три /i.test(c));
  }
 }
});
test('12 gate-approved stable constructor cards appear through actual lazy catalog and all selected topics isolate correctly',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat(),by=new Map(constructorChangesV37.map(r=>[r.id,r]));
 assert.equal(by.size,12);assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);
 let n=0;for(const c of all){const p=by.get(c.id);if(!p)continue;n++;assert.ok(c.topics.length>0);
 for(const [k,v] of Object.entries(p.after))assert.deepEqual(c[k],v,c.id+' actual');
 const before={...c,...p.before};assert.deepEqual(reviewV37Topics([before]),[c]);assert.deepEqual({...c,...p.before},before);
 if(c.game==='charades')assert.ok(c.prompt.split(/\s+/).length<=3);if(c.game==='alias')assert.equal(new Set(c.forbidden).size,3);if(c.game==='sync')assert.equal(new Set(c.choices).size,3);if(c.game==='spy')assert.equal(new Set(c.roles).size,6);if(c.game==='imposter')assert.equal(new Set(c.pair).size,2);if(c.game==='wrong')assert.ok(c.prompt.endsWith('?')&&c.answer);
 if(c.adult)assert.throws(()=>eligibleCards(all.filter(x=>x.game===c.game),{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'v37',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'v31',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(all.filter(x=>x.game===c.game),q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
 assert.equal(n,12);
});
test('ordinary+constructor current overlap identities remain precisely audited old thirteen',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat(),collisions=[];let n=0;
 for(const game of GAME_IDS.filter(g=>g!=='svoyak')){
  const stock=moods.flatMap(m=>get(game,m)),keys=new Set(stock.map(x=>stockKey(game,x)));n+=stock.length;
  for(const c of all.filter(c=>c.game===game))if(keys.has(ctorKey(c)))collisions.push(game+'|'+ctorKey(c));
 }
 assert.equal(n,1842);
 assert.deepEqual((await restoreAuditedHistoricalOverlaps(collisions)).sort(),['identity|плаксик','imposter|бекрумс | пустой тц','imposter|комплимент | подкат','identity|черемша','alias|хлопушка','alias|кликбейт','alias|презерватив','alias|бенгальский огонь','alias|караоке','alias|любовный треугольник','spy|елочный базар','imposter|апельсин | мандарин','imposter|магазин белья | секс шоп'].sort());
});


test('five V37 holds were not applied; only independently re-reviewed V37b revisions are now actual',async()=>{
 const held=[
  {
    "id": "ordinary:charades:holiday:18c1c83a9f242fd8307b",
    "inventoryId": "ordinary:charades:holiday:18c1c83a9f242fd8307b",
    "game": "charades",
    "mood": "holiday",
    "scope": "ordinary",
    "before": "Куранты",
    "after": "Часы бьют полночь"
  },
  {
    "id": "b09-ch-040",
    "inventoryId": "constructor:b09-ch-040",
    "game": "charades",
    "mood": null,
    "scope": "constructor",
    "before": {
      "prompt": "Кавалер с цветами"
    },
    "after": {
      "prompt": "Пошлое селфи крашу"
    }
  },
  {
    "id": "ordinary:charades:memes:7685c50280ff4988b997",
    "inventoryId": "ordinary:charades:memes:7685c50280ff4988b997",
    "game": "charades",
    "mood": "memes",
    "scope": "ordinary",
    "before": "Пчёлок уважать",
    "after": "Пчёлка на скамейке"
  },
  {
    "id": "ordinary:charades:party:dfd2fbc386c4129db2a4",
    "inventoryId": "ordinary:charades:party:dfd2fbc386c4129db2a4",
    "game": "charades",
    "mood": "party",
    "scope": "ordinary",
    "before": "Повар",
    "after": "Повар тушит пожар"
  },
  {
    "id": "b09-al-017",
    "inventoryId": "constructor:b09-al-017",
    "game": "alias",
    "mood": null,
    "scope": "constructor",
    "before": {
      "prompt": "Подстава",
      "forbidden": [
        "обман",
        "ловушка",
        "подсунуть"
      ]
    },
    "after": {
      "prompt": "Троянский конь",
      "forbidden": [
        "лошадь",
        "греки",
        "дерево"
      ]
    }
  }
];
 const revisions=[
  {
    "id": "ordinary:charades:holiday:18c1c83a9f242fd8307b",
    "inventoryId": "ordinary:charades:holiday:18c1c83a9f242fd8307b",
    "after": "Снеговик ест морковь"
  },
  {
    "id": "b09-ch-040",
    "inventoryId": "constructor:b09-ch-040",
    "after": {
      "prompt": "Подкат в стрингах"
    }
  },
  {
    "id": "ordinary:charades:memes:7685c50280ff4988b997",
    "inventoryId": "ordinary:charades:memes:7685c50280ff4988b997",
    "after": "Тупая фрукта висит"
  },
  {
    "id": "ordinary:charades:party:dfd2fbc386c4129db2a4",
    "inventoryId": "ordinary:charades:party:dfd2fbc386c4129db2a4",
    "after": "Диджей взбивает яйца"
  },
  {
    "id": "b09-al-017",
    "inventoryId": "constructor:b09-al-017",
    "after": {
      "prompt": "Хомяк-предатель",
      "forbidden": [
        "грызун",
        "предательство",
        "клетка"
      ]
    }
  }
];
 for(const r of held){const revision=revisions.find(x=>x.inventoryId===r.inventoryId);assert.ok(revision);
  if(r.scope==='ordinary'){const deck=get(r.game,r.mood);assert.deepEqual(reviewV37Stock(r.game,r.mood,[r.before]),[r.before]);assert.equal(deck.filter(c=>key(c)===key(revision.after)).length,1);assert.ok(!deck.some(c=>key(c)===key(r.after)));}else{const c=(await topicCatalog.load(r.game)).find(c=>c.id===r.id);assert.ok(c);for(const[k,v]of Object.entries(revision.after))assert.deepEqual(c[k],v);assert.deepEqual(reviewV37Topics([{...c,...r.before}]),[{...c,...r.before}]);assert.notDeepEqual({...c,...r.after},c);}}

});
