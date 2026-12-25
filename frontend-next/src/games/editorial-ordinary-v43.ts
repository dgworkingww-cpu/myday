/** Eight independently accepted safe G ordinary replacements; online only Spy/Who/Imposter use revision24. */
export const ordinaryChangesV43=[
  {
    "id": "ordinary:alias:memes:586a740063db6ebdc4e1",
    "game": "alias",
    "mood": "memes",
    "beforePayload": {
      "word": "Фанкам",
      "forbidden": [
        "фанат",
        "видео",
        "артист"
      ]
    },
    "afterPayload": {
      "word": "Коч братан",
      "forbidden": [
        "спам",
        "чат",
        "троллинг"
      ]
    }
  },
  {
    "id": "ordinary:charades:memes:c4b20d90b461907381dc",
    "game": "charades",
    "mood": "memes",
    "beforePayload": "Грустный эдит",
    "afterPayload": "Сова на скакалке"
  },
  {
    "id": "ordinary:spy:memes:24940bb0ea9314035b64",
    "game": "spy",
    "mood": "memes",
    "beforePayload": [
      "Коворкинг подкастеров",
      "Ведущий",
      "Гость выпуска",
      "Оператор",
      "Звукарь",
      "Администратор",
      "Монтажёр"
    ],
    "afterPayload": [
      "Съёмки пародий на лысых фей",
      "Фея в шапочке для душа",
      "Вторая фея",
      "Режиссёр",
      "Оператор",
      "Костюмер",
      "Гримёр"
    ]
  },
  {
    "id": "ordinary:identity:memes:4a6ce444f1b20f1cd9de",
    "game": "identity",
    "mood": "memes",
    "beforePayload": [
      "Хидео Кодзима",
      "Геймдизайнер"
    ],
    "afterPayload": [
      "Снежный барс Мэй-Мэй",
      "Интернет-персонаж"
    ]
  },
  {
    "id": "ordinary:imposter:memes:d235e69e09de71468113",
    "game": "imposter",
    "mood": "memes",
    "beforePayload": [
      "Шортс",
      "Рилс"
    ],
    "afterPayload": [
      "Пингвин-нигилист",
      "Котёнок-рыцарь"
    ]
  },
  {
    "id": "ordinary:lie:memes:fb08b632899e1915ff41",
    "game": "lie",
    "mood": "memes",
    "beforePayload": "Смешная история о групповом чате, без имён.",
    "afterPayload": "Две реальные отмазки за отсутствие пруфов, и одну придумай в стиле Vertu."
  },
  {
    "id": "ordinary:who:memes:cf511f8dc5d1913ba350",
    "game": "who",
    "mood": "memes",
    "beforePayload": "Кто выложит идеальный кадр с подписью «случайно»?",
    "afterPayload": "Кто из нас объявит, что за него сегодня работает Паттинсон, лишь бы выспаться?"
  },
  {
    "id": "ordinary:five:memes:9e236adf544b042e8eb9",
    "game": "five",
    "mood": "memes",
    "beforePayload": "Назови три причины, почему стример выключил камеру",
    "afterPayload": "Назови три предмета, которые ты сыграл бы на мемном кастинге."
  }
] as const;
export function reviewOrdinaryV43<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV43.filter(x=>x.game===game&&(x.mood===mood||mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
