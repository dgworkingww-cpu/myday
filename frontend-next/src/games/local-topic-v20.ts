import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
import {LOCAL_TOPIC_V16} from "./local-topic-v16.ts";
// V20 append-only: accepted batch15–16, frozen old IDs and payloads untouched.
const additions:readonly (TopicCard & {editorial:import("./topics-v15/party-topic-editorial.ts").EditorialRatings;editorialScore:number})[]=[
  {
    "id": "b15-tr-001",
    "game": "truth",
    "prompt": "Если бы твой рабочий чат стал музеем, какой экспонат занял бы центральную витрину?",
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
    "id": "b15-tr-002",
    "game": "truth",
    "prompt": "За какую смешную покупку ты бы хотел получить возврат прямо от вселенной?",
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
    "id": "b15-tr-003",
    "game": "truth",
    "prompt": "Какой жанр лучше описывает твои первые пять минут в интернете после пробуждения?",
    "topics": [
      "socialMedia",
      "cringe"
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
    "id": "b15-tr-004",
    "game": "truth",
    "prompt": "Какой предмет в детстве ты считал настолько ценным, что боялся его одолжить?",
    "topics": [
      "childhood",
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
    "id": "b15-tr-005",
    "game": "truth",
    "prompt": "Какой ответ на занятии ты начал уверенно, а закончил собственным изобретением науки?",
    "topics": [
      "students",
      "secondhand"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-tr-006",
    "game": "truth",
    "prompt": "Какой нелепый предмет в твоей машине ты мог бы показать на автомобильной выставке как опцию премиум-класса?",
    "topics": [
      "cars",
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
    "id": "b15-tr-007",
    "game": "truth",
    "prompt": "Если бы твой неудачный режим сна объявили древней цивилизацией, как бы она погибла?",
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
    "id": "b15-tr-008",
    "game": "truth",
    "prompt": "Какой безобидный момент вечеринки ты бы восстановил только по показаниям свидетелей?",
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
    "id": "b15-tr-009",
    "game": "truth",
    "prompt": "Какая твоя домашняя привычка могла бы стать семейной дипломатической проблемой?",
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
    "id": "b15-tr-010",
    "game": "truth",
    "prompt": "Какой общепринятый совет ты считаешь совершенно бесполезным, но продолжаешь слышать?",
    "topics": [
      "opinion",
      "provocations"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.1
  },
  {
    "id": "b15-tr-011",
    "game": "truth",
    "prompt": "Какой простой жест друга заставляет тебя мгновенно понять, что вечер удался?",
    "topics": [
      "friendship",
      "humor"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b15-tr-012",
    "game": "truth",
    "prompt": "Что первое ты бы запретил, если бы на сутки стал мэром квартиры?",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-tr-013",
    "game": "truth",
    "prompt": "Какую нелепую отговорку ты почти написал, а потом вовремя стёр?",
    "topics": [
      "chats",
      "secondhand"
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
    "id": "b15-tr-014",
    "game": "truth",
    "prompt": "Какой новогодний ритуал лично у тебя выглядит как подготовка к запуску ракеты?",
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
    "id": "b15-tr-015",
    "game": "truth",
    "prompt": "Какая совершенно обычная вещь может внезапно понравиться в человеке сильнее комплимента?",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-tr-016",
    "game": "truth",
    "prompt": "Что ты умудряешься неправильно открывать, хотя оно специально сделано для людей?",
    "topics": [
      "stupid",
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
    "id": "b15-tr-017",
    "game": "truth",
    "prompt": "Что неприятнее признать: ты ошибался или человек, с которым спорил, оказался прав?",
    "topics": [
      "ethics",
      "opinion"
    ],
    "intensity": 3,
    "adult": false,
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
    "id": "b15-tr-019",
    "game": "truth",
    "prompt": "Какой вопрос на реальном свидании вызвал у тебя мысль «я вообще зачем сюда пришёл», если хочешь поделиться?",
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
    "id": "b15-tr-020",
    "game": "truth",
    "prompt": "Какую свою нелепую отговорку при расставании ты бы теперь сам высмеял, если готов рассказать?",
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
    "id": "b15-tr-021",
    "game": "truth",
    "prompt": "Какой самый нелепый двусмысленный комплимент тебе запомнился, если хочется рассказать?",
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
    "id": "b15-tr-022",
    "game": "truth",
    "prompt": "Какое слово в романтической переписке убивает атмосферу быстрее «уважаемый клиент»?",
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
    "id": "b15-tr-023",
    "game": "truth",
    "prompt": "Что из того, из-за чего ты когда-то ревновал, сейчас кажется смешным?",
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
    "id": "b15-tr-024",
    "game": "truth",
    "prompt": "Какой смешной момент лучше всего снимает неловкость, когда вы остаётесь вдвоём?",
    "topics": [
      "adult",
      "intimateSecrets",
      "doNotTell"
    ],
    "intensity": 5,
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
    "id": "b15-tr-025",
    "game": "truth",
    "prompt": "Какую ложь в отношениях невозможно надолго скрыть, даже если очень красиво её сформулировать?",
    "topics": [
      "adult",
      "adultCheating",
      "adultChats"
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
    "id": "b15-tr-026",
    "game": "truth",
    "prompt": "Было ли у тебя желание купить что-то взрослое просто ради прикола, а потом пришлось передумать?",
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
    "id": "b15-tr-028",
    "game": "truth",
    "prompt": "Какой жест в начале свидания заставил бы тебя мысленно вызвать титры «основано на реальных идиотах»?",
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
    "id": "b15-tr-030",
    "game": "truth",
    "prompt": "Что в переписке после свидания заставляло тебя долго смотреть в экран с мыслью «зачем я это написал», если хочешь поделиться?",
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
    "id": "b15-tr-031",
    "game": "truth",
    "prompt": "Какую свою уязвимость в романтических отношениях ты сопротивлялся признавать даже себе?",
    "topics": [
      "adult",
      "intimateSecrets",
      "awkwardConfession"
    ],
    "intensity": 5,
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
    "id": "b15-tr-032",
    "game": "truth",
    "prompt": "Какой подарок из прошлых отношений хотелось выбросить, но он оказался слишком полезным?",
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
    "id": "b15-tr-033",
    "game": "truth",
    "prompt": "У какого твоего романтического плана реальность оказалась настолько смешной, что уже не жалко?",
    "topics": [
      "adult",
      "dirtyHumor",
      "afterDark"
    ],
    "intensity": 5,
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
    "id": "b15-tr-034",
    "game": "truth",
    "prompt": "Какой поступок человека, который тебе нравился, окончательно снял с тебя розовые очки?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b15-tr-035",
    "game": "truth",
    "prompt": "Какое прозвище для симпатии ты никогда не рискнул бы произнести при людях?",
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
    "id": "b15-tr-036",
    "game": "truth",
    "prompt": "Что на свидании ты сначала притворился, что понял, а потом пришлось честно переспросить?",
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
    "id": "b15-tr-037",
    "game": "truth",
    "prompt": "Какое сообщение после хорошего свидания ты бы вообще запретил начинать со слова «итог»?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b15-tr-038",
    "game": "truth",
    "prompt": "Какую свою странную привычку ты пытался скрыть от человека, который тебе нравился?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor"
    ],
    "intensity": 5,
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
    "id": "b15-tr-040",
    "game": "truth",
    "prompt": "Какой момент на свидании напоминал тебе сцену неловкости из сериала?",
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
    "editorialScore": 9.3
  },
  {
    "id": "b15-tr-041",
    "game": "truth",
    "prompt": "Какую личную тему на взрослой вечеринке ты готов обсуждать только в теории?",
    "topics": [
      "adult",
      "midnight",
      "uncensored"
    ],
    "intensity": 5,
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
    "id": "b15-da-001",
    "game": "dare",
    "prompt": "Объяви опоздавший чайник главным гостем вечеринки с торжественной речью на 10 секунд.",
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
    "id": "b15-da-002",
    "game": "dare",
    "prompt": "Изобрази голосом школьного диктора объявление о пропаже последней печеньки.",
    "topics": [
      "childhood",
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
    "id": "b15-da-003",
    "game": "dare",
    "prompt": "Продай воображаемую кнопку «ничего не делать» как инновацию на собрании.",
    "topics": [
      "work",
      "roast"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-da-004",
    "game": "dare",
    "prompt": "Ответь на вымышленном экзамене только уверенными фразами, не называя предмета.",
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
    "id": "b15-da-005",
    "game": "dare",
    "prompt": "Предложи инвестиционный проект «карманный снег» и объясни окупаемость.",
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
    "id": "b15-da-006",
    "game": "dare",
    "prompt": "Скажи голосом навигатора, как добраться от дивана до хорошего настроения.",
    "topics": [
      "cars",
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
    "id": "b15-da-007",
    "game": "dare",
    "prompt": "Проведи минуту молчания исключительно словами по погибшему плану лечь пораньше.",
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
    "id": "b15-da-008",
    "game": "dare",
    "prompt": "Сними голосовую рекламу воображаемой куртки, которая сама придумывает оправдания. Ничего записывать не нужно.",
    "topics": [
      "socialMedia",
      "secondhand"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-da-009",
    "game": "dare",
    "prompt": "Озвучь семейный совет о судьбе одинокого носка.",
    "topics": [
      "family",
      "humor"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b15-da-010",
    "game": "dare",
    "prompt": "Убеди воображаемых родителей, что разбросанные пакеты — это система резервного хранения.",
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
    "id": "b15-da-011",
    "game": "dare",
    "prompt": "Произнеси самое официальное голосовое о том, что закончилось мороженое.",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-da-012",
    "game": "dare",
    "prompt": "Пусть твой голос сыграет лягушку, которая проиграла выборы на должность холодильника.",
    "topics": [
      "absurd",
      "nonsense"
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
    "id": "b15-da-013",
    "game": "dare",
    "prompt": "Представь вымышленного чемпиона компании по умению откладывать дела. Не называй реальных игроков.",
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
    "id": "b15-da-014",
    "game": "dare",
    "prompt": "Произнеси короткий тост от лица снеговика, который переехал в тёплую квартиру.",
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
    "id": "b15-da-015",
    "game": "dare",
    "prompt": "Придумай самый неловкий, но добрый подкат к вымышленному персонажу, который работает кассиром облаков.",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-da-016",
    "game": "dare",
    "prompt": "За 15 секунд защити мнение, что ложка — предмет роскоши. Можно сразу пасовать.",
    "topics": [
      "provocations",
      "opinion"
    ],
    "intensity": 3,
    "adult": false,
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
    "id": "b15-da-017",
    "game": "dare",
    "prompt": "Озвучь мотивационный монолог для холодильника, который потерял уверенность в себе.",
    "topics": [
      "stupid",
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
    "id": "b15-da-019",
    "game": "dare",
    "prompt": "Отыграй словами начало свидания, на котором официант ошибочно считает тебя инспектором любви.",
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
    "id": "b15-da-020",
    "game": "dare",
    "prompt": "Придумай голосовое бывшему из вымышленной комедии, где возврат кружки обсуждают как обмен заложниками. Не отправляй ничего.",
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
    "id": "b15-da-021",
    "game": "dare",
    "prompt": "Продай словами вымышленное бельё как спортинвентарь для чемпионата по неловкости.",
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
    "id": "b15-da-022",
    "game": "dare",
    "prompt": "Продиктуй черновик флирта в стиле технической поддержки. Не отправляй сообщение.",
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
    "id": "b15-da-023",
    "game": "dare",
    "prompt": "Озвучь ревнивого героя, который в постановочном сериале требует вернуть ему королевское место на диване.",
    "topics": [
      "adult",
      "adultJealousy",
      "adultRedFlags"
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
    "id": "b15-da-024",
    "game": "dare",
    "prompt": "Придумай максимально подозрительное, но невинное название пакета услуг для романтического отеля.",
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
    "id": "b15-da-025",
    "game": "dare",
    "prompt": "Сымпровизируй допрос вымышленного изменщика, который перепутал две праздничные открытки. Без личных историй.",
    "topics": [
      "adult",
      "adultCheating",
      "adultChats"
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
    "id": "b15-da-026",
    "game": "dare",
    "prompt": "Придумай трёхсекундный рекламный слоган для семейников с титулом «бизнес-класс».",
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
    "id": "b15-da-027",
    "game": "dare",
    "prompt": "Скажи несуществующему человеку три комплимента, будто описываешь характеристики процессора.",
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
    "id": "b15-da-028",
    "game": "dare",
    "prompt": "Объясни голосом сомелье, почему неудачное свидание имеет послевкусие остывшего борща.",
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
    "id": "b15-da-029",
    "game": "dare",
    "prompt": "Назови вымышленный ночной клуб и придумай ему нелепый пропускной пароль.",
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
    "id": "b15-da-030",
    "game": "dare",
    "prompt": "Произнеси вымышленное романтическое признание голосом банковского робота. Никаких имён.",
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
    "id": "b15-da-031",
    "game": "dare",
    "prompt": "Сыграй голосом консультанта, который пытается продать корсет как туристическое снаряжение.",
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
    "id": "b15-da-032",
    "game": "dare",
    "prompt": "Объяви воображаемый аукцион вещей бывших, выставив на торги только ложку и один магнит.",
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
    "id": "b15-da-033",
    "game": "dare",
    "prompt": "Придумай невинную инструкцию по стирке белья, которая звучит слишком пафосно для одного носка.",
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
    "id": "b15-da-034",
    "game": "dare",
    "prompt": "Произнеси смешное предупреждение о красном флаге голосом бортпроводника.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b15-da-036",
    "game": "dare",
    "prompt": "Разыграй монолог героя, который на свидании перепутал флирт с собеседованием на должность мужа.",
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
    "id": "b15-da-037",
    "game": "dare",
    "prompt": "Озвучь текст воображаемой анкеты знакомств от лица честного, скучного принтера.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b15-da-038",
    "game": "dare",
    "prompt": "Объясни вымышленному покупателю, почему подарочный бантик не делает пеньюар деловым костюмом.",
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
    "id": "b15-da-039",
    "game": "dare",
    "prompt": "Сочини заголовок газеты про любовный треугольник, где третья сторона — любимый диван.",
    "topics": [
      "adult",
      "adultJealousy",
      "dirtyHumor"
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
    "id": "b15-da-040",
    "game": "dare",
    "prompt": "Придумай оправдание для героя, который вместо романтического подарка купил чехол для пульта.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b15-da-041",
    "game": "dare",
    "prompt": "Озвучь рекламу романтического отеля голосом объявления о техническом обслуживании лифта.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b15-wh-001",
    "game": "who",
    "prompt": "Кто из нас сможет продать закладку в браузере как новую бизнес-модель?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-002",
    "game": "who",
    "prompt": "Кому из нас касса самообслуживания первой предложит работу после третьей попытки пробить банан?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-003",
    "game": "who",
    "prompt": "Кто из нас первым заметит, что смотрит собственный старый сторис как документалку?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-004",
    "game": "who",
    "prompt": "Кто из нас в детстве мог придумать прибыльную должность в штабе из диванных подушек?",
    "topics": [
      "whoAmong",
      "childhood",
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
    "id": "b15-wh-005",
    "game": "who",
    "prompt": "Кто из нас сможет отбить пятиминутный вопрос преподавателя одним бодрым «давайте по порядку»?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-006",
    "game": "who",
    "prompt": "Кто из нас назовёт каждую кочку на дороге отдельной достопримечательностью?",
    "topics": [
      "whoAmong",
      "cars",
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
    "id": "b15-wh-007",
    "game": "who",
    "prompt": "Кто из нас лучше всех проведёт поминки по потерянному паролю от Wi-Fi?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-008",
    "game": "who",
    "prompt": "Кто из нас сможет за пять минут превратить посиделки в заседание международного клуба любителей пельменей?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-009",
    "game": "who",
    "prompt": "Кого из нас взяли бы озвучивать детское предупреждение «не трогай, горячо»?",
    "topics": [
      "whoAmong",
      "family",
      "humor"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b15-wh-010",
    "game": "who",
    "prompt": "Кто из нас умеет интонацией родителя превратить «на улице дождь» в сводку МЧС?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-011",
    "game": "who",
    "prompt": "Кто из нас сможет объяснить три потерянных сообщения одной фотографией пустой кружки?",
    "topics": [
      "whoAmong",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-wh-012",
    "game": "who",
    "prompt": "Кто из нас станет адвокатом кота, обвинённого в превышении полномочий?",
    "topics": [
      "whoAmong",
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-wh-013",
    "game": "who",
    "prompt": "Кто из нас лучше всего придумает название общему семейному дивану друзей?",
    "topics": [
      "whoAmong",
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
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-wh-014",
    "game": "who",
    "prompt": "Кому из нас поручат провести перепись мандаринов после Нового года?",
    "topics": [
      "whoAmong",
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
    "id": "b15-wh-015",
    "game": "who",
    "prompt": "Кто из нас лучше всего напишет добрый смешной комплимент вымышленному супергерою?",
    "topics": [
      "whoAmong",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-wh-016",
    "game": "who",
    "prompt": "Кто из нас убедительнее всего докажет, что сон после будильника — отдельный вид искусства?",
    "topics": [
      "whoAmong",
      "opinion",
      "provocations"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.1
  },
  {
    "id": "b15-wh-017",
    "game": "who",
    "prompt": "Кто из нас сможет убедить робот-пылесос, что тот работает без выходных?",
    "topics": [
      "whoAmong",
      "stupid",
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
    "id": "b15-wh-019",
    "game": "who",
    "prompt": "Кто из нас на съёмке ромкома сможет фразой «осторожно, скользко» вызвать романтическое напряжение?",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate",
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
    "id": "b15-wh-021",
    "game": "who",
    "prompt": "Кто из нас сможет придумать название стартапу, который помогает стесняющимся людям покупать взрослые подарки?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor",
      "whoAmong"
    ],
    "intensity": 5,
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
    "id": "b15-wh-022",
    "game": "who",
    "prompt": "Кто из нас напишет вымышленное признание в симпатии и закончит его словами «с уважением»?",
    "topics": [
      "adult",
      "adultChats",
      "adultFlirt",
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
    "id": "b15-wh-023",
    "game": "who",
    "prompt": "Кто из нас убедительнее сыграет героя, ревнующего вторую половину к любимой игре?",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-wh-024",
    "game": "who",
    "prompt": "Кто из нас смешнее сыграет хозяина маленького отеля, который даёт романтическому номеру глупое прозвище?",
    "topics": [
      "adult",
      "intimateSecrets",
      "doNotTell",
      "whoAmong"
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
    "id": "b15-wh-026",
    "game": "who",
    "prompt": "Кто из нас быстрее всех изобретёт приличный ответ на неловкую шутку вымышленного собеседника?",
    "topics": [
      "adult",
      "uncensored",
      "noBrakes",
      "whoAmong"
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
    "id": "b15-wh-027",
    "game": "who",
    "prompt": "Кто из нас сможет флиртовать с вымышленным роботом так, что тот запустит обновление?",
    "topics": [
      "adult",
      "adultCrush",
      "adultFlirt",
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
    "id": "b15-wh-028",
    "game": "who",
    "prompt": "Кто из нас сможет превратить неловкое свидание двух вымышленных персонажей в кулинарное шоу?",
    "topics": [
      "adult",
      "badDate",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-wh-029",
    "game": "who",
    "prompt": "Кто из нас лучше всего сыграет ночного ведущего, объявляющего конкурс на самую пафосную пижаму?",
    "topics": [
      "adult",
      "midnight",
      "afterDark",
      "whoAmong"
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
    "id": "b15-wh-030",
    "game": "who",
    "prompt": "Кто из нас смешнее озвучит воображаемый автоответчик, на котором вместо приветствия внезапно признание в любви?",
    "topics": [
      "adult",
      "awkwardConfession",
      "adultChats",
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
    "id": "b15-wh-031",
    "game": "who",
    "prompt": "Кто из нас лучше продаст выдуманный календарь романтических ошибок, у каждой из которых свой нелепый праздник?",
    "topics": [
      "adult",
      "bawdy",
      "intimateSecrets",
      "whoAmong"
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
    "id": "b15-wh-032",
    "game": "who",
    "prompt": "Кто из нас лучше сыграет бывшего из комедии, которому попугай случайно повторяет его старые комплименты?",
    "topics": [
      "adult",
      "adultExes",
      "adultJealousy",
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
    "id": "b15-wh-033",
    "game": "who",
    "prompt": "Кто из нас изобретёт самое двусмысленное название для воображаемого бутика халатов и тапок?",
    "topics": [
      "adult",
      "dirtyHumor",
      "afterDark",
      "whoAmong"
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
    "id": "b15-wh-035",
    "game": "who",
    "prompt": "Кто из нас сможет провести воображаемую экскурсию по взрослому бутику исключительно как по музею современного искусства?",
    "topics": [
      "adult",
      "noBrakes",
      "doNotTell",
      "whoAmong"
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
    "id": "b15-wh-036",
    "game": "who",
    "prompt": "Кто из нас сможет провести воображаемое первое свидание в стиле инструкции по сборке шкафа?",
    "topics": [
      "adult",
      "adultFlirt",
      "badDate",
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
    "id": "b15-wh-037",
    "game": "who",
    "prompt": "Кто из нас придумает самый запоминающийся ник для вымышленного героя приложения знакомств?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush",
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
    "id": "b15-wh-038",
    "game": "who",
    "prompt": "Кто из нас выиграет конкурс переименования чулок в предмет высокого искусства?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor",
      "whoAmong"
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
    "id": "b15-wh-040",
    "game": "who",
    "prompt": "Кто из нас лучше сыграет героя, который строит романтический вечер вокруг воображаемого аварийного плана?",
    "topics": [
      "adult",
      "awkwardConfession",
      "intimateSecrets",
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
    "id": "b15-wh-041",
    "game": "who",
    "prompt": "Кто из нас озвучит самую подозрительную, но невинную вывеску ночного клуба «Семейный уют»?",
    "topics": [
      "adult",
      "midnight",
      "uncensored",
      "whoAmong"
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
    "id": "b15-fl-001",
    "game": "flag",
    "prompt": "Ставит срочные задачи в 17:59, а в 18:00 перестаёт отвечать.",
    "topics": [
      "work",
      "redFlags"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-fl-002",
    "game": "flag",
    "prompt": "Считает общую скидку своей личной и хочет поделить остаток без неё.",
    "topics": [
      "money",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-fl-003",
    "game": "flag",
    "prompt": "Делает из смешного момента мем с другом и выкладывает его, не спросив разрешения.",
    "topics": [
      "socialMedia",
      "redFlags"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-fl-004",
    "game": "flag",
    "prompt": "Уточняет, можно ли взять последний кусок пирога, даже если на столе стоит ещё один.",
    "topics": [
      "family",
      "greenFlags"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b15-fl-005",
    "game": "flag",
    "prompt": "Пишет сокурснику «ты просто гений» каждый раз ровно перед просьбой скинуть готовое задание.",
    "topics": [
      "students",
      "redFlags"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-fl-006",
    "game": "flag",
    "prompt": "Пассажир меняет музыку только после короткого вопроса водителю.",
    "topics": [
      "cars",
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
    "id": "b15-fl-007",
    "game": "flag",
    "prompt": "Устраивает траурную церемонию по выгоревшему тосту и потом всё равно доедает завтрак.",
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
    "id": "b15-fl-008",
    "game": "flag",
    "prompt": "На встрече включает игру и уходит в другую комнату, оставив всем разбираться с инструкцией.",
    "topics": [
      "parties",
      "redFlags"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-fl-009",
    "game": "flag",
    "prompt": "Покупает родителям очень сложный гаджет, но приходит научить ими пользоваться.",
    "topics": [
      "parents",
      "opinion"
    ],
    "intensity": 2,
    "adult": false,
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
    "id": "b15-fl-010",
    "game": "flag",
    "prompt": "Помнит внутреннюю шутку друга, но знает, когда она точно не к месту.",
    "topics": [
      "friendship",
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
    "id": "b15-fl-011",
    "game": "flag",
    "prompt": "Заменяет обсуждение планов реакцией с галочкой и потом удивляется, что всё прошло без него.",
    "topics": [
      "chats",
      "redFlags"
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
    "id": "b15-fl-012",
    "game": "flag",
    "prompt": "Пишет на коробках с домашними вещами коды, а легенду хранит на бумажке в одной из коробок.",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b15-fl-013",
    "game": "flag",
    "prompt": "Покупает два одинаковых зонта, потому что один непременно забудет дома.",
    "topics": [
      "stupid",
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
    "id": "b15-fl-014",
    "game": "flag",
    "prompt": "Разрешает каждому гостю отказаться от конкурсов без объяснений.",
    "topics": [
      "newYear",
      "greenFlags"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b15-fl-015",
    "game": "flag",
    "prompt": "Увлекается человеком, но вместо выяснения его расписания прямо предлагает встретиться.",
    "topics": [
      "flirting",
      "secretCrush",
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
    "id": "b15-fl-016",
    "game": "flag",
    "prompt": "Спорит о том, как должна быть нарезана пицца, но ничего не имеет против выбора остальных.",
    "topics": [
      "opinion",
      "provocations"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.1
  },
  {
    "id": "b15-fl-017",
    "game": "flag",
    "prompt": "Узнал, что друга не позвали на встречу, и предлагает честно обсудить это, а не создавать новый чат.",
    "topics": [
      "ethics",
      "betrayal"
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
    "id": "b15-fl-019",
    "game": "flag",
    "prompt": "На свидании рассказывает только о своих достижениях, а в конце спрашивает, понравилась ли тебе встреча.",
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
    "id": "b15-fl-020",
    "game": "flag",
    "prompt": "После расставания предлагает обменяться оставшимися вещами в общественном месте без лишнего спектакля.",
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
    "id": "b15-fl-021",
    "game": "flag",
    "prompt": "Подарил взрослый шутливый сувенир в присутствии большой компании, хотя мог отдать его лично.",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor"
    ],
    "intensity": 5,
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
    "id": "b15-fl-022",
    "game": "flag",
    "prompt": "Не получает ответ на флирт, принимает это спокойно и не требует объяснений.",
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
    "id": "b15-fl-023",
    "game": "flag",
    "prompt": "Обижается на комплимент, который сделал кому-то другой, и требует немедленно повторить его только ему.",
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
    "id": "b15-fl-025",
    "game": "flag",
    "prompt": "Считает, что правила верности действуют только тогда, когда партнёр лично присутствует.",
    "topics": [
      "adult",
      "adultCheating",
      "adultChats"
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
    "id": "b15-fl-026",
    "game": "flag",
    "prompt": "На вечеринке для взрослых начинает читать лекцию о романтике, хотя остальные пришли играть и шутить.",
    "topics": [
      "adult",
      "uncensored",
      "noBrakes"
    ],
    "intensity": 5,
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
    "id": "b15-fl-027",
    "game": "flag",
    "prompt": "Хочет понравиться и честно признаётся, что не понимает любимую игру партнёра, вместо притворства.",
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
    "id": "b15-fl-028",
    "game": "flag",
    "prompt": "Уговаривает официанта включить фоновую романтическую музыку, даже когда второй человек просит тишину.",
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
    "id": "b15-fl-029",
    "game": "flag",
    "prompt": "Соглашается обсуждать только те взрослые темы, про которые заранее договорились все участники.",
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
    "id": "b15-fl-032",
    "game": "flag",
    "prompt": "Собирается на новое свидание и внезапно начинает сравнивать каждое кафе с любимым кафе бывшего.",
    "topics": [
      "adult",
      "adultExes",
      "adultJealousy"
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
    "id": "b15-fl-033",
    "game": "flag",
    "prompt": "После двусмысленной шутки не позволяет никому ответить своей, потому что «только мне можно».",
    "topics": [
      "adult",
      "dirtyHumor",
      "afterDark"
    ],
    "intensity": 5,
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
    "id": "b15-fl-034",
    "game": "flag",
    "prompt": "Предлагает оплатить такси человеку после свидания, но спокойно принимает отказ.",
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
    "id": "b15-fl-036",
    "game": "flag",
    "prompt": "Приходит на первое свидание в футболке «кандидат идеальный», а потом искренне смеётся над ней вместе с собеседником.",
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
    "id": "b15-fl-037",
    "game": "flag",
    "prompt": "Заранее предупреждает, что редко отвечает в течение рабочего дня, и выполняет обещание написать позже.",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "id": "b15-fl-039",
    "game": "flag",
    "prompt": "На обсуждение неприятной истории из прошлых отношений отвечает: «да ладно, всё было давно».",
    "topics": [
      "adult",
      "adultCheating",
      "adultExes"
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
    "id": "b15-fl-040",
    "game": "flag",
    "prompt": "При неловкой паузе на свидании честно признаётся, что тоже нервничает.",
    "topics": [
      "adult",
      "awkwardConfession",
      "intimateSecrets"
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
    "id": "b15-fl-041",
    "game": "flag",
    "prompt": "Считает, что на вечеринке после полуночи автоматически разрешено высмеивать личные истории всех присутствующих.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b15-sy-001",
    "game": "sync",
    "prompt": "Какая офисная вещь лучше всего переживёт конец рабочего дня?",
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
    "choices": [
      "Степлер",
      "Одинокий стул",
      "Кружка с остывшим чаем"
    ]
  },
  {
    "id": "b15-sy-002",
    "game": "sync",
    "prompt": "Какой товар сложнее всего оправдать фразой «зато по акции»?",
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
    "choices": [
      "Трёхметровая ложка",
      "Пачка пустых коробок",
      "Календарь прошлого года"
    ]
  },
  {
    "id": "b15-sy-003",
    "game": "sync",
    "prompt": "Какая кнопка спасла бы больше всего неловких публикаций?",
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
    "choices": [
      "Не сегодня",
      "Убрать звук",
      "Перечитать ещё раз"
    ]
  },
  {
    "id": "b15-sy-004",
    "game": "sync",
    "prompt": "Что быстрее всего превращается в настоящий детский секретный штаб?",
    "topics": [
      "childhood",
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
    "choices": [
      "Коробка от холодильника",
      "Крытый стол",
      "Занавеска"
    ]
  },
  {
    "id": "b15-sy-005",
    "game": "sync",
    "prompt": "Что хуже всего услышать на занятии, когда ты задумался?",
    "topics": [
      "students",
      "secondhand"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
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
      "Продолжайте",
      "А как вы считаете",
      "Назовите номер предыдущего вопроса"
    ]
  },
  {
    "id": "b15-sy-006",
    "game": "sync",
    "prompt": "Какой голос для навигатора быстрее всего надоест?",
    "topics": [
      "cars",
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
    "choices": [
      "Суровый дед",
      "Ведущий утреннего шоу",
      "Тренер по йоге"
    ]
  },
  {
    "id": "b15-sy-007",
    "game": "sync",
    "prompt": "Какой предмет заслуживает почётного некролога после вечеринки?",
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
    "choices": [
      "Одноразовый штопор",
      "Порванная гирлянда",
      "Одинокая колонка"
    ]
  },
  {
    "id": "b15-sy-008",
    "game": "sync",
    "prompt": "Какой приз сильнее всего захотят выиграть гости после длинного конкурса?",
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
    "choices": [
      "Право выбрать еду",
      "Спокойный стул",
      "Корона из салфетки"
    ]
  },
  {
    "id": "b15-sy-009",
    "game": "sync",
    "prompt": "Какой домашний звук первым собирает всех на кухне?",
    "topics": [
      "family",
      "humor"
    ],
    "intensity": 1,
    "adult": false,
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
    "editorialScore": 8.6,
    "choices": [
      "Шипение сковороды",
      "Хруст пакета",
      "Звон ложки о кружку"
    ]
  },
  {
    "id": "b15-sy-010",
    "game": "sync",
    "prompt": "Какой предмет дома неожиданно становится символом взрослой жизни?",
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
    "editorialScore": 9.3,
    "choices": [
      "Набор контейнеров",
      "Большой половник",
      "Три одинаковые губки"
    ]
  },
  {
    "id": "b15-sy-012",
    "game": "sync",
    "prompt": "Какую должность легче всего доверить бобру в большом городе?",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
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
      "Начальник парковки",
      "Главный сантехник",
      "Директор бани"
    ]
  },
  {
    "id": "b15-sy-013",
    "game": "sync",
    "prompt": "Чего в компании друзей хватит, чтобы разговор пошёл совсем не по плану?",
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
      "Случайной фотографии",
      "Одного странного вопроса",
      "Забытой общей истории"
    ]
  },
  {
    "id": "b15-sy-014",
    "game": "sync",
    "prompt": "Что из праздничного декора сможет дожить до лета?",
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
    "choices": [
      "Бумажная снежинка",
      "Праздничная свечка",
      "Фигурка снеговика"
    ]
  },
  {
    "id": "b15-sy-015",
    "game": "sync",
    "prompt": "Какое небольшое приглашение самое ненавязчивое?",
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
    },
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
      "Прогуляться",
      "Выпить кофе",
      "Выбрать кино вместе"
    ]
  },
  {
    "id": "b15-sy-016",
    "game": "sync",
    "prompt": "Какой обычный предмет лучше всего запретить в офисном «совете мудрецов»?",
    "topics": [
      "opinion",
      "provocations"
    ],
    "intensity": 3,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 4
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.1,
    "choices": [
      "Таймер на микроволновке",
      "Календарь встреч",
      "Шумную клавиатуру"
    ]
  },
  {
    "id": "b15-sy-017",
    "game": "sync",
    "prompt": "Что хуже всего найти в коробке с надписью «всё для путешествия»?",
    "topics": [
      "stupid",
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
    "choices": [
      "Кирпич",
      "Запасная дверь",
      "Большой горшок"
    ]
  },
  {
    "id": "b15-sy-019",
    "game": "sync",
    "prompt": "Что быстрее всего превратит первое свидание в рабочее совещание?",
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
    "choices": [
      "Таблица плюсов",
      "Опрос удовлетворённости",
      "Подведение итогов встречи"
    ]
  },
  {
    "id": "b15-sy-020",
    "game": "sync",
    "prompt": "Что смешнее всего забыть у бывшего персонажу романтической комедии?",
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
    "choices": [
      "Половник",
      "Кубок за боулинг",
      "Подушку в форме сердца"
    ]
  },
  {
    "id": "b15-sy-021",
    "game": "sync",
    "prompt": "Какое слово звучит двусмысленнее всего, когда его произносит робот из рекламы белья?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor"
    ],
    "intensity": 5,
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
    "editorialScore": 8.6,
    "choices": [
      "Посадка",
      "Поддержка",
      "Растяжимость"
    ]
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
    "id": "b15-sy-023",
    "game": "sync",
    "prompt": "К чему герой неловкой ромком-сцены ревнует абсурднее всего?",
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
    "choices": [
      "К подушке",
      "К любимому сериалу",
      "К новому массажному креслу"
    ]
  },
  {
    "id": "b15-sy-024",
    "game": "sync",
    "prompt": "Какой предмет смешнее всего выглядел бы как сувенир из романтической поездки?",
    "topics": [
      "adult",
      "intimateSecrets",
      "doNotTell"
    ],
    "intensity": 5,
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
    "editorialScore": 8.6,
    "choices": [
      "Сувенирный гаечный ключ",
      "Крохотный глобус",
      "Кухонный таймер"
    ]
  },
  {
    "id": "b15-sy-025",
    "game": "sync",
    "prompt": "Какой случайный предмет смешнее всего разрушает выдуманное алиби героя?",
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
    "choices": [
      "Два билета",
      "Чужой магнит",
      "Открытка с именем"
    ]
  },
  {
    "id": "b15-sy-026",
    "game": "sync",
    "prompt": "Какой приз больше подходит конкурсу на самую смешную взрослую шутку?",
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
    "choices": [
      "Золотой тапок",
      "Медаль «За паузу»",
      "Диплом доброго юмора"
    ]
  },
  {
    "id": "b15-sy-027",
    "game": "sync",
    "prompt": "Какой комплимент звучит смешнее всего из уст специалиста по ремонту?",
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
    "choices": [
      "Приятная геометрия",
      "Отличная сборка",
      "Блестящая отделка"
    ]
  },
  {
    "id": "b15-sy-028",
    "game": "sync",
    "prompt": "Что быстрее всего заставит героя распрощаться с неловким свиданием?",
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
    "choices": [
      "Чтение резюме",
      "Подсчёт расходов вслух",
      "Спор с официантом"
    ]
  },
  {
    "id": "b15-sy-029",
    "game": "sync",
    "prompt": "Какое имя лучше подходит ночному клубу для очень усталых людей?",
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
    "choices": [
      "Тихий час",
      "Пижамный союз",
      "Подушка VIP"
    ]
  },
  {
    "id": "b15-sy-030",
    "game": "sync",
    "prompt": "Какая автоматическая фраза разрушит романтичность вымышленного голосового?",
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
    "choices": [
      "Ожидайте ответа",
      "Введите данные",
      "Заявка принята"
    ]
  },
  {
    "id": "b15-sy-032",
    "game": "sync",
    "prompt": "Что бывшие персонажи могли бы делить нелепее всего?",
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
    "choices": [
      "Две половины дивана",
      "Словарь иностранных слов",
      "Огромный дуршлаг"
    ]
  },
  {
    "id": "b15-sy-033",
    "game": "sync",
    "prompt": "В какой ситуации двусмысленная реплика звучит совсем неуместно?",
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
    "editorialScore": 9.5,
    "choices": [
      "На собеседовании",
      "При вызове мастера",
      "На торжественном вручении диплома"
    ]
  },
  {
    "id": "b15-sy-034",
    "game": "sync",
    "prompt": "Какой вопрос на первом свидании превращает его в аудит?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "choices": [
      "Оцените сервис",
      "Назовите KPI",
      "Сколько у вас свободного времени"
    ]
  },
  {
    "id": "b15-sy-036",
    "game": "sync",
    "prompt": "Как называется сервис, который чинит неудачную фразу на свидании?",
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
    "choices": [
      "Перезапуск",
      "Ремонт романтики",
      "Служба добрых слов"
    ]
  },
  {
    "id": "b15-sy-037",
    "game": "sync",
    "prompt": "Какой символ в вымышленной анкете знакомств быстрее всех вызывает улыбку?",
    "topics": [
      "adult",
      "adultChats",
      "adultCrush"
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
    "editorialScore": 8.6,
    "choices": [
      "Знак качества",
      "Медаль за сон",
      "Чек из булочной"
    ]
  },
  {
    "id": "b15-sy-038",
    "game": "sync",
    "prompt": "Какой слоган больше всего похож на рекламу роскошных носков для свидания?",
    "topics": [
      "adult",
      "bawdy",
      "dirtyHumor"
    ],
    "intensity": 5,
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
    "editorialScore": 8.1,
    "choices": [
      "Теплее любых слов",
      "Каждый шаг романтичный",
      "Достойно ковровой дорожки"
    ]
  },
  {
    "id": "b15-sy-039",
    "game": "sync",
    "prompt": "Какое место лучше всего для неожиданной встречи бывших в комедии?",
    "topics": [
      "adult",
      "adultCheating",
      "adultExes"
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
    "editorialScore": 8.6,
    "choices": [
      "На курсе гончарного дела",
      "В кружке рыболовов",
      "На викторине о любви"
    ]
  },
  {
    "id": "b15-sy-040",
    "game": "sync",
    "prompt": "Какое событие смешнее всего прервёт на экране пафосное признание?",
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
      "Дверной звонок",
      "Чих героя",
      "Оповещение об обновлении"
    ]
  },
  {
    "id": "b15-sy-041",
    "game": "sync",
    "prompt": "Какую табличку смешнее всего повесить перед входом в клуб для ночных разговоров?",
    "topics": [
      "adult",
      "midnight",
      "uncensored"
    ],
    "intensity": 5,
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
    "editorialScore": 8.6,
    "choices": [
      "До первой зевоты",
      "Только без пафоса",
      "Режим «серьёзность выключена»"
    ]
  },
  {
    "id": "b16-sp-001",
    "game": "spy",
    "prompt": "Семейный аквапарк",
    "topics": [
      "family",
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
      "Спасатель",
      "Кассир",
      "Родитель",
      "Инструктор",
      "Гардеробщик",
      "Посетитель"
    ]
  },
  {
    "id": "b16-sp-002",
    "game": "spy",
    "prompt": "Пункт ремонта чемоданов",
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
      "Мастер",
      "Приёмщик",
      "Клиент",
      "Ученик",
      "Кладовщик",
      "Администратор"
    ]
  },
  {
    "id": "b16-sp-003",
    "game": "spy",
    "prompt": "Автокинотеатр",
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
    "editorialScore": 9.3,
    "roles": [
      "Киномеханик",
      "Кассир",
      "Парковщик",
      "Водитель",
      "Охранник",
      "Буфетчик"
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
    "id": "b16-sp-006",
    "game": "spy",
    "prompt": "Блошиный рынок",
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
      "Продавец",
      "Покупатель",
      "Оценщик",
      "Организатор",
      "Грузчик",
      "Коллекционер"
    ]
  },
  {
    "id": "b16-sp-007",
    "game": "spy",
    "prompt": "Выставка старых мобильников",
    "topics": [
      "chats",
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
      "Куратор",
      "Экскурсовод",
      "Коллекционер",
      "Инженер",
      "Посетитель",
      "Охранник"
    ]
  },
  {
    "id": "b16-sp-008",
    "game": "spy",
    "prompt": "Комната кулинарного мастер-класса",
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
      "Повар",
      "Ведущий",
      "Ученик",
      "Дегустатор",
      "Оператор",
      "Помощник"
    ]
  },
  {
    "id": "b16-sp-009",
    "game": "spy",
    "prompt": "Съёмки рекламы диковинных будильников",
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
      "Актёр",
      "Режиссёр",
      "Оператор",
      "Звукарь",
      "Реквизитор",
      "Заказчик"
    ]
  },
  {
    "id": "b16-sp-010",
    "game": "spy",
    "prompt": "Выставка кактусов",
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
      "Садовник",
      "Продавец",
      "Экскурсовод",
      "Покупатель",
      "Флорист",
      "Организатор"
    ]
  },
  {
    "id": "b16-sp-011",
    "game": "spy",
    "prompt": "Музей провальных изобретений",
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
    "roles": [
      "Изобретатель",
      "Хранитель",
      "Экскурсовод",
      "Реставратор",
      "Посетитель",
      "Охранник"
    ]
  },
  {
    "id": "b16-sp-012",
    "game": "spy",
    "prompt": "Станция проката костюмов",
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
      "Костюмер",
      "Клиент",
      "Закройщик",
      "Администратор",
      "Гример",
      "Кладовщик"
    ]
  },
  {
    "id": "b16-sp-013",
    "game": "spy",
    "prompt": "Фестиваль пародийных рекламных плакатов",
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
      "Дизайнер",
      "Критик",
      "Куратор",
      "Экскурсовод",
      "Посетитель",
      "Печатник"
    ]
  },
  {
    "id": "b16-sp-014",
    "game": "spy",
    "prompt": "Мастерская гончарных изделий",
    "topics": [
      "love",
      "greenFlags"
    ],
    "intensity": 2,
    "adult": false,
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
    "editorialScore": 8.6,
    "roles": [
      "Гончар",
      "Ученик",
      "Преподаватель",
      "Глазировщик",
      "Покупатель",
      "Кассир"
    ]
  },
  {
    "id": "b16-sp-015",
    "game": "spy",
    "prompt": "Гостиница для игрушечных медведей",
    "topics": [
      "nonsense",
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
    "roles": [
      "Администратор",
      "Гость",
      "Портье",
      "Горничная",
      "Хозяин",
      "Доставщик"
    ]
  },
  {
    "id": "b16-sp-016",
    "game": "spy",
    "prompt": "Студия озвучивания мультфильмов",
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
      "Актёр",
      "Режиссёр",
      "Звукорежиссёр",
      "Сценарист",
      "Монтажёр",
      "Продюсер"
    ]
  },
  {
    "id": "b16-sp-017",
    "game": "spy",
    "prompt": "Планетарий",
    "topics": [
      "childhood",
      "family"
    ],
    "intensity": 1,
    "adult": false,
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
    "editorialScore": 8.6,
    "roles": [
      "Лектор",
      "Астроном",
      "Кассир",
      "Посетитель",
      "Техник",
      "Экскурсовод"
    ]
  },
  {
    "id": "b16-sp-019",
    "game": "spy",
    "prompt": "Репетиция шоу «Первое свидание вслепую»",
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
      "Ведущий",
      "Участник",
      "Психолог проекта",
      "Продюсер",
      "Гример",
      "Оператор"
    ]
  },
  {
    "id": "b16-sp-020",
    "game": "spy",
    "prompt": "Вымышленный пункт обмена подарками после расставания",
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
      "Клиент",
      "Курьер",
      "Администратор",
      "Упаковщик"
    ]
  },
  {
    "id": "b16-sp-021",
    "game": "spy",
    "prompt": "Мастерская винтажных вееров для бурлеск-шоу",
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
      "Мастер",
      "Костюмер",
      "Хореограф",
      "Дизайнер",
      "Заказчик",
      "Упаковщик"
    ]
  },
  {
    "id": "b16-sp-022",
    "game": "spy",
    "prompt": "Редакция рубрики объявлений знакомств",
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
    "roles": [
      "Редактор",
      "Корректор",
      "Читатель",
      "Психолог проекта",
      "Верстальщик",
      "Журналист"
    ]
  },
  {
    "id": "b16-sp-023",
    "game": "spy",
    "prompt": "Прослушивание для мелодрамы о ревности",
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
    "roles": [
      "Кастинг-директор",
      "Актёр",
      "Режиссёр",
      "Гример",
      "Сценарист",
      "Ассистент"
    ]
  },
  {
    "id": "b16-sp-024",
    "game": "spy",
    "prompt": "Салон подготовки сюрприза к годовщине для взрослых",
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
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3,
    "roles": [
      "Стилист",
      "Фотограф",
      "Организатор",
      "Флорист",
      "Заказчик",
      "Администратор"
    ]
  },
  {
    "id": "b16-sp-025",
    "game": "spy",
    "prompt": "Редакция журнала о неудачных любовных аферах",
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
      "Редактор",
      "Журналист",
      "Иллюстратор",
      "Корректор",
      "Читатель",
      "Фотограф"
    ]
  },
  {
    "id": "b16-sp-026",
    "game": "spy",
    "prompt": "Производство юмористических сувениров 18+",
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
      "Дизайнер",
      "Мастер",
      "Гравировщик",
      "Упаковщик",
      "Заказчик",
      "Контролёр"
    ]
  },
  {
    "id": "b16-sp-027",
    "game": "spy",
    "prompt": "Выставка старых писем о любви для взрослой аудитории",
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
      "Архивист",
      "Куратор",
      "Хранитель",
      "Чтец",
      "Посетитель",
      "Экскурсовод"
    ]
  },
  {
    "id": "b16-sp-028",
    "game": "spy",
    "prompt": "Кастинг пародийной рекламы свиданий",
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
      "Продюсер",
      "Актёр",
      "Сценарист",
      "Оператор",
      "Стилист",
      "Ассистент"
    ]
  },
  {
    "id": "b16-sp-029",
    "game": "spy",
    "prompt": "Круглосуточная стойка ночного отеля для взрослых",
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
      "Администратор",
      "Консьерж",
      "Гость",
      "Портье",
      "Охранник",
      "Горничная"
    ]
  },
  {
    "id": "b16-sp-030",
    "game": "spy",
    "prompt": "Студия аудиодрамы о любовных переписках",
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
      "Диктор",
      "Актриса",
      "Режиссёр",
      "Звукарь",
      "Редактор",
      "Сценарист"
    ]
  },
  {
    "id": "b16-sp-031",
    "game": "spy",
    "prompt": "Музей истории корсета для взрослых",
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
      "Куратор",
      "Закройщик",
      "Посетитель",
      "Хранитель",
      "Реставратор",
      "Историк костюма"
    ]
  },
  {
    "id": "b16-sp-032",
    "game": "spy",
    "prompt": "Юридическая консультация по брачному договору",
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
      "Юрист",
      "Клиент",
      "Нотариус",
      "Секретарь",
      "Помощник",
      "Переводчик"
    ]
  },
  {
    "id": "b16-sp-033",
    "game": "spy",
    "prompt": "Радиорубка ночной передачи о взрослых знакомствах",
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
    "editorialScore": 9.5,
    "roles": [
      "Ведущий",
      "Гость",
      "Звукарь",
      "Редактор",
      "Оператор связи",
      "Продюсер"
    ]
  },
  {
    "id": "b16-sp-034",
    "game": "spy",
    "prompt": "Съёмочная площадка пародийного детектива о свиданиях",
    "topics": [
      "adult",
      "adultRedFlags",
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
      "Режиссёр",
      "Актёр",
      "Оператор",
      "Гример",
      "Реквизитор",
      "Продюсер"
    ]
  },
  {
    "id": "b16-sp-035",
    "game": "spy",
    "prompt": "Мастерская шуточных свадебных тортов с дерзкими надписями",
    "topics": [
      "adult",
      "noBrakes",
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
      "Кондитер",
      "Дизайнер",
      "Заказчик",
      "Упаковщик",
      "Доставщик",
      "Администратор"
    ]
  },
  {
    "id": "b16-sp-036",
    "game": "spy",
    "prompt": "Клуб импровизации о взрослых отношениях",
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
      "Ведущий",
      "Актриса",
      "Сценарист",
      "Световик",
      "Зритель",
      "Тренер"
    ]
  },
  {
    "id": "b16-sp-038",
    "game": "spy",
    "prompt": "Пассажирский салон круиза для одиноких взрослых",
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
    "editorialScore": 9.5,
    "roles": [
      "Пассажир",
      "Капитан",
      "Стюард",
      "Организатор знакомства",
      "Фотограф",
      "Администратор"
    ]
  },
  {
    "id": "b16-im-001",
    "game": "imposter",
    "prompt": "Дворовые развлечения",
    "topics": [
      "childhood",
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
    "pair": [
      "Снежки",
      "Салки"
    ]
  },
  {
    "id": "b16-im-002",
    "game": "imposter",
    "prompt": "Офисный источник шума",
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
    "editorialScore": 9.3,
    "pair": [
      "Копир",
      "Ламинатор"
    ]
  },
  {
    "id": "b16-im-003",
    "game": "imposter",
    "prompt": "В багажнике",
    "topics": [
      "cars",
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
    "pair": [
      "Домкрат",
      "Баллонный ключ"
    ]
  },
  {
    "id": "b16-im-004",
    "game": "imposter",
    "prompt": "На паре",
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
    "pair": [
      "Конспект",
      "Шпаргалка"
    ]
  },
  {
    "id": "b16-im-005",
    "game": "imposter",
    "prompt": "Ёлочные световые эффекты",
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
    "pair": [
      "Бенгальский огонь",
      "Светящийся жезл"
    ]
  },
  {
    "id": "b16-im-006",
    "game": "imposter",
    "prompt": "Чек с сюрпризом",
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
    "pair": [
      "Купон",
      "Промокод"
    ]
  },
  {
    "id": "b16-im-007",
    "game": "imposter",
    "prompt": "Скрытый формат общения",
    "topics": [
      "chats",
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
    "pair": [
      "Черновик",
      "Архив"
    ]
  },
  {
    "id": "b16-im-008",
    "game": "imposter",
    "prompt": "Вечер дома с друзьями",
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
    "pair": [
      "Пазл",
      "Мозаика"
    ]
  },
  {
    "id": "b16-im-009",
    "game": "imposter",
    "prompt": "Перед камерой",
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
    "pair": [
      "Штатив",
      "Селфи-палка"
    ]
  },
  {
    "id": "b16-im-010",
    "game": "imposter",
    "prompt": "Кухонная утварь",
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
    "pair": [
      "Тёрка",
      "Овощечистка"
    ]
  },
  {
    "id": "b16-im-011",
    "game": "imposter",
    "prompt": "Память об ушедшей вещи",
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
    "pair": [
      "Мемориальная доска",
      "Памятник"
    ]
  },
  {
    "id": "b16-im-012",
    "game": "imposter",
    "prompt": "Предметы праздника",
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
    "pair": [
      "Конфетти",
      "Серпантин"
    ]
  },
  {
    "id": "b16-im-013",
    "game": "imposter",
    "prompt": "Острый ответ",
    "topics": [
      "roast",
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
    },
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
    "pair": [
      "Шпилька",
      "Подкол"
    ]
  },
  {
    "id": "b16-im-014",
    "game": "imposter",
    "prompt": "Свидание на природе",
    "topics": [
      "love",
      "greenFlags"
    ],
    "intensity": 2,
    "adult": false,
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
    "editorialScore": 8.6,
    "pair": [
      "Пикник",
      "Прогулка"
    ]
  },
  {
    "id": "b16-im-015",
    "game": "imposter",
    "prompt": "Кот получает должность",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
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
    "pair": [
      "Мэр",
      "Губернатор"
    ]
  },
  {
    "id": "b16-im-016",
    "game": "imposter",
    "prompt": "Символ признания",
    "topics": [
      "reputation",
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
    },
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
    "pair": [
      "Медаль",
      "Кубок"
    ]
  },
  {
    "id": "b16-im-017",
    "game": "imposter",
    "prompt": "Картинка из детства",
    "topics": [
      "family",
      "childhood"
    ],
    "intensity": 1,
    "adult": false,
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
    "editorialScore": 8.6,
    "pair": [
      "Мультик",
      "Диафильм"
    ]
  },
  {
    "id": "b16-im-019",
    "game": "imposter",
    "prompt": "Первый совместный вечер",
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
    "pair": [
      "Кино вдвоём",
      "Кафе вдвоём"
    ]
  },
  {
    "id": "b16-im-020",
    "game": "imposter",
    "prompt": "Разойтись без драмы",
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
    "pair": [
      "Прощальное письмо",
      "Прощальный разговор"
    ]
  },
  {
    "id": "b16-im-022",
    "game": "imposter",
    "prompt": "Романтика в чате",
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
    "pair": [
      "Стикер-сердечко",
      "Стикер с поцелуем"
    ]
  },
  {
    "id": "b16-im-023",
    "game": "imposter",
    "prompt": "Красные флаги общения",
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
    "pair": [
      "Допрос",
      "Проверка телефона"
    ]
  },
  {
    "id": "b16-im-024",
    "game": "imposter",
    "prompt": "Личный сюрприз",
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
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3,
    "pair": [
      "Шкатулка с секретом",
      "Конверт с запиской"
    ]
  },
  {
    "id": "b16-im-025",
    "game": "imposter",
    "prompt": "Секреты в вымышленном романе",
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
    "pair": [
      "Скрытая переписка",
      "Тайный звонок"
    ]
  },
  {
    "id": "b16-im-026",
    "game": "imposter",
    "prompt": "Коллекция сценических нарядов",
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
    "pair": [
      "Боа",
      "Вуалетка"
    ]
  },
  {
    "id": "b16-im-027",
    "game": "imposter",
    "prompt": "Внимание на свидании",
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
    "pair": [
      "Смущённая улыбка",
      "Долгий взгляд"
    ]
  },
  {
    "id": "b16-im-028",
    "game": "imposter",
    "prompt": "Провал хорошего вечера",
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
    "pair": [
      "Опоздание на свидание",
      "Забытое свидание"
    ]
  },
  {
    "id": "b16-im-029",
    "game": "imposter",
    "prompt": "Ночное заведение для взрослых",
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
    "pair": [
      "Лаунж-бар",
      "Ночной ресторан"
    ]
  },
  {
    "id": "b16-im-030",
    "game": "imposter",
    "prompt": "Ошибка отправителя",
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
    "pair": [
      "Удалённое сообщение",
      "Отредактированное сообщение"
    ]
  },
  {
    "id": "b16-im-031",
    "game": "imposter",
    "prompt": "Витрина деликатного гардероба",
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
    "pair": [
      "Комбинация",
      "Боди"
    ]
  },
  {
    "id": "b16-im-032",
    "game": "imposter",
    "prompt": "Неожиданная встреча после расставания",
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
    "pair": [
      "Бывший партнёр",
      "Бывшая симпатия"
    ]
  },
  {
    "id": "b16-im-033",
    "game": "imposter",
    "prompt": "Смелая реплика на сцене",
    "topics": [
      "adult",
      "dirtyHumor",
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
    "editorialScore": 9.5,
    "pair": [
      "Анекдот",
      "Монолог"
    ]
  },
  {
    "id": "b16-im-034",
    "game": "imposter",
    "prompt": "Сомнительная тактика знакомства",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "pair": [
      "Самореклама",
      "Хвастовство"
    ]
  },
  {
    "id": "b16-im-035",
    "game": "imposter",
    "prompt": "Внезапный подарок на романтическом вечере",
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
    "pair": [
      "Аромамасло",
      "Ароматическая соль"
    ]
  },
  {
    "id": "b16-im-036",
    "game": "imposter",
    "prompt": "Вечер двоих без экранов",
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
    "pair": [
      "Романтическая прогулка",
      "Романтический ужин"
    ]
  },
  {
    "id": "b16-im-038",
    "game": "imposter",
    "prompt": "Ухажёр после полуночи",
    "topics": [
      "adult",
      "midnight",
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
    "editorialScore": 9.5,
    "pair": [
      "Романтик",
      "Сердцеед"
    ]
  },
  {
    "id": "b16-id-001",
    "game": "identity",
    "prompt": "Смотритель зоопарка",
    "topics": [
      "family",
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
    "id": "b16-id-002",
    "game": "identity",
    "prompt": "Офисный наладчик",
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
    "id": "b16-id-003",
    "game": "identity",
    "prompt": "Парковочный инспектор",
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
    "id": "b16-id-004",
    "game": "identity",
    "prompt": "Перепутавший аудиторию студент",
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
    "id": "b16-id-006",
    "game": "identity",
    "prompt": "Продавец барахолки",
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
    "id": "b16-id-007",
    "game": "identity",
    "prompt": "Администратор мемного канала",
    "topics": [
      "chats",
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
    "editorialScore": 9.3
  },
  {
    "id": "b16-id-008",
    "game": "identity",
    "prompt": "Чемпион по поеданию пельменей",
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
    "id": "b16-id-009",
    "game": "identity",
    "prompt": "Распаковщик пустых коробок",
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
    "id": "b16-id-010",
    "game": "identity",
    "prompt": "Домовой в тапочках",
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
    "id": "b16-id-011",
    "game": "identity",
    "prompt": "Призрак недоставленной пиццы",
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
    "id": "b16-id-012",
    "game": "identity",
    "prompt": "Диджей на дискотеке",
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
    "id": "b16-id-013",
    "game": "identity",
    "prompt": "Автор ужасной рекламы",
    "topics": [
      "roast",
      "stupid"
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
    "id": "b16-id-014",
    "game": "identity",
    "prompt": "Мастер шоколадных сердец",
    "topics": [
      "love",
      "greenFlags"
    ],
    "intensity": 2,
    "adult": false,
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
    "id": "b16-id-015",
    "game": "identity",
    "prompt": "Капибара-мэр",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-id-016",
    "game": "identity",
    "prompt": "Репортёр городских странностей",
    "topics": [
      "reputation",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-id-017",
    "game": "identity",
    "prompt": "Астроном в планетарии",
    "topics": [
      "family",
      "childhood"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b16-id-019",
    "game": "identity",
    "prompt": "Официант на первом свидании",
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
    "id": "b16-id-020",
    "game": "identity",
    "prompt": "Оценщик подарков бывших",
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
    "id": "b16-id-021",
    "game": "identity",
    "prompt": "Манекен в стрингах",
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
    "id": "b16-id-022",
    "game": "identity",
    "prompt": "Модератор приложения знакомств",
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
    "id": "b16-id-023",
    "game": "identity",
    "prompt": "Певец ревнивого дуэта",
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
    "id": "b16-id-025",
    "game": "identity",
    "prompt": "Детектив в любовном романе",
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
    "id": "b16-id-026",
    "game": "identity",
    "prompt": "Художник дерзких вывесок",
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
    "id": "b16-id-027",
    "game": "identity",
    "prompt": "Влюблённый почтальон",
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
    "id": "b16-id-028",
    "game": "identity",
    "prompt": "Профессор плохих подкатов",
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
    "id": "b16-id-029",
    "game": "identity",
    "prompt": "Портье ночного отеля",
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
    "id": "b16-id-030",
    "game": "identity",
    "prompt": "Комментатор романтической драмы",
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
    "id": "b16-id-031",
    "game": "identity",
    "prompt": "Модельер винтажного белья",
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
    "id": "b16-id-032",
    "game": "identity",
    "prompt": "Суфлёр ромкома",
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
    "id": "b16-id-033",
    "game": "identity",
    "prompt": "Комик с дерзким монологом",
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
    "id": "b16-id-034",
    "game": "identity",
    "prompt": "Сердцеед с визитками",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b16-id-035",
    "game": "identity",
    "prompt": "Гравировщик пошлых сувениров",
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
    "id": "b16-id-036",
    "game": "identity",
    "prompt": "Холостяк-собаковод",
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
    "id": "b16-id-038",
    "game": "identity",
    "prompt": "Ведущий позднего ток-шоу",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b16-au-001",
    "game": "auction",
    "prompt": "Сколько придуманных прозвищ может получить плюшевый монстр за 20 секунд?",
    "topics": [
      "childhood",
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
    "id": "b16-au-002",
    "game": "auction",
    "prompt": "Назови максимальное число способов выдать стул за гениальный офисный стартап.",
    "topics": [
      "work",
      "roast"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-au-004",
    "game": "auction",
    "prompt": "За 20 секунд перечисли самые странные названия факультетов, которых не бывает.",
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
    "id": "b16-au-005",
    "game": "auction",
    "prompt": "Сколько вещей может случайно оказаться на ёлке вместо украшений?",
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
    "id": "b16-au-006",
    "game": "auction",
    "prompt": "Сколько бессмысленных подписок придумал бы продавец пустых коробок?",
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
    "id": "b16-au-007",
    "game": "auction",
    "prompt": "Назови как можно больше смешных названий чатов, в которых никто ничего не решает.",
    "topics": [
      "chats",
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
    "editorialScore": 9.3
  },
  {
    "id": "b16-au-008",
    "game": "auction",
    "prompt": "Сколько шуточных должностей можно придумать для команды, идущей за пиццей?",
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
    "id": "b16-au-009",
    "game": "auction",
    "prompt": "За 20 секунд назови предметы, из которых получатся нелепые, но узнаваемые аватарки.",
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
    "id": "b16-au-010",
    "game": "auction",
    "prompt": "Сколько подарков можно создать из вещей, которые лежат на даче без дела?",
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
    "id": "b16-au-011",
    "game": "auction",
    "prompt": "Сколько смешных прощальных слоганов можно придумать для батарейки, которая села в самый нужный момент?",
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
    "id": "b16-au-012",
    "game": "auction",
    "prompt": "Перечисли рекорды, которые мог бы установить один очень ленивый конферансье.",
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
    "id": "b16-au-013",
    "game": "auction",
    "prompt": "Сколько причин придумать вымышленному ведущему, чтобы оправдать кривую вывеску своего шоу?",
    "topics": [
      "roast",
      "stupid"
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
    "id": "b16-au-015",
    "game": "auction",
    "prompt": "За 20 секунд назови как можно больше городских должностей для говорящей капибары.",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-au-016",
    "game": "auction",
    "prompt": "Сколько вариантов шуточных наград можно вручить человеку за умение отдыхать?",
    "topics": [
      "reputation",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-au-019",
    "game": "auction",
    "prompt": "Сколько максимально неуместных для свидания, но обычных деловых фраз сможешь перечислить?",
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
    "id": "b16-au-020",
    "game": "auction",
    "prompt": "Назови предметы, которые бывшие из ромкома могли бы поделить на абсурдном аукционе.",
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
    "id": "b16-au-021",
    "game": "auction",
    "prompt": "Сколько названий элитного отряда можно придумать для команды трусов с глазами в мультфильме?",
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
    "id": "b16-au-022",
    "game": "auction",
    "prompt": "Назови максимальное число смешных нейтральных ответов на неуклюжий флирт вымышленного робота.",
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
    "id": "b16-au-023",
    "game": "auction",
    "prompt": "Перечисли бытовые предметы, к которым герой романтической комедии ревнует совершенно напрасно.",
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
    "id": "b16-au-024",
    "game": "auction",
    "prompt": "Сколько обычных бытовых вещей можно представить в рекламе как «секрет романтического успеха»?",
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
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-au-025",
    "game": "auction",
    "prompt": "Назови сколько угодно нелепых сюжетных улик, которые разоблачат вымышленного неверного персонажа.",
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
    "id": "b16-au-026",
    "game": "auction",
    "prompt": "Сколько пафосных, но приличных названий можно придумать для ночного конкурса дерзких каламбуров?",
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
    "id": "b16-au-027",
    "game": "auction",
    "prompt": "Перечисли комплименты, которые звучали бы смешно в инструкции по сборке шкафа.",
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
    "id": "b16-au-028",
    "game": "auction",
    "prompt": "Назови сколько угодно нелепых причин, почему герой первого свидания вдруг заговорил шёпотом.",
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
    "id": "b16-au-029",
    "game": "auction",
    "prompt": "Перечисли возможные должности сотрудников воображаемого ночного отеля, где все гости — вампиры в пижамах.",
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
    "id": "b16-au-030",
    "game": "auction",
    "prompt": "Сколько забавных названий дать кнопке, после которой вымышленное любовное признание автоматически переписывается?",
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
    "id": "b16-au-031",
    "game": "auction",
    "prompt": "Назови максимум выдуманных технических свойств, которые сделают рекламу корсета похожей на инструкцию к скафандру.",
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
    "id": "b16-au-033",
    "game": "auction",
    "prompt": "Сколько смешных приличных названий можно придумать для недвусмысленно взрослого театрального фестиваля?",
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
    "id": "b16-au-034",
    "game": "auction",
    "prompt": "Перечисли, какие признаки самовлюблённого героя можно превратить в шуточные пункты его резюме.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b16-au-035",
    "game": "auction",
    "prompt": "Сколько названий придумаешь воображаемому вечернему шоу, где самые дерзкие шутки произносит робот?",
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
    "id": "b16-au-036",
    "game": "auction",
    "prompt": "Сколько офисных вещей можно превратить в реквизит для пародии на неудачное свидание?",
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
    "id": "b16-au-038",
    "game": "auction",
    "prompt": "Назови максимум смешных названий этажей воображаемого отеля для взрослой вечеринки.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b16-co-001",
    "game": "court",
    "prompt": "Подсудимый плюшевый лис обвиняется в незаконном присвоении половины песочницы под личный замок.",
    "topics": [
      "childhood",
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
    "id": "b16-co-002",
    "game": "court",
    "prompt": "Подсудимый служебный блокнот обвиняется в том, что все заметки заканчиваются словом «обсудить».",
    "topics": [
      "work",
      "roast"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-co-003",
    "game": "court",
    "prompt": "Подсудимый автомобильный коврик обвиняется в выращивании собственного сада из уличной грязи.",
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
    "id": "b16-co-005",
    "game": "court",
    "prompt": "Подсудимый снеговик обвиняется в получении мандарина за голосование за ранний снегопад.",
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
    "id": "b16-co-006",
    "game": "court",
    "prompt": "Подсудимый ценник обвиняется в том, что записал собственную скидку в список личных достижений.",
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
    "id": "b16-co-007",
    "game": "court",
    "prompt": "Подсудимый стикер обвиняется в том, что подменил три важных ответа поднятым большим пальцем.",
    "topics": [
      "chats",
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
    "editorialScore": 9.3
  },
  {
    "id": "b16-co-008",
    "game": "court",
    "prompt": "Подсудимый водонагреватель обвиняется в создании пробки из друзей у единственного крана.",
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
    "id": "b16-co-009",
    "game": "court",
    "prompt": "Подсудимый фильтр камеры обвиняется в создании трёх новых подбородков на одном лице.",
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
    "id": "b16-co-010",
    "game": "court",
    "prompt": "Подсудимый пакет пакетов обвиняется в захвате всего шкафа на правах старшего пакета.",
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
    "id": "b16-co-011",
    "game": "court",
    "prompt": "Подсудимый ночник обвиняется в срыве плана лечь рано, потому что слишком красиво выглядит в темноте.",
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
    "id": "b16-co-012",
    "game": "court",
    "prompt": "Подсудимый диджей-чайник обвиняется в свисте поверх каждого торжественного тоста.",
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
    "id": "b16-co-013",
    "game": "court",
    "prompt": "Подсудимый рекламист из вымышленного города обвиняется в продаже зонта как ручного кондиционера.",
    "topics": [
      "roast",
      "stupid"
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
    "id": "b16-co-014",
    "game": "court",
    "prompt": "Подсудимый цветочный горшок обвиняется в присвоении всех комплиментов, предназначенных хозяевам.",
    "topics": [
      "love",
      "greenFlags"
    ],
    "intensity": 2,
    "adult": false,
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
    "id": "b16-co-015",
    "game": "court",
    "prompt": "Подсудимый бегемот-архитектор обвиняется в проектировании дверей для бегемотов вместо людей.",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-co-016",
    "game": "court",
    "prompt": "Подсудимый диплом обвиняется в требовании отдельного рабочего места на столе.",
    "topics": [
      "reputation",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-co-017",
    "game": "court",
    "prompt": "Подсудимый картонный корабль обвиняется в объявлении кухни международными водами.",
    "topics": [
      "family",
      "childhood"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b16-co-019",
    "game": "court",
    "prompt": "Подсудимый герой ромкома обвиняется в отправке анкеты первого свидания в отдел кадров.",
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
    "id": "b16-co-020",
    "game": "court",
    "prompt": "Подсудимый кофейный стакан из любовной комедии обвиняется в несанкционированном напоминании о бывшем.",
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
    "id": "b16-co-021",
    "game": "court",
    "prompt": "Подсудимый выставочный манекен обвиняется в выдаче вызывающего нижнего белья за офисный дресс-код.",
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
    "id": "b16-co-022",
    "game": "court",
    "prompt": "Подсудимый эмодзи из вымышленного диалога обвиняется в отправке поцелуя вместо отчёта о расходах.",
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
    "id": "b16-co-023",
    "game": "court",
    "prompt": "Подсудимый герой вымышленного детектива обвиняется в попытке выяснить, почему симпатия завела второй ежедневник.",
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
    "id": "b16-co-025",
    "game": "court",
    "prompt": "Подсудимый принтер в сатирической мелодраме обвиняется в распечатывании двух одинаковых любовных писем по одному заказу.",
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
    "id": "b16-co-026",
    "game": "court",
    "prompt": "Подсудимый халат из пародийного отеля обвиняется в объявлении себя светским костюмом.",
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
    "id": "b16-co-027",
    "game": "court",
    "prompt": "Подсудимый герой ромкома обвиняется в присвоении авторских прав на обычное слово «скучал».",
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
    "id": "b16-co-028",
    "game": "court",
    "prompt": "Подсудимый ухажёр из вымышленного шоу обвиняется в том, что превращает каждый комплимент в обсуждение цены доставки.",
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
    "id": "b16-co-029",
    "game": "court",
    "prompt": "Подсудимый ночной портье из пародии обвиняется в выдаче ключа от люкса вместе с тихим часом.",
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
    "id": "b16-co-030",
    "game": "court",
    "prompt": "Подсудимый корректор в романтической драме обвиняется в замене всех признаний в любви на фразу «давайте уточним».",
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
    "id": "b16-co-032",
    "game": "court",
    "prompt": "Подсудимый керамический кот обвиняется в передаче обоим бывшим персонажам прав на один и тот же подоконник.",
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
    "id": "b16-co-033",
    "game": "court",
    "prompt": "Подсудимый стендапер из ночного клуба обвиняется в замене обещанного дерзкого монолога лекцией по уходу за комнатными растениями.",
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
    "id": "b16-co-034",
    "game": "court",
    "prompt": "Подсудимый вымышленный герой обвиняется в проведении собственной пресс-конференции вместо свидания.",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b16-co-035",
    "game": "court",
    "prompt": "Подсудимый упаковщик магазина 18+ обвиняется в использовании огромного прозрачного банта вместо непрозрачного пакета.",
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
    "id": "b16-co-036",
    "game": "court",
    "prompt": "Подсудимый шеф из романтической комедии обвиняется в добавлении в меню оценки каждого свидания по шкале хруста.",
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
    "id": "b16-co-038",
    "game": "court",
    "prompt": "Подсудимый бархатный занавес ночного театра обвиняется в сокрытии от зрителей финальной реплики великого ухажёра.",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b16-st-001",
    "game": "story",
    "prompt": "Старый плюшевый бегемот оказался директором школьной столовой. Как он изменил меню?",
    "topics": [
      "childhood",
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
    "id": "b16-st-002",
    "game": "story",
    "prompt": "В офисе заказали новую охранную систему, которая принимает за пропуск комплимент. Что происходит утром?",
    "topics": [
      "work",
      "roast"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-st-003",
    "game": "story",
    "prompt": "Машина отказывается ехать, пока водитель не оценит его маршрут пятью звёздами. Что происходит дальше?",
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
    "id": "b16-st-004",
    "game": "story",
    "prompt": "На экзамене каждому достался вопрос из будущего, которое ещё не наступило. Что придумал лучший студент?",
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
    "id": "b16-st-005",
    "game": "story",
    "prompt": "Гирлянда получила право объявлять, когда наступает праздник. Как она злоупотребила полномочиями?",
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
    "id": "b16-st-006",
    "game": "story",
    "prompt": "Очередной бизнесмен решил сдавать в аренду места на подоконнике. Кто оказался его первым клиентом?",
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
    "id": "b16-st-007",
    "game": "story",
    "prompt": "У группового чата внезапно появился собственный губернатор. Какое первое сообщение он отправил?",
    "topics": [
      "chats",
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
    "editorialScore": 9.3
  },
  {
    "id": "b16-st-008",
    "game": "story",
    "prompt": "Компания случайно купила билет на конкурс коллективного зевка. Кто выиграл и благодаря чему?",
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
    "id": "b16-st-009",
    "game": "story",
    "prompt": "Блогер записал видео, которое превратилось в голос самого холодильника. Что сказал холодильник?",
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
    "id": "b16-st-010",
    "game": "story",
    "prompt": "У дачного сарая неожиданно завёлся пресс-секретарь. Как он объяснил появление двадцати одинаковых лопат?",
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
    "id": "b16-st-011",
    "game": "story",
    "prompt": "В городе начали торжественно провожать на пенсию бытовые вещи. Кто произнёс самый странный напутственный тост?",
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
    "id": "b16-st-012",
    "game": "story",
    "prompt": "На вечеринку пришёл человек с важнейшей миссией: выбрать один единственный правильный стул. Кто ему помешал?",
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
    "id": "b16-st-013",
    "game": "story",
    "prompt": "В городе открылся сервис аренды громких мнений. Кто первым вернул товар с жалобой и почему?",
    "topics": [
      "roast",
      "stupid"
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
    "id": "b16-st-015",
    "game": "story",
    "prompt": "Кит подал заявку в службу такси, а диспетчер назначил ему поездку по кольцевой дороге. Как он выкрутился?",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-st-016",
    "game": "story",
    "prompt": "Объявили награду за самое нелепое достижение года. Какой номинант разволновал жюри?",
    "topics": [
      "reputation",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-st-017",
    "game": "story",
    "prompt": "Домик из одеяла получил официальный почтовый адрес. Кто принёс туда первое письмо?",
    "topics": [
      "family",
      "childhood"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b16-st-019",
    "game": "story",
    "prompt": "Герой ромкома пригласил симпатию на аукцион воображаемого антиквариата, где продаётся один загадочный предмет. Кто первым предложил цену?",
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
    "id": "b16-st-020",
    "game": "story",
    "prompt": "Двое бывших из мелодрамы случайно отправили друг другу один и тот же открытный набор. Кто добавил туда неожиданный сувенир?",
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
    "id": "b16-st-023",
    "game": "story",
    "prompt": "Герой мелодрамы решил ревновать бывшую к её новому хобби и сам записался на занятие. Какое открытие сделал?",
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
    "id": "b16-st-025",
    "game": "story",
    "prompt": "Неверный персонаж ромкома случайно отправил оправдания своему выдуманному адвокату по любви. Какой совет тот дал?",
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
    "id": "b16-st-026",
    "game": "story",
    "prompt": "Взрослый комик купил очень изысканные семейники для вручения на церемонии «Лучший отпуск на диване». Кто неожиданно забрал трофей?",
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
    "id": "b16-st-027",
    "game": "story",
    "prompt": "Влюблённый герой решил признаться в симпатии через выставочный аудиогид. Какую фразу он забыл вырезать?",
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
    "id": "b16-st-028",
    "game": "story",
    "prompt": "Персонаж на свидании попытался шутить голосом лифта. Какую фразу он произнёс на выходе?",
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
    "id": "b16-st-031",
    "game": "story",
    "prompt": "Костюмер взрослого комедийного шоу забыл снять огромную бирку со сценического корсета. Что было на ней написано?",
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
    "id": "b16-st-034",
    "game": "story",
    "prompt": "Самоуверенный ухажёр привёл вместо комплимента целый словарь социальных навыков. Как второй герой выбрал нужную страницу?",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b16-st-035",
    "game": "story",
    "prompt": "На вымышленной вечеринке взрослые перепутали бумажные ярлыки на личных подарках. Как ведущий предложил смешно решить проблему?",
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
    "id": "b16-st-038",
    "game": "story",
    "prompt": "Всем участникам вымышленного ночного фестиваля выдали смешные халаты с титулами. Какой титул неожиданно вызвал больше всего споров?",
    "topics": [
      "adult",
      "midnight",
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
    "id": "b16-ca-001",
    "game": "caption",
    "prompt": "Воображаемый кадр: плюшевая акула сидит в кукольном автобусе, держа собственный проездной.",
    "topics": [
      "childhood",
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
    "id": "b16-ca-002",
    "game": "caption",
    "prompt": "Воображаемый кадр: офисная охранная система выдала сотруднику медаль за самый дружелюбный пароль.",
    "topics": [
      "work",
      "roast"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-ca-003",
    "game": "caption",
    "prompt": "Воображаемый кадр: автомобильный навигатор прислал водителю открытку «Скучал на съезде».",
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
    "id": "b16-ca-004",
    "game": "caption",
    "prompt": "Воображаемый кадр: на кафедре математики торжественно награждают калькулятор за умение считать.",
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
    "id": "b16-ca-005",
    "game": "caption",
    "prompt": "Воображаемый кадр: ёлка у входа показывает бумажный документ «разрешение на праздник».",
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
    "id": "b16-ca-006",
    "game": "caption",
    "prompt": "Воображаемый кадр: продавец выставил воздух в яркой коробке, рядом ценник «последний экземпляр».",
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
    "id": "b16-ca-007",
    "game": "caption",
    "prompt": "Воображаемый кадр: на экране чата большая стрелка указывает на кнопку «решение принято, что делать неизвестно».",
    "topics": [
      "chats",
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
    "editorialScore": 9.3
  },
  {
    "id": "b16-ca-008",
    "game": "caption",
    "prompt": "Воображаемый кадр: друзья торжественно вручают грамоту единственному человеку, который не забыл зарядку.",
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
    "id": "b16-ca-009",
    "game": "caption",
    "prompt": "Воображаемый кадр: блогер рассказывает о путешествии, а позади него видно ценник с выставочного баннера.",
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
    "id": "b16-ca-010",
    "game": "caption",
    "prompt": "Воображаемый кадр: на холодильнике висит семейная карта местонахождения крышек от банок.",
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
    "id": "b16-ca-011",
    "game": "caption",
    "prompt": "Воображаемый кадр: у старого проводного телефона стоит игрушечный микрофон и табличка «Последнее интервью».",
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
    "id": "b16-ca-012",
    "game": "caption",
    "prompt": "Воображаемый кадр: на дискотеке бумажный журавлик пользуется собственным пропуском за кулисы.",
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
    "id": "b16-ca-013",
    "game": "caption",
    "prompt": "Воображаемый кадр: в витрине стоит ложка под охраной двух фигурок в костюмах агентов.",
    "topics": [
      "roast",
      "stupid"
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
    "id": "b16-ca-015",
    "game": "caption",
    "prompt": "Воображаемый кадр: кот в крошечном кресле для директора подписывает документ «Лежать».",
    "topics": [
      "absurd",
      "nonsense"
    ],
    "intensity": 2,
    "adult": false,
    "quality": {
      "interest": 5,
      "originality": 5,
      "emotionalReaction": 4,
      "relevance": 5,
      "naturalness": 5
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-ca-016",
    "game": "caption",
    "prompt": "Воображаемый кадр: менеджер музея поднимает над головой золотой степлер.",
    "topics": [
      "reputation",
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
    },
    "editorial": {
      "emotional": 4,
      "category": 5,
      "originality": 5,
      "relevance": 5,
      "natural": 5,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-ca-017",
    "game": "caption",
    "prompt": "Воображаемый кадр: ребёнок проводит экскурсию по домику из подушек с фонариком.",
    "topics": [
      "family",
      "childhood"
    ],
    "intensity": 1,
    "adult": false,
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
    "id": "b16-ca-019",
    "game": "caption",
    "prompt": "Воображаемый кадр: перед героями первого свидания стоит модель железной дороги с надписью «Следующая остановка».",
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
    "id": "b16-ca-020",
    "game": "caption",
    "prompt": "Воображаемый кадр: два бывших персонажа торжественно разрезают гарантийный талон от чайника пополам.",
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
    "id": "b16-ca-021",
    "game": "caption",
    "prompt": "Воображаемый кадр: на сцене модного шоу для взрослых под прожектором лежит один огромный кружевной галстук.",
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
    "id": "b16-ca-022",
    "game": "caption",
    "prompt": "Воображаемый кадр: на телефоне вымышленного героя открыто признание в любви с прикреплённой аналитической диаграммой.",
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
    "id": "b16-ca-023",
    "game": "caption",
    "prompt": "Воображаемый кадр: герой мелодрамы допрашивает невиновный диванный плед, сидя над крошечным глобусом.",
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
    "id": "b16-ca-024",
    "game": "caption",
    "prompt": "Воображаемый кадр: человек с огромной коробкой заходит в ресторан, а из коробки торчит маленькая табличка «Это не предложение руки».",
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
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 9.3
  },
  {
    "id": "b16-ca-025",
    "game": "caption",
    "prompt": "Воображаемый кадр: персонаж мелодрамы держит два одинаковых продолговатых пакета и на каждом три разных имени.",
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
    "id": "b16-ca-026",
    "game": "caption",
    "prompt": "Воображаемый кадр: на стенде «Инновации» торжественно представлен ночной халат с тремя карманами для шоколада.",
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
    "id": "b16-ca-027",
    "game": "caption",
    "prompt": "Воображаемый кадр: влюблённый рыцарь протягивает персонажу визитку с перечнем своих рыцарских навыков.",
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
    "id": "b16-ca-028",
    "game": "caption",
    "prompt": "Воображаемый кадр: на вымышленном свидании один герой показывает график личного роста, второй спрятался за меню.",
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
    "id": "b16-ca-029",
    "game": "caption",
    "prompt": "Воображаемый кадр: в ночном кинотеатре для взрослых на пустом кресле лежит церемониальная маска с изображением зевающего льва.",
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
    "id": "b16-ca-032",
    "game": "caption",
    "prompt": "Воображаемый кадр: на выставке бывших вещей плакат «Отдельный подоконник в добрые руки» стоит рядом с вазой.",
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
    "id": "b16-ca-033",
    "game": "caption",
    "prompt": "Воображаемый кадр: на сцене ночного клуба открыт маленький бархатный чемодан с золотой надписью «Шутки по паспорту».",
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
    "id": "b16-ca-034",
    "game": "caption",
    "prompt": "Воображаемый кадр: знакомящийся герой с компасом ищет крохотный остров с названием «Хорошие манеры».",
    "topics": [
      "adult",
      "adultRedFlags",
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
    "id": "b16-ca-035",
    "game": "caption",
    "prompt": "Воображаемый кадр: в вымышленном магазине взрослых сувениров кассир держит огромный табличный калькулятор «Скидка за чувство юмора».",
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
    "id": "b16-ca-036",
    "game": "caption",
    "prompt": "Воображаемый кадр: герой ромкома подарил понравившемуся человеку плюшевую реплику опросника «Как прошла встреча?».",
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
    "id": "b16-ca-038",
    "game": "caption",
    "prompt": "Воображаемый кадр: в зале взрослого вечернего шоу на пустом сценическом стуле лежит великая корона растерянного романтика.",
    "topics": [
      "adult",
      "midnight",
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
  }
];
export const LOCAL_TOPIC_V20:readonly TopicCard[]=[...LOCAL_TOPIC_V16,...additions];
