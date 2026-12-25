/** Independently gated J ordinary repairs, local Alias/Crocodile/Ranking only. */
export const ordinaryChangesV46J=[
  {
    "id": "ordinary:alias:spicy:b69cc4108f6daa7f6b76",
    "game": "alias",
    "mood": "spicy",
    "adult": true,
    "beforePayload": {
      "word": "Похмелье",
      "forbidden": [
        "утро",
        "голова",
        "алкоголь"
      ]
    },
    "afterPayload": {
      "word": "Секс по дружбе",
      "forbidden": [
        "Отношения",
        "Постель",
        "Пара"
      ]
    }
  },
  {
    "id": "ordinary:charades:memes:8680e871bd726961e767",
    "game": "charades",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Бабуин улыбается",
    "afterPayload": "Подвесить банан"
  },
  {
    "id": "ordinary:ranking:spicy:a53fce33fe1ed9896d4b",
    "game": "ranking",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Уровень кринжа романтической подписи",
    "afterPayload": "Насколько кринжово кинуть нюдс, а потом спросить: «Открывается?»"
  }
] as const;
export function reviewOrdinaryV46J<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV46J.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
