import {restoreV56HistoricalRow} from "./editorial-history-v56.mjs";
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {constructorChangesV53,reviewV53Topics} from '../src/games/editorial-topics-v53.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
const expected=[
  {
    "id": "b19-ne-026",
    "game": "never",
    "prompt": "Я никогда не убирал из постели чужую вещь перед приходом нового партнёра.",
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
  },
  {
    "id": "t15-lie-009",
    "game": "lie",
    "prompt": "Две реальные неловкие фразы, которые ты слышал во время близости, и одна выдуманная. Без имён.",
    "topics": [
      "adult",
      "doNotTell",
      "uncensored"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 4,
      "naturalness": 5
    }
  },
  {
    "id": "b05-wh-023",
    "game": "who",
    "prompt": "Кто из нас спросит пароль от телефона на первом свидании и назовёт это заботой?",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags",
      "whoAmong"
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
    "id": "b12-ch-007",
    "game": "charades",
    "prompt": "Печатать носом",
    "topics": [
      "chats",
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
    }
  },
  {
    "id": "b18-sp-014",
    "game": "spy",
    "prompt": "Церемония вручения антипремии",
    "topics": [
      "reputation",
      "opinion"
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
    "editorialScore": 9.3,
    "roles": [
      "Ведущий",
      "Номинант",
      "Журналист",
      "Член жюри",
      "Зритель",
      "Организатор"
    ]
  },
  {
    "id": "b16-sp-004",
    "game": "spy",
    "prompt": "Защита диплома без презентации",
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
    "editorialScore": 9.3,
    "roles": [
      "Дипломник",
      "Председатель комиссии",
      "Научрук",
      "Секретарь",
      "Одногруппник",
      "Техник"
    ]
  },
  {
    "id": "b17-ph-016",
    "game": "phone",
    "prompt": "Кот печатает лапой в семейном чате",
    "topics": [
      "chats",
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
    "id": "b07-ne-032",
    "game": "never",
    "prompt": "Просил любовника не присылать сердечки, когда партнёр мог увидеть уведомления.",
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
    "id": "b07-tr-046",
    "game": "truth",
    "prompt": "Какую глупую отмазку ты придумал после полуночи, чтобы не признаться, что приехал ради секса?",
    "topics": [
      "adult",
      "bawdy",
      "midnight"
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
    "id": "b16-st-021",
    "game": "story",
    "prompt": "Умная кровать во время секса включила диагностику и громко объявила результат. Что она сказала?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor"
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
    "id": "b02-da-007",
    "game": "dare",
    "prompt": "Сыграй модератора стрима: в чате только «коч братан», а тебе надо объявить срочную новость.",
    "topics": [
      "memes",
      "socialMedia"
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
    "id": "b12-co-025",
    "game": "court",
    "prompt": "Подсудимый попросил заменить официанта на свидании: партнёр слишком широко улыбнулся первому.",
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
    "id": "b04-wh-017",
    "game": "who",
    "prompt": "Кто из нас сверит на общей фотографии, чья рука лежит на талии его партнёра?",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags",
      "whoAmong"
    ],
    "intensity": 4,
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
const old=[
  {
    "id": "b19-ne-026",
    "game": "never",
    "prompt": "Я никогда не прятал безобидный романтический сюрприз так хорошо, что забыл место.",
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
  },
  {
    "id": "t15-lie-009",
    "game": "lie",
    "prompt": "Три пошлых названия вымышленного ночного кафе; одно якобы существует.",
    "topics": [
      "adult",
      "doNotTell",
      "uncensored"
    ],
    "intensity": 5,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 4,
      "naturalness": 5
    }
  },
  {
    "id": "b05-wh-023",
    "game": "who",
    "prompt": "Кто из нас пошутит, что проиграл соревнование за внимание подушки с принтом?",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags",
      "whoAmong"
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
    "id": "b04-ch-020",
    "game": "charades",
    "prompt": "Продавец секс-шопа",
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
    "id": "b12-ch-007",
    "game": "charades",
    "prompt": "Разбитый экран",
    "topics": [
      "chats",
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
    }
  },
  {
    "id": "b18-sp-014",
    "game": "spy",
    "prompt": "Печатня именных дипломов",
    "topics": [
      "reputation",
      "opinion"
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
    "editorialScore": 9.3,
    "roles": [
      "Печатник",
      "Верстальщик",
      "Заказчик",
      "Корректор",
      "Упаковщик",
      "Кассир"
    ]
  },
  {
    "id": "b16-sp-004",
    "game": "spy",
    "prompt": "Университетская лаборатория роботов",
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
    "editorialScore": 9.3,
    "roles": [
      "Инженер",
      "Студент",
      "Преподаватель",
      "Лаборант",
      "Техник",
      "Программист"
    ]
  },
  {
    "id": "b17-ph-016",
    "game": "phone",
    "prompt": "Сова пишет письмо на длинном чеке.",
    "topics": [
      "chats",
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
    "id": "b07-ne-032",
    "game": "never",
    "prompt": "Смотрел комедию про изменщика и понимал, что его переписки выглядят как схема пересадок метро.",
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
    "id": "b07-tr-046",
    "game": "truth",
    "prompt": "Какую надпись на упаковке нижнего белья нельзя читать дикторским голосом и сохранять серьёзность?",
    "topics": [
      "adult",
      "bawdy",
      "midnight"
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
    "id": "b16-st-021",
    "game": "story",
    "prompt": "На вымышленном шоу мод строгий судья оценивал не одежду, а самые неудачные попытки удивить свиданием. Что получило высший балл?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor"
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
    "id": "b02-da-007",
    "game": "dare",
    "prompt": "Объясни пчёлке из мема, почему она не прошла тест на должность охранника.",
    "topics": [
      "memes",
      "socialMedia"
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
    "id": "b03-sy-020",
    "game": "sync",
    "prompt": "В три утра в чате обнаружился странный ботинок. Как назвать расследование?",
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
      "Дело о левой ноге",
      "Ночной башмак",
      "Чёртовы шнурки"
    ]
  },
  {
    "id": "b12-co-025",
    "game": "court",
    "prompt": "Подсудимый объявил телевизор соперником после второго сезона любимого сериала симпатии.",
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
    "id": "b04-wh-017",
    "game": "who",
    "prompt": "Кто из нас пошутит, что ревнует даже к любимому сериалу своей симпатии?",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags",
      "whoAmong"
    ],
    "intensity": 4,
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
    "id": "b09-li-039",
    "game": "lie",
    "prompt": "Две безобидные фразы, которые неудачно прозвучали на ночной тусовке, и одна придумана.",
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
test('V52/V53 sixteen independently accepted exact local constructor changes, no count or age/tag changes',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);assert.equal(constructorChangesV53.length,16);
 for(let i=0;i<expected.length;i++){const e=expected[i],c=restoreV56HistoricalRow(all.find(x=>x.id===e.id));assert.deepEqual(c,e);assert.deepEqual(reviewV53Topics([old[i]]),[e]);const same=all.filter(x=>x.game===e.game);
 if(e.game==='charades')assert.ok(e.prompt.split(/\s+/).length<=3);if(e.game==='dare')assert.ok(e.prompt.length<=100);
 if(c.adult)assert.throws(()=>eligibleCards(same,{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'V53',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'V53',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(same,q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
});
