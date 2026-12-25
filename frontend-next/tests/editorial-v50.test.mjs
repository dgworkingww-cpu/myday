import {restoreV56HistoricalRow} from "./editorial-history-v56.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {constructorChangesV50,reviewV50Topics} from '../src/games/editorial-topics-v50.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
const expected=[
  {
    "id": "b09-li-027",
    "game": "lie",
    "prompt": "Два реальных случая, когда флирт по переписке едва не спалился, и один придуманный. Без имён.",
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
    "id": "b16-st-029",
    "game": "story",
    "prompt": "В три ночи бывший пишет «ты спишь?», а ты на свидании. Какой ответ всё испортил?",
    "topics": [
      "adult",
      "midnight",
      "afterDark"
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
    "id": "b05-ch-035",
    "game": "charades",
    "prompt": "Прячешь любовника",
    "topics": [
      "adult",
      "doNotTell",
      "afterDark"
    ],
    "intensity": 5,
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
    "id": "b06-ra-007",
    "game": "ranking",
    "prompt": "Насколько жалко купить кресло-мешок, которое не влезло в квартиру, а теперь платить за его хранение?",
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
    }
  },
  {
    "id": "b08-fl-015",
    "game": "flag",
    "prompt": "Просит показать переписку с бывшим, но предлагает первым показать свою.",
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
    "id": "b16-co-004",
    "game": "court",
    "prompt": "Подсудимый положил телефон на чужую парту, чтобы препод решил, что шпаргалка не его.",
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
    "id": "b12-co-021",
    "game": "court",
    "prompt": "Подсудимый отправил человеку со свидания скриншот, где друзья оценивали его подкат.",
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
    "id": "b03-fi-005",
    "game": "five",
    "prompt": "Назови три причины, почему партнёр честно скажет: «Мне нужен вечер без тебя».",
    "topics": [
      "couples",
      "greenFlags"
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
const old=[
  {
    "id": "b09-li-027",
    "game": "lie",
    "prompt": "Две реальные комедии о неверности, которые ты смотрел, и одну сочини сам как вымышленный фильм.",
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
    "id": "b16-st-029",
    "game": "story",
    "prompt": "В ночной забег диковинных модных нарядов для взрослых внезапно записался человек в роскошном пижамном костюме. Как его представил ведущий?",
    "topics": [
      "adult",
      "midnight",
      "afterDark"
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
    "id": "b05-ch-035",
    "game": "charades",
    "prompt": "Халат на улице",
    "topics": [
      "adult",
      "doNotTell",
      "afterDark"
    ],
    "intensity": 5,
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
    "id": "b06-ra-007",
    "game": "ranking",
    "prompt": "Насколько сильно пожалеешь о покупке, если надо платить за её хранение?",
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
    }
  },
  {
    "id": "b08-fl-015",
    "game": "flag",
    "prompt": "Устраивает романтический спор с игрушечным медведем, потому что тот получил слишком много внимания.",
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
    "id": "b16-co-004",
    "game": "court",
    "prompt": "Подсудимый указатель аудитории обвиняется в систематическом отправлении студентов на факультет рыбоводства.",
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
    "id": "b12-co-021",
    "game": "court",
    "prompt": "Подсудимый на свидании попытался оплатить комплимент накопительной картой.",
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
    "id": "b03-fi-005",
    "game": "five",
    "prompt": "Назови три вещи, которые в паре лучше обсуждать заранее, а не угадывать.",
    "topics": [
      "couples",
      "greenFlags"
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
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('V50 eight exact independent constructor rows: preserved metadata, no new rows, genuine lazy selection and topic isolation',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);assert.equal(constructorChangesV50.length,8);
 for(let i=0;i<expected.length;i++){const e=expected[i],c=restoreV56HistoricalRow(all.find(x=>x.id===e.id));assert.deepEqual(c,e);assert.deepEqual(reviewV50Topics([old[i]]),[e]);assert.deepEqual({...c,prompt:old[i].prompt},old[i]);const same=all.filter(x=>x.game===e.game);
 if(e.game==='charades')assert.ok(e.prompt.split(/\s+/).length<=3);if(e.game==='five'){assert.ok(/^назови три/i.test(e.prompt));assert.ok(e.prompt.length<=100)}
 if(c.adult)assert.throws(()=>eligibleCards(same,{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'V50',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'V50',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(same,q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
});
