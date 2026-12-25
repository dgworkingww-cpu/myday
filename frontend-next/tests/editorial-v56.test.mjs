import {test} from 'node:test';
import assert from 'node:assert/strict';
import {constructorChangesV56,reviewV56Topics} from '../src/games/editorial-topics-v56.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
const before=[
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
  },
  {
    "id": "b04-ch-020",
    "game": "charades",
    "prompt": "Распаковать вибратор",
    "topics": [
      "adult",
      "dirtyHumor",
      "uncensored"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    }
  },
  {
    "id": "b03-sy-020",
    "game": "sync",
    "prompt": "В три утра в чужой спальне звонит будильник. Что неловче услышать?",
    "topics": [
      "adult",
      "midnight",
      "afterDark",
      "dirtyHumor"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    },
    "choices": [
      "Проверь, не забыл ли презервативы",
      "Пора забирать ребёнка",
      "Сегодня годовщина свадьбы"
    ]
  },
  {
    "id": "b09-li-039",
    "game": "lie",
    "prompt": "Две реальные пошлые клички, придуманные на ночной тусовке, и одну выдуманную. Без имён.",
    "topics": [
      "adult",
      "dirtyHumor",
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
  }
];
const after=[
  {
    "id": "b09-li-027",
    "game": "lie",
    "prompt": "Две отмазки за переписку на стороне, которые ты слышал или видел в кино, и одну выдумай.",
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
    "id": "b05-ch-035",
    "game": "charades",
    "prompt": "Застукали в постели",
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
    "id": "b03-fi-005",
    "game": "five",
    "prompt": "Назови три приятные вещи, которые партнёр сделает, пока ты спишь.",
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
  },
  {
    "id": "b04-ch-020",
    "game": "charades",
    "prompt": "Нюхать трусы",
    "topics": [
      "adult",
      "dirtyHumor",
      "uncensored"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    }
  },
  {
    "id": "b03-sy-020",
    "game": "sync",
    "prompt": "Ты ночуешь у любовника. Какое уведомление самое неловкое?",
    "topics": [
      "adult",
      "midnight",
      "afterDark",
      "dirtyHumor"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    },
    "choices": [
      "Проверь, не забыл ли презервативы",
      "Пора забирать ребёнка",
      "Сегодня годовщина свадьбы"
    ]
  },
  {
    "id": "b09-li-039",
    "game": "lie",
    "prompt": "Два реальных пошлых подарка на тусовку и один выдумай.",
    "topics": [
      "adult",
      "dirtyHumor",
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
  }
];
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('V56 Protocol10 six exact independently approved supersessions: actual lazy selection, metadata, adult isolation, no count or duplicate changes',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);assert.equal(constructorChangesV56.length,6);
 for(let i=0;i<after.length;i++){const e=after[i],c=all.find(x=>x.id===e.id);assert.deepEqual(c,e);assert.deepEqual(reviewV56Topics([before[i]]),[e]);assert.deepEqual({...c,prompt:before[i].prompt},before[i]);
  assert.deepEqual(reviewV56Topics([{...before[i],prompt:'Different historical revision'}]),[{...before[i],prompt:'Different historical revision'}]);
  if(c.game==='charades')assert.ok(c.prompt.split(/\s+/).length<=3);
  const same=all.filter(x=>x.game===e.game);if(c.adult)assert.throws(()=>eligibleCards(same,{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'V56',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
  for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'V56',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(same,q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
});
