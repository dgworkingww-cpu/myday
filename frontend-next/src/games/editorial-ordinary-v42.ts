/** Two exact F ordinary local replacements; Phone online has player-entered text, Wrong local only. */
export const ordinaryChangesV42=[
  {
    "id": "ordinary:phone:memes:2538edd16e455c3f447e",
    "game": "phone",
    "mood": "memes",
    "beforePayload": "Кот с лицом судьи ставит минус ауру человеку.",
    "afterPayload": "Пчела в короне сидит на троне, человек ей кланяется."
  },
  {
    "id": "ordinary:wrong:memes:d8e3a0efc5667ff4886e",
    "game": "wrong",
    "mood": "memes",
    "beforePayload": [
      "Кого спрашивают «Муся, это ты?»?",
      "Мусю"
    ],
    "afterPayload": [
      "Кто стоит в болоте на оригинальной картинке мема «Муся, это ты?»?",
      "Тигр"
    ]
  }
] as const;
export function reviewOrdinaryV42<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV42.filter(x=>x.game===game&&(x.mood===mood||mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
