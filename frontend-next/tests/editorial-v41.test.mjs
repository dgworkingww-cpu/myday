import {restoreAuditedHistoricalOverlaps} from "./editorial-overlap-history-v46-v49.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stockChangesV41,reviewV41Stock} from '../src/games/editorial-stock-v41.ts';
import {constructorChangesV41,reviewV41Topics} from '../src/games/editorial-topics-v41.ts';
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
test('3 gate-approved ordinary replacements across exact mood pools, same payloads/counts, strict context',()=>{
 assert.equal(stockChangesV41.length,3);assert.equal(stockChangesV41.filter(r=>r.mood==='spicy').length,0);assert.equal(stockChangesV41.filter(r=>r.mood==='memes').length,2);
 for(const game of new Set(stockChangesV41.map(r=>r.game))){
  const all=moods.flatMap(m=>get(game,m));assert.equal(new Set(all.map(c=>stockKey(game,c))).size,all.length,game);
  const mix=get(game,'mix').map(key),clean=['party','memes','smart'].flatMap(m=>get(game,m)).map(key);assert.deepEqual([...mix].sort(),clean.sort());
  for(const r of stockChangesV41.filter(r=>r.game===game)){
   const deck=get(game,r.mood).map(key);assert.equal(deck.filter(x=>x===key(r.after)).length,1,game+' '+key(r.after));assert.ok(!deck.includes(key(r.before)));
   assert.deepEqual(reviewV41Stock(game,r.mood,[r.before]),[r.after]);
   assert.equal(mix.includes(key(r.after)),['party','memes','smart'].includes(r.mood));
   for(const m of moods.filter(m=>m!==r.mood))assert.ok(!get(game,m).map(key).includes(key(r.after)),game+' '+m+' leakage');
   const c=r.after;if(game==='spy')assert.equal(new Set(c).size,7);if(game==='imposter')assert.equal(new Set(c).size,2);if(game==='sync')assert.equal(new Set(c.choices).size,3);
   if(game==='alias')assert.equal(new Set(c.forbidden).size,3);if(game==='wrong')assert.ok(c[0].endsWith('?')&&c[1]);if(game==='charades')assert.ok(c.split(/\s+/).length<=3);if(game==='five')assert.ok(/^три /i.test(c));
  }
 }
});
test('9 gate-approved stable constructor cards appear through actual lazy catalog and all selected topics isolate correctly',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat(),by=new Map(constructorChangesV41.map(r=>[r.id,r]));
 assert.equal(by.size,9);assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);
 let n=0;for(const c of all){const p=by.get(c.id);if(!p)continue;n++;assert.ok(c.topics.length>0);
 for(const [k,v] of Object.entries(p.after))assert.deepEqual(c[k],v,c.id+' actual');
 const before={...c,...p.before};assert.deepEqual(reviewV41Topics([before]),[c]);assert.deepEqual({...c,...p.before},before);
 if(c.game==='charades')assert.ok(c.prompt.split(/\s+/).length<=3);if(c.game==='alias')assert.equal(new Set(c.forbidden).size,3);if(c.game==='sync')assert.equal(new Set(c.choices).size,3);if(c.game==='spy')assert.equal(new Set(c.roles).size,6);if(c.game==='imposter')assert.equal(new Set(c.pair).size,2);if(c.game==='wrong')assert.ok(c.prompt.endsWith('?')&&c.answer);
 if(c.adult)assert.throws(()=>eligibleCards(all.filter(x=>x.game===c.game),{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'v38',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'v31',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(all.filter(x=>x.game===c.game),q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
 assert.equal(n,9);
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
const expected=[
  {
    "id": "b10-sy-006",
    "game": "sync",
    "prompt": "На чём наш человек сэкономит тысячу, потратив в итоге две?",
    "topics": [
      "money",
      "humor"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "choices": [
      "Поедет за скидкой на такси",
      "Купит три вместо одного",
      "Сам починит сломанный телефон"
    ]
  },
  {
    "id": "b09-co-025",
    "game": "court",
    "prompt": "Подсудимый устроил ревнивую сцену из-за того, что партнёр во сне назвал чужое имя.",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    }
  },
  {
    "id": "b11-wr-021",
    "game": "wrong",
    "prompt": "Какую кнопку нажмёшь, если интимное фото улетело не в тот чат?",
    "topics": [
      "adult",
      "adultChats",
      "awkwardConfession"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "answer": "Удалить"
  },
  {
    "id": "b06-ph-010",
    "game": "phone",
    "prompt": "Блогер снимает распаковку мусорного ведра.",
    "topics": [
      "socialMedia",
      "humor"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    }
  },
  {
    "id": "b10-wr-025",
    "game": "wrong",
    "prompt": "Как называют того, с кем ты расстался, но к кому нынешний партнёр до сих пор ревнует?",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "answer": "Бывший, бывшая"
  },
  {
    "id": "b15-ne-027",
    "game": "never",
    "prompt": "Я никогда не писал крашу «квартира свободна», пока мама жарила котлеты на кухне.",
    "topics": [
      "adult",
      "adultCrush",
      "adultFlirt"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b07-wh-019",
    "game": "who",
    "prompt": "Кто из нас услышит «ты красивый, когда молчишь» и назовёт это заботой?",
    "topics": [
      "whoAmong",
      "redFlags",
      "opinion"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    }
  },
  {
    "id": "b19-ra-037",
    "game": "ranking",
    "prompt": "Насколько неловко, если краш в три ночи написал «приезжай», а дверь открыла его мама?",
    "topics": [
      "adult",
      "afterDark",
      "adultFlirt"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 5,
      "replay": 5
    },
    "editorialScore": 9.5
  },
  {
    "id": "b04-ne-008",
    "game": "never",
    "prompt": "Принимал незнакомца за друга, пока тот не ответил на наше идиотское приветствие.",
    "topics": [
      "friendship",
      "humor"
    ],
    "intensity": 1,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 4,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    }
  }
];
test("accepted constructor full payload, exact preserved metadata",async()=>{const cards=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();for(const e of expected)assert.deepEqual(cards.find(c=>c.id===e.id),e);});
