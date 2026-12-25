/** Two exact independently approved non-adult Imposter replacements. */
export const ordinaryChangesV41=[
  {
    "id": "ordinary:imposter:smart:4a1ff15bc1a95662599f",
    "game": "imposter",
    "mood": "smart",
    "beforePayload": [
      "Демоверсия",
      "Ранняя версия"
    ],
    "afterPayload": [
      "Демоверсия",
      "Трейлер"
    ]
  },
  {
    "id": "ordinary:imposter:memes:8ece363204cef05a239a",
    "game": "imposter",
    "mood": "memes",
    "beforePayload": [
      "Кринж",
      "Стыд за друга"
    ],
    "afterPayload": [
      "Котость",
      "Пиббл"
    ]
  }
] as const;
export function reviewOrdinaryV41<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV41.filter(x=>x.game===game&&(x.mood===mood||mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
