/** Independent V35 supplemental gate: 3 approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV35Stock} from "./editorial-stock-v35.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV35b:readonly Change[]=[
  {
    "game": "lie",
    "mood": "memes",
    "before": "Когда я решил, что нахожусь в бэкрумс, хотя это обычное место.",
    "after": "Два места, где ты реально подумал «я в бэкрумс», и одно выдуманное."
  },
  {
    "game": "lie",
    "mood": "holiday",
    "before": "Три песни, которые ты любил в 2016-м.",
    "after": "Два самых странных подарка, которые тебе реально дарили на Новый год, и один выдуманный."
  },
  {
    "game": "identity",
    "mood": "memes",
    "before": [
      "Пчёлка из мема",
      "Персонаж"
    ],
    "after": [
      "Снежный барс с лапкой",
      "Мем"
    ]
  }
];
export function reviewV35bStock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV35b.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV35bStock(game,mood,reviewV35Stock(game,mood,cards));}
