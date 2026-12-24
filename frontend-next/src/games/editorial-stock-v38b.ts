/** Independent V38 supplemental gate: two approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV38Latest} from "./editorial-stock-v38.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV38b:readonly Change[]=[
  {
    "game": "auction",
    "mood": "holiday",
    "before": "Детские зимние забавы",
    "after": "Новогодние забавы из детства, за которые 31 декабря сейчас прилетело бы от соседей."
  },
  {
    "game": "ranking",
    "mood": "smart",
    "before": "Насколько хочется уехать без телефона?",
    "after": "Насколько доверишь другу маршрут, если его аргумент — «я тут в 2012-м ездил»?"
  }
];
export function reviewV38bStock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV38b.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV38bStock(game,mood,reviewV38Latest(game,mood,cards));}
