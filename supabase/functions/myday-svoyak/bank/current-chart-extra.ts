import type { Question } from "../engine.ts";
const charts:Record<string,readonly (readonly [string,string,string])[]> = {
 "Декабрь на повторе": [
  [
   "Я ТЕБЯ МОГНУ",
   "ЦУЕФА, Вирсавия, Милана Некрасова, LIZOGUB, Давид Туров",
   "https://zvuk.com/track/184394677"
  ],
  [
   "GAZ",
   "Zivert",
   "https://zvuk.com/track/178512801"
  ],
  [
   "Базовый минимум",
   "MIA BOYKA, SABI",
   "https://zvuk.com/track/181324312"
  ],
  [
   "Отношения",
   "LIZA BOYKA, MIA BOYKA",
   "https://zvuk.com/track/191767327"
  ],
  [
   "Шёлк",
   "Ваня Дмитриенко",
   "https://zvuk.com/track/144830047"
  ]
 ],
 "Плейлист на выход": [
  [
   "Мальборо",
   "SAYAN",
   "https://zvuk.com/track/177981965"
  ],
  [
   "BAD TIMES",
   "Imael Angel",
   "https://zvuk.com/track/179962490"
  ],
  [
   "ural mountains",
   "prodwhiteball, prodbyjane",
   "https://zvuk.com/track/189736031"
  ],
  [
   "Тону",
   "HOLLYFLAME",
   "https://zvuk.com/track/174048710"
  ],
  [
   "Ты горишь как огонь 2",
   "SLAVA MARLOW, Gazan, Кобяков, TOLY SUMMER, Вова Солодков",
   "https://zvuk.com/track/189905154"
  ]
 ],
 "Слышал и не раз": [
  [
   "15",
   "Miyagi, Эндшпиль, MATRANG",
   "https://zvuk.com/track/192618977"
  ],
  [
   "67 (Six Seven)",
   "Gazan",
   "https://zvuk.com/track/174816412"
  ],
  [
   "Под Новый Год",
   "Betsy, Ded M",
   "https://zvuk.com/track/192166167"
  ],
  [
   "Нравишься",
   "Чёрный капитал, Елена Народная",
   "https://zvuk.com/track/192186658"
  ],
  [
   "Если я буду танцевать",
   "Баста, Моя Мишель",
   "https://zvuk.com/track/184146903"
  ]
 ],
 "Следующий на колонке": [
  [
   "не святая",
   "Zivert",
   "https://zvuk.com/track/190285944"
  ],
  [
   "Худи",
   "Джиган, ARTIK & ASTI, NILETTO",
   "https://zvuk.com/track/140512691"
  ],
  [
   "Снегурочки",
   "Марьяна Локель, Вау Вероника, SteshOK, Анджилиша, Badabum",
   "https://zvuk.com/track/191844078"
  ],
  [
   "Без названия 2",
   "MACAN",
   "https://zvuk.com/track/192857422"
  ],
  [
   "Malo 2.0",
   "ЕГОР КРИД, OG Buda, Toxi$, Мэйби Бэйби, Baby Cute, Дора, madk1d, тёмный принц",
   "https://zvuk.com/track/183418853"
  ]
 ],
 "Ещё пять с чарта": [
  [
   "Плавит",
   "Анна Немченко, DAVA",
   "https://zvuk.com/track/187134136"
  ],
  [
   "Танцпол везде",
   "Анна Немченко",
   "https://zvuk.com/track/160190866"
  ],
  [
   "Кто пчелок уважает",
   "stimulvibe",
   "https://zvuk.com/track/171513558"
  ],
  [
   "Но забудь",
   "MATRANG",
   "https://zvuk.com/track/191334901"
  ],
  [
   "KARMA",
   "ЕГОР КРИД, ARTIK & ASTI",
   "https://zvuk.com/track/178927088"
  ]
 ]
};
export const chartExtras:Record<string,readonly {tier:number;q:Question}[]>=Object.fromEntries(Object.entries(charts).map(([name,rows])=>[name,rows.map(([title,by,url],i)=>({tier:i+1,q:{
 prompt:"Угадай песню по фрагменту.",choices:[title,...[1,2,3].map(offset=>rows[(i+offset)%rows.length][0])],correct:0,
 reference:url,djUrl:url,explanation:title+" · "+by+". В российском топе «Звука» в декабре 2026 года.",
}}))]));
