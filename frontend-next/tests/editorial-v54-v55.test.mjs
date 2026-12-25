import {test} from 'node:test';
import assert from 'node:assert/strict';
import {constructorChangesV54V55,reviewV54V55Topics} from '../src/games/editorial-topics-v54-v55.ts';
import {reviewV54Local,charadesV54Before,charadesV54After} from '../src/games/editorial-stock-v54-local.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
const before=[
  {
    "id": "b15-tr-027",
    "game": "truth",
    "prompt": "Что ты когда-нибудь делал исключительно чтобы произвести впечатление на симпатию, а потом пожалел?",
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
    "id": "b07-da-018",
    "game": "dare",
    "prompt": "Озвучь адвоката вымышленного героя, которого поймали на романе с двумя календарями вместо одного.",
    "topics": [
      "cheating",
      "ethics"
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
    "id": "b02-da-009",
    "game": "dare",
    "prompt": "Сыграй свидание двух людей, которые оба флиртуют исключительно канцелярскими формулировками.",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate"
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
    "id": "b07-ne-005",
    "game": "never",
    "prompt": "Покупал лишнее только затем, чтобы использовать промокод, который всё равно не сработал.",
    "topics": [
      "money",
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
    "id": "b03-ne-023",
    "game": "never",
    "prompt": "После провального свидания просил друзей разобрать один конкретный момент, когда надо было идти домой.",
    "topics": [
      "adult",
      "badDate",
      "awkwardConfession"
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
    "id": "b06-li-006",
    "game": "lie",
    "prompt": "Две вещи, которые в этом году ты принял за реальное фото, хотя это нейросеть, и одна выдумка.",
    "topics": [
      "memes",
      "absurd"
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
    "id": "b09-li-028",
    "game": "lie",
    "prompt": "Два смешных случая, когда ты сам услышал пошлость там, где её не было, и один придуманный.",
    "topics": [
      "adult",
      "uncensored",
      "noBrakes"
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
    "id": "b15-wh-020",
    "game": "who",
    "prompt": "Кто из нас убедительнее всего сыграет бывшего, которому важнее вернуть тапки, чем продолжить спор?",
    "topics": [
      "adult",
      "adultExes",
      "awkwardConfession",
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
    "id": "b15-wh-039",
    "game": "who",
    "prompt": "Кто из нас лучше сыграет сценариста ромкома, в котором герой внезапно влюбился на собрании жильцов?",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate",
      "whoAmong"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 4,
      "category": 4,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 4
    },
    "editorialScore": 8.6
  },
  {
    "id": "b19-fi-017",
    "game": "five",
    "prompt": "Назови три странных блюда, которые не станешь ставить между салатами на Новый год.",
    "topics": [
      "newYear",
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
    "id": "b05-fl-022",
    "game": "flag",
    "prompt": "Шлёт голосовое признание с фразой «здесь нужно было сделать паузу», потому что забыл перезаписать.",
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
    }
  },
  {
    "id": "b15-sy-022",
    "game": "sync",
    "prompt": "Как завершить вымышленное признание так, чтобы оно стало самым сухим?",
    "topics": [
      "adult",
      "adultChats",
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
    "editorialScore": 9.3,
    "choices": [
      "С уважением",
      "Прошу согласовать",
      "Жду обратной связи"
    ]
  },
  {
    "id": "b06-ph-002",
    "game": "phone",
    "prompt": "Стажёр подписал документы кошачьей лапой, потому что начальник хотел увидеть оригинальный автограф.",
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
    }
  },
  {
    "id": "b12-co-023",
    "game": "court",
    "prompt": "Подсудимый вызвал курьера, чтобы вернуть бывшему один шнурок, и оформил доставку как особо ценную.",
    "topics": [
      "adult",
      "adultExes",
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
    }
  },
  {
    "id": "b19-ra-035",
    "game": "ranking",
    "prompt": "Насколько стыдно, если соседи назовут любимую песню, под которую слышали твою ночную личную жизнь?",
    "topics": [
      "adult",
      "dirtyHumor",
      "noBrakes"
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
    "id": "b18-ra-038",
    "game": "ranking",
    "prompt": "Оцени уровень неловкости, если официант на свидании спросил, кто из вас вчера сидел за этим же столом.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b16-st-030",
    "game": "story",
    "prompt": "В вымышленной переписке бот перевёл признание в любви на язык инструкции стиральной машины. Как герой исправил недоразумение?",
    "topics": [
      "adult",
      "awkwardConfession",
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
    "id": "b06-st-006",
    "game": "story",
    "prompt": "В чате дома на все жалобы на воду стали отвечать мемом «они что-то добавляют». Потом председатель сам пришёл с бутылкой. Что дальше?",
    "topics": [
      "memes",
      "absurd"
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
    "id": "b16-st-022",
    "game": "story",
    "prompt": "Робот в вымышленном приложении знакомств внезапно стал отвечать вместо пользователя стихотворными загадками. Что он предложил на первую встречу?",
    "topics": [
      "adult",
      "adultChats",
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
    "id": "b16-st-010",
    "game": "story",
    "prompt": "Родители на даче нашли старую видеозапись и требуют объяснить, почему в кадре ты управляешь газонокосилкой как такси. Что дальше?",
    "topics": [
      "parents",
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
    "id": "b16-st-032",
    "game": "story",
    "prompt": "Бывший партнёр героя неожиданно стал диктором станции метро. Как герой выяснил, что ему всё-таки хочется ехать другим маршрутом?",
    "topics": [
      "adult",
      "adultExes",
      "adultJealousy"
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
    "id": "b16-st-033",
    "game": "story",
    "prompt": "Ночной пародист придумал псевдоним настолько дерзкий, что его перепутали с названием ювелирного салона. Как он вышел на сцену?",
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
    "id": "b16-st-036",
    "game": "story",
    "prompt": "Герой ромкома попытался понравиться человеку, приготовив торжественный салат с собственным именем. Как назвали ответное блюдо?",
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
    "id": "b06-co-004",
    "game": "court",
    "prompt": "Подсудимый прикрепил к реферату титульник меню столовой и попытался назвать это междисциплинарным подходом.",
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
    }
  },
  {
    "id": "b09-co-034",
    "game": "court",
    "prompt": "Подсудимый сохранил бонусную карту бывшего и предъявляет её каждый раз, чтобы доказать свою независимость.",
    "topics": [
      "adult",
      "adultExes",
      "adultJealousy"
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
    "id": "b02-co-005",
    "game": "court",
    "prompt": "Подсудимый позвал партнёра и любовника на два свидания в одном кафе и назвал это оптимизацией логистики.",
    "topics": [
      "adult",
      "adultCheating",
      "adultRedFlags"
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
    "id": "b16-co-005",
    "game": "court",
    "prompt": "Подсудимый обещал всей компании дорогие подарки на Новый год, но в каждой коробке оказался его автограф.",
    "topics": [
      "newYear",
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
    "id": "b02-co-001",
    "game": "court",
    "prompt": "Обвиняемый обещал хранить тайну, но включил её как обязательный пункт своей презентации на корпоративе.",
    "topics": [
      "betrayal",
      "ethics"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    }
  }
];
const after=[
  {
    "id": "b15-tr-027",
    "game": "truth",
    "prompt": "Что самое тупое ты сделал, чтобы понравиться крашу?",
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
    "id": "b07-da-018",
    "game": "dare",
    "prompt": "Оправдай изменщика с двумя календарями свиданий.",
    "topics": [
      "cheating",
      "ethics"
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
    "id": "b02-da-009",
    "game": "dare",
    "prompt": "Подкати как чиновник.",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate"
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
    "id": "b07-ne-005",
    "game": "never",
    "prompt": "Купил лишнее ради промокода, который не сработал.",
    "topics": [
      "money",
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
    "id": "b03-ne-023",
    "game": "never",
    "prompt": "После свидания разбирал с друзьями, когда пора было сбежать.",
    "topics": [
      "adult",
      "badDate",
      "awkwardConfession"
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
    "id": "b06-li-006",
    "game": "lie",
    "prompt": "Два ИИ-фото, на которые ты повёлся, и одно выдуманное.",
    "topics": [
      "memes",
      "absurd"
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
    "id": "b09-li-028",
    "game": "lie",
    "prompt": "Две случайно пошлые фразы из жизни и одну выдуманную.",
    "topics": [
      "adult",
      "uncensored",
      "noBrakes"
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
    "id": "b15-wh-020",
    "game": "who",
    "prompt": "Кто из нас после расставания устроит скандал из-за тапок?",
    "topics": [
      "adult",
      "adultExes",
      "awkwardConfession",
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
    "id": "b15-wh-039",
    "game": "who",
    "prompt": "Кто из нас умудрится подкатить на собрании жильцов?",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate",
      "whoAmong"
    ],
    "intensity": 4,
    "adult": true,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 4,
      "category": 4,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 4
    },
    "editorialScore": 8.6
  },
  {
    "id": "b19-fi-017",
    "game": "five",
    "prompt": "Три блюда, которым не место на новогоднем столе.",
    "topics": [
      "newYear",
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
    "id": "b05-fl-022",
    "game": "flag",
    "prompt": "Шлёт признание в голосовом, забыв вырезать «тут пауза».",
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
    }
  },
  {
    "id": "b15-sy-022",
    "game": "sync",
    "prompt": "Как сухо закончить любовное признание?",
    "topics": [
      "adult",
      "adultChats",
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
    "editorialScore": 9.3,
    "choices": [
      "С уважением",
      "Прошу согласовать",
      "Жду обратной связи"
    ]
  },
  {
    "id": "b06-ph-002",
    "game": "phone",
    "prompt": "Стажёр ставит кошачий отпечаток на документ.",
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
    }
  },
  {
    "id": "b12-co-023",
    "game": "court",
    "prompt": "Подсудимый отправил бывшему один шнурок особо ценной доставкой.",
    "topics": [
      "adult",
      "adultExes",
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
    }
  },
  {
    "id": "b19-ra-035",
    "game": "ranking",
    "prompt": "Насколько стыдно, если соседи угадают твой плейлист для секса?",
    "topics": [
      "adult",
      "dirtyHumor",
      "noBrakes"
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
    "id": "b18-ra-038",
    "game": "ranking",
    "prompt": "На свидании официант спросил: «Кто из вас вчера сидел здесь?» Насколько неловко?",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b16-st-030",
    "game": "story",
    "prompt": "Бот перевёл признание в любви как инструкцию к стиралке. Что дальше?",
    "topics": [
      "adult",
      "awkwardConfession",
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
    "id": "b06-st-006",
    "game": "story",
    "prompt": "В домовом чате жалуются на воду: «Они что-то добавляют». Председатель принёс бутылку. Что дальше?",
    "topics": [
      "memes",
      "absurd"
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
    "id": "b16-st-022",
    "game": "story",
    "prompt": "Ты попросил бота флиртовать. Он пригласил краша к тебе домой. Что дальше?",
    "topics": [
      "adult",
      "adultChats",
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
    "id": "b16-st-010",
    "game": "story",
    "prompt": "Мама нашла старое видео, где ты катаешь друга на газонокосилке. Что дальше?",
    "topics": [
      "parents",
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
    "id": "b16-st-032",
    "game": "story",
    "prompt": "Ты увидел бывшего на свидании с твоим двойником. Что дальше?",
    "topics": [
      "adult",
      "adultExes",
      "adultJealousy"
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
    "id": "b16-st-033",
    "game": "story",
    "prompt": "В клубе ведущий перепутал твоё имя с названием секс-шопа. Что ты сказал?",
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
    "id": "b16-st-036",
    "game": "story",
    "prompt": "На свидании тебе принесли десерт с надписью «С днём свадьбы». Что дальше?",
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
    "id": "b06-co-004",
    "game": "court",
    "prompt": "Подсудимый сдал реферат с титульником меню столовой.",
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
    }
  },
  {
    "id": "b09-co-034",
    "game": "court",
    "prompt": "Подсудимый копит бонусы на карте бывшего. Новый партнёр узнал.",
    "topics": [
      "adult",
      "adultExes",
      "adultJealousy"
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
    "id": "b02-co-005",
    "game": "court",
    "prompt": "Подсудимый назначил свидание с партнёром и любовником в одном кафе.",
    "topics": [
      "adult",
      "adultCheating",
      "adultRedFlags"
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
    "id": "b16-co-005",
    "game": "court",
    "prompt": "Подсудимый подарил всей компании на Новый год свой автограф.",
    "topics": [
      "newYear",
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
    "id": "b02-co-001",
    "game": "court",
    "prompt": "Подсудимый вынес чужой секрет на слайд корпоратива.",
    "topics": [
      "betrayal",
      "ethics"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 4,
      "originality": 5,
      "emotionalReaction": 5,
      "relevance": 5,
      "naturalness": 5
    }
  }
];
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('V54/V55 actual lazy selector returns exactly 28 independently approved shorter prompts, unchanged metadata and eligible categories',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();
 assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(new Set(all.map(c=>norm(c.prompt))).size,3335);assert.equal(constructorChangesV54V55.length,28);
 for(let i=0;i<after.length;i++){const e=after[i],c=all.find(x=>x.id===e.id);assert.deepEqual(c,e);assert.deepEqual(reviewV54V55Topics([before[i]]),[e]); assert.deepEqual(reviewV54V55Topics([{...before[i],prompt:'Different historical revision'}]),[{...before[i],prompt:'Different historical revision'}]);assert.deepEqual({...c,prompt:before[i].prompt},before[i]);
  const same=all.filter(x=>x.game===e.game);if(c.adult)assert.throws(()=>eligibleCards(same,{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'V54V55',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
  for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'V54V55',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(same,q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
});
test('V54 Crocodile exact local-only replacement; old stale source not rewritten in other games/moods; no adult leak',()=>{
 assert.equal(moodPrompts('charades','spicy').filter(x=>x===charadesV54After).length,1);assert.ok(!moodPrompts('charades','spicy').includes(charadesV54Before));assert.equal(charadesV54After.split(/\s+/).length,3);
 for(const m of ['party','memes','smart','holiday','mix'])assert.ok(!moodPrompts('charades',m).includes(charadesV54After));assert.deepEqual(reviewV54Local('who','spicy',[charadesV54Before]),[charadesV54Before]);assert.deepEqual(reviewV54Local('charades','party',[charadesV54Before]),[charadesV54Before]);
});
