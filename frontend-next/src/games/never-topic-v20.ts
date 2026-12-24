import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
import {NEVER_TOPIC_V15} from "./never-topic-v15.ts";
// V20 append-only: accepted batch15–16, frozen old IDs and payloads untouched.
const additions:readonly (TopicCard & {editorial:import("./topics-v15/party-topic-editorial.ts").EditorialRatings;editorialScore:number})[]=[
  {
    "id": "b15-ne-001",
    "game": "never",
    "prompt": "Я никогда не ставил курсор над нужной кнопкой и ждал, пока кто-нибудь скажет, что нажимать.",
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
    "id": "b15-ne-002",
    "game": "never",
    "prompt": "Я никогда не считал доставку бесплатной победой, купив ненужное на тысячу дороже.",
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
    "id": "b15-ne-003",
    "game": "never",
    "prompt": "Я никогда не закрывал приложение, чтобы через секунду открыть его снова.",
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
    "id": "b15-ne-004",
    "game": "never",
    "prompt": "Я никогда не давал школьной ручке собственное имя, чтобы она не потерялась.",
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
    "id": "b15-ne-005",
    "game": "never",
    "prompt": "Я никогда не кивал на занятии, пока пытался понять, на какой мы вообще странице.",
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
    "id": "b15-ne-006",
    "game": "never",
    "prompt": "Я никогда не включал дворники вместо указателя поворота и не делал вид, что так надо.",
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
    "id": "b15-ne-007",
    "game": "never",
    "prompt": "Я никогда не прощался с любимым старым гаджетом, будто устраивал ему государственные похороны.",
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
    "id": "b15-ne-008",
    "game": "never",
    "prompt": "Я никогда не пытался выйти с вечеринки незаметно, но попадал в самый центр общего фото.",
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
    "id": "b15-ne-009",
    "game": "never",
    "prompt": "Я никогда не оставлял последний кусок еды в холодильнике, чтобы совесть не считала это съеденным целиком.",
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
    "id": "b15-ne-010",
    "game": "never",
    "prompt": "Я никогда не боролся с пакетом пакетов, пытаясь достать один нормальный.",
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
    "id": "b15-ne-011",
    "game": "never",
    "prompt": "Я никогда не начинал голосовой разговор, а потом обнаруживал, что микрофон был выключен.",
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
    "id": "b15-ne-012",
    "game": "never",
    "prompt": "Я никогда не извинялся перед предметом мебели после того, как сам в него врезался.",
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
    "id": "b15-ne-013",
    "game": "never",
    "prompt": "Я никогда не узнавал друга по смеху раньше, чем замечал его лицо.",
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
    "editorialScore": 9.3
  },
  {
    "id": "b15-ne-014",
    "game": "never",
    "prompt": "Я никогда не принимал праздничную мишуру за кота в полумраке.",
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
    "id": "b15-ne-015",
    "game": "never",
    "prompt": "Я никогда не тренировался сказать «привет», хотя до встречи оставалось десять минут.",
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
    "id": "b15-ne-016",
    "game": "never",
    "prompt": "Я никогда не менял мнение только после того, как сам услышал свой аргумент вслух.",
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
      "category": 4,
      "originality": 5,
      "relevance": 5,
      "natural": 4,
      "clarity": 4,
      "replay": 5
    },
    "editorialScore": 8.7
  },
  {
    "id": "b15-ne-017",
    "game": "never",
    "prompt": "Я никогда не искал выключатель у лампы, которая не была подключена к розетке.",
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
    "id": "b15-ne-019",
    "game": "never",
    "prompt": "Я никогда не выбирал самый безопасный заказ на свидании исключительно из страха облиться.",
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
    "id": "b15-ne-020",
    "game": "never",
    "prompt": "Я никогда не репетировал случайную встречу с бывшим, как будто готовился к премьере фильма.",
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
    "id": "b15-ne-021",
    "game": "never",
    "prompt": "Я никогда не терял серьёзное лицо из-за случайного двусмысленного слова на свидании.",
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
    "id": "b15-ne-022",
    "game": "never",
    "prompt": "Я никогда не продолжал флирт по ошибке вежливой рабочей фразой вроде «принял в работу».",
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
    "id": "b15-ne-023",
    "game": "never",
    "prompt": "Я никогда не ловил себя на ревности к слишком обаятельному персонажу сериала.",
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
    "id": "b15-ne-024",
    "game": "never",
    "prompt": "Я никогда не выбирал самое непрозрачное место на полке для хранения личной покупки.",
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
    "id": "b15-ne-026",
    "game": "never",
    "prompt": "Я никогда не признавался позже, что неловкий взрослый подарок на самом деле показался мне смешным.",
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
    "id": "b15-ne-027",
    "game": "never",
    "prompt": "Я никогда не пытался выглядеть умнее перед симпатией, а потом вспоминал, что сказал полную чушь.",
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
    "id": "b15-ne-028",
    "game": "never",
    "prompt": "Я никогда не мысленно вычёркивал человека из списка потенциальных свиданий за одну странную фразу.",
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
    "id": "b15-ne-029",
    "game": "never",
    "prompt": "Я никогда не слышал невольно странную фразу из соседнего разговора в ночном заведении.",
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
    "id": "b15-ne-030",
    "game": "never",
    "prompt": "Я никогда не пересматривал отправленное признание так много раз, будто искал в нём пасхалки.",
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
    "id": "b15-ne-031",
    "game": "never",
    "prompt": "Я никогда не спорил с собой, стоило ли сразу говорить о странной личной привычке на новом свидании.",
    "topics": [
      "adult",
      "intimateSecrets",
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
    "id": "b15-ne-032",
    "game": "never",
    "prompt": "Я никогда не спорил с собой, выбросить ли бесполезный подарок бывшего или оставить как хороший предмет.",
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
    "id": "b15-ne-033",
    "game": "never",
    "prompt": "Я никогда не задавал невинный вопрос и только после паузы понимал, как двусмысленно он прозвучал.",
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
    "id": "b15-ne-034",
    "game": "never",
    "prompt": "Я никогда не терял интерес к человеку, увидев его несерьёзное отношение к обслуживающему персоналу.",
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
    "id": "b15-ne-035",
    "game": "never",
    "prompt": "Я никогда не прятал романтический подарок в упаковке из совершенно другого магазина.",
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
    "id": "b15-ne-036",
    "game": "never",
    "prompt": "Я никогда не говорил «приятно познакомиться» человеку, с которым уже давно знаком.",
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
    "id": "b15-ne-037",
    "game": "never",
    "prompt": "Я никогда не хотел поставить знакомому сердечко, но выбирал неприметную реакцию.",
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
    "id": "b15-ne-038",
    "game": "never",
    "prompt": "Я никогда не пытался придумать приличное название взрослой шутке прямо посреди смеха.",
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
    "id": "b15-ne-040",
    "game": "never",
    "prompt": "Я никогда не репетировал перед зеркалом, как спокойно сказать человеку «давай не спешить».",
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
  }
];
export const NEVER_TOPIC_V20:readonly TopicCard[]=[...NEVER_TOPIC_V15,...additions];
