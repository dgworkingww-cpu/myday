/** Independent V36 gate: 10 approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV35bStock} from "./editorial-stock-v35b.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV36:readonly Change[]=[
  {
    "game": "lie",
    "mood": "holiday",
    "before": "Три странных поздравления, которые ты слышал.",
    "after": "Два реально странных поздравления с Новым годом, которые ты слышал, и одно выдуманное."
  },
  {
    "game": "lie",
    "mood": "memes",
    "before": "Три причины, почему я якобы потребовал вернуть 2016-й.",
    "after": "Два мема из 2016-го, по которым ты реально скучаешь, и один выдуманный."
  },
  {
    "game": "lie",
    "mood": "party",
    "before": "Как я однажды попытался быть взрослым и серьёзным.",
    "after": "Два случая, когда ты пытался выглядеть солидно, но опозорился, и один выдуманный."
  },
  {
    "game": "lie",
    "mood": "smart",
    "before": "Мой самый неожиданный спор с нейросетью.",
    "after": "Два раза, когда ты реально спорил с ИИ из-за его тупого ответа, и один выдуманный."
  },
  {
    "game": "lie",
    "mood": "holiday",
    "before": "Три нелепые покупки в декабре.",
    "after": "Две нелепые покупки, которые ты реально сделал перед Новым годом, и одна выдуманная."
  },
  {
    "game": "identity",
    "mood": "memes",
    "before": [
      "Монтажёр рилсов",
      "Профессия"
    ],
    "after": [
      "Танцующая ёлка из Химок",
      "Мем"
    ]
  },
  {
    "game": "identity",
    "mood": "party",
    "before": [
      "Пингвин",
      "Животное"
    ],
    "after": [
      "Тамада в костюме пингвина",
      "Персонаж"
    ]
  },
  {
    "game": "phone",
    "mood": "memes",
    "before": "Плаксик смотрит на одну оставшуюся картошку фри.",
    "after": "Морская свинка Плаксик роняет последнюю картошку фри."
  },
  {
    "game": "phone",
    "mood": "spicy",
    "before": "Тамада прочёл чужой чат вместо тоста.",
    "after": "Тамада разворачивает перед молодожёнами гигантские кружевные трусы."
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Кого просят уважать в меме про пчёл?",
      "Пчёл, пчёлок"
    ],
    "after": [
      "Кто по мему заслуживает уважения, потому что делает мёд?",
      "Пчёлы, пчёлки"
    ]
  }
];
export function reviewV36Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV36.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV36Stock(game,mood,reviewV35bStock(game,mood,cards));}
