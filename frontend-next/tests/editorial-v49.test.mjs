import {restoreAuditedHistoricalOverlaps} from "./editorial-overlap-history-v46-v49.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stockChangesV49,reviewV49Stock} from '../src/games/editorial-stock-v49.ts';
import {constructorChangesV49,reviewV49Topics} from '../src/games/editorial-topics-v49.ts';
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
test('4 gate-approved ordinary replacements across exact mood pools, same payloads/counts, strict context',()=>{
 assert.equal(stockChangesV49.length,4);assert.equal(stockChangesV49.filter(r=>r.mood==='spicy').length,1);assert.equal(stockChangesV49.filter(r=>r.mood==='memes').length,2);
 for(const game of new Set(stockChangesV49.map(r=>r.game))){
  const all=moods.flatMap(m=>get(game,m));assert.equal(new Set(all.map(c=>stockKey(game,c))).size,all.length,game);
  const mix=get(game,'mix').map(key),clean=['party','memes','smart'].flatMap(m=>get(game,m)).map(key);assert.deepEqual([...mix].sort(),clean.sort());
  for(const r of stockChangesV49.filter(r=>r.game===game)){
   const deck=get(game,r.mood).map(key);assert.equal(deck.filter(x=>x===key(r.after)).length,1,game+' '+key(r.after));assert.ok(!deck.includes(key(r.before)));
   assert.deepEqual(reviewV49Stock(game,r.mood,[r.before]),[r.after]);
   assert.equal(mix.includes(key(r.after)),['party','memes','smart'].includes(r.mood));
   for(const m of moods.filter(m=>m!==r.mood))assert.ok(!get(game,m).map(key).includes(key(r.after)),game+' '+m+' leakage');
   const c=r.after;if(game==='spy')assert.equal(new Set(c).size,7);if(game==='imposter')assert.equal(new Set(c).size,2);if(game==='sync')assert.equal(new Set(c.choices).size,3);
   if(game==='alias')assert.equal(new Set(c.forbidden).size,3);if(game==='wrong')assert.ok(c[0].endsWith('?')&&c[1]);if(game==='charades')assert.ok(c.split(/\s+/).length<=3);if(game==='five')assert.ok(/^(?:назови )?три /i.test(c));
  }
 }
});
test('14 gate-approved stable constructor cards appear through actual lazy catalog and all selected topics isolate correctly',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat(),by=new Map(constructorChangesV49.map(r=>[r.id,r]));
 assert.equal(by.size,14);assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);
 let n=0;for(const c of all){const p=by.get(c.id);if(!p)continue;n++;assert.ok(c.topics.length>0);
 for(const [k,v] of Object.entries(p.after))assert.deepEqual(c[k],v,c.id+' actual');
 const before={...c,...p.before};assert.deepEqual(reviewV49Topics([before]),[c]);assert.deepEqual({...c,...p.before},before);
 if(c.game==='charades')assert.ok(c.prompt.split(/\s+/).length<=3);if(c.game==='alias')assert.equal(new Set(c.forbidden).size,3);if(c.game==='sync')assert.equal(new Set(c.choices).size,3);if(c.game==='spy')assert.equal(new Set(c.roles).size,6);if(c.game==='imposter')assert.equal(new Set(c.pair).size,2);if(c.game==='wrong')assert.ok(c.prompt.endsWith('?')&&c.answer);
 if(c.adult)assert.throws(()=>eligibleCards(all.filter(x=>x.game===c.game),{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'v38',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'v31',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(all.filter(x=>x.game===c.game),q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
 assert.equal(n,14);
});
test('ordinary+constructor current overlap identities remain precisely audited old thirteen',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat(),collisions=[];let n=0;
 for(const game of GAME_IDS.filter(g=>g!=='svoyak')){
  const stock=moods.flatMap(m=>get(game,m)),keys=new Set(stock.map(x=>stockKey(game,x)));n+=stock.length;
  for(const c of all.filter(c=>c.game===game))if(keys.has(ctorKey(c)))collisions.push(game+'|'+ctorKey(c));
 }
 assert.equal(n,1842);
 assert.deepEqual(collisions.sort(),["identity|плаксик","imposter|бекрумс | пустой тц","identity|черемша","alias|хлопушка","alias|презерватив","alias|бенгальский огонь","alias|караоке","alias|любовный треугольник","spy|елочный базар","imposter|апельсин | мандарин"].sort());
 assert.deepEqual((await restoreAuditedHistoricalOverlaps(collisions)).sort(),['identity|плаксик','imposter|бекрумс | пустой тц','imposter|комплимент | подкат','identity|черемша','alias|хлопушка','alias|кликбейт','alias|презерватив','alias|бенгальский огонь','alias|караоке','alias|любовный треугольник','spy|елочный базар','imposter|апельсин | мандарин','imposter|магазин белья | секс шоп'].sort());
});






const expected=[
  {
    "id": "b07-tr-034",
    "game": "truth",
    "prompt": "Какой твой комплимент крашу был настолько пошлым, что пришлось притвориться, будто это цитата?",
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
    }
  },
  {
    "id": "b09-da-016",
    "game": "dare",
    "prompt": "На вымышленном свидании объясни, почему принёс пачку из ста презервативов.",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate"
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
    "id": "b09-da-012",
    "game": "dare",
    "prompt": "Признайся воображаемому крашу в симпатии, будто диктуешь пароль от Wi-Fi.",
    "topics": [
      "flirting",
      "secretCrush"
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
    "id": "b08-fi-017",
    "game": "five",
    "prompt": "Назови три сообщения, которые выдадут измену.",
    "topics": [
      "adult",
      "adultCheating",
      "adultChats"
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
    "id": "b12-ch-009",
    "game": "charades",
    "prompt": "Селфи снизу",
    "topics": [
      "socialMedia",
      "cringe"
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
    "id": "b02-al-004",
    "game": "alias",
    "prompt": "Двойной агент",
    "topics": [
      "betrayal",
      "secrets"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 4,
      "emotionalReaction": 5,
      "relevance": 4,
      "naturalness": 5
    },
    "forbidden": [
      "шпион",
      "разведка",
      "предатель"
    ]
  },
  {
    "id": "b09-al-009",
    "game": "alias",
    "prompt": "Халявщик",
    "topics": [
      "friendship",
      "humor"
    ],
    "intensity": 1,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "forbidden": [
      "бесплатно",
      "платить",
      "друзья"
    ]
  },
  {
    "id": "b10-sp-004",
    "game": "spy",
    "prompt": "Аудитория пересдачи",
    "topics": [
      "students",
      "cringe"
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
    "roles": [
      "Преподаватель",
      "Студент-прогульщик",
      "Секретарь кафедры",
      "Староста",
      "Студент-отличник",
      "Дежурный в коридоре"
    ]
  },
  {
    "id": "b15-fl-034",
    "game": "flag",
    "prompt": "После свидания присылает скрин расходов и пишет, что за такси теперь положен второй поцелуй.",
    "topics": [
      "adult",
      "adultRedFlags",
      "adultCrush"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 3,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 3,
      "category": 4,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 4
    },
    "editorialScore": 8.1
  },
  {
    "id": "b15-sy-040",
    "game": "sync",
    "prompt": "Краш читает твоё откровенное признание, а колонка озвучивает уведомление. Какое хуже?",
    "topics": [
      "adult",
      "awkwardConfession",
      "intimateSecrets"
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
    "editorialScore": 9.3,
    "choices": [
      "Ваш заказ из секс-шопа готов",
      "Отмени бронь, я передумал",
      "Кому принадлежат эти трусы?"
    ]
  },
  {
    "id": "b11-im-034",
    "game": "imposter",
    "prompt": "Интимная покупка",
    "topics": [
      "adult",
      "noBrakes",
      "doNotTell"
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
    "pair": [
      "Вибратор",
      "Массажёр"
    ]
  },
  {
    "id": "b06-im-002",
    "game": "imposter",
    "prompt": "Офисная отмазка",
    "topics": [
      "work",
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
    "pair": [
      "Пробка",
      "Проспал"
    ]
  },
  {
    "id": "b11-ph-016",
    "game": "phone",
    "prompt": "Футболист протягивает сопернику кубок, пока его команда отвернулась.",
    "topics": [
      "betrayal",
      "ethics"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    }
  },
  {
    "id": "b11-wr-003",
    "game": "wrong",
    "prompt": "Что открыл горе-водитель вместо багажника, когда собрался сложить покупки на мотор?",
    "topics": [
      "cars",
      "stupid"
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
    "answer": "Капот"
  }
];
test("accepted constructor full payload, exact preserved metadata",async()=>{const cards=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();for(const e of expected)assert.deepEqual(cards.find(c=>c.id===e.id),e);});
