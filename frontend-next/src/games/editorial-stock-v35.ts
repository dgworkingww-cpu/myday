/** Independent V35 gate: 11 approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV34Stock} from "./editorial-stock-v34.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV35:readonly Change[]=[
  {
    "game": "truth",
    "mood": "spicy",
    "before": "Какого бывшего ты бы не признал даже на детекторе лжи?",
    "after": "О ком из бывших тебе было бы неловко признаться новому партнёру, что вы всё ещё переписываетесь?"
  },
  {
    "game": "never",
    "mood": "memes",
    "before": "Пытался повторить вирусный танец и понял, что ноги против.",
    "after": "Кидал танцующую ёлку из Химок вместо ответа на серьёзное сообщение."
  },
  {
    "game": "never",
    "mood": "holiday",
    "before": "…пел новогоднюю песню не теми словами.",
    "after": "…так уверенно путал слова новогодней песни, что друзья начали повторять мою версию."
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Сугроб у ёлки",
    "after": "Поскользнуться с ёлкой"
  },
  {
    "game": "identity",
    "mood": "spicy",
    "before": [
      "Серийный флиртун",
      "Персонаж"
    ],
    "after": [
      "Ведущий стрип-шоу",
      "Профессия"
    ]
  },
  {
    "game": "phone",
    "mood": "holiday",
    "before": "Пчела в шапке открывает новогодний корпоратив.",
    "after": "Из подарочной коробки вылезает гость с гирляндой на шее."
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Какое число произносят вторым в меме 6–7?",
      "Семь"
    ],
    "after": [
      "Что в меме «Тупая фрукта» висит дома вместо того, чтобы расти на пальме?",
      "Банан"
    ]
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Кто постоянно роняет ёлку у себя дома?",
      "Кот, кошка"
    ],
    "after": [
      "Кто мяукает, усевшись на макушке ёлки?",
      "Кот, кошка"
    ]
  },
  {
    "game": "court",
    "mood": "spicy",
    "before": "Поставил фото с чужим букетом в профиль.",
    "after": "Выложил фото с чужим букетом, чтобы заставить бывших ревновать, а дарителя даже не знает."
  },
  {
    "game": "court",
    "mood": "holiday",
    "before": "Съел мандарины до полуночи.",
    "after": "Объявил, что оливье должно настояться до полуночи, а сам тайком доел всю миску."
  },
  {
    "game": "ranking",
    "mood": "holiday",
    "before": "Любовь к мандаринам",
    "after": "Насколько готов отдать последний мандарин человеку, который до полуночи съел половину коробки?"
  }
];
export function reviewV35Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV35.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV35Stock(game,mood,reviewV34Stock(game,mood,cards));}
