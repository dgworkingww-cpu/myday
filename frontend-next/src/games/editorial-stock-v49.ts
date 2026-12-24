/** Independent V49 gate: 4 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV46Latest} from "./editorial-stock-v46.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV49:readonly Change[]=[
  {
    "game": "lie",
    "mood": "spicy",
    "before": "Три самых стыдных голосовухи после вечеринки.",
    "after": "Две двусмысленные голосовухи после тусовки, которые ты реально отправил, и одна выдумка. Без имён."
  },
  {
    "game": "five",
    "mood": "memes",
    "before": "Три причины, почему тебя засыпали мемами.",
    "after": "Назови три вещи, которые после «Ремонта с Зусом» придётся выкинуть."
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Спидран",
      "forbidden": [
        "скорость",
        "игра",
        "рекорд"
      ]
    },
    "after": {
      "word": "Сырный Михаил",
      "forbidden": [
        "сосед",
        "ловушка",
        "дверь"
      ]
    }
  },
  {
    "game": "auction",
    "mood": "party",
    "before": "Закуски на тусовке",
    "after": "Закуски, которые невозможно съесть тихо на вписке"
  }
];
export function reviewV49Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV49.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV49Stock(game,mood,reviewV46Latest(game,mood,cards));}
