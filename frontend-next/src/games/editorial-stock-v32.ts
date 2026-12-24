/** Independent V32 gate: 12 approved ordinary replacements, no added cards. */
import {reviewLatestStock as reviewV31Stock} from "./editorial-stock-v31.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV32:readonly Change[]=[
  {
    "game": "dare",
    "mood": "memes",
    "before": "Изобрази блогера, которому пришла вместо техники инструкция от неё.",
    "after": "На актёрских пробах сыграй водителя, который услышал цену ремонта. Без слов."
  },
  {
    "game": "never",
    "mood": "memes",
    "before": "Делал вид, что понял мем, чтобы не выглядеть дедом.",
    "after": "Показывал друзьям своё нейрофото из детства, а настоящий альбом прятал."
  },
  {
    "game": "never",
    "mood": "memes",
    "before": "Смотрел ролик про газяву и сначала думал, что это название бренда.",
    "after": "Фоткал меню с переводом уровня «тупой фрукты» раньше, чем еду."
  },
  {
    "game": "identity",
    "mood": "memes",
    "before": [
      "Стримерский донат",
      "Интернет"
    ],
    "after": [
      "Банан из мема «Тупая фрукта»",
      "Предмет из вирусной картинки"
    ]
  },
  {
    "game": "phone",
    "mood": "memes",
    "before": "Девушка снимает эдит своего холодильника.",
    "after": "Снежный барс тянет лапу к банковской карте в банкомате."
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Как называется отметка сердечком под роликом?",
      "Лайк"
    ],
    "after": [
      "Чем снимают видосы для пруфов, если у тебя не Vertu?",
      "Телефоном, камерой"
    ]
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Как называется картинка перед открытием ролика на YouTube?",
      "Превью, обложка, миниатюра"
    ],
    "after": [
      "Тупая фрукта дозрела. Какого цвета спелый банан?",
      "Жёлтый"
    ]
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Кто ведёт прямые эфиры на Twitch?",
      "Стример"
    ],
    "after": [
      "Крид не сдержал слёз. Что потекло из глаз?",
      "Слёзы"
    ]
  },
  {
    "game": "auction",
    "mood": "memes",
    "before": "Блогерские форматы",
    "after": "Что они добавляют в шаурму, раз тебя снова сюда тянет?"
  },
  {
    "game": "court",
    "mood": "memes",
    "before": "Случайно превратил голосовое в ремикс.",
    "after": "Подсудимый устроил презентацию в майке как Дуров и объявил новую функцию чата: перевод с мата на бухгалтерский."
  },
  {
    "game": "ranking",
    "mood": "memes",
    "before": "Насколько ты готов поставить мем на аватарку?",
    "after": "Насколько кринжово выставить нейрофото детства, пока мама тегает тебя на настоящем?"
  },
  {
    "game": "never",
    "mood": "spicy",
    "before": "После романтического вечера возвращался за забытой вещью и краснел.",
    "after": "После ночёвки у краша писал «кажется, я кое-что оставил», имея в виду трусы."
  }
];
export function reviewV32Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV32.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV32Stock(game,mood,reviewV31Stock(game,mood,cards));}
