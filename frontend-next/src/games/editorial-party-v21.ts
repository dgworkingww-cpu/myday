/** Party bank21 exact count-neutral replacements; V20 remains immutable. */
export const partyChangesV21=[
  {
    "game": "spy",
    "mood": "memes",
    "index": 7,
    "before": [
      "Студия записи смешных голосов",
      "Диктор",
      "Звукорежиссёр",
      "Сценарист",
      "Режиссёр",
      "Монтажёр",
      "Гость"
    ],
    "after": [
      "Павильон пародии на «Баронессу де Синяк»",
      "Ведущий интервью",
      "Гость в образе",
      "Гримёр",
      "Оператор",
      "Редактор реплик",
      "Фотограф"
    ]
  },
  {
    "game": "who",
    "mood": "memes",
    "index": 6,
    "before": "Кто купит огромные очки ради одного мемного фото?",
    "after": "Кто подпишет фото ржавого чайника «Муся, это ты?» и будет доказывать, что похож?"
  }
] as const;
export function reviewPartyV21<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=partyChangesV21.filter(x=>x.game===game&&(x.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(x.mood))));return cards.map(card=>relevant.find(x=>JSON.stringify(x.before)===JSON.stringify(card))?.after as T??card);}
