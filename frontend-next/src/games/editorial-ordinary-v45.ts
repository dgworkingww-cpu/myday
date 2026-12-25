/** Thirteen independently approved I ordinary repairs. Shared spicy Spy/Who held. Safe Spy memes pinned new Party25. */
export const ordinaryChangesV45=[
  {
    "id": "ordinary:alias:memes:c23cce9e0e399bddbb5f",
    "game": "alias",
    "mood": "memes",
    "adult": false,
    "beforePayload": {
      "word": "Шортс",
      "forbidden": [
        "вертикальный",
        "лента",
        "смотреть"
      ]
    },
    "afterPayload": {
      "word": "Пухосос",
      "forbidden": [
        "пух",
        "машина",
        "уборка"
      ]
    }
  },
  {
    "id": "ordinary:auction:memes:ad920913636851c81bc8",
    "game": "auction",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Фразы, после которых в комментариях начинается спор",
    "afterPayload": "Назови максимум предметов, которые пухосос мог бы случайно всосать вместе с тополиным пухом."
  },
  {
    "id": "ordinary:auction:spicy:34972022a50bf07f75d2",
    "game": "auction",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Неловкие причины отменить свидание",
    "afterPayload": "Самые абсурдные поводы передумать заниматься сексом на свидании."
  },
  {
    "id": "ordinary:five:spicy:3e6144781f5d9be38e4f",
    "game": "five",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Три фразы, за которые сразу заблокируют в дейтинге.",
    "afterPayload": "Три вещи, которые в сексе лучше не превращать в соревнование."
  },
  {
    "id": "ordinary:court:memes:9f9191c01a5b6eb28c7b",
    "game": "court",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Подсудимый устроил презентацию в майке как Дуров и объявил новую функцию чата: перевод с мата на бухгалтерский.",
    "afterPayload": "Подсудимый выпрашивал лайки на комментарий «мышь позора» под своим же постом, чтобы обогнать сам пост."
  },
  {
    "id": "ordinary:five:memes:82131070771fb1368b4e",
    "game": "five",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Три подписи к мему с неудачной стрижкой.",
    "afterPayload": "Назови три места, где «тупая фрукта» могла бы висеть, притворяясь, что ещё на пальме."
  },
  {
    "id": "ordinary:lie:spicy:2af565df0d8af96551de",
    "game": "lie",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Три нелепых повода сбежать со свидания.",
    "afterPayload": "Два места, где ты реально услышал пошлый разговор и пожалел, что не в наушниках, и одно выдумай."
  },
  {
    "id": "ordinary:never:spicy:ffd4c6ead031fafb6d40",
    "game": "never",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Утром после тусовки боялся открыть переписку с бывшими.",
    "afterPayload": "Наутро после тусовки находил в черновиках бывшему приглашение на секс, которое так и не отправил."
  },
  {
    "id": "ordinary:ranking:spicy:b957d82cc9a2ca0872ed",
    "game": "ranking",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Стыд за неудачный снимок в попытке выглядеть соблазнительно",
    "afterPayload": "Насколько неловко на свидании назвать любимого порноактёра вместо любимого актёра?"
  },
  {
    "id": "ordinary:spy:memes:6d1b77108847393b351f",
    "game": "spy",
    "mood": "memes",
    "adult": false,
    "beforePayload": [
      "Съёмка реакции на мемы",
      "Ведущий",
      "Гость",
      "Монтажёр",
      "Оператор",
      "Звукарь",
      "Редактор"
    ],
    "afterPayload": [
      "Автосервис для летающей Tesla",
      "Инженер",
      "Водитель-испытатель",
      "Механик",
      "Диагност",
      "Мастер кузова",
      "Приёмщик"
    ]
  },
  {
    "id": "ordinary:story:spicy:b48f44d68112323ac596",
    "game": "story",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Ты написал «скучаю», но случайно отправил доставщику.",
    "afterPayload": "Ты случайно написал доставщику «Хочу секса», а тот ответил: «В меню нет». Что дальше?"
  },
  {
    "id": "ordinary:truth:memes:9d9f7251dc3673215daf",
    "game": "truth",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Какую свою фразу друзья превратили в мем, хотя ты был серьёзен?",
    "afterPayload": "Какой свой бытовой каприз ты бы превратил в указ «диктатора Мбаппе»?"
  },
  {
    "id": "ordinary:wrong:party:791b9ddb06ba42c9094b",
    "game": "wrong",
    "mood": "party",
    "adult": false,
    "beforePayload": [
      "Что просит таксист назвать в начале поездки?",
      "Адрес, пункт назначения"
    ],
    "afterPayload": [
      "Что на машине такси ищут по буквам и цифрам из приложения?",
      "Госномер, государственный номер, номер машины"
    ]
  }
] as const;
export function reviewOrdinaryV45<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV45.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
