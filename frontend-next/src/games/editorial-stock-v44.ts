/** Independent V44 gate: 17 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV43Latest} from "./editorial-stock-v43.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV44:readonly Change[]=[
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Как называется фиолетовая платформа для стримов?",
      "Twitch, Твич"
    ],
    "after": [
      "Что надевают на уши, чтобы ехать в автобусе как мемный кот?",
      "Наушники"
    ]
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Как называют бесконечные пустые комнаты из интернет-хоррора?",
      "Бекрумс"
    ],
    "after": [
      "Что ищет человек, который хочет выбраться из бесконечных комнат бекрумса?",
      "Выход"
    ]
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Пить из бутылки",
    "after": "Наливать мимо стакана"
  },
  {
    "game": "ranking",
    "mood": "spicy",
    "before": "Уровень стыда за старые переписки",
    "after": "Насколько стыдно найти в старом чате своё «после секса не привязался» и ещё десять сообщений подряд?"
  },
  {
    "game": "story",
    "mood": "smart",
    "before": "У Луны появился второй спутник.",
    "after": "Умный холодильник не открывается без оплаты подписки. Как компания достанет еду?"
  },
  {
    "game": "phone",
    "mood": "memes",
    "before": "Футболист празднует гол, а мяч оказался капустой.",
    "after": "Робот с лопатой падает в сугроб."
  },
  {
    "game": "phone",
    "mood": "smart",
    "before": "Принтер печатает один носок.",
    "after": "Робот-пылесос тащит носок, а хозяин тянет обратно."
  },
  {
    "game": "court",
    "mood": "smart",
    "before": "Открыл новую планету на потолке.",
    "after": "Подсудимый отправил на рабочий созвон ИИ-аватара, а тот попросил отпуск."
  },
  {
    "game": "court",
    "mood": "spicy",
    "before": "Репетировал флирт перед зеркалом и испугался себя.",
    "after": "Подсудимый поставил голосовое бывшей после секса на будильник, который услышал новый партнёр."
  },
  {
    "game": "auction",
    "mood": "memes",
    "before": "Животные, которые стали мемами",
    "after": "Животные, которых меньше всего хочется обнаружить дома вместо Муси"
  },
  {
    "game": "court",
    "mood": "holiday",
    "before": "Завернул себе подарок и забыл, что внутри.",
    "after": "Подсудимый на Тайного Санту принёс свой прошлогодний подарок с чужой открыткой внутри."
  },
  {
    "game": "auction",
    "mood": "spicy",
    "before": "Признаки фейкового пикапера",
    "after": "Фразы, после которых в постели хочется включить режим «не беспокоить»."
  },
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три места, где прячут подарки.",
    "after": "Назови три места, где кот найдёт новогодний подарок раньше адресата."
  },
  {
    "game": "ranking",
    "mood": "party",
    "before": "Насколько хочется отменить планы в последний момент?",
    "after": "Насколько бесит друг, который отменяет тусовку, когда ты уже в такси?"
  },
  {
    "game": "five",
    "mood": "memes",
    "before": "Назови три жанра рилсов, которые тебя затягивают",
    "after": "Назови три нелепых предмета, которые подошли бы секретному НИИ из мема про черемшу."
  },
  {
    "game": "truth",
    "mood": "smart",
    "before": "Какое бесплатное приложение ты бы купил, даже если б оно стало платным?",
    "after": "Какое приложение ты удалишь первым, если за каждое открытие с тебя начнут брать деньги?"
  },
  {
    "game": "ranking",
    "mood": "smart",
    "before": "Насколько ты доверишь ИИ выбор фильма?",
    "after": "Насколько нормально, если после свидания тебе прислали таблицу Excel с баллами за флирт?"
  }
];
export function reviewV44Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV44.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV44Stock(game,mood,reviewV43Latest(game,mood,cards));}
