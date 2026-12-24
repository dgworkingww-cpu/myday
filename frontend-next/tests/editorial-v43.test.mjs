import {restoreAuditedHistoricalOverlaps} from "./editorial-overlap-history-v46-v49.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stockChangesV43,reviewV43Stock} from '../src/games/editorial-stock-v43.ts';
import {constructorChangesV43,reviewV43Topics} from '../src/games/editorial-topics-v43.ts';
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
test('10 gate-approved ordinary replacements across exact mood pools, same payloads/counts, strict context',()=>{
 assert.equal(stockChangesV43.length,10);assert.equal(stockChangesV43.filter(r=>r.mood==='spicy').length,3);assert.equal(stockChangesV43.filter(r=>r.mood==='memes').length,1);
 for(const game of new Set(stockChangesV43.map(r=>r.game))){
  const all=moods.flatMap(m=>get(game,m));assert.equal(new Set(all.map(c=>stockKey(game,c))).size,all.length,game);
  const mix=get(game,'mix').map(key),clean=['party','memes','smart'].flatMap(m=>get(game,m)).map(key);assert.deepEqual([...mix].sort(),clean.sort());
  for(const r of stockChangesV43.filter(r=>r.game===game)){
   const deck=get(game,r.mood).map(key);assert.equal(deck.filter(x=>x===key(r.after)).length,1,game+' '+key(r.after));assert.ok(!deck.includes(key(r.before)));
   assert.deepEqual(reviewV43Stock(game,r.mood,[r.before]),[r.after]);
   assert.equal(mix.includes(key(r.after)),['party','memes','smart'].includes(r.mood));
   for(const m of moods.filter(m=>m!==r.mood))assert.ok(!get(game,m).map(key).includes(key(r.after)),game+' '+m+' leakage');
   const c=r.after;if(game==='spy')assert.equal(new Set(c).size,7);if(game==='imposter')assert.equal(new Set(c).size,2);if(game==='sync')assert.equal(new Set(c.choices).size,3);
   if(game==='alias')assert.equal(new Set(c.forbidden).size,3);if(game==='wrong')assert.ok(c[0].endsWith('?')&&c[1]);if(game==='charades')assert.ok(c.split(/\s+/).length<=3);if(game==='five')assert.ok(/^(?:назови )?три /i.test(c));
  }
 }
});
test('6 gate-approved stable constructor cards appear through actual lazy catalog and all selected topics isolate correctly',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat(),by=new Map(constructorChangesV43.map(r=>[r.id,r]));
 assert.equal(by.size,6);assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);
 let n=0;for(const c of all){const p=by.get(c.id);if(!p)continue;n++;assert.ok(c.topics.length>0);
 for(const [k,v] of Object.entries(p.after))assert.deepEqual(c[k],v,c.id+' actual');
 const before={...c,...p.before};assert.deepEqual(reviewV43Topics([before]),[c]);assert.deepEqual({...c,...p.before},before);
 if(c.game==='charades')assert.ok(c.prompt.split(/\s+/).length<=3);if(c.game==='alias')assert.equal(new Set(c.forbidden).size,3);if(c.game==='sync')assert.equal(new Set(c.choices).size,3);if(c.game==='spy')assert.equal(new Set(c.roles).size,6);if(c.game==='imposter')assert.equal(new Set(c.pair).size,2);if(c.game==='wrong')assert.ok(c.prompt.endsWith('?')&&c.answer);
 if(c.adult)assert.throws(()=>eligibleCards(all.filter(x=>x.game===c.game),{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'v38',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'v31',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(all.filter(x=>x.game===c.game),q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
 assert.equal(n,6);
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
    "id": "b02-wr-006",
    "game": "wrong",
    "prompt": "Какой фрукт чистит один человек за новогодним столом, а пахнет весь подъезд?",
    "topics": [
      "newYear",
      "humor"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 4,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    },
    "answer": "Мандарин"
  },
  {
    "id": "b11-sp-009",
    "game": "spy",
    "prompt": "Съёмка рекламного рилса про туалетный ёршик",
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
    },
    "roles": [
      "Ведущий",
      "Оператор",
      "Клиент",
      "Стилист",
      "Реквизитор",
      "Монтажёр"
    ]
  },
  {
    "id": "b02-id-005",
    "game": "identity",
    "prompt": "Тамада на похоронах",
    "topics": [
      "hardcore",
      "absurd"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    }
  },
  {
    "id": "b16-co-012",
    "game": "court",
    "prompt": "Подсудимый вызвал такси, ушёл танцевать и оставил друзьям оплачивать ожидание.",
    "topics": [
      "parties",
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
    "id": "b06-ra-009",
    "game": "ranking",
    "prompt": "Друг слил твой ответ в игре, чтобы спасти новичка от проигрыша. Насколько это предательство?",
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
    "id": "b15-da-024",
    "game": "dare",
    "prompt": "Озвучь, как герой оправдывается, когда секс-игрушка завибрировала в его рюкзаке в гостях.",
    "topics": [
      "adult",
      "intimateSecrets",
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
  }
];
test("accepted constructor full payload, exact preserved metadata",async()=>{const cards=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();for(const e of expected)assert.deepEqual(cards.find(c=>c.id===e.id),e);});
