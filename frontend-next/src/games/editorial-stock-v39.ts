/** Independent V39 gate: 6 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV38bLatest} from "./editorial-stock-v38b.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV39:readonly Change[]=[
  {
    "game": "alias",
    "mood": "spicy",
    "before": {
      "word": "Нижнее бельё",
      "forbidden": [
        "трусы",
        "лифчик",
        "одежда"
      ]
    },
    "after": {
      "word": "Стринги",
      "forbidden": [
        "трусы",
        "попа",
        "верёвочка"
      ]
    }
  },
  {
    "game": "charades",
    "mood": "spicy",
    "before": "След помады",
    "after": "Застегнуть чужой лифчик"
  },
  {
    "game": "court",
    "mood": "spicy",
    "before": "Принял шутливый комплимент за предложение руки.",
    "after": "Наутро после ночёвки выставил бывшей счёт за такси, завтрак и моральный ущерб."
  },
  {
    "game": "phone",
    "mood": "spicy",
    "before": "На флирт в баре ответили голосом робота.",
    "after": "Парень на свидании прячет лифчик под стулом."
  },
  {
    "game": "ranking",
    "mood": "memes",
    "before": "Смешон ли мем без контекста",
    "after": "Насколько кринжово сказать «Да ты шуешь» вместо единственного аргумента в споре?"
  },
  {
    "game": "lie",
    "mood": "memes",
    "before": "Какой звук из ленты я неожиданно использовал в жизни.",
    "after": "Две реальные истории, когда ты пытался «могнуть» друга, и одну выдуманную."
  }
];
export function reviewV39Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV39.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV39Stock(game,mood,reviewV38bLatest(game,mood,cards));}
