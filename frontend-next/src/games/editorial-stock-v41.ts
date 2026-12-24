/** Independent V41 gate: 3 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV40Latest} from "./editorial-stock-v40.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV41:readonly Change[]=[
  {
    "game": "ranking",
    "mood": "memes",
    "before": "Насколько стыдно пересматривать собственный старый рилс?",
    "after": "Насколько стыдно требовать «верните 2016», открыв свои старые посты ВК?"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Снимать кота",
    "after": "Танцевать с пылесосом"
  },
  {
    "game": "auction",
    "mood": "memes",
    "before": "Слова из стримерского чата",
    "after": "Ситуации, в которых уместно ответить «Можно. А зачем?»"
  }
];
export function reviewV41Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV41.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV41Stock(game,mood,reviewV40Latest(game,mood,cards));}
