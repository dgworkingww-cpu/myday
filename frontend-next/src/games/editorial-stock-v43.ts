/** Independent V43 gate: 10 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV42Latest} from "./editorial-stock-v42.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV43:readonly Change[]=[
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Дед Мороз",
    "after": "Запутаться в мишуре"
  },
  {
    "game": "auction",
    "mood": "memes",
    "before": "Вещи, про которые люди снимают максимально тупые обзоры",
    "after": "Бытовые приборы, которым пора сочинить гимн после аэрогриля"
  },
  {
    "game": "identity",
    "mood": "holiday",
    "before": [
      "Гирлянда",
      "Предмет"
    ],
    "after": [
      "Костюмер Деда Мороза",
      "Профессия"
    ]
  },
  {
    "game": "story",
    "mood": "smart",
    "before": "На экзамене учебник начал отвечать сам.",
    "after": "На рабочем созвоне робот-пылесос получил права администратора. Что он первым удалил?"
  },
  {
    "game": "story",
    "mood": "holiday",
    "before": "Гирлянда зажглась в такт странной песне.",
    "after": "Дед Мороз оставил под ёлкой чек. Самая дорогая позиция не была подарком. Что там?"
  },
  {
    "game": "never",
    "mood": "holiday",
    "before": "Включал новогодний тренд 67 и видел, как родня перестала понимать меня.",
    "after": "Дарил на Новый год подарок, который изначально купил себе."
  },
  {
    "game": "ranking",
    "mood": "spicy",
    "before": "Неловкость встретить бывшего в магазине",
    "after": "Насколько неловко, если продавец секс-шопа — твой бывший, а ты пришёл с новым партнёром?"
  },
  {
    "game": "court",
    "mood": "spicy",
    "before": "Забыл имя человека на свидании.",
    "after": "Подсудимый на свидании попросил поставить ему оценку за секс, потому что бывшая оставила три звезды."
  },
  {
    "game": "truth",
    "mood": "spicy",
    "before": "Чьё имя из своих старых симпатий тебе стыдно назвать до сих пор?",
    "after": "Какую фразу ты говорил перед сексом, а потом хотел удалить из памяти?"
  },
  {
    "game": "five",
    "mood": "smart",
    "before": "Назови три способа узнать время без телефона",
    "after": "Назови три вещи, которыми можно измерить диван, если рулетка осталась дома."
  }
];
export function reviewV43Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV43.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV43Stock(game,mood,reviewV42Latest(game,mood,cards));}
