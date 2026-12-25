/** Independently gated M repair2: local Lie suggestion only, online player-authored Lie untouched. */
export const ordinaryChangesV52M=[
  {
    "id": "ordinary:lie:party:67bb49fba52c55ca68b9",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Что происходило в мою самую необычную поездку.",
    "afterPayload": "Два нелепых места, где ты ночевал в поездке, и одно выдуманное."
  },
  {
    "id": "ordinary:lie:memes:dc3ced4819150bdb202d",
    "game": "lie",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Какой мой ролик мог бы получить миллион просмотров.",
    "afterPayload": "Два реальных случая, когда ты не понял мем, и один выдуманный."
  }
] as const;
export function reviewOrdinaryV52M<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV52M.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
