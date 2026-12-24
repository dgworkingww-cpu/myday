/** Independent V40 gate: 5 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV39Latest} from "./editorial-stock-v39.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV40:readonly Change[]=[
  {
    "game": "identity",
    "mood": "smart",
    "before": [
      "Стоматолог",
      "Профессия"
    ],
    "after": [
      "Робот-курьер",
      "Устройство"
    ]
  },
  {
    "game": "alias",
    "mood": "party",
    "before": {
      "word": "Бирка",
      "forbidden": [
        "одежда",
        "цена",
        "этикетка"
      ]
    },
    "after": {
      "word": "Штопор",
      "forbidden": [
        "вино",
        "пробка",
        "открывать"
      ]
    }
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Кого Дед Мороз зовёт внучкой?",
      "Снегурочку"
    ],
    "after": [
      "Что запускают над ёлкой, после чего конфетти находят до мая?",
      "Хлопушку, хлопушка"
    ]
  },
  {
    "game": "wrong",
    "mood": "smart",
    "before": [
      "Что вводят при подключении к защищённому Wi-Fi?",
      "Пароль"
    ],
    "after": [
      "Что вводят, чтобы подключиться к Wi-Fi с названием «Не для халявщиков»?",
      "Пароль"
    ]
  },
  {
    "game": "lie",
    "mood": "party",
    "before": "Самый странный вкус, который я пробовал.",
    "after": "Две отвратительные вкусовые комбинации, которые ты реально попробовал, и одна выдуманная."
  }
];
export function reviewV40Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV40.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV40Stock(game,mood,reviewV39Latest(game,mood,cards));}
