import type {Clue} from "./svoyak.ts";
import type {Context24} from "./local-editorial-24.ts";
export const reservedQualityThemes31=[
  "Свидание: социальная смерть",
  "Флирт, кринж и переписки",
  "Чемодан бывшего",
  "Слова с грязным подтекстом",
  "Чёрный юмор без жертв",
  "Горячие слова: не гугли при маме",
  "Барные тайны",
  "Брачное агентство для провалов",
  "Бывший с API",
  "Кринж в гостинице",
  "На дейте: два смысла",
  "Срамные созвучия",
  "Свиданка в трёх действиях",
  "Вывески из параллельной России",
  "Курьер из анекдота",
  "Чат, в котором никто не врёт",
  "Шерлок после третьей шаурмы",
  "Скриншот алиби",
  "Клуб строгого охранника",
  "Пульт от реальности",
  "Подъездный стендап",
  "Немой рилс",
  "Кулинарный дурдом",
  "Почему так, блин",
  "Кто спалил чат",
  "Деньги не рисуются",
  "Рандом так рандом",
  "Двусмысленный русский",
  "Ночь, счёт, неизвестный",
  "2026: лента опять сломалась",
  "Кто отдал интернет котам",
  "Голос из рекомендации",
  "Нейрорунет: паспорт чудика",
  "Смена на диван",
  "Мем был, а такого кадра нет"
];
export const revisedQuality31:Record<string,{tier:number;q:Clue & {correct:number;aliases?:string[];typed?:boolean}}[]>={
  "Новости, которые звучат как пиздёж": [
    {
      "tier": 1,
      "q": {
        "prompt": "В США в 2026-м толпа из 804 человек собралась в костюмах. Кого они изображали?",
        "choices": [
          "Миньонов",
          "Капибар",
          "Бобров",
          "Динозавров"
        ],
        "correct": 3,
        "explanation": "В Вернале установили рекорд массового сбора людей в костюмах динозавров.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/10/roar-some-804-people-in-dinosaur-costumes-smash-record-and-reduce-a-town-to-tears",
        "source": "https://www.guinnessworldrecords.com/news/2026/10/roar-some-804-people-in-dinosaur-costumes-smash-record-and-reduce-a-town-to-tears",
        "answer": 3
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В октябре 2026-го Buldak устроил рекорд TikTok. Что делали все участники?",
        "choices": [
          "Крутили обруч",
          "Пили молоко",
          "Ели лапшу",
          "Пели гимн"
        ],
        "correct": 2,
        "explanation": "Рекорд измерял число роликов с поеданием лапши за час.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/commercial/2026/10/buldak-breaks-record-after-hundreds-of-spicy-ramen-lovers-post-videos-eating-dish",
        "source": "https://www.guinnessworldrecords.com/news/commercial/2026/10/buldak-breaks-record-after-hundreds-of-spicy-ramen-lovers-post-videos-eating-dish",
        "answer": 2
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Андре Ортольф в июне 2026-го уложился в 18,62 секунды. Что он делал?",
        "choices": [
          "Надувал матрас",
          "Одевался клоуном",
          "Чистил обувь",
          "Собирал палатку"
        ],
        "correct": 1,
        "explanation": "Guinness фиксирует скоростное переодевание в костюм клоуна.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/446539-fastest-time-to-dress-in-a-clown-costume",
        "source": "https://www.guinnessworldrecords.com/world-records/446539-fastest-time-to-dress-in-a-clown-costume",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Guinness в июле 2026-го сообщил: парень лопнул 60 шаров за полминуты. Чем?",
        "choices": [
          "Вантузом",
          "Шваброй",
          "Половником",
          "Утюгом"
        ],
        "correct": 0,
        "explanation": "Ортольф побил рекорд лопания шаров вантузом.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/7/serial-record-breaker-more-than-doubles-fun-title-by-popping-balloons-with-a-plunger",
        "source": "https://www.guinnessworldrecords.com/news/2026/7/serial-record-breaker-more-than-doubles-fun-title-by-popping-balloons-with-a-plunger",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой съедобный объект из 22 вагонов попал в итоги Guinness 2026?",
        "choices": [
          "Поезд из пиццы",
          "Паровоз из сыра",
          "Состав из пряников",
          "Шоколадный поезд"
        ],
        "correct": 3,
        "explanation": "Это длиннейшая шоколадная скульптура; каждый вагон весил 160 кг.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/12/best-world-records-of-2026-from-huge-chocolate-sculpture-to-woman-with-the-longest-hair",
        "source": "https://www.guinnessworldrecords.com/news/2026/12/best-world-records-of-2026-from-huge-chocolate-sculpture-to-woman-with-the-longest-hair",
        "answer": 3
      }
    }
  ],
  "Доказательства против ночного алиби": [
    {
      "tier": 1,
      "q": {
        "prompt": "Ты на фото держишь левую руку друга. На зеркальном снимке это какая рука друга?",
        "choices": [
          "Та же левая",
          "Правая",
          "Обе",
          "Ни одна"
        ],
        "correct": 0,
        "explanation": "Отражение меняет видимое направление, не физическую руку.",
        "typed": false,
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Ты в очереди третьим. Первый ушёл, второй пропустил перед тобой ещё двоих. Каким ты стал?",
        "choices": [
          "Четвёртым",
          "Первым",
          "Вторым",
          "Третьим"
        ],
        "correct": 0,
        "explanation": "После ухода первого ты второй, ещё двое проходят впереди — четвёртый.",
        "typed": false,
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В трёх ящиках деньги, ключи и носки. Надписи на всех неверны. «Деньги» содержит ключи. Где деньги?",
        "choices": [
          "В ящике «ключи»",
          "В ящике «носки»",
          "В ящике «деньги»",
          "У ведущего"
        ],
        "correct": 1,
        "explanation": "В «носках» не носки и не ключи, значит деньги.",
        "typed": false,
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Трое подозреваемых. Аня: «Дима виноват». Дима: «Коля виноват». Коля: «Я не виноват». Ровно одна фраза истинна. Кто виноват?",
        "choices": [
          "Аня или Коля",
          "Только Дима",
          "Только Коля",
          "Только Аня"
        ],
        "correct": 0,
        "explanation": "При Ане истинна только третья; при Коле только вторая; при Диме истинны первая и третья.",
        "typed": false,
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Четыре человека должны пройти мост за 1, 2, 7 и 10 минут. Фонарь один, мост держит двоих, скорость медленного. Какой минимум?",
        "choices": [
          "19 минут",
          "17 минут",
          "20 минут",
          "16 минут"
        ],
        "correct": 1,
        "explanation": "1+2 идут (2), 1 назад (1), 7+10 идут (10), 2 назад (2), 1+2 идут (2).",
        "typed": false,
        "answer": 1
      }
    }
  ],
  "Факты, от которых неудобно даже ведущему": [
    {
      "tier": 1,
      "q": {
        "prompt": "В рекордном поцелуе участникам нельзя было делать перерыв на туалет. Как некоторые решали проблему?",
        "choices": [
          "Пили только лёд",
          "Целовались возле туалета",
          "Надевали взрослые подгузники",
          "Менялись местами"
        ],
        "correct": 2,
        "explanation": "Guinness прямо описывает использование подгузников.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "source": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Чем японский комик Mr Cherry открыл просекко в офисе Guinness?",
        "choices": [
          "Локтями",
          "Ягодицами",
          "Ухом",
          "Подбородком"
        ],
        "correct": 1,
        "explanation": "Guinness описал демонстрацию в офисе в июне 2026.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/6/inside-the-hilariously-wild-record-breaking-world-of-mr-cherry",
        "source": "https://www.guinnessworldrecords.com/news/2026/6/inside-the-hilariously-wild-record-breaking-world-of-mr-cherry",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой странный рекорд Guinness существует для команды из двух человек: за минуту они садятся на что?",
        "choices": [
          "Пердящие подушки",
          "Тостеры",
          "Барабаны",
          "Ведра"
        ],
        "correct": 0,
        "explanation": "В официальном списке есть most whoopee cushions sat on за минуту командой из двух.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/records/find-your-record/what-record-are-you-going-to-break",
        "source": "https://www.guinnessworldrecords.com/records/find-your-record/what-record-are-you-going-to-break",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В последнем признанном рекорде непрерывного поцелуя пара продержалась сколько?",
        "choices": [
          "16 часов 12 минут",
          "24 часа 8 минут",
          "38 часов 40 минут",
          "58 часов 35 минут"
        ],
        "correct": 3,
        "explanation": "Последними рекордсменами были Эккачаи и Лаксана Тиранарат.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "source": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "answer": 3
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В музейном рекорде Guinness самый длинный известный копролит хищника — окаменевшие экскременты. Какова длина?",
        "choices": [
          "12,2 см",
          "28,1 см",
          "67,5 см",
          "2,4 м"
        ],
        "correct": 2,
        "explanation": "Guinness указывает длину 67,5 см.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "source": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "answer": 2
      }
    }
  ]
};
export const revisedQualityContexts31:Record<string,Context24>={
  "Новости, которые звучат как пиздёж": "party",
  "Доказательства против ночного алиби": "smart",
  "Факты, от которых неудобно даже ведущему": "adult"
};
