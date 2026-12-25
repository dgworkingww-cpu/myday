/** Seven independently gate-approved ordinary replacements. Lie is local optional idea only; no online Lie content. */
type Change={id:string;game:string;mood:string;beforePayload:unknown;afterPayload:unknown};
export const ordinaryChangesV39:readonly Change[]=[
  {
    "id": "ordinary:charades:party:a03ef2d54a4c0a5da125",
    "game": "charades",
    "mood": "party",
    "beforePayload": "Пингвин",
    "afterPayload": "Пингвин на скейте"
  },
  {
    "id": "ordinary:flag:memes:8e19c9be266893b66b02",
    "game": "flag",
    "mood": "memes",
    "beforePayload": "Сделал из твоего неловкого фото стикер, спросив разрешение.",
    "afterPayload": "Сделал из твоей фотки стикер без спроса, но никому его не отправил."
  },
  {
    "id": "ordinary:imposter:memes:a0196844023a7731b539",
    "game": "imposter",
    "mood": "memes",
    "beforePayload": [
      "Игровой стрим",
      "Летсплей"
    ],
    "afterPayload": [
      "Чат стрима",
      "Комментарии под шортсом"
    ]
  },
  {
    "id": "ordinary:ranking:memes:149c563c2022bf772c35",
    "game": "ranking",
    "mood": "memes",
    "beforePayload": "Любовь к абсурдным AI-клипам",
    "afterPayload": "Насколько кринжово поставить AI-ролик с собой на аватарку?"
  },
  {
    "id": "ordinary:who:party:c85b51c17f782d743f1a",
    "game": "who",
    "mood": "party",
    "beforePayload": "Кто уверен, что найдёт парковку возле входа?",
    "afterPayload": "Кто из нас будет полчаса искать парковку, лишь бы не пройти 50 метров?"
  },
  {
    "id": "ordinary:imposter:smart:111afbe426a3cc2149cc",
    "game": "imposter",
    "mood": "smart",
    "beforePayload": [
      "Голосовой помощник",
      "Чат-бот"
    ],
    "afterPayload": [
      "Чат-бот",
      "Автоответчик"
    ]
  },
  {
    "id": "ordinary:lie:holiday:40741371580fe23629de",
    "game": "lie",
    "mood": "holiday",
    "beforePayload": "Три новогодних обещания, которые ты давал.",
    "afterPayload": "Два новогодних подарка, о которых ты мечтал, и один выдуманный."
  }
];
export function reviewOrdinaryV39<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV39.filter(x=>x.game===game&&(x.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(x.mood))));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
