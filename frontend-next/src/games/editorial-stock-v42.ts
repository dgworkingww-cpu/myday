/** Independent V42 gate: 5 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV41Latest} from "./editorial-stock-v41.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV42:readonly Change[]=[
  {
    "game": "auction",
    "mood": "smart",
    "before": "Морские млекопитающие",
    "after": "Поводы отключить умную колонку перед приходом гостей"
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Как называют короткий ролик на YouTube?",
      "Шортс, Shorts"
    ],
    "after": [
      "Что откручивают на бутылке газявы перед первым глотком?",
      "Крышку, крышка"
    ]
  },
  {
    "game": "truth",
    "mood": "memes",
    "before": "Что из твоего гардероба реально заслуживает звания «нишевый»?",
    "after": "На какое своё фото ты сам бы ответил «Муся, это ты?»"
  },
  {
    "game": "lie",
    "mood": "spicy",
    "before": "Три необычных подарка от бывших.",
    "after": "Две вещи, которые бывшие забыли в твоей постели, и одну выдуманную."
  },
  {
    "game": "court",
    "mood": "smart",
    "before": "Подсудимый навигатором завёл всю компанию к гаражам.",
    "after": "Подсудимый поручил нейросети поделить общий чек, и она записала чаевые на кота."
  }
];
export function reviewV42Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV42.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV42Stock(game,mood,reviewV41Latest(game,mood,cards));}
