import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
import {LOCAL_TOPIC_V20} from "./local-topic-v20.ts";
// V21 append-only: accepted batch17–19, frozen old IDs and payloads untouched.
const additions:readonly (TopicCard & {editorial:import("./topics-v15/party-topic-editorial.ts").EditorialRatings;editorialScore:number})[]=[
  {
    "id": "b17-ca-001",
    "game": "caption",
    "prompt": "Воображаемый кадр: бухгалтер держит калькулятор как букет перед пустым стулом.",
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
    "id": "b17-ca-002",
    "game": "caption",
    "prompt": "Воображаемый кадр: сотрудник автомойки в халате хирурга осматривает игрушечный трактор.",
    "topics": [
      "cars",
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
    "id": "b17-ca-003",
    "game": "caption",
    "prompt": "Воображаемый кадр: на защите диплома студент предъявляет комиссии огромный чек за шаурму.",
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
    "id": "b17-ca-004",
    "game": "caption",
    "prompt": "Воображаемый кадр: снеговик помогает соседу вытолкнуть застрявшие сани.",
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
    "id": "b17-ca-005",
    "game": "caption",
    "prompt": "Воображаемый кадр: касса самообслуживания принимает оплату фасолью; у покупателя мешок.",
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
    "id": "b17-ca-006",
    "game": "caption",
    "prompt": "Воображаемый кадр: блогер снимает обзор на собственную пустую полку.",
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
    "id": "b17-ca-007",
    "game": "caption",
    "prompt": "Воображаемый кадр: компания торжественно вешает портрет друга на дверцу холодильника.",
    "topics": [
      "friendship",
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
    "id": "b17-ca-008",
    "game": "caption",
    "prompt": "Воображаемый кадр: мама вытаскивает из школьного рюкзака целый батон и половник.",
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
    "id": "b17-ca-009",
    "game": "caption",
    "prompt": "Воображаемый кадр: на поминках сломанного тостера две булки в черных галстуках.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b17-ca-010",
    "game": "caption",
    "prompt": "Воображаемый кадр: в караоке парень поёт в пульт от кондиционера.",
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
    "id": "b17-ca-011",
    "game": "caption",
    "prompt": "Воображаемый кадр: на пьедестале победителя стоит пакет с мусором и медалью.",
    "topics": [
      "roast",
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
    "id": "b17-ca-013",
    "game": "caption",
    "prompt": "Воображаемый кадр: лифт открывается, внутри кассир и очередь гусей.",
    "topics": [
      "nonsense",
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
    "id": "b17-ca-014",
    "game": "caption",
    "prompt": "Воображаемый кадр: депутат дворовых котов даёт пресс-конференцию у песочницы.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b17-ca-015",
    "game": "caption",
    "prompt": "Воображаемый кадр: в детском саду плюшевый крокодил получает грамоту за дисциплину.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b17-ca-016",
    "game": "caption",
    "prompt": "Воображаемый кадр: человек торжественно печатает «ок» на клавиатуре размером со стол.",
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
    "id": "b17-ca-017",
    "game": "caption",
    "prompt": "Воображаемый кадр: в офисе табличка «Занято» висит на единственном цветочном горшке.",
    "topics": [
      "work",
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
    "id": "b17-ca-018",
    "game": "caption",
    "prompt": "Воображаемый кадр: красная ковровая дорожка тянется от маршрутки до шиномонтажа.",
    "topics": [
      "cars",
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
    "id": "b17-ca-020",
    "game": "caption",
    "prompt": "Воображаемый кадр: на коробке с пустыми карманами бирка «лимитированная коллекция».",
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
    "id": "b17-ca-021",
    "game": "caption",
    "prompt": "Воображаемый кадр: на ёлке вместо шаров аккуратно развешаны ключи от всех квартир.",
    "topics": [
      "newYear",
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
    "id": "b17-ca-023",
    "game": "caption",
    "prompt": "Воображаемый кадр: на гаражной распродаже коробка «Подарки бывшего» и аукционный молоток.",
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
    "id": "b17-ca-024",
    "game": "caption",
    "prompt": "Воображаемый кадр: в ресторане ухажёр вручает собеседнику цветок в горшке с ценником.",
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
    "id": "b17-ca-025",
    "game": "caption",
    "prompt": "Воображаемый кадр: розовые трусы торжественно открывают ножницами как новый торговый центр.",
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
    "id": "b17-ca-026",
    "game": "caption",
    "prompt": "Воображаемый кадр: огромная кнопка «Отменить отправку» привязана к запястью влюблённого.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b17-ca-027",
    "game": "caption",
    "prompt": "Воображаемый кадр: на свидании между двумя людьми третий стул с табличкой «Ревность».",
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
    "id": "b17-ca-028",
    "game": "caption",
    "prompt": "Воображаемый кадр: в спальне пижамный секретный агент запечатывает конверт со значком губ.",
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
    "id": "b17-ca-029",
    "game": "caption",
    "prompt": "Воображаемый кадр: герою мыльной оперы вручают приз за второй календарь свиданий.",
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
    "id": "b17-ca-030",
    "game": "caption",
    "prompt": "Воображаемый кадр: у роскошной ванной висит табличка «Бельё высохло, совесть нет».",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b17-ca-031",
    "game": "caption",
    "prompt": "Воображаемый кадр: на столике двое склеили соломинки в форме вопросительного знака.",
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
    "id": "b17-ca-032",
    "game": "caption",
    "prompt": "Воображаемый кадр: собеседник на свидании раскладывает презентацию «Мои бывшие: ошибки отбора».",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b17-ca-033",
    "game": "caption",
    "prompt": "Воображаемый кадр: консьерж ночного отеля вручает взрослой паре табличку «Тихо, романтика».",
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
    "id": "b17-ca-034",
    "game": "caption",
    "prompt": "Воображаемый кадр: человек надевает каску перед открытием сообщения от бывшей симпатии.",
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
    "id": "b17-ca-035",
    "game": "caption",
    "prompt": "Воображаемый кадр: возле двуспальной кровати лежит инструкция по сборке и знак «Словами проще».",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b17-ca-036",
    "game": "caption",
    "prompt": "Воображаемый кадр: в витрине бывшие кольца лежат рядом с трофеями за «выживание».",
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
    "id": "b17-ca-037",
    "game": "caption",
    "prompt": "Воображаемый кадр: гигантский кружевной лифчик развевается на флагштоке игрушечной крепости.",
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
    "id": "b17-ca-038",
    "game": "caption",
    "prompt": "Воображаемый кадр: на свидании человек принёс чемодан с надписью «Эмоциональный багаж».",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b17-ca-039",
    "game": "caption",
    "prompt": "Воображаемый кадр: на барной стойке два меню с названиями «Ещё увидимся» и «Не обещаю».",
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
    "id": "b17-ca-041",
    "game": "caption",
    "prompt": "Воображаемый кадр: в ночном отеле халат и кружевные трусы висят на знаке «Ремонт».",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b17-ca-042",
    "game": "caption",
    "prompt": "Воображаемый кадр: на романтическом столе свеча в банке из-под майонеза и салфетка с извинением.",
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
    "id": "b17-ca-043",
    "game": "caption",
    "prompt": "Воображаемый кадр: упаковка парных пижам выставлена в музее под табличкой «Улики».",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b17-ca-044",
    "game": "caption",
    "prompt": "Воображаемый кадр: два бывших партнёра на встрече случайно дарят друг другу одинаковые кружки «Свобода».",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b17-ph-001",
    "game": "phone",
    "prompt": "Секретарь прячет степлер в хлебе.",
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
    "id": "b17-ph-002",
    "game": "phone",
    "prompt": "Трактор с крыльями садится на заправку.",
    "topics": [
      "cars",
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
    "id": "b17-ph-003",
    "game": "phone",
    "prompt": "На экзамене лектор вынимает из шляпы шпаргалку.",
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
    "id": "b17-ph-004",
    "game": "phone",
    "prompt": "Ёлка примеряет коньки.",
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
    "id": "b17-ph-005",
    "game": "phone",
    "prompt": "Копилка требует чек у банкомата.",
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
    "id": "b17-ph-007",
    "game": "phone",
    "prompt": "три друга тащат диван на воздушных шариках.",
    "topics": [
      "friendship",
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
    "id": "b17-ph-008",
    "game": "phone",
    "prompt": "Папа гладит пылесос вместо рубашки.",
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
    "id": "b17-ph-009",
    "game": "phone",
    "prompt": "Скелет просится на массаж спины.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b17-ph-010",
    "game": "phone",
    "prompt": "Диджей крутит две сковородки.",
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
    "id": "b17-ph-011",
    "game": "phone",
    "prompt": "Победителю вручает диплом печальная картошка.",
    "topics": [
      "roast",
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
    "id": "b17-ph-012",
    "game": "phone",
    "prompt": "Два краба делят одну варежку.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b17-ph-013",
    "game": "phone",
    "prompt": "Енот ловит Wi-Fi с дуршлагом.",
    "topics": [
      "nonsense",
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
    "id": "b17-ph-014",
    "game": "phone",
    "prompt": "Голубь выступает с трибуны перед воробьями.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b17-ph-015",
    "game": "phone",
    "prompt": "Кукла чинит игрушечный кран.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b17-ph-017",
    "game": "phone",
    "prompt": "Курьер едет на коробке по лестнице.",
    "topics": [
      "work",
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
    "id": "b17-ph-018",
    "game": "phone",
    "prompt": "Автомобиль примеряет зубные брекеты.",
    "topics": [
      "cars",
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
    "id": "b17-ph-020",
    "game": "phone",
    "prompt": "Калькулятор купается в мелочи.",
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
    "id": "b17-ph-021",
    "game": "phone",
    "prompt": "Мандарин за рулём саней.",
    "topics": [
      "newYear",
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
    "id": "b17-ph-022",
    "game": "phone",
    "prompt": "Динозавр дремлет за ноутбуком в аудитории.",
    "topics": [
      "students",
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
    "id": "b17-ph-023",
    "game": "phone",
    "prompt": "Бывший возвращает носки в подарочной упаковке.",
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
    "id": "b17-ph-024",
    "game": "phone",
    "prompt": "На свидании парень дарит букет из дуршлагов.",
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
    "id": "b17-ph-025",
    "game": "phone",
    "prompt": "Огромные трусы на вешалке парят над городом.",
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
    "id": "b17-ph-026",
    "game": "phone",
    "prompt": "Влюблённый целует открытку и сдувает чернила.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b17-ph-027",
    "game": "phone",
    "prompt": "Ревнивый персонаж заслоняет статую зонтом.",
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
    "id": "b17-ph-028",
    "game": "phone",
    "prompt": "В сейфе спит плюшевое сердце в ночной рубашке.",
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
    "id": "b17-ph-029",
    "game": "phone",
    "prompt": "Герой романа балансирует между двумя календарями с сердечками.",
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
    "id": "b17-ph-030",
    "game": "phone",
    "prompt": "Банка «Гель для душа» в кружевном костюме.",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b17-ph-031",
    "game": "phone",
    "prompt": "Влюблённый слон пишет признание на крошечной салфетке.",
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
    "id": "b17-ph-032",
    "game": "phone",
    "prompt": "Ухажёр приносит на свидание свой портрет в раме.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b17-ph-033",
    "game": "phone",
    "prompt": "Ночной отель, консьерж в пижаме на самокате.",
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
    "id": "b17-ph-034",
    "game": "phone",
    "prompt": "Телефон в шлеме перед любовным признанием.",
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
    "id": "b17-ph-035",
    "game": "phone",
    "prompt": "Тапочки выталкивают коробку белья из шкафа.",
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
    "id": "b17-ph-036",
    "game": "phone",
    "prompt": "Двое бывших делят коллекцию одиноких тапок.",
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
    "id": "b17-ph-037",
    "game": "phone",
    "prompt": "Розовый бюстгальтер работает парашютом для куклы.",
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
    "id": "b17-ph-038",
    "game": "phone",
    "prompt": "На первом свидании человек выкатывает трон.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b17-ph-041",
    "game": "phone",
    "prompt": "Ночной халат сбегает из прачечной в ботинках.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b17-ph-042",
    "game": "phone",
    "prompt": "На свидании два стула повернулись спинками.",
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
    "id": "b17-ph-043",
    "game": "phone",
    "prompt": "Пижамы дерутся подушками на сушилке.",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b17-ph-044",
    "game": "phone",
    "prompt": "Бывшие партнёры несут друг другу торты с горящими свечами.",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b17-wh-001",
    "game": "who",
    "prompt": "Кто из нас на онлайн-собеседовании случайно выглянет из ванной?",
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
    "id": "b17-wh-002",
    "game": "who",
    "prompt": "Кто придумает имя своей запаске и будет с ней советоваться?",
    "topics": [
      "cars",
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
    "id": "b17-wh-003",
    "game": "who",
    "prompt": "Кто спросит преподавателя, можно ли защитить курсовую голосовым?",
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
    "id": "b17-wh-004",
    "game": "who",
    "prompt": "Кто после курантов устроит допрос, где пропала вторая гирлянда?",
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
    "id": "b17-wh-006",
    "game": "who",
    "prompt": "Кто выложит сторис о цифровом детоксе с пятнадцатью хэштегами?",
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
    "id": "b17-wh-007",
    "game": "who",
    "prompt": "Кто на спор выучит любимый заказ друга наизусть?",
    "topics": [
      "friendship",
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
    "id": "b17-wh-008",
    "game": "who",
    "prompt": "Кто объяснит маме, что облако с фотографиями не зависит от погоды?",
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
    "id": "b17-wh-009",
    "game": "who",
    "prompt": "Кто составит некролог на день, когда у него сломается будильник?",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b17-wh-010",
    "game": "who",
    "prompt": "Кто назначит себя фотографом тусовки и снимет только тарелки?",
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
    "id": "b17-wh-011",
    "game": "who",
    "prompt": "Кто выиграет конкурс отговорок, даже опоздав на сам конкурс?",
    "topics": [
      "roast",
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
    "id": "b17-wh-012",
    "game": "who",
    "prompt": "Кто заметит, что друг замёрз, раньше самого друга?",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b17-wh-013",
    "game": "who",
    "prompt": "Кто запишет домашнее растение на курсы ораторского мастерства?",
    "topics": [
      "nonsense",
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
    "id": "b17-wh-014",
    "game": "who",
    "prompt": "Кто потребует торжественную церемонию за один вымытый противень?",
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
    "editorialScore": 9.3
  },
  {
    "id": "b17-wh-015",
    "game": "who",
    "prompt": "Кто на семейной прогулке первым полезет на детскую карусель?",
    "topics": [
      "childhood",
      "family"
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
    "id": "b17-wh-016",
    "game": "who",
    "prompt": "Кто напишет в чат «у кого мой телефон?», держа его в руках?",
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
    "id": "b17-wh-017",
    "game": "who",
    "prompt": "Кто на работе устроит совещание о том, где взять чайные ложки?",
    "topics": [
      "work",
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
    "id": "b17-wh-018",
    "game": "who",
    "prompt": "Кто починит держатель телефона и объявит, что восстановил автомобиль?",
    "topics": [
      "cars",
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
    "id": "b17-wh-020",
    "game": "who",
    "prompt": "Кто попросит рассрочку на праздничную открытку из конверта?",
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
    "id": "b17-wh-021",
    "game": "who",
    "prompt": "Кто в январе подарит соседу ёлочную игрушку на знак «не забудь»?",
    "topics": [
      "newYear",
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
    "id": "b17-wh-022",
    "game": "who",
    "prompt": "Кто попросит зачёт за самый красивый студенческий билет?",
    "topics": [
      "students",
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
    "id": "b17-wh-023",
    "game": "who",
    "prompt": "Кто принесёт на встречу с бывшим список возвращаемых контейнеров?",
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
    "id": "b17-wh-024",
    "game": "who",
    "prompt": "Кто начнёт флирт с вопроса о гарантийном сроке отношений?",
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
    "id": "b17-wh-025",
    "game": "who",
    "prompt": "Кто случайно купит комплект белья на семейную фотосессию и сделает вид, что так надо?",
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
    "id": "b17-wh-026",
    "game": "who",
    "prompt": "Кто запишет влюблённой симпатии голосовое и на фоне прозвучит: «Да отправляй уже»?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b17-wh-027",
    "game": "who",
    "prompt": "Кто превратит один невинный взгляд официанта в трёхтомный роман?",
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
    "id": "b17-wh-028",
    "game": "who",
    "prompt": "Кто зашифрует любовное письмо как рецепт борща и сам забудет ключ?",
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
    "id": "b17-wh-029",
    "game": "who",
    "prompt": "Кто разоблачит измену вымышленного героя по одинаковым подарочным пакетам?",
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
    "id": "b17-wh-030",
    "game": "who",
    "prompt": "Кто мог бы продавать «трусы удачи» с сертификатом и гарантией возврата?",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b17-wh-031",
    "game": "who",
    "prompt": "Кто после комплимента крякнет и забудет собственное имя?",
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
    "id": "b17-wh-032",
    "game": "who",
    "prompt": "Кто на первом свидании покажет оценочный лист всех прошлых свиданий?",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b17-wh-033",
    "game": "who",
    "prompt": "Кто в романтическом отеле принесёт на ресепшен карту лояльности пиццерии?",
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
    "id": "b17-wh-034",
    "game": "who",
    "prompt": "Кто в ответ на «скучаю» пришлёт расписание автобуса и непреднамеренно добьёт романтику?",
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
    "id": "b17-wh-035",
    "game": "who",
    "prompt": "Кто на романтический вечер подберёт плейлист с названием «Техническое обслуживание»?",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b17-wh-036",
    "game": "who",
    "prompt": "Кто после расставания устроит шуточный тендер на право оставить любимую кружку?",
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
    "id": "b17-wh-037",
    "game": "who",
    "prompt": "Кто напечатает на парных трусах «Экземпляр 1» и «Экземпляр 2»?",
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
    "id": "b17-wh-038",
    "game": "who",
    "prompt": "Кто на свидании вызовет такси, потому что собеседник назвал салат «контентом»?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b17-wh-039",
    "game": "who",
    "prompt": "Кто на ночном свидании придумает себе должность «директор по флирту»?",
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
    "id": "b17-wh-041",
    "game": "who",
    "prompt": "Кто в романтическом отеле начнёт сюжет «Обзор халата: ожидание и реальность»?",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b17-wh-042",
    "game": "who",
    "prompt": "Кто познакомится с человеком по ошибке и только за десертом поймёт, что перепутал стол?",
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
    "id": "b17-wh-043",
    "game": "who",
    "prompt": "Кто мог бы открыть курсы чувственной походки в шерстяных носках?",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b17-wh-044",
    "game": "who",
    "prompt": "Кто при встрече с бывшей симпатией забудет, как её называл в телефоне?",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b17-fl-001",
    "game": "flag",
    "prompt": "Коллега приносит на каждое совещание пустой блокнот для декора. Нормально?",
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
    "id": "b17-fl-003",
    "game": "flag",
    "prompt": "Одногруппник отвечает «всё в облаке» и уходит с защиты. Какой флаг?",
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
    "id": "b17-fl-004",
    "game": "flag",
    "prompt": "Друг на Новый год дарит всем одинаковые батарейки с разными бантиками.",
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
    "id": "b17-fl-005",
    "game": "flag",
    "prompt": "Друг считает расходы на подарки и выставляет счет за упаковочную ленту.",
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
    "id": "b17-fl-006",
    "game": "flag",
    "prompt": "На совместных фотках человек обрабатывает лицо только себе.",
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
    "id": "b17-fl-007",
    "game": "flag",
    "prompt": "Друг заранее бронирует на вашем диване «своё место» на выходные.",
    "topics": [
      "friendship",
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
    "id": "b17-fl-008",
    "game": "flag",
    "prompt": "Родители на семейной встрече обсуждают холодильники вместо свадьбы.",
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
    "id": "b17-fl-009",
    "game": "flag",
    "prompt": "Друг заказал чёрную траурную ленту для умершего фикуса и требует минуту молчания.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b17-fl-010",
    "game": "flag",
    "prompt": "Хозяин вечеринки выставляет табличку «Я танцую только по записи».",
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
    "id": "b17-fl-011",
    "game": "flag",
    "prompt": "Друг оценивает ваши анекдоты звездочками, как доставку.",
    "topics": [
      "roast",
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
    "id": "b17-fl-012",
    "game": "flag",
    "prompt": "Партнёр помнит, какой чай ты не любишь, и меняет заказ заранее.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b17-fl-014",
    "game": "flag",
    "prompt": "Человек подписывает все свои кружки «официальный экземпляр».",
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
    "editorialScore": 9.3
  },
  {
    "id": "b17-fl-015",
    "game": "flag",
    "prompt": "Папа хранит ваши детские рисунки в папке «важные документы».",
    "topics": [
      "childhood",
      "family"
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
    "id": "b17-fl-016",
    "game": "flag",
    "prompt": "Друг ставит реакцию «огонь» на сообщение, что сломался чайник.",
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
    "id": "b17-fl-017",
    "game": "flag",
    "prompt": "Сотрудник отправляет напоминание «улыбнуться» в общий рабочий календарь.",
    "topics": [
      "work",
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
    "id": "b17-fl-018",
    "game": "flag",
    "prompt": "Водитель даёт пассажирам анкету с оценкой посадки до начала поездки.",
    "topics": [
      "cars",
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
    "id": "b17-fl-021",
    "game": "flag",
    "prompt": "Гость приходит с пустой коробкой и дарит «пространство для желаний».",
    "topics": [
      "newYear",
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
    "id": "b17-fl-022",
    "game": "flag",
    "prompt": "Одногруппник подписывает общую работу как «автор идеи купить бумагу».",
    "topics": [
      "students",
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
    "id": "b17-fl-023",
    "game": "flag",
    "prompt": "Взрослый хранит у себя расписание бывшего, потому что на обратной стороне рецепт.",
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
    "id": "b17-fl-024",
    "game": "flag",
    "prompt": "На свидании человек заранее объявляет две минуты на самопрезентацию партнёра.",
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
    "id": "b17-fl-025",
    "game": "flag",
    "prompt": "Партнёр отмечает романтический вечер подарком: бельё с надписью «Согласовано».",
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
    "id": "b17-fl-026",
    "game": "flag",
    "prompt": "После флирта человек присылает согласованную редакцию комплимента с исправлениями.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b17-fl-027",
    "game": "flag",
    "prompt": "Партнёр ревнует к знакомому, потому что тот придумал тебе удачный никнейм.",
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
    "id": "b17-fl-028",
    "game": "flag",
    "prompt": "Взрослый предлагает хранить интимные записки в конверте с надписью «открывать только вместе».",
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
    "id": "b17-fl-029",
    "game": "flag",
    "prompt": "Герой выдуманного сериала ведёт двойную любовную переписку и забывает собственные псевдонимы.",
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
    "id": "b17-fl-030",
    "game": "flag",
    "prompt": "Партнёр дарит кружевную маску, а на этикетке написано «Защита от понедельника».",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b17-fl-031",
    "game": "flag",
    "prompt": "Симпатия предлагает вместо букета вместе выбрать нелепые открытки.",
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
    "id": "b17-fl-032",
    "game": "flag",
    "prompt": "Свидание превращается в демонстрацию всех дипломов и сертификатов.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b17-fl-033",
    "game": "flag",
    "prompt": "На ночном свидании партнёр устроил романтическую экскурсию по десяти ночным киоскам.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b17-fl-034",
    "game": "flag",
    "prompt": "Человек признаётся в симпатии, а следом присылает «это был черновик».",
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
    "id": "b17-fl-035",
    "game": "flag",
    "prompt": "Романтический подарок прячут в коробке от шуруповёрта, чтобы никого не смутить.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b17-fl-036",
    "game": "flag",
    "prompt": "Бывший партнёр просит оставить любимую кружку «в совместной опеке».",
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
    "id": "b17-fl-037",
    "game": "flag",
    "prompt": "Паре дарят парные халаты «Босс» и «Почти босс». Они меняются титулами каждый день.",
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
    "id": "b17-fl-038",
    "game": "flag",
    "prompt": "На первом свидании человек попросил вручить ему звание «лучший вариант».",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b17-fl-039",
    "game": "flag",
    "prompt": "Флиртующий взрослый в ночном баре заказывает парный чай под названием «Химия».",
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
    "id": "b17-fl-041",
    "game": "flag",
    "prompt": "В отеле партнёр оформил номер как офис: табличка «Переговорная», два кресла и свечи.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b17-fl-042",
    "game": "flag",
    "prompt": "На свидании человек честно признаётся, что выучил три шутки специально для него.",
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
    "id": "b17-fl-043",
    "game": "flag",
    "prompt": "К годовщине партнёр дарит смешные пижамы и согласен отказаться от фотографии.",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b17-fl-044",
    "game": "flag",
    "prompt": "Бывший зовёт обсудить прошлое только в день распродажи совместно любимых пончиков.",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b17-fi-001",
    "game": "five",
    "prompt": "Назови три вещи, которыми прикрывают сон на работе.",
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
    "id": "b17-fi-002",
    "game": "five",
    "prompt": "Назови три дурацких сувенира для приборной панели.",
    "topics": [
      "cars",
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
    "id": "b17-fi-003",
    "game": "five",
    "prompt": "Назови три причины, почему конспект внезапно стал мокрым.",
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
    "id": "b17-fi-004",
    "game": "five",
    "prompt": "Назови три вещи, которые в январе находят в ёлке.",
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
    "id": "b17-fi-005",
    "game": "five",
    "prompt": "Назови три покупки, которые не оправдывают сервисный сбор.",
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
    "id": "b17-fi-006",
    "game": "five",
    "prompt": "Назови три места, где самопрезентация выглядит нелепо.",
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
    "id": "b17-fi-008",
    "game": "five",
    "prompt": "Назови три слова, которые мама скажет при виде беспорядка.",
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
    "id": "b17-fi-009",
    "game": "five",
    "prompt": "Назови три нелепых пункта завещания одинокой ложки.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b17-fi-010",
    "game": "five",
    "prompt": "Назови три предмета, которые можно выдать за микрофон.",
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
    "id": "b17-fi-011",
    "game": "five",
    "prompt": "Назови три абсурдных звания для ленивого комментатора.",
    "topics": [
      "roast",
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
    "id": "b17-fi-012",
    "game": "five",
    "prompt": "Назови три маленькие вещи, которые приятно сделать для друга.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b17-fi-013",
    "game": "five",
    "prompt": "Назови три причины выгнать пингвина из библиотеки.",
    "topics": [
      "nonsense",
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
    "id": "b17-fi-015",
    "game": "five",
    "prompt": "Назови три игрушки, которые внезапно находят под диваном.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b17-fi-016",
    "game": "five",
    "prompt": "Назови три слова, которые портят торжественное голосовое.",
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
    "id": "b17-fi-017",
    "game": "five",
    "prompt": "Назови три нелепых повода заказать новую канцелярскую печать.",
    "topics": [
      "work",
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
    "id": "b17-fi-018",
    "game": "five",
    "prompt": "Назови три клички для автомобиля, который постоянно глохнет.",
    "topics": [
      "cars",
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
    "id": "b17-fi-020",
    "game": "five",
    "prompt": "Назови три вещи, которые смешно предлагать в аренду.",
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
    "id": "b17-fi-021",
    "game": "five",
    "prompt": "Назови три нелепых украшения на дверь в новогоднюю ночь.",
    "topics": [
      "newYear",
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
    "id": "b17-fi-022",
    "game": "five",
    "prompt": "Назови три слова, которых студент боится в письме деканата.",
    "topics": [
      "students",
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
    "id": "b17-fi-023",
    "game": "five",
    "prompt": "Назови три странных предмета для торжественного возврата бывшему.",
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
    "id": "b17-fi-024",
    "game": "five",
    "prompt": "Назови три нелепых фразы для знакомства в очереди за пиццей.",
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
    "id": "b17-fi-025",
    "game": "five",
    "prompt": "Назови три идиотские надписи на подарочном белье.",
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
    "id": "b17-fi-026",
    "game": "five",
    "prompt": "Назови три слова, от которых признание звучит как бухгалтерский отчёт.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b17-fi-027",
    "game": "five",
    "prompt": "Назови три смешных повода ревновать к домашнему коту.",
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
    "id": "b17-fi-028",
    "game": "five",
    "prompt": "Назови три нелепые наклейки для коробки интимных подарков.",
    "topics": [
      "adult",
      "intimateSecrets",
      "bawdy"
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
    "id": "b17-fi-029",
    "game": "five",
    "prompt": "Назови три предмета, которые выдадут выдуманного двоежёнца.",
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
    "id": "b17-fi-030",
    "game": "five",
    "prompt": "Назови три абсурдных названия ночной пижамной коллекции.",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b17-fi-031",
    "game": "five",
    "prompt": "Назови три нелепых комплимента человеку в толстых варежках.",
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
    "id": "b17-fi-032",
    "game": "five",
    "prompt": "Назови три вещи, ради которых свидание отменят еще до десерта.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b17-fi-033",
    "game": "five",
    "prompt": "Назови три неуместные вещи на стене романтического номера.",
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
    "id": "b17-fi-034",
    "game": "five",
    "prompt": "Назови три фразы, которыми нелепо закончить любовное письмо.",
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
    "id": "b17-fi-035",
    "game": "five",
    "prompt": "Назови три предмета, которые громко упадут на романтическом вечере.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b17-fi-036",
    "game": "five",
    "prompt": "Назови три смешных причины завидовать новому питомцу бывшего.",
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
    "id": "b17-fi-037",
    "game": "five",
    "prompt": "Назови три профессии, которым нелепо рекламировать кружевные трусы.",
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
    "id": "b17-fi-038",
    "game": "five",
    "prompt": "Назови три раздражающих вопроса анкеты знакомств.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b17-fi-039",
    "game": "five",
    "prompt": "Назови три способа испортить загадочный образ на ночном свидании.",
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
    "id": "b17-fi-041",
    "game": "five",
    "prompt": "Назови три смешных блюда для романтического ужина в три утра.",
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
    "id": "b17-fi-042",
    "game": "five",
    "prompt": "Назови три предмета, которые странно достать из кармана на свидании.",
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
    "id": "b17-fi-043",
    "game": "five",
    "prompt": "Назови три названия бренда белья, которые рассмешат пару.",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b17-fi-044",
    "game": "five",
    "prompt": "Назови три неудачных подарка бывшему на годовщину расставания.",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b17-ch-001",
    "game": "charades",
    "prompt": "Застрявший принтер",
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
    "id": "b17-ch-002",
    "game": "charades",
    "prompt": "Убегающая запаска",
    "topics": [
      "cars",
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
    "id": "b17-ch-003",
    "game": "charades",
    "prompt": "Потерянная шпаргалка",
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
    "id": "b17-ch-004",
    "game": "charades",
    "prompt": "Танцующая гирлянда",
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
    "id": "b17-ch-005",
    "game": "charades",
    "prompt": "Жадный банкомат",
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
    "id": "b17-ch-007",
    "game": "charades",
    "prompt": "Совместная сборка шкафа",
    "topics": [
      "friendship",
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
    "id": "b17-ch-009",
    "game": "charades",
    "prompt": "Скелет на йоге",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b17-ch-010",
    "game": "charades",
    "prompt": "Караоке без микрофона",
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
    "id": "b17-ch-011",
    "game": "charades",
    "prompt": "Король опозданий",
    "topics": [
      "roast",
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
    "id": "b17-ch-012",
    "game": "charades",
    "prompt": "Поделиться последним пончиком",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b17-ch-013",
    "game": "charades",
    "prompt": "Жираф в лифте",
    "topics": [
      "nonsense",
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
    "id": "b17-ch-014",
    "game": "charades",
    "prompt": "Самозваный дирижёр",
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
    "editorialScore": 9.3
  },
  {
    "id": "b17-ch-015",
    "game": "charades",
    "prompt": "Кукла на качелях",
    "topics": [
      "childhood",
      "family"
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
    "id": "b17-ch-016",
    "game": "charades",
    "prompt": "Спамящий телефон",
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
    "id": "b17-ch-017",
    "game": "charades",
    "prompt": "Перепутанные бейджики",
    "topics": [
      "work",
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
    "id": "b17-ch-018",
    "game": "charades",
    "prompt": "Парковка на самокате",
    "topics": [
      "cars",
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
    "id": "b17-ch-020",
    "game": "charades",
    "prompt": "Скупая копилка",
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
    "id": "b17-ch-021",
    "game": "charades",
    "prompt": "Сбежавший снеговик",
    "topics": [
      "newYear",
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
    "id": "b17-ch-022",
    "game": "charades",
    "prompt": "Забытый пропуск",
    "topics": [
      "students",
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
    "id": "b17-ch-023",
    "game": "charades",
    "prompt": "Вручить бывшему тапки",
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
    "id": "b17-ch-024",
    "game": "charades",
    "prompt": "Споткнуться на свидании",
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
    "id": "b17-ch-025",
    "game": "charades",
    "prompt": "Огромные кружевные трусы",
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
    "id": "b17-ch-028",
    "game": "charades",
    "prompt": "Запертая любовная записка",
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
    "id": "b17-ch-030",
    "game": "charades",
    "prompt": "Халат великана",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b17-ch-032",
    "game": "charades",
    "prompt": "Сбежать со свидания",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b17-ch-035",
    "game": "charades",
    "prompt": "Спрятать кружевной подарок",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b17-ch-037",
    "game": "charades",
    "prompt": "Бюстгальтер как шапка",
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
    "id": "b17-ch-038",
    "game": "charades",
    "prompt": "Ухажёр кланяется вазе",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b17-ch-041",
    "game": "charades",
    "prompt": "Ночной халат наоборот",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b17-ch-042",
    "game": "charades",
    "prompt": "Свидание с манекеном",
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
    "id": "b17-ch-043",
    "game": "charades",
    "prompt": "Подиум в пижаме",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b17-ch-044",
    "game": "charades",
    "prompt": "Бывший дарит кактус",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b18-da-001",
    "game": "dare",
    "prompt": "Сыграй начальника, который объявляет об отмене совещания из-за поломки чайника.",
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
    "id": "b18-da-002",
    "game": "dare",
    "prompt": "Изобрази рекламщика, продающего автомобиль без единственного колеса: не изображая движениями.",
    "topics": [
      "cars",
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
    "id": "b18-da-003",
    "game": "dare",
    "prompt": "За 15 секунд защити несуществующий диплом о пропавших носках.",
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
    "id": "b18-da-004",
    "game": "dare",
    "prompt": "Произнеси новогоднее обращение от лица ёлочной игрушки.",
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
    "id": "b18-da-005",
    "game": "dare",
    "prompt": "Озвучь рекламу воображаемого магазина, который продаёт жвачку по одному движению челюсти.",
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
    "id": "b18-da-006",
    "game": "dare",
    "prompt": "Запиши воображаемый выпуск подкаста о том, как открутить крышку.",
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
    "id": "b18-da-007",
    "game": "dare",
    "prompt": "Поблагодари воображаемого друга за победу в состязании по лежанию.",
    "topics": [
      "friendship",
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
    "id": "b18-da-008",
    "game": "dare",
    "prompt": "Озвучь родительскую инструкцию по использованию посудомойки, словно это запуск космической станции.",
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
    "id": "b18-da-009",
    "game": "dare",
    "prompt": "Скажи пару траурных слов о закончившемся запасе интернета.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b18-da-010",
    "game": "dare",
    "prompt": "Проведи устную экскурсию по воображаемой тусовке для туристов с Марса.",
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
    "id": "b18-da-011",
    "game": "dare",
    "prompt": "Придумай фирменный слоган клуба любителей жаловаться на погоду.",
    "topics": [
      "roast",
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
    "id": "b18-da-013",
    "game": "dare",
    "prompt": "Убеди воображаемого голубя вернуть неоплаченный подписочный тариф на хлеб.",
    "topics": [
      "nonsense",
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
    "id": "b18-da-014",
    "game": "dare",
    "prompt": "Произнеси речь при получении премии за самый долгий выбор обоев.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b18-da-015",
    "game": "dare",
    "prompt": "Озвучь переговоры плюшевого медведя с игрушечной железной дорогой.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b18-da-016",
    "game": "dare",
    "prompt": "Сыграй голосовое уведомление из выдуманного мессенджера, которое постоянно извиняется.",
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
    "id": "b18-da-018",
    "game": "dare",
    "prompt": "От лица мандарина объясни Деду Морозу, почему опоздал на праздник.",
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
    "id": "b18-da-019",
    "game": "dare",
    "prompt": "Придумай театральное заявление от предмета, который забыли у бывшего после расставания.",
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
    "id": "b18-da-020",
    "game": "dare",
    "prompt": "Скажи нелепый флирт от лица воображаемого официанта, который влюбился в поднос.",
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
    "id": "b18-da-021",
    "game": "dare",
    "prompt": "Озвучь рекламный слоган трусов с функцией «отключить неловкость».",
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
    "id": "b18-da-022",
    "game": "dare",
    "prompt": "Прочти выдуманное любовное письмо как прогноз дорожной обстановки.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b18-da-023",
    "game": "dare",
    "prompt": "Сыграй ревнивого персонажа, который подозревает диван в близости с партнёром.",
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
    "id": "b18-da-024",
    "game": "dare",
    "prompt": "Придумай три кодовых названия для конверта с личными романтическими записками.",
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
    "id": "b18-da-025",
    "game": "dare",
    "prompt": "Сыграй следователя мыльной оперы, разоблачающего любовные треугольники по меню трёх кафе.",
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
    "id": "b18-da-026",
    "game": "dare",
    "prompt": "Прорекламируй халат с табличкой «Не задавать вопросов до кофе».",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b18-da-027",
    "game": "dare",
    "prompt": "Предложи вымышленной симпатии свидание в стиле инструкции к мебели.",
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
    "id": "b18-da-028",
    "game": "dare",
    "prompt": "Озвучь героя, который на первом свидании внезапно начинает защищать бизнес-план.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b18-da-029",
    "game": "dare",
    "prompt": "Объяви по радио ночное романтическое ток-шоу для двоих и кота.",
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
    "id": "b18-da-030",
    "game": "dare",
    "prompt": "Сыграй диктора экстренных новостей, который сообщает о неудачном любовном сообщении.",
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
    "id": "b18-da-031",
    "game": "dare",
    "prompt": "За 10 секунд выдумай названия трёх секретных отделов магазина романтических подарков.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b18-da-032",
    "game": "dare",
    "prompt": "Произнеси речь от лица кружки, которой пришлось пережить расставание владельцев.",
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
    "id": "b18-da-033",
    "game": "dare",
    "prompt": "Проведи устный телеаукцион на единственный бархатный тапок с названием «Роковая ночь».",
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
    "id": "b18-da-034",
    "game": "dare",
    "prompt": "Придумай честную анкету знакомства для вымышленного жителя дивана.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b18-da-035",
    "game": "dare",
    "prompt": "Озвучь ночное признание от имени парных халатов, которым пора в стирку.",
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
    "id": "b18-da-037",
    "game": "dare",
    "prompt": "Сыграй экскурсовода в гостиничном номере, который восторгается исключительно тапочками.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b18-da-038",
    "game": "dare",
    "prompt": "Придумай три оправдания для вымышленного ухажёра, который пришёл на свидание с тележкой из магазина.",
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
    "id": "b18-ra-001",
    "game": "ranking",
    "prompt": "Как сильно хочется исчезнуть, если на собеседовании включилось видео «как пройти собеседование»?",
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
    "id": "b18-ra-002",
    "game": "ranking",
    "prompt": "Оцени уровень пафоса у водителя, который открывает багажник поклоном.",
    "topics": [
      "cars",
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
    "id": "b18-ra-003",
    "game": "ranking",
    "prompt": "Насколько неловко на защите диплома по привычке поднять руку и спросить, можно ли выйти?",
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
    "id": "b18-ra-004",
    "game": "ranking",
    "prompt": "Как оценишь новогодний подарок из новогодних подарков прошлых лет?",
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
    "id": "b18-ra-005",
    "game": "ranking",
    "prompt": "Насколько по-деловому торговаться за бесплатный рекламный календарик?",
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
    "id": "b18-ra-006",
    "game": "ranking",
    "prompt": "Насколько кринжово снять интервью с самим собой о великом будущем своего канала?",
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
    "id": "b18-ra-007",
    "game": "ranking",
    "prompt": "Оцени дружбу, в которой последний кусок пирога достаётся проигравшему в камень-ножницы.",
    "topics": [
      "friendship",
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
    "id": "b18-ra-009",
    "game": "ranking",
    "prompt": "Оцени масштаб траура по тапку, который унесло роботом-пылесосом.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b18-ra-010",
    "game": "ranking",
    "prompt": "Оцени вечеринку, где хозяин встречает гостей табличкой «Технический перерыв».",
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
    "id": "b18-ra-011",
    "game": "ranking",
    "prompt": "Насколько великое достижение — подняться на второй этаж и открыть фитнес-приложение?",
    "topics": [
      "roast",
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
    "id": "b18-ra-012",
    "game": "ranking",
    "prompt": "Оцени романтичность поступка: найти редкую детскую игрушку из рассказа партнёра.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b18-ra-013",
    "game": "ranking",
    "prompt": "Насколько убедительно будет выглядеть кот-адвокат с игрушечным портфелем?",
    "topics": [
      "nonsense",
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
    "id": "b18-ra-014",
    "game": "ranking",
    "prompt": "Оцени заслуженность памятника человеку, который первым помыл посуду после тусовки.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b18-ra-015",
    "game": "ranking",
    "prompt": "Насколько весело взрослому заменить офисное кресло детским троном?",
    "topics": [
      "childhood",
      "family"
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
    "id": "b18-ra-016",
    "game": "ranking",
    "prompt": "Оцени неловкость реакции «сердечко» на объявление о закрытии парковки.",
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
    "id": "b18-ra-018",
    "game": "ranking",
    "prompt": "Насколько торжественно сказать за праздничным столом «подводим итоги квартала»?",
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
    "id": "b18-ra-019",
    "game": "ranking",
    "prompt": "Насколько неловко встретить бывшего в куртке, которую он считал своей потерянной?",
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
    "id": "b18-ra-020",
    "game": "ranking",
    "prompt": "Оцени романтичность приглашения «Давай сверим календарь и судьбы».",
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
    "id": "b18-ra-021",
    "game": "ranking",
    "prompt": "Насколько кринжово подарить бельё с надписью «Диплом за участие»?",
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
    "id": "b18-ra-022",
    "game": "ranking",
    "prompt": "Насколько неловко услышать старое любовное голосовое как заставку собственного будильника?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b18-ra-023",
    "game": "ranking",
    "prompt": "Насколько абсурдно ревновать партнёра к инструктору по вождению за похвалу парковки?",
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
    "id": "b18-ra-024",
    "game": "ranking",
    "prompt": "Насколько неловко увидеть свою секретную романтическую записку в обложке старого справочника?",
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
    "id": "b18-ra-025",
    "game": "ranking",
    "prompt": "Оцени тупость героя сериала, который назначил два свидания в одном кинотеатре.",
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
    "id": "b18-ra-026",
    "game": "ranking",
    "prompt": "Насколько задорно звучит название магазина взрослого белья «Скромность на складе»?",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b18-ra-027",
    "game": "ranking",
    "prompt": "Насколько нелепо влюбиться в голос человека, который диктует номер заказа?",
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
    "id": "b18-ra-028",
    "game": "ranking",
    "prompt": "Оцени тревожность свидания, где собеседник начинает составлять таблицу твоих достоинств.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b18-ra-030",
    "game": "ranking",
    "prompt": "Насколько неприятно получить «передумал» сразу после красивого признания?",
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
    "id": "b18-ra-031",
    "game": "ranking",
    "prompt": "Оцени вероятность испортить загадочный романтический вечер хрустящим пакетом с подарком.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b18-ra-032",
    "game": "ranking",
    "prompt": "Насколько смешно ревновать после расставания к новому владельцу общего фикуса?",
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
    "id": "b18-ra-033",
    "game": "ranking",
    "prompt": "Насколько дерзкая идея — выпустить парные халаты «Я ничего не обещал» и «Я всё записала»?",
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
    "id": "b18-ra-034",
    "game": "ranking",
    "prompt": "Оцени свидание, на котором партнёр дарит тебе чек со своей прошлой романтической встречи.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b18-ra-035",
    "game": "ranking",
    "prompt": "Насколько смешно флиртовать ночью, называя друг друга в честь ценников на десерты?",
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
    "id": "b18-st-001",
    "game": "story",
    "prompt": "Стажёр принял звонок от директора и назвал его «папой». Как он выкрутится?",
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
    "id": "b18-st-002",
    "game": "story",
    "prompt": "В службе эвакуации вместо автомобиля привезли игрушечный танк. Что сказал хозяин?",
    "topics": [
      "cars",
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
    "id": "b18-st-003",
    "game": "story",
    "prompt": "В презентации вместо выводов двадцать фотографий домашнего пса. Как студент продолжит защиту?",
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
    "id": "b18-st-004",
    "game": "story",
    "prompt": "На подарочном мешке надпись «Не открывать до июля». Что там?",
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
    "id": "b18-st-005",
    "game": "story",
    "prompt": "Магазин придумал акцию: покупатель должен рассмешить кассира. Что он скажет?",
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
    "id": "b18-st-006",
    "game": "story",
    "prompt": "Блогер случайно заменил приветствие пятисекундным мычанием. Почему публика требует ещё?",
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
    "id": "b18-st-007",
    "game": "story",
    "prompt": "Друг получает медаль за то, что пришёл раньше всех, но мероприятие ошибочно назначили на завтра. Что дальше?",
    "topics": [
      "friendship",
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
    "id": "b18-st-008",
    "game": "story",
    "prompt": "Мама собрала багаж на один день, а багажник не закрывается. Что неожиданно оказалось лишним?",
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
    "id": "b18-st-009",
    "game": "story",
    "prompt": "На стене памятная табличка «Здесь погибла пятница». Какая бытовая катастрофа случилась?",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b18-st-010",
    "game": "story",
    "prompt": "На тусовке вместо музыки играет аудиокнига по ремонту стиральной машины. Что сделает диджей?",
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
    "id": "b18-st-011",
    "game": "story",
    "prompt": "Звезда подъезда объявила фан-встречу и выдала бабушкам автографы на квитанциях. Чем закончится?",
    "topics": [
      "roast",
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
    "id": "b18-st-013",
    "game": "story",
    "prompt": "В посылке оказался диплом кота с отличием. По какой специальности?",
    "topics": [
      "nonsense",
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
    "id": "b18-st-014",
    "game": "story",
    "prompt": "В доме открыли доску почёта за закрытую форточку. Кого наградят следующим?",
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
    "editorialScore": 9.3
  },
  {
    "id": "b18-st-015",
    "game": "story",
    "prompt": "Мальчик дал игрушечной машинке паспорт с фотографией. Кем она станет через десять лет?",
    "topics": [
      "childhood",
      "family"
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
    "id": "b18-st-016",
    "game": "story",
    "prompt": "Клиент прислал в техподдержку картинку баклажана вместо номера заказа. Какой невероятный ответ получит?",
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
    "id": "b18-st-018",
    "game": "story",
    "prompt": "В новогоднем конкурсе ведущий достал из шляпы собственную квитанцию ЖКХ. Как он продолжит?",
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
    "id": "b18-st-019",
    "game": "story",
    "prompt": "Бывшие встретились в магазине и одновременно потянулись за последним пакетиком любимого чая. Что они скажут?",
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
    "id": "b18-st-020",
    "game": "story",
    "prompt": "На свидании принесли бланк «Оцените работу ухажёра». Что герой впишет в комментарии?",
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
    "id": "b18-st-021",
    "game": "story",
    "prompt": "В магазине белья манекен получил табличку «Стажёр месяца». За что?",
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
    "id": "b18-st-022",
    "game": "story",
    "prompt": "Влюблённый герой отправил признание, а в ответ увидел «Ваша заявка принята». Кто и почему так ответил?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b18-st-023",
    "game": "story",
    "prompt": "Герой выдуманной мелодрамы ревнует партнёра к инсталляции в музее. Что за инсталляция?",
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
    "id": "b18-st-025",
    "game": "story",
    "prompt": "В мыльной опере два адресата получили одинаковый текст серенады, но разными шрифтами. Как раскрывается обман?",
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
    "id": "b18-st-026",
    "game": "story",
    "prompt": "На модном показе трусов модель неожиданно получает приз за экономию электричества. В чём секрет коллекции?",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b18-st-027",
    "game": "story",
    "prompt": "Вымышленная симпатия вместо цветов дарит маленький дорожный знак. Что он означает?",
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
    "id": "b18-st-028",
    "game": "story",
    "prompt": "На первом свидании собеседник приносит портфель с сертификатами «Успешные романы». Какой неожиданный документ сверху?",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b18-st-029",
    "game": "story",
    "prompt": "В гостинице для романтического вечера паре дают пульт с кнопкой «Тише». Что она на самом деле переключает?",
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
    "id": "b18-st-030",
    "game": "story",
    "prompt": "Герой вместо любовного послания отправляет список покупок с неожиданной последней строкой. Что там?",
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
    "id": "b18-st-031",
    "game": "story",
    "prompt": "В коробке с интимным подарком лежит инструкция к тостеру. Как продавец объяснит путаницу?",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b18-st-032",
    "game": "story",
    "prompt": "Бывшие партнёры ведут переговоры о том, кому достанется абонемент в кружок танцев. Какая смешная развязка?",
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
    "id": "b18-st-033",
    "game": "story",
    "prompt": "В магазине вывеска «Трусы с волей к победе». Что обещает их выдуманный продавец?",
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
    "id": "b18-st-034",
    "game": "story",
    "prompt": "Собеседник на свидании положил на стол секундомер и загадочный конверт. Какая нелепая причина?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b18-st-035",
    "game": "story",
    "prompt": "Ночью двое влюблённых играют в угадайку по меню, а официант принимает её за конкурс. Какой приз?",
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
    "id": "b18-st-037",
    "game": "story",
    "prompt": "Влюблённый герой в ночном отеле заказал сюрприз «шёлк и блеск», но доставили автомобильную полироль. Что он скажет?",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b18-st-038",
    "game": "story",
    "prompt": "На свидании человек достаёт в подарок загадочную мелкую запчасть. Почему?",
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
    "id": "b18-al-001",
    "game": "alias",
    "prompt": "Кулер",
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
    "forbidden": [
      "Вода",
      "Пить",
      "Офис"
    ]
  },
  {
    "id": "b18-al-002",
    "game": "alias",
    "prompt": "Подголовник",
    "topics": [
      "cars",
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
    "forbidden": [
      "Сиденье",
      "Шея",
      "Машина"
    ]
  },
  {
    "id": "b18-al-003",
    "game": "alias",
    "prompt": "Пустой зачётный лист",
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
    "forbidden": [
      "Подпись",
      "Оценка",
      "Преподаватель"
    ]
  },
  {
    "id": "b18-al-004",
    "game": "alias",
    "prompt": "Ёлочная мишура",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Гирлянда",
      "Блестеть",
      "Украшение"
    ]
  },
  {
    "id": "b18-al-005",
    "game": "alias",
    "prompt": "Сдача мелочью",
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
    "forbidden": [
      "Монеты",
      "Касса",
      "Деньги"
    ]
  },
  {
    "id": "b18-al-006",
    "game": "alias",
    "prompt": "Голосовое автоответчика",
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
    "forbidden": [
      "Телефон",
      "Запись",
      "Звонок"
    ]
  },
  {
    "id": "b18-al-007",
    "game": "alias",
    "prompt": "Запасной ключ",
    "topics": [
      "friendship",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Замок",
      "Дверь",
      "Открыть"
    ]
  },
  {
    "id": "b18-al-008",
    "game": "alias",
    "prompt": "Пульт в пакете",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Телевизор",
      "Кнопка",
      "Плёнка"
    ]
  },
  {
    "id": "b18-al-009",
    "game": "alias",
    "prompt": "Привидение с портфелем",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "forbidden": [
      "Призрак",
      "Сумка",
      "Работа"
    ]
  },
  {
    "id": "b18-al-010",
    "game": "alias",
    "prompt": "Дискошар",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Танцы",
      "Шар",
      "Зеркало"
    ]
  },
  {
    "id": "b18-al-011",
    "game": "alias",
    "prompt": "Диванный эксперт",
    "topics": [
      "roast",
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
    "forbidden": [
      "Сидеть",
      "Мнение",
      "Знаток"
    ]
  },
  {
    "id": "b18-al-013",
    "game": "alias",
    "prompt": "Космическая селёдка",
    "topics": [
      "nonsense",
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
    "forbidden": [
      "Рыба",
      "Планета",
      "Солёная"
    ]
  },
  {
    "id": "b18-al-014",
    "game": "alias",
    "prompt": "Грамота с печатью",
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
    "forbidden": [
      "Награда",
      "Документ",
      "Штамп"
    ]
  },
  {
    "id": "b18-al-015",
    "game": "alias",
    "prompt": "Резиновый мячик",
    "topics": [
      "childhood",
      "family"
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
    "editorialScore": 9.3,
    "forbidden": [
      "Игрушка",
      "Прыгать",
      "Круглый"
    ]
  },
  {
    "id": "b18-al-016",
    "game": "alias",
    "prompt": "Чат поддержки",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Помощь",
      "Сообщение",
      "Оператор"
    ]
  },
  {
    "id": "b18-al-018",
    "game": "alias",
    "prompt": "Колпак снеговика",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Голова",
      "Снег",
      "Ведро"
    ]
  },
  {
    "id": "b18-al-019",
    "game": "alias",
    "prompt": "Прощальная открытка",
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
    "forbidden": [
      "Расставание",
      "Письмо",
      "Бывший"
    ]
  },
  {
    "id": "b18-al-020",
    "game": "alias",
    "prompt": "Романтическая анкета",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Знакомства",
      "Вопросы",
      "Профиль"
    ]
  },
  {
    "id": "b18-al-021",
    "game": "alias",
    "prompt": "Кружевная сорочка",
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
    "editorialScore": 9.5,
    "forbidden": [
      "Бельё",
      "Ночная",
      "Прозрачная"
    ]
  },
  {
    "id": "b18-al-022",
    "game": "alias",
    "prompt": "Намёк в сообщении",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "forbidden": [
      "Переписка",
      "Флирт",
      "Подтекст"
    ]
  },
  {
    "id": "b18-al-023",
    "game": "alias",
    "prompt": "Ревность к навигатору",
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
    "forbidden": [
      "Соперник",
      "Маршрут",
      "Голос"
    ]
  },
  {
    "id": "b18-al-025",
    "game": "alias",
    "prompt": "Запасное алиби",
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
    "forbidden": [
      "Оправдание",
      "Доказательство",
      "Ложь"
    ]
  },
  {
    "id": "b18-al-026",
    "game": "alias",
    "prompt": "Семейники в горошек",
    "topics": [
      "adult",
      "uncensored",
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
    "editorialScore": 9.5,
    "forbidden": [
      "Трусы",
      "Бельё",
      "Круги"
    ]
  },
  {
    "id": "b18-al-027",
    "game": "alias",
    "prompt": "Ухажёр с гитарой",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Песня",
      "Серенада",
      "Влюблённый"
    ]
  },
  {
    "id": "b18-al-028",
    "game": "alias",
    "prompt": "Рассыпанный букет",
    "topics": [
      "adult",
      "badDate",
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
    "forbidden": [
      "Цветы",
      "Свидание",
      "Упал"
    ]
  },
  {
    "id": "b18-al-029",
    "game": "alias",
    "prompt": "Номер для молодожёнов",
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
    "editorialScore": 9.5,
    "forbidden": [
      "Отель",
      "Свадьба",
      "Люкс"
    ]
  },
  {
    "id": "b18-al-030",
    "game": "alias",
    "prompt": "Случайное признание",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Любовь",
      "Ошибка",
      "Сказать"
    ]
  },
  {
    "id": "b18-al-031",
    "game": "alias",
    "prompt": "Шёлковый пеньюар",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "editorialScore": 9.5,
    "forbidden": [
      "Халат",
      "Бельё",
      "Ткань"
    ]
  },
  {
    "id": "b18-al-032",
    "game": "alias",
    "prompt": "Кольцо после развода",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Палец",
      "Брак",
      "Бывший"
    ]
  },
  {
    "id": "b18-al-033",
    "game": "alias",
    "prompt": "Пижамная вечеринка взрослых",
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
    "editorialScore": 9.5,
    "forbidden": [
      "Ночь",
      "Одежда",
      "Тусовка"
    ]
  },
  {
    "id": "b18-al-035",
    "game": "alias",
    "prompt": "Флирт под луной",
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
    "editorialScore": 9.5,
    "forbidden": [
      "Ночь",
      "Романтика",
      "Небо"
    ]
  },
  {
    "id": "b18-al-037",
    "game": "alias",
    "prompt": "Маска для сна с надписью",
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
    "editorialScore": 9.5,
    "forbidden": [
      "Глаза",
      "Ночь",
      "Повязка"
    ]
  },
  {
    "id": "b18-al-038",
    "game": "alias",
    "prompt": "Неудачный комплимент",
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
    "editorialScore": 9.3,
    "forbidden": [
      "Похвала",
      "Неловко",
      "Слова"
    ]
  },
  {
    "id": "b18-li-001",
    "game": "lie",
    "prompt": "Две нелепые вещи, которые ты реально перепутал на работе, и одна выдумка.",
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
    "id": "b18-li-002",
    "game": "lie",
    "prompt": "Два странных предмета, которые ты реально видел в багажнике, и один придуманный.",
    "topics": [
      "cars",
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
    "id": "b18-li-003",
    "game": "lie",
    "prompt": "Две реальные истории о перепутанных аудиториях и одна выдумка.",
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
    "id": "b18-li-004",
    "game": "lie",
    "prompt": "Три необычных способа упаковать подарок к Новому году: два ты видел, один придумай.",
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
    "id": "b18-li-005",
    "game": "lie",
    "prompt": "Две реально увиденные странные акции на кассе и одна придуманная. Без указания магазина.",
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
    "id": "b18-li-006",
    "game": "lie",
    "prompt": "Два нелепых заголовка постов, которые ты встречал, и один придуманный.",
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
    "id": "b18-li-007",
    "game": "lie",
    "prompt": "Две странные традиции знакомых компаний, которые ты видел, и одна выдумка.",
    "topics": [
      "friendship",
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
    "id": "b18-li-008",
    "game": "lie",
    "prompt": "Два смешных оправдания, которые слышал от близких, и одно придумай.",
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
    "id": "b18-li-010",
    "game": "lie",
    "prompt": "Два предмета, которые реально забыли на тусовке, и один придуманный.",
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
    "id": "b18-li-011",
    "game": "lie",
    "prompt": "Два смешных прозвища, которые ты слышал, и одно выдуманное. Без имён.",
    "topics": [
      "roast",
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
    "id": "b18-li-012",
    "game": "lie",
    "prompt": "Два реальных необычных знака заботы из жизни или кино и один придуманный.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b18-li-014",
    "game": "lie",
    "prompt": "Две неожиданные награды из жизни или кино и одна выдумка.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b18-li-015",
    "game": "lie",
    "prompt": "Две необычные профессии, о которых мечтал ты или знакомые в детстве, и одна выдумка.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b18-li-016",
    "game": "lie",
    "prompt": "Два реальных смешных сообщения не по адресу и одно придуманное. Без чужих данных.",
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
    "id": "b18-li-018",
    "game": "lie",
    "prompt": "Две действительно увиденные странные ёлочные игрушки и одна выдуманная.",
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
    "id": "b18-li-019",
    "game": "lie",
    "prompt": "Две смешные истории о забытых у бывших вещах из кино или жизни и одна выдумка. Без имён.",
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
    "id": "b18-li-020",
    "game": "lie",
    "prompt": "Две реально слышанные нелепые подводки к знакомству и одну сочини.",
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
    "id": "b18-li-021",
    "game": "lie",
    "prompt": "Два реально виденных нелепых дизайна белья и один придуманный.",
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
    "id": "b18-li-022",
    "game": "lie",
    "prompt": "Две неловкие любовные фразы из кино или своей жизни и одна выдумка.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b18-li-023",
    "game": "lie",
    "prompt": "Две смешные причины ревности в знакомых фильмах и одну придумай.",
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
    "id": "b18-li-025",
    "game": "lie",
    "prompt": "Две нелепые развязки любовных интриг известных тебе сериалов и одна выдумка.",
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
    "id": "b18-li-026",
    "game": "lie",
    "prompt": "Две реальные смешные магазинные вывески с намёками про бельё, одну выдумай.",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b18-li-027",
    "game": "lie",
    "prompt": "Две странные истории знакомства из кино или жизни и одну придумай.",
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
    "id": "b18-li-028",
    "game": "lie",
    "prompt": "Две нелепые причины отменённых свиданий из кино или жизни и одна выдумка.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b18-li-030",
    "game": "lie",
    "prompt": "Два нелепых ответа на романтическое сообщение, слышанных в жизни или кино, и одна выдумка.",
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
    "id": "b18-li-031",
    "game": "lie",
    "prompt": "Два необычных товара романтического магазина, виденных в рекламе, и один придуманный.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b18-li-032",
    "game": "lie",
    "prompt": "Две абсурдные истории о ревности к новому питомцу бывшего партнёра из жизни или сериалов и одна выдумка.",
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
    "id": "b18-li-033",
    "game": "lie",
    "prompt": "Две смешные надписи на пижамах, встреченные в магазине, и одна выдуманная.",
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
    "id": "b18-li-034",
    "game": "lie",
    "prompt": "Две реальные нелепые детали анкет знакомств из кино или жизни и одна выдуманная.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b18-li-035",
    "game": "lie",
    "prompt": "Две смешные реплики персонала из фильмов про вечерние знакомства и одна придуманная.",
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
    "id": "b18-li-038",
    "game": "lie",
    "prompt": "Два нелепых подарка для свидания, которые помнишь из кино или жизни, и один придуманный.",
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
    "id": "b18-wh-001",
    "game": "who",
    "prompt": "Кто устроит корпоративный опрос, какая кружка чаще всего терпит совещания?",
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
    "id": "b18-wh-002",
    "game": "who",
    "prompt": "Кто приклеит к машине государственную награду за удачную парковку?",
    "topics": [
      "cars",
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
    "id": "b18-wh-003",
    "game": "who",
    "prompt": "Кто запишется волонтёром на сессии, чтобы не сдавать свою?",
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
    "id": "b18-wh-004",
    "game": "who",
    "prompt": "Кто спрячется за ёлкой, когда его попросят произнести следующий тост?",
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
    "id": "b18-wh-005",
    "game": "who",
    "prompt": "Кто возьмёт огромную сумку, чтобы купить один огурец по акции?",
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
    "id": "b18-wh-006",
    "game": "who",
    "prompt": "Кто поставит на аватарку собственную фотографию для пропуска и назовёт это личным брендом?",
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
    "id": "b18-wh-007",
    "game": "who",
    "prompt": "Кто устроит перекличку друзей по имени их любимой шаурмы?",
    "topics": [
      "friendship",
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
    "id": "b18-wh-008",
    "game": "who",
    "prompt": "Кто разберёт сломанный фен мамы и обнаружит, что дело было в выключателе?",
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
    "id": "b18-wh-009",
    "game": "who",
    "prompt": "Кто закажет чёрный венок на день закрытия любимой столовой?",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b18-wh-010",
    "game": "who",
    "prompt": "Кто придумает домашний фестиваль и назначит кошку хэдлайнером?",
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
    "id": "b18-wh-011",
    "game": "who",
    "prompt": "Кто приведёт группу поддержки на личный рекорд по времени выбора футболки?",
    "topics": [
      "roast",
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
    "id": "b18-wh-012",
    "game": "who",
    "prompt": "Кто без просьбы запомнит, какой человек не любит сюрпризы?",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b18-wh-013",
    "game": "who",
    "prompt": "Кто напишет коту характеристику для поступления в университет?",
    "topics": [
      "nonsense",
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
    "id": "b18-wh-014",
    "game": "who",
    "prompt": "Кто потребует официально зарегистрировать свою удачную шутку?",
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
    "editorialScore": 9.3
  },
  {
    "id": "b18-wh-015",
    "game": "who",
    "prompt": "Кто поедет за старой игрушкой, потому что она «как член семьи»?",
    "topics": [
      "childhood",
      "family"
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
    "id": "b18-wh-016",
    "game": "who",
    "prompt": "Кто задаст вопрос в чате, получит ответ и скажет то же самое как собственную идею?",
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
    "id": "b18-wh-018",
    "game": "who",
    "prompt": "Кто поздравит всех с прошлым годом по привычке?",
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
    "id": "b18-wh-019",
    "game": "who",
    "prompt": "Кто спустя месяц расставания напишет бывшему только ради рецепта соуса?",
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
    "id": "b18-wh-020",
    "game": "who",
    "prompt": "Кто на свидании станет говорить «это не флирт, это мой деловой стиль»?",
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
    "id": "b18-wh-021",
    "game": "who",
    "prompt": "Кто мог бы продавать эротичный халат под маркой «Бытовуха-премиум»?",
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
    "id": "b18-wh-022",
    "game": "who",
    "prompt": "Кто забудет переключить раскладку в признании и получит ответ на том же языке?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b18-wh-023",
    "game": "who",
    "prompt": "Кто у выдуманного героя назовёт главным соперником холодильник?",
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
    "id": "b18-wh-025",
    "game": "who",
    "prompt": "Кто раскусит героя сериала, который обманул двух симпатий одинаковой историей про трамвай?",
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
    "id": "b18-wh-026",
    "game": "who",
    "prompt": "Кто оформит новые трусы в шуточную гарантию «не садятся после стирки, в отличие от репутации»?",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b18-wh-027",
    "game": "who",
    "prompt": "Кто после удачного комплимента спросит, удачный ли был момент?",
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
    "id": "b18-wh-028",
    "game": "who",
    "prompt": "Кто попытается сыграть загадочного незнакомца, но начнёт рассказывать биографию с детсада?",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b18-wh-029",
    "game": "who",
    "prompt": "Кто в романтическом ночном отеле первым спросит пароль от Wi-Fi у игрушечного медведя?",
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
    "id": "b18-wh-030",
    "game": "who",
    "prompt": "Кто отправит флиртующее голосовое и случайно добавит «запиши это в расходы»?",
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
    "id": "b18-wh-031",
    "game": "who",
    "prompt": "Кто спрятал бы романтический сюрприз в коробке от старого утюга и забыл, где?",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b18-wh-032",
    "game": "who",
    "prompt": "Кто спустя год после расставания будет гордо спорить, чей был рецепт салата?",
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
    "id": "b18-wh-033",
    "game": "who",
    "prompt": "Кто придумал бы премию «Лучшие семейники года» с торжественным вручением?",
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
    "id": "b18-wh-034",
    "game": "who",
    "prompt": "Кто на свидании начнёт демонстрацию собственной таблицы идеальных партнёров?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b18-wh-037",
    "game": "who",
    "prompt": "Кто в гостинице для романтического вечера выдаст халату имя и представит его соседям?",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b18-wh-038",
    "game": "who",
    "prompt": "Кто на свидании перепутает слово «шарм» с «шаурма» и продолжит с невозмутимым лицом?",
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
    "id": "b18-sp-001",
    "game": "spy",
    "prompt": "Склад рекламных баннеров",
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
      "Кладовщик",
      "Упаковщик",
      "Дизайнер",
      "Клиент",
      "Курьер"
    ]
  },
  {
    "id": "b18-sp-002",
    "game": "spy",
    "prompt": "Ателье автомобильных чехлов",
    "topics": [
      "cars",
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
      "Закройщик",
      "Швея",
      "Приёмщик",
      "Водитель",
      "Дизайнер",
      "Установщик"
    ]
  },
  {
    "id": "b18-sp-003",
    "game": "spy",
    "prompt": "Университетский радиоузел",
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
      "Ведущий",
      "Студент",
      "Звукарь",
      "Редактор",
      "Гость",
      "Монтажёр"
    ]
  },
  {
    "id": "b18-sp-004",
    "game": "spy",
    "prompt": "Упаковка новогодних наборов сладостей",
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
    "editorialScore": 9.3,
    "roles": [
      "Упаковщик",
      "Дизайнер",
      "Кладовщик",
      "Фасовщик",
      "Курьер",
      "Контролёр"
    ]
  },
  {
    "id": "b18-sp-005",
    "game": "spy",
    "prompt": "Пункт оценки старых монет",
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
      "Оценщик",
      "Продавец",
      "Коллекционер",
      "Кассир",
      "Администратор",
      "Охранник"
    ]
  },
  {
    "id": "b18-sp-006",
    "game": "spy",
    "prompt": "Студия съёмки товара для маркетплейса",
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
      "Фотограф",
      "Модель",
      "Осветитель",
      "Реквизитор",
      "Заказчик",
      "Ретушёр"
    ]
  },
  {
    "id": "b18-sp-007",
    "game": "spy",
    "prompt": "Соревнования по сборке пазлов",
    "topics": [
      "friendship",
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
    "editorialScore": 9.3,
    "roles": [
      "Ведущий",
      "Участник",
      "Судья",
      "Организатор",
      "Новичок",
      "Зритель"
    ]
  },
  {
    "id": "b18-sp-008",
    "game": "spy",
    "prompt": "Мастерская ремонта зонтов",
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
    "editorialScore": 9.3,
    "roles": [
      "Мастер",
      "Приёмщик",
      "Клиент",
      "Закройщик",
      "Кладовщик",
      "Ученик"
    ]
  },
  {
    "id": "b18-sp-010",
    "game": "spy",
    "prompt": "Склад сценического конфетти",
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
    "editorialScore": 9.3,
    "roles": [
      "Кладовщик",
      "Реквизитор",
      "Организатор",
      "Грузчик",
      "Поставщик",
      "Дизайнер"
    ]
  },
  {
    "id": "b18-sp-011",
    "game": "spy",
    "prompt": "Выставка неудачных карикатур",
    "topics": [
      "roast",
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
      "Художник",
      "Куратор",
      "Экскурсовод",
      "Критик",
      "Посетитель",
      "Охранник"
    ]
  },
  {
    "id": "b18-sp-013",
    "game": "spy",
    "prompt": "Игрушечный аэропорт для хомяков",
    "topics": [
      "nonsense",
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
      "Пилот",
      "Диспетчер",
      "Пассажир",
      "Стюард",
      "Механик",
      "Кассир"
    ]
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
    "id": "b18-sp-015",
    "game": "spy",
    "prompt": "Мастерская кукольных домиков",
    "topics": [
      "childhood",
      "family"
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
    "editorialScore": 9.3,
    "roles": [
      "Столяр",
      "Художник",
      "Заказчик",
      "Ученик",
      "Сборщик",
      "Упаковщик"
    ]
  },
  {
    "id": "b18-sp-016",
    "game": "spy",
    "prompt": "Интернет-студия ремонта игровых приставок",
    "topics": [
      "work",
      "socialMedia"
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
      "Мастер",
      "Приёмщик",
      "Клиент",
      "Тестировщик",
      "Оператор",
      "Курьер"
    ]
  },
  {
    "id": "b18-sp-018",
    "game": "spy",
    "prompt": "Гримёрка праздничного спектакля",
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
    "editorialScore": 9.3,
    "roles": [
      "Гример",
      "Актёр",
      "Костюмер",
      "Режиссёр",
      "Реквизитор",
      "Ассистент"
    ]
  },
  {
    "id": "b18-sp-019",
    "game": "spy",
    "prompt": "Вымышленная камера хранения вещей после расставания",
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
      "Приёмщик",
      "Оценщик",
      "Кладовщик",
      "Клиент",
      "Курьер",
      "Кассир"
    ]
  },
  {
    "id": "b18-sp-020",
    "game": "spy",
    "prompt": "Съёмки рекламы знакомства в поезде",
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
    "editorialScore": 9.3,
    "roles": [
      "Актёр",
      "Режиссёр",
      "Оператор",
      "Костюмер",
      "Сценарист",
      "Звуковик"
    ]
  },
  {
    "id": "b18-sp-021",
    "game": "spy",
    "prompt": "Цех пошива сатирического взрослого белья",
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
    "editorialScore": 9.5,
    "roles": [
      "Швея",
      "Закройщик",
      "Дизайнер",
      "Упаковщик",
      "Технолог",
      "Заказчик"
    ]
  },
  {
    "id": "b18-sp-022",
    "game": "spy",
    "prompt": "Мастерская открыток для признаний",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "roles": [
      "Художник",
      "Каллиграф",
      "Дизайнер",
      "Клиент",
      "Печатник",
      "Кассир"
    ]
  },
  {
    "id": "b18-sp-024",
    "game": "spy",
    "prompt": "Бутик закрытых романтических подарков для взрослых",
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
    "editorialScore": 9.5,
    "roles": [
      "Консультант",
      "Кассир",
      "Покупатель",
      "Упаковщик",
      "Дизайнер",
      "Администратор"
    ]
  },
  {
    "id": "b18-sp-025",
    "game": "spy",
    "prompt": "Редакция вымышленного детектива о любовной интриге",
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
      "Автор",
      "Редактор",
      "Корректор",
      "Художник",
      "Верстальщик",
      "Издатель"
    ]
  },
  {
    "id": "b18-sp-026",
    "game": "spy",
    "prompt": "Показ парных пижам с сатирическими надписями",
    "topics": [
      "adult",
      "uncensored",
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
    "editorialScore": 9.5,
    "roles": [
      "Модель",
      "Дизайнер",
      "Стилист",
      "Фотограф",
      "Ведущий",
      "Зритель"
    ]
  },
  {
    "id": "b18-sp-027",
    "game": "spy",
    "prompt": "Урок танцев для взрослых пар",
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
    "editorialScore": 9.3,
    "roles": [
      "Преподаватель",
      "Партнёр",
      "Новичок",
      "Аккомпаниатор",
      "Администратор",
      "Фотограф"
    ]
  },
  {
    "id": "b18-sp-028",
    "game": "spy",
    "prompt": "Репетиция комедии о провальном свидании",
    "topics": [
      "adult",
      "badDate",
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
      "Актёр",
      "Режиссёр",
      "Техник",
      "Гример",
      "Сценарист",
      "Костюмер"
    ]
  },
  {
    "id": "b18-sp-029",
    "game": "spy",
    "prompt": "Круглосуточный ресторан на крыше для пар",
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
    "editorialScore": 9.5,
    "roles": [
      "Официант",
      "Повар",
      "Гость",
      "Администратор",
      "Музыкант",
      "Хостес"
    ]
  },
  {
    "id": "b18-sp-030",
    "game": "spy",
    "prompt": "Театральная читка о провальных любовных признаниях",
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
    "editorialScore": 9.3,
    "roles": [
      "Чтец",
      "Драматург",
      "Режиссёр",
      "Звукарь",
      "Зритель",
      "Суфлёр"
    ]
  },
  {
    "id": "b18-sp-031",
    "game": "spy",
    "prompt": "Фотостудия каталога ночной одежды для взрослых",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "editorialScore": 9.5,
    "roles": [
      "Модель",
      "Фотограф",
      "Стилист",
      "Осветитель",
      "Ретушёр",
      "Заказчик"
    ]
  },
  {
    "id": "b18-sp-032",
    "game": "spy",
    "prompt": "Вымышленная консультация по разделу коллекции бывших",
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
    "editorialScore": 9.3,
    "roles": [
      "Оценщик",
      "Юрист",
      "Клиент",
      "Кладовщик",
      "Посредник",
      "Секретарь"
    ]
  },
  {
    "id": "b18-sp-033",
    "game": "spy",
    "prompt": "Репетиция взрослой комедии про брачную ночь без откровенных сцен",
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
    "editorialScore": 9.5,
    "roles": [
      "Актёр",
      "Сценарист",
      "Режиссёр",
      "Гример",
      "Реквизитор",
      "Оператор"
    ]
  },
  {
    "id": "b18-sp-034",
    "game": "spy",
    "prompt": "Курс импровизации о знакомствах",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "editorialScore": 9.3,
    "roles": [
      "Тренер",
      "Участник",
      "Организатор",
      "Ведущий",
      "Зритель",
      "Звукарь"
    ]
  },
  {
    "id": "b18-sp-037",
    "game": "spy",
    "prompt": "Мастерская сценических халатов ночного варьете",
    "topics": [
      "adult",
      "midnight",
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
    "editorialScore": 9.5,
    "roles": [
      "Костюмер",
      "Закройщик",
      "Швея",
      "Дизайнер",
      "Артист",
      "Упаковщик"
    ]
  },
  {
    "id": "b18-sp-038",
    "game": "spy",
    "prompt": "Фотобудка на фестивале взрослых знакомств",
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
    "editorialScore": 9.3,
    "roles": [
      "Фотограф",
      "Посетитель",
      "Техник",
      "Организатор",
      "Реквизитор",
      "Кассир"
    ]
  },
  {
    "id": "b19-tr-001",
    "game": "truth",
    "prompt": "Какой рабочий совет ты выполнил настолько буквально, что вышло смешнее ошибки?",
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
    "id": "b19-tr-002",
    "game": "truth",
    "prompt": "Какой предмет в зачётке выглядит у тебя как случайно открытый уровень игры?",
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
    "id": "b19-tr-003",
    "game": "truth",
    "prompt": "Что у тебя дома настолько переоценено, что пора показывать его инвесторам?",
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
    "id": "b19-tr-004",
    "game": "truth",
    "prompt": "Какой черновик поста ты бы сейчас выдал за заявление пресс-службы?",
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
    "id": "b19-tr-005",
    "game": "truth",
    "prompt": "Какой ваш внутренний прикол невозможно объяснить без схемы и трёх свидетелей?",
    "topics": [
      "friendship",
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
    "id": "b19-tr-006",
    "game": "truth",
    "prompt": "Какое блюдо на Новый год ты ешь только из уважения к традиции?",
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
    "id": "b19-tr-007",
    "game": "truth",
    "prompt": "Какой звук твоей машины или велосипеда заслуживает отдельной мелодии звонка?",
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
    "id": "b19-tr-008",
    "game": "truth",
    "prompt": "Какая твоя погибшая мечта заслуживает мемориала из картона?",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b19-tr-009",
    "game": "truth",
    "prompt": "Какое невинное сообщение в твоём чате больше всего похоже на запрещённый пароль?",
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
    "id": "b19-tr-011",
    "game": "truth",
    "prompt": "Какой детский страх сейчас вызывает смех?",
    "topics": [
      "childhood",
      "family"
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
    "id": "b19-tr-012",
    "game": "truth",
    "prompt": "Какое родительское правило оказалось совершенно бессмысленным после твоего переезда?",
    "topics": [
      "parents",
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
    "id": "b19-tr-013",
    "game": "truth",
    "prompt": "Если твоё настроение сегодня — продавец на рынке, что он рекламирует?",
    "topics": [
      "nonsense",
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
    "id": "b19-tr-014",
    "game": "truth",
    "prompt": "Какую свою безобидную привычку ты бы защищал перед вымышленным судом?",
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
    "editorialScore": 9.3
  },
  {
    "id": "b19-tr-015",
    "game": "truth",
    "prompt": "Какую должность в комедийной компании заслужил бы твой способ собираться утром?",
    "topics": [
      "roast",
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
    "id": "b19-tr-016",
    "game": "truth",
    "prompt": "Что тебе понравилось в человеке только после того, как он сделал какую-то мелочь?",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b19-tr-017",
    "game": "truth",
    "prompt": "Какой новогодний костюм ты согласился бы надеть только после внезапного повышения зарплаты?",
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
    "id": "b19-tr-019",
    "game": "truth",
    "prompt": "Какой момент учёбы достоин собственного звука ошибки в компьютерной игре?",
    "topics": [
      "students",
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
    "id": "b19-tr-020",
    "game": "truth",
    "prompt": "Что ты хранишь годами «на всякий случай», хотя оно стоило копейки?",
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
    "id": "b19-tr-021",
    "game": "truth",
    "prompt": "Какую свою старую романтическую привычку ты бы не взял в новые отношения?",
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
    "id": "b19-tr-022",
    "game": "truth",
    "prompt": "Какой комплимент на свидании ты хотел бы забыть, хотя он был безобидным?",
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
    "id": "b19-tr-023",
    "game": "truth",
    "prompt": "Какую нелепую надпись на белье ты бы купил исключительно ради шутки?",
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
    "id": "b19-tr-024",
    "game": "truth",
    "prompt": "Какое слово могло бы выдать твой неуклюжий флирт, даже без имён и переписок?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b19-tr-025",
    "game": "truth",
    "prompt": "Какой самый нелепый повод для ревности ты встречал в сериале или жизни, без имён?",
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
    "id": "b19-tr-026",
    "game": "truth",
    "prompt": "Какой безобидный романтический секрет мог бы разрушить твою репутацию серьёзного человека?",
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
    "id": "b19-tr-027",
    "game": "truth",
    "prompt": "Какое оправдание вымышленного неверного персонажа заставило тебя смеяться от тупости?",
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
    "id": "b19-tr-028",
    "game": "truth",
    "prompt": "Какой двусмысленный бытовой слоган смешнее всего звучал бы на упаковке белья?",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b19-tr-029",
    "game": "truth",
    "prompt": "На какой абсурдной детали внешнего вида ты мог бы внезапно запасть?",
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
    "id": "b19-tr-030",
    "game": "truth",
    "prompt": "Что на свидании ты принял бы за сигнал закончить вечер без скандала?",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b19-tr-031",
    "game": "truth",
    "prompt": "Какой романтический план после полуночи показался бы тебе полным бредом с утра?",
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
    "id": "b19-tr-032",
    "game": "truth",
    "prompt": "Что самое смешное ты мог бы написать взрослой симпатии, если бы отключился автокорректор?",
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
    "id": "b19-tr-033",
    "game": "truth",
    "prompt": "Какую безобидную неожиданность в спальне ты бы менее всего хотел объяснять электрику?",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b19-tr-035",
    "game": "truth",
    "prompt": "Какое нелепое название коктейля на свидании заставило бы тебя смеяться, даже не заказывая его?",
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
    "id": "b19-tr-036",
    "game": "truth",
    "prompt": "Какой неверный стереотип о первом свидании ты раньше считал законом природы?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b19-tr-037",
    "game": "truth",
    "prompt": "Какой самый нелепый образ для ночного свидания ты готов примерить мысленно?",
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
    "id": "b19-tr-039",
    "game": "truth",
    "prompt": "Какую фразу от консьержа в отеле для пар ты бы принял за сюжет комедии?",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b19-tr-040",
    "game": "truth",
    "prompt": "Какой звук или запах на свидании мог бы неожиданно сломать весь романтический пафос?",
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
    "id": "b19-tr-042",
    "game": "truth",
    "prompt": "Какое старое романтическое прозвище можно было бы использовать как кличку для плюшевой игрушки?",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b19-tr-043",
    "game": "truth",
    "prompt": "Какой взрослый романтический ритуал ты бы окончательно отменил голосованием друзей?",
    "topics": [
      "adult",
      "noBrakes",
      "awkwardConfession"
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
    "id": "b19-tr-044",
    "game": "truth",
    "prompt": "Какой навык на первом свидании ты мог бы продемонстрировать максимально неудачно?",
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
    "id": "b19-wh-001",
    "game": "who",
    "prompt": "Кто распечатает список дел и вычеркнет первый пункт «распечатать список»?",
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
    "id": "b19-wh-002",
    "game": "who",
    "prompt": "Кто попытается пересдать предмет, которого нет в его учебном плане?",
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
    "id": "b19-wh-003",
    "game": "who",
    "prompt": "Кто купит кошелёк только ради кармашка для бонусных карт?",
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
    "id": "b19-wh-004",
    "game": "who",
    "prompt": "Кто сделает реакцию на собственную реакцию и назовёт это сериалом?",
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
    "id": "b19-wh-005",
    "game": "who",
    "prompt": "Кто предложит друзьям дружеский договор о разделе последней чашки чая?",
    "topics": [
      "friendship",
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
    "id": "b19-wh-006",
    "game": "who",
    "prompt": "Кто на праздничный стол принесёт селёдку под шубой в банке от кофе?",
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
    "id": "b19-wh-007",
    "game": "who",
    "prompt": "Кто даст дворникам машины характеры и будет мирить их после дождя?",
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
    "id": "b19-wh-008",
    "game": "who",
    "prompt": "Кто откроет виртуальный некрополь всех пропавших носков?",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b19-wh-009",
    "game": "who",
    "prompt": "Кто начнёт сообщение «коротко» и запустит три страницы аргументов?",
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
    "id": "b19-wh-010",
    "game": "who",
    "prompt": "Кто согласится вести вечеринку, а потом будет читать инструкцию к гирлянде как сценарий?",
    "topics": [
      "parties",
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
    "id": "b19-wh-012",
    "game": "who",
    "prompt": "Кто на семейной встрече объяснит родителям мем с помощью столовых предметов?",
    "topics": [
      "parents",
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
    "id": "b19-wh-013",
    "game": "who",
    "prompt": "Кто назовёт комнатный фикус генеральным директором и выдаст должностную инструкцию?",
    "topics": [
      "nonsense",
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
    "id": "b19-wh-014",
    "game": "who",
    "prompt": "Кто потребует внести в семейную летопись свой первый идеальный омлет?",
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
    "editorialScore": 9.3
  },
  {
    "id": "b19-wh-015",
    "game": "who",
    "prompt": "Кто выиграет спор с картой метро, а потом выйдет не на той станции?",
    "topics": [
      "roast",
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
    "id": "b19-wh-016",
    "game": "who",
    "prompt": "Кто запомнит мелкий каприз близкого и исполнит его через полгода?",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b19-wh-017",
    "game": "who",
    "prompt": "Кто придёт в новогодней мантии и объявит себя повелителем мандаринов?",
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
    "id": "b19-wh-019",
    "game": "who",
    "prompt": "Кто попадёт на университетскую доску почёта за умение находить свободную розетку?",
    "topics": [
      "students",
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
    "id": "b19-wh-020",
    "game": "who",
    "prompt": "Кто укажет на ценнике собственной кружки цену с учетом «сентиментальной наценки»?",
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
    "id": "b19-wh-021",
    "game": "who",
    "prompt": "Кто после расставания обнаружит, что всё ещё знает любимый заказ бывшего лучше собственного?",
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
    "id": "b19-wh-022",
    "game": "who",
    "prompt": "Кто на свидании так увлечётся рассказом о себе, что попросит собеседника подписать автограф?",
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
    "id": "b19-wh-024",
    "game": "who",
    "prompt": "Кто прочитает влюблённое сообщение с таким голосом, будто подтверждает доставку?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b19-wh-025",
    "game": "who",
    "prompt": "Кто устроит голосование, стоит ли герою комедии ревновать к домашнему попугаю?",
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
    "id": "b19-wh-026",
    "game": "who",
    "prompt": "Кто случайно мог бы подписать секретный романтический подарок номером подъезда?",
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
    "id": "b19-wh-027",
    "game": "who",
    "prompt": "Кто вычислит неверного персонажа комедии по одинаковым упаковкам конфет у его симпатий?",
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
    "id": "b19-wh-028",
    "game": "who",
    "prompt": "Кто устроит выборы президента кружевной коллекции как настоящую политическую кампанию?",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b19-wh-029",
    "game": "who",
    "prompt": "Кто после флирта растеряется и скажет симпатии «счастливого пути»?",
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
    "id": "b19-wh-030",
    "game": "who",
    "prompt": "Кто оценит свидание по качеству парковки и забудет имя собеседника?",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b19-wh-031",
    "game": "who",
    "prompt": "Кто в ночном отеле для пар первым натянет тапочки на руки, потому что руки замёрзли?",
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
    "id": "b19-wh-032",
    "game": "who",
    "prompt": "Кто отправит признание, а следом уточнит «это без учёта комиссии»?",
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
    "id": "b19-wh-033",
    "game": "who",
    "prompt": "Кто придумает интимному подарку легенду, будто это запчасть от вентилятора?",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b19-wh-034",
    "game": "who",
    "prompt": "Кто после расставания тайно будет болеть за бывшего в конкурсе талантов?",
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
    "id": "b19-wh-035",
    "game": "who",
    "prompt": "Кто придумает этикетку семейников «проверено на диваноустойчивость»?",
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
    "id": "b19-wh-037",
    "game": "who",
    "prompt": "Кто на ночном свидании придумает парное приветствие, которое больше похоже на пароль от гаража?",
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
    "id": "b19-wh-039",
    "game": "who",
    "prompt": "Кто в романтическом номере назовёт дополнительную подушку «третьим лишним»?",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b19-wh-040",
    "game": "who",
    "prompt": "Кто при виде симпатии забудет, как снимать с плеча сумку?",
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
    "id": "b19-wh-041",
    "game": "who",
    "prompt": "Кто предложит открыть ночное ателье смешной домашней одежды с названием «Без парадного вида»?",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b19-wh-042",
    "game": "who",
    "prompt": "Кто при встрече с бывшим рассмеётся из-за старой общей шутки и сам растеряется?",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b19-wh-043",
    "game": "who",
    "prompt": "Кто в романтической комедии случайно выдаст коробку интимного подарка за набор столовых приборов?",
    "topics": [
      "adult",
      "noBrakes",
      "awkwardConfession"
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
    "id": "b19-wh-044",
    "game": "who",
    "prompt": "Кто на первом свидании попробует открыть дверь той стороной, которой она не открывается?",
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
    "id": "b19-fl-001",
    "game": "flag",
    "prompt": "Коллега в каждом письме ставит подпись «С уважением, легенда отдела». Какой флаг?",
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
    "id": "b19-fl-002",
    "game": "flag",
    "prompt": "Одногруппник просит весь семестр конспекты и дарит в конце бумажную корону.",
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
    "id": "b19-fl-003",
    "game": "flag",
    "prompt": "Друг покупает вторую скидочную карту, потому что первая выглядит старомодно.",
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
    "id": "b19-fl-004",
    "game": "flag",
    "prompt": "На встрече человек говорит «не снимай», а потом присылает ссылку на собственный обзор этой встречи.",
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
    "id": "b19-fl-005",
    "game": "flag",
    "prompt": "Друг всегда отрезает кривой кусок пиццы себе, чтобы остальным было красиво.",
    "topics": [
      "friendship",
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
    "id": "b19-fl-006",
    "game": "flag",
    "prompt": "Гость приносит собственную праздничную скатерть, потому что она его «счастливая».",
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
    "id": "b19-fl-007",
    "game": "flag",
    "prompt": "Друг оценивает автомобиль по тому, насколько громко закрывается крышка бардачка.",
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
    "id": "b19-fl-008",
    "game": "flag",
    "prompt": "Сосед устраивает поминки по сломанному будильнику и дарит гостям его батарейки.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b19-fl-009",
    "game": "flag",
    "prompt": "Человек ставит «спасибо» в автоподпись даже под сообщением «опять сломалось».",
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
    "id": "b19-fl-010",
    "game": "flag",
    "prompt": "Хозяин тусовки развешивает над диваном инструкцию по правильному смеху.",
    "topics": [
      "parties",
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
    "id": "b19-fl-012",
    "game": "flag",
    "prompt": "Родитель хранит детские записки «меня не трогать» среди квитанций и показывает их на праздниках.",
    "topics": [
      "parents",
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
    "id": "b19-fl-013",
    "game": "flag",
    "prompt": "Человек ставит на стол таймер перед тем, как ответить на вопрос о погоде.",
    "topics": [
      "nonsense",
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
    "id": "b19-fl-014",
    "game": "flag",
    "prompt": "Друг просит заранее утвердить сценарий его поздравления с днём рождения.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b19-fl-015",
    "game": "flag",
    "prompt": "Человек исправляет чужую шутку как домашнюю работу и ставит пятёрку с минусом.",
    "topics": [
      "roast",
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
    "id": "b19-fl-016",
    "game": "flag",
    "prompt": "Партнёр предлагает обменяться подарками без соревнования в цене.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b19-fl-017",
    "game": "flag",
    "prompt": "На семейный праздник человек приносит дирижёрскую палочку, чтобы руководить тостами.",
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
    "id": "b19-fl-019",
    "game": "flag",
    "prompt": "Одногруппник подписывает свою часть общей работы штампом «Эксклюзив».",
    "topics": [
      "students",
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
    "id": "b19-fl-020",
    "game": "flag",
    "prompt": "Друг просит делить счёт с учётом количества использованных салфеток.",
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
    "id": "b19-fl-021",
    "game": "flag",
    "prompt": "Бывший возвращает твою книгу с новой закладкой «случайно вспомнил».",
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
    "id": "b19-fl-022",
    "game": "flag",
    "prompt": "На свидании человек трижды просит оценить его новую причёску, но не спрашивает, как у тебя дела.",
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
    "id": "b19-fl-023",
    "game": "flag",
    "prompt": "Партнёр заказывает смешное бельё и заранее спрашивает, не будет ли шутка неприятной.",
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
    "id": "b19-fl-024",
    "game": "flag",
    "prompt": "Взрослый пишет признание, а затем просит поставить ему оценку за оформление.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b19-fl-025",
    "game": "flag",
    "prompt": "Партнёр ревнует к коллеге, которому ты подарил собственный рецепт пирога.",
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
    "id": "b19-fl-026",
    "game": "flag",
    "prompt": "Партнёр прячет романтическое письмо в холодильнике среди магнитов, чтобы найти его можно было только по подсказке.",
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
    "id": "b19-fl-027",
    "game": "flag",
    "prompt": "Герой вымышленного сериала оправдывает любовную ложь тем, что «перепутал месяцы».",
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
    "id": "b19-fl-028",
    "game": "flag",
    "prompt": "Партнёр вручает домашний халат с вышивкой «Зона повышенного романтического нахальства».",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b19-fl-029",
    "game": "flag",
    "prompt": "Симпатия присылает смешной рисунок своего волнения вместо очередного комплимента.",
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
    "id": "b19-fl-030",
    "game": "flag",
    "prompt": "На свидании человек всё время сравнивает встречу с ресторанным рейтингом.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b19-fl-032",
    "game": "flag",
    "prompt": "Взрослый признаётся в симпатии сообщением «Проверка канала связи».",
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
    "id": "b19-fl-033",
    "game": "flag",
    "prompt": "Партнёр упаковывает интимный подарок в коробку «Строительный крепёж» и предупреждает, где вскрывать.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b19-fl-034",
    "game": "flag",
    "prompt": "После расставания человек отказывается от общего маршрута прогулок, хотя ему там удобно.",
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
    "id": "b19-fl-035",
    "game": "flag",
    "prompt": "Партнёр покупает пижаму с карманом для комментариев и вкладывает туда смешные записки.",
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
    "id": "b19-fl-036",
    "game": "flag",
    "prompt": "Собеседник на свидании внезапно составляет список правил допустимых шуток только для тебя.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b19-fl-037",
    "game": "flag",
    "prompt": "На ночном свидании человек предлагает флиртовать исключительно прозвищами из прайс-листа цветочного магазина.",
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
    "id": "b19-fl-039",
    "game": "flag",
    "prompt": "В отеле для пар партнёр в шутку вывешивает у кровати табличку «Требуется техосмотр подушек».",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b19-fl-040",
    "game": "flag",
    "prompt": "На свидании человек извиняется перед официантом за долю своей романтической паники.",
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
    "id": "b19-fl-041",
    "game": "flag",
    "prompt": "Партнёр купил бельё с вычурным принтом и спокойно предложил обменять, если не смешно.",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b19-fl-042",
    "game": "flag",
    "prompt": "Бывший спрашивает, можно ли оставить дружескую традицию обмена открытками.",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b19-fl-043",
    "game": "flag",
    "prompt": "На романтическом вечере оба взрослых понимают, что случайно выбрали одинаковый нелепый халат.",
    "topics": [
      "adult",
      "noBrakes",
      "awkwardConfession"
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
    "id": "b19-fl-044",
    "game": "flag",
    "prompt": "Собеседник признаётся, что выбрал место свидания исключительно по качеству десертных ложек.",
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
    "id": "b19-ra-001",
    "game": "ranking",
    "prompt": "Что кринжовее? 1 — случайно поздравить начальника с отпуском; 10 — отправить резюме в рабочий чат.",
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
    "id": "b19-ra-002",
    "game": "ranking",
    "prompt": "Что обиднее? 1 — получить замечание за шрифт; 10 — узнать, что проверяли старую версию работы.",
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
    "id": "b19-ra-003",
    "game": "ranking",
    "prompt": "Что нелепее? 1 — купить коврик для коврика; 10 — органайзер для пустых органайзеров.",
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
    "id": "b19-ra-004",
    "game": "ranking",
    "prompt": "Что хуже? 1 — снять обзор своего обзора; 10 — начать с фразы «меня давно просили», хотя никто не просил.",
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
    "id": "b19-ra-005",
    "game": "ranking",
    "prompt": "Что сильнее проверяет дружбу? 1 — общая сборка мебели; 10 — выбор сериала на вечер.",
    "topics": [
      "friendship",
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
    "id": "b19-ra-007",
    "game": "ranking",
    "prompt": "Что позорнее? 1 — долго открывать чужую машину ключом; 10 — махать чужому водителю у остановки.",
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
    "id": "b19-ra-008",
    "game": "ranking",
    "prompt": "Насколько драматично устроить прощальный парад потерянной ложке?",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b19-ra-009",
    "game": "ranking",
    "prompt": "Что неприятнее? 1 — голосовое без звука; 10 — длинное сообщение, заканчивающееся «сам знаешь».",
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
    "id": "b19-ra-010",
    "game": "ranking",
    "prompt": "Что больше портит праздник? 1 — пустая колонка; 10 — ведущий, который объясняет каждую шутку.",
    "topics": [
      "parties",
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
    "id": "b19-ra-011",
    "game": "ranking",
    "prompt": "Что смешнее? 1 — перечитать свой детский дневник; 10 — увидеть старое фото в смешной шапке.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b19-ra-012",
    "game": "ranking",
    "prompt": "Что страшнее? 1 — мама нашла старый рисунок; 10 — папа решил объяснить друзьям, как ты учился ходить.",
    "topics": [
      "parents",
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
    "id": "b19-ra-014",
    "game": "ranking",
    "prompt": "Какое звание заслуженнее? 1 — мастер закрытых вкладок; 10 — академик чистых кружек.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b19-ra-015",
    "game": "ranking",
    "prompt": "Что раздражает больше? 1 — советчик, который не встаёт с дивана; 10 — руководитель домашнего ремонта без инструмента.",
    "topics": [
      "roast",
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
    "id": "b19-ra-016",
    "game": "ranking",
    "prompt": "Что приятнее заметить? 1 — близкий запомнил твоё любимое блюдо; 10 — оставил тебе время на тишину.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b19-ra-017",
    "game": "ranking",
    "prompt": "Что нелепее? 1 — куранты на кухонном таймере; 10 — новогодний тост как деловой отчёт.",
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
    "id": "b19-ra-019",
    "game": "ranking",
    "prompt": "Что труднее объяснить преподавателю? 1 — пропавшую флешку; 10 — конспект в форме комикса.",
    "topics": [
      "students",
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
    "id": "b19-ra-020",
    "game": "ranking",
    "prompt": "Что бессмысленнее? 1 — переплата за фирменный пакет; 10 — платная упаковка подарка в газетку.",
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
    "id": "b19-ra-021",
    "game": "ranking",
    "prompt": "Что неловче? 1 — забыть имя нового партнёра бывшего; 10 — поздравить самого бывшего с чужим днём рождения.",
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
    "id": "b19-ra-022",
    "game": "ranking",
    "prompt": "Что хуже на свидании? 1 — перепутать имя блюда с именем собеседника; 10 — встретить бывшего преподавателя.",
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
    "id": "b19-ra-023",
    "game": "ranking",
    "prompt": "Что смешнее? 1 — трусы «официальная версия»; 10 — пижама «для важных переговоров».",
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
    "id": "b19-ra-024",
    "game": "ranking",
    "prompt": "Что неловче после признания? 1 — зависший телефон; 10 — пришедшее следом уведомление о просрочке подписки.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b19-ra-026",
    "game": "ranking",
    "prompt": "Что смешнее для секретного романтического письма? 1 — печать «совершенно секретно»; 10 — конверт из-под штрафа.",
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
    "id": "b19-ra-027",
    "game": "ranking",
    "prompt": "Какой неверный герой ситкома глупее? 1 — перепутавший даты свиданий; 10 — имена любимых кафе.",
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
    "id": "b19-ra-028",
    "game": "ranking",
    "prompt": "Что лучше как шутливый взрослый подарок? 1 — бельё «Не будить»; 10 — халат «Главный по дивану».",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b19-ra-029",
    "game": "ranking",
    "prompt": "Что сильнее выдаёт неожиданную симпатию? 1 — слишком громкое приветствие; 10 — забытая первая реплика.",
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
    "id": "b19-ra-030",
    "game": "ranking",
    "prompt": "Что неприятнее на свидании? 1 — собеседник обращается к меню на «вы»; 10 — постоянно перебивает тебя.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b19-ra-031",
    "game": "ranking",
    "prompt": "Что романтичнее после полуночи? 1 — бегать искать открытый цветочный магазин; 10 — вместе выбрать бублик в круглосуточном киоске.",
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
    "id": "b19-ra-032",
    "game": "ranking",
    "prompt": "Что неловче? 1 — признание, написанное капсом; 10 — сухой ответ «принято».",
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
    "id": "b19-ra-033",
    "game": "ranking",
    "prompt": "Что забавнее в коробке интимного подарка? 1 — чек с надписью «счастливый покупатель»; 10 — случайная инструкция к утюгу.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b19-ra-034",
    "game": "ranking",
    "prompt": "Что менее серьёзно после расставания? 1 — спорить за любимый сериал; 10 — за звание лучшего готовящего макароны.",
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
    "id": "b19-ra-035",
    "game": "ranking",
    "prompt": "Что глупее? 1 — взрослая реклама белья с торжественным гимном; 10 — пижама с инструкцией на десять страниц.",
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
    "id": "b19-ra-036",
    "game": "ranking",
    "prompt": "Что тревожнее на свидании? 1 — человек собирает отзывы о себе; 10 — оценивает бывших в баллах.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b19-ra-037",
    "game": "ranking",
    "prompt": "Что круче для ночного флирта? 1 — признание на салфетке; 10 — шутливая анкета с одним смешным вопросом.",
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
    "id": "b19-ra-039",
    "game": "ranking",
    "prompt": "Что обиднее в отеле для пар? 1 — роскошный халат из неприятной ткани; 10 — самая маленькая подушка в люксе.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b19-ra-040",
    "game": "ranking",
    "prompt": "Что неловче? 1 — чихнуть перед комплиментом; 10 — начать комплимент и забыть, о чём он.",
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
    "id": "b19-ra-041",
    "game": "ranking",
    "prompt": "Что достойнее рекламы взрослого ателье? 1 — ночная сорочка с карманом для пульта; 10 — бельё с биркой «Выходной».",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b19-ra-043",
    "game": "ranking",
    "prompt": "Что смешнее в романтической комедии? 1 — взрослый подарок в коробке от кастрюли; 10 — прогулка в халате до автомата с водой.",
    "topics": [
      "adult",
      "noBrakes",
      "awkwardConfession"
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
    "id": "b19-ra-044",
    "game": "ranking",
    "prompt": "Что труднее сделать красиво на свидании? 1 — есть длинные спагетти; 10 — открыть шипучий напиток.",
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
    "id": "b19-fi-001",
    "game": "five",
    "prompt": "Назови три слова, которые звучат как пароль от рабочего принтера.",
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
    "id": "b19-fi-002",
    "game": "five",
    "prompt": "Назови три вещи, которыми сложно объяснять чертёж без карандаша.",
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
    "id": "b19-fi-003",
    "game": "five",
    "prompt": "Назови три вещи, которые нелепо продавать по подписке.",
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
    "id": "b19-fi-004",
    "game": "five",
    "prompt": "Назови три смешных названия канала про ожидание автобуса.",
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
    "id": "b19-fi-005",
    "game": "five",
    "prompt": "Назови три нелепые причины угостить друга морковкой.",
    "topics": [
      "friendship",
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
    "id": "b19-fi-006",
    "game": "five",
    "prompt": "Назови три предмета, которые не стоит вешать на ёлку.",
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
    "id": "b19-fi-007",
    "game": "five",
    "prompt": "Назови три причины, почему водитель не хочет открывать багажник на пикнике.",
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
    "id": "b19-fi-008",
    "game": "five",
    "prompt": "Назови три вещи, которыми украсил бы памятник съеденному печенью.",
    "topics": [
      "darkHumor",
      "absurd"
    ],
    "intensity": 3,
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
    "id": "b19-fi-009",
    "game": "five",
    "prompt": "Назови три слова для нелепого автоматического ответа на просьбу о помощи с задачей.",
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
    "id": "b19-fi-010",
    "game": "five",
    "prompt": "Назови три вещи, которые странно надевать ведущему домашней вечеринки.",
    "topics": [
      "parties",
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
    "id": "b19-fi-011",
    "game": "five",
    "prompt": "Назови три игрушки, которым смешно придумывать взрослые голоса.",
    "topics": [
      "childhood",
      "family"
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
    "id": "b19-fi-012",
    "game": "five",
    "prompt": "Назови три вещи, которыми папа пытается заменить инструкцию.",
    "topics": [
      "parents",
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
    "id": "b19-fi-013",
    "game": "five",
    "prompt": "Назови три места, где было бы странно встретить говорящего гуся.",
    "topics": [
      "nonsense",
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
    "id": "b19-fi-014",
    "game": "five",
    "prompt": "Назови три смешных звания для заслуженного мастера по выносу мусора.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b19-fi-015",
    "game": "five",
    "prompt": "Назови три качества у вымышленного чемпиона по лежанию.",
    "topics": [
      "roast",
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
    "id": "b19-fi-016",
    "game": "five",
    "prompt": "Назови три подарка, которые можно сделать без денег за пять минут.",
    "topics": [
      "love",
      "greenFlags"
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
    "id": "b19-fi-019",
    "game": "five",
    "prompt": "Назови три названия для очень странной студенческой газеты.",
    "topics": [
      "students",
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
    "id": "b19-fi-020",
    "game": "five",
    "prompt": "Назови три бесполезных бонуса в воображаемом магазине.",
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
    "id": "b19-fi-021",
    "game": "five",
    "prompt": "Назови три вещи, которые смешно назвать музейным экспонатом после расставания.",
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
    "id": "b19-fi-022",
    "game": "five",
    "prompt": "Назови три места, где признание в симпатии звучит особенно неожиданно.",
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
    "id": "b19-fi-023",
    "game": "five",
    "prompt": "Назови три нелепых названия карманов на парной пижаме.",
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
    "id": "b19-fi-024",
    "game": "five",
    "prompt": "Назови три канцелярских слова, которые способны испортить флиртующее сообщение.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b19-fi-025",
    "game": "five",
    "prompt": "Назови три предмета, к которым ревновал бы герой безумной мелодрамы.",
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
    "id": "b19-fi-026",
    "game": "five",
    "prompt": "Назови три места для упаковки тайного романтического подарка дома.",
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
    "id": "b19-fi-027",
    "game": "five",
    "prompt": "Назови три нелепых оправдания неверного персонажа ситкома.",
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
    "id": "b19-fi-028",
    "game": "five",
    "prompt": "Назови три самые странные формы вешалки для взрослого белья.",
    "topics": [
      "adult",
      "uncensored",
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
    "id": "b19-fi-030",
    "game": "five",
    "prompt": "Назови три опасно скучных темы на первом свидании.",
    "topics": [
      "adult",
      "badDate",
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
    "id": "b19-fi-031",
    "game": "five",
    "prompt": "Назови три ночных места, где романтический ужин выглядел бы смешно.",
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
    "id": "b19-fi-032",
    "game": "five",
    "prompt": "Назови три слова, которыми не стоит начинать сообщение любимому человеку.",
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
    "id": "b19-fi-033",
    "game": "five",
    "prompt": "Назови три странные упаковки для совершенно безобидного интимного подарка.",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets"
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
    "id": "b19-fi-034",
    "game": "five",
    "prompt": "Назови три вымышленные номинации для бывших в комедии о ревности.",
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
    "id": "b19-fi-035",
    "game": "five",
    "prompt": "Назови три нелепых названия пуговиц на одежде для романтического вечера.",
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
    "id": "b19-fi-036",
    "game": "five",
    "prompt": "Назови три причины прервать выдуманное свидание, не обижая собеседника.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b19-fi-037",
    "game": "five",
    "prompt": "Назови три странных звания для воображаемого короля ночного флирта.",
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
    "id": "b19-fi-039",
    "game": "five",
    "prompt": "Назови три предмета, которые неуместно ставить на романтический ночной столик.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b19-fi-040",
    "game": "five",
    "prompt": "Назови три фразы, которые нельзя говорить с полным ртом на свидании.",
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
    "id": "b19-fi-041",
    "game": "five",
    "prompt": "Назови три неловких детали белья, которые смешно выставлять на витрину.",
    "topics": [
      "adult",
      "bawdy",
      "uncensored"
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
    "id": "b19-fi-042",
    "game": "five",
    "prompt": "Назови три повода без романтики случайно встретить бывшего.",
    "topics": [
      "adult",
      "adultExes",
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
    "id": "b19-fi-043",
    "game": "five",
    "prompt": "Назови три вещи, которые могут неожиданно запищать во время романтического ужина.",
    "topics": [
      "adult",
      "noBrakes",
      "awkwardConfession"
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
    "id": "b19-fi-044",
    "game": "five",
    "prompt": "Назови три названия для комедии о неудачном первом свидании.",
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
  }
];
export const LOCAL_TOPIC_V21:readonly TopicCard[]=[...LOCAL_TOPIC_V20,...additions];
