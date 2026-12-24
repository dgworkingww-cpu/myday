/** Independent V34 gate: 13 approved ordinary replacements, no added cards. */
import {reviewLatestStock as reviewV33Stock} from "./editorial-stock-v33.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV34:readonly Change[]=[
  {
    "game": "truth",
    "mood": "memes",
    "before": "Какой нелепый эдит тебя зачем-то мотивировал?",
    "after": "Какой твой провал лучше всего описывает «Вот такие дела, собачка»?"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Анимешник",
    "after": "Котёнок с мечом"
  },
  {
    "game": "identity",
    "mood": "party",
    "before": [
      "Термос",
      "Предмет"
    ],
    "after": [
      "Вышибала в клубе",
      "Профессия"
    ]
  },
  {
    "game": "wrong",
    "mood": "smart",
    "before": [
      "Что надо нажать, чтобы прекратить голосовой звонок?",
      "Отбой, завершить"
    ],
    "after": [
      "Написал начальнику «брат». Какой клавишей стирают символ слева от курсора?",
      "Backspace, Бэкспейс"
    ]
  },
  {
    "game": "auction",
    "mood": "smart",
    "before": "Страны без выхода к морю",
    "after": "Вещи в комнате, которыми можно подпереть телефон для съёмки"
  },
  {
    "game": "ranking",
    "mood": "party",
    "before": "Ужас от забытого зарядника",
    "after": "Насколько готов уступить единственную зарядку другу, который весь вечер листал рилсы?"
  },
  {
    "game": "ranking",
    "mood": "smart",
    "before": "Насколько бесит забывать имена знакомых?",
    "after": "Насколько доверишь ИИ написать отмазку за пропущенную пару?"
  },
  {
    "game": "identity",
    "mood": "party",
    "before": [
      "Пылесос",
      "Предмет"
    ],
    "after": [
      "Свадебный фокусник",
      "Профессия"
    ]
  },
  {
    "game": "wrong",
    "mood": "smart",
    "before": [
      "Что забыли, если нажали «Забыл пароль»?",
      "Пароль"
    ],
    "after": [
      "Какое животное называют, когда диктуют знак @ в почте?",
      "Собака, собачка"
    ]
  },
  {
    "game": "ranking",
    "mood": "party",
    "before": "Любовь к караоке",
    "after": "Насколько готов петь дуэтом с другом, который заранее назначил тебя подпевкой?"
  },
  {
    "game": "ranking",
    "mood": "smart",
    "before": "Желание собрать робота",
    "after": "Насколько готов платить за подписку на гаджет, который уже купил?"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Распаковка",
    "after": "Барс тянет лапу"
  },
  {
    "game": "ranking",
    "mood": "party",
    "before": "Важность удобного дивана",
    "after": "Насколько готов ночевать на полу у друзей, если такси стоит как ещё одна вечеринка?"
  }
];
export function reviewV34Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV34.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV34Stock(game,mood,reviewV33Stock(game,mood,cards));}
