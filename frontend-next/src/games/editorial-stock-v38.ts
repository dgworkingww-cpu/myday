/** Independent V38 gate: 14 approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV37Latest} from "./editorial-stock-v37b.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV38:readonly Change[]=[
  {
    "game": "auction",
    "mood": "party",
    "before": "Вещи в кармане куртки",
    "after": "Вещи в карманах, по которым можно восстановить вчерашнюю тусовку."
  },
  {
    "game": "auction",
    "mood": "smart",
    "before": "Звуки, слышимые в городе",
    "after": "Признаки, что восторженный отзыв на маркетплейсе написал ИИ."
  },
  {
    "game": "auction",
    "mood": "spicy",
    "before": "Провальные места для свидания",
    "after": "Места, где особенно неловко достать смазку вместо крема для рук."
  },
  {
    "game": "auction",
    "mood": "memes",
    "before": "Мемные реакции в переписке",
    "after": "Ситуации, где друг говорит «я тебя могну», хотя хвастаться вообще нечем."
  },
  {
    "game": "auction",
    "mood": "party",
    "before": "Предметы, которые вечно теряют",
    "after": "Вещи, которые друг умудрился потерять за вечеринку, не выходя из квартиры."
  },
  {
    "game": "auction",
    "mood": "smart",
    "before": "Цвета, которые встречаются в дорожных знаках",
    "after": "Признаки, что голос в навигаторе уже сдался и больше не верит в водителя."
  },
  {
    "game": "court",
    "mood": "memes",
    "before": "Подсудимый отправил мем вместо ответа на серьёзное сообщение.",
    "after": "Подсудимый вывесил фото подвешенного банана вместо отчёта о потраченных на тусовку деньгах."
  },
  {
    "game": "court",
    "mood": "smart",
    "before": "Доказывает, что чайник — космический аппарат.",
    "after": "Подсудимый перепродавал соседям «антистресс Wi-Fi», выдавая перезапуск роутера за терапию."
  },
  {
    "game": "court",
    "mood": "holiday",
    "before": "Украсил ёлку макаронами.",
    "after": "Подсудимый продал полную коробку ёлочных шаров, а гостям велел украсить ёлку макаронами."
  },
  {
    "game": "court",
    "mood": "party",
    "before": "Сфоткал еду и забыл поесть.",
    "after": "Подсудимый заказал общий десерт, выложил фото и съел все украшения, пока остальные ждали."
  },
  {
    "game": "court",
    "mood": "smart",
    "before": "Записал квадратные корни на линейку.",
    "after": "Подсудимый попросил ИИ разделить счёт и почему-то назначил больше всех тому, чьё имя на «А»."
  },
  {
    "game": "ranking",
    "mood": "holiday",
    "before": "Страсть к оливье",
    "after": "Насколько оправданно спрятать последний таз оливье от гостей до утра?"
  },
  {
    "game": "ranking",
    "mood": "memes",
    "before": "Насколько понятна фраза «Да ты шуешь»",
    "after": "Насколько уместно ответить «да ты шуешь» на торжественное признание в любви?"
  },
  {
    "game": "ranking",
    "mood": "smart",
    "before": "Насколько страшно гуглить симптомы?",
    "after": "Насколько убедителен скриншот ответа ИИ как доказательство в споре?"
  }
];
export function reviewV38Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV38.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV38Stock(game,mood,reviewV37Latest(game,mood,cards));}
