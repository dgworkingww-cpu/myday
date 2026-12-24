/** Independent V37b gate: 3 previously held stock revisions, no additions. */
import {reviewLatestStock as reviewV37Latest} from "./editorial-stock-v37.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV37b:readonly Change[]=[
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Куранты",
    "after": "Снеговик ест морковь"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Пчёлок уважать",
    "after": "Тупая фрукта висит"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Повар",
    "after": "Диджей взбивает яйца"
  }
];
export function reviewV37bStock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV37b.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV37bStock(game,mood,reviewV37Latest(game,mood,cards));}
