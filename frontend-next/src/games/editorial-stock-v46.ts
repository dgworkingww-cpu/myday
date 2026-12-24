/** Independent V46 gate: 4 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV45Latest} from "./editorial-stock-v45.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV46:readonly Change[]=[
  {
    "game": "lie",
    "mood": "party",
    "before": "Что я однажды искал в самом нелепом месте.",
    "after": "Две вещи, которые ты искал, держа их в руке, и одна выдумка."
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Кликбейт",
      "forbidden": [
        "превью",
        "интрига",
        "переход"
      ]
    },
    "after": {
      "word": "Задумчивый Кодзима",
      "forbidden": [
        "геймдизайнер",
        "гений",
        "мысли"
      ]
    }
  },
  {
    "game": "wrong",
    "mood": "spicy",
    "before": [
      "Как называют встречу двух людей, которые хотят завести роман?",
      "Свидание, дейт"
    ],
    "after": [
      "Как называется бельё с тонкой полоской сзади?",
      "Стринги, трусы-стринги"
    ]
  },
  {
    "game": "story",
    "mood": "party",
    "before": "У двери появился курьер с единственным носком.",
    "after": "Хозяин вписки объявил, что с 23:00 вход в туалет по спискам. Что началось?"
  }
];
export function reviewV46Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV46.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV46Stock(game,mood,reviewV45Latest(game,mood,cards));}
