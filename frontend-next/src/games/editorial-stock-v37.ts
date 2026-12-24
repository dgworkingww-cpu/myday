/** Independent V37 gate: 7 approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV36Latest} from "./editorial-stock-v36.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV37:readonly Change[]=[
  {
    "game": "charades",
    "mood": "memes",
    "before": "Танец Румпеля",
    "after": "Румпель на цыпочках"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Распаковать рюкзак",
    "after": "Рюкзак взорвался"
  },
  {
    "game": "charades",
    "mood": "smart",
    "before": "Умная колонка",
    "after": "Робот-пылесос застрял"
  },
  {
    "game": "charades",
    "mood": "spicy",
    "before": "Прячется от бывших",
    "after": "Примерять стринги"
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Плаксик",
      "forbidden": [
        "свинка",
        "глаза",
        "печаль"
      ]
    },
    "after": {
      "word": "Плаксик",
      "forbidden": [
        "морская",
        "свинка",
        "грустный"
      ]
    }
  },
  {
    "game": "alias",
    "mood": "spicy",
    "before": {
      "word": "Номер бывших",
      "forbidden": [
        "позвонить",
        "телефон",
        "контакт"
      ]
    },
    "after": {
      "word": "Сообщение после секса",
      "forbidden": [
        "чат",
        "ночь",
        "постель"
      ]
    }
  },
  {
    "game": "alias",
    "mood": "party",
    "before": {
      "word": "Шопер",
      "forbidden": [
        "сумка",
        "пакет",
        "магазин"
      ]
    },
    "after": {
      "word": "Пакет с пакетами",
      "forbidden": [
        "пластик",
        "покупки",
        "хранить"
      ]
    }
  }
];
export function reviewV37Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV37.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV37Stock(game,mood,reviewV36Latest(game,mood,cards));}
