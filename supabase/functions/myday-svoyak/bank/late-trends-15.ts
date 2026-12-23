import type {Question} from "../engine.ts";
type Entry={tier:number;q:Question};
type Row=readonly [string,string,string,string,string,string];
const chart="https://blog.upsound.ai/charts/";
const vk="https://top200chart.ru/";
const memes="https://www.mlg.ru/ratings/research/15270/";
const globalTiktok="https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en";
function group(source:string,rows:readonly Row[]):readonly Entry[]{
  return rows.map(([prompt,answer,a,b,c,explanation],i)=>({tier:i+1,q:{prompt,choices:[answer,a,b,c],correct:0,explanation,reference:source}}));
}
// Snapshot of ranks on 23 December 2026; source is an independent chart snapshot,
// not the official TikTok Russia ranking. Questions avoid volatile exact ranks.
export const lateTrends15:Record<string,readonly Entry[]>={
 "Плейлист прямо сегодня":group(chart,[
  ["Кто записал «Нас укроет ночь» с MACAN?","Kiliana","Полка","Дора","YASMI","MACAN и Kiliana. Трек на вершине снимка Яндекс-чарта от 23.12.2026."],
  ["Чей трек «Международная» сейчас в топе?","Weeka","NOНейма","MACAN","VILLIAN","Weeka. По снимку UpSound Research от 23.12.2026."],
  ["Какой артист выпустил «Goodbye America»?","MACAN","NAVAI","Jah Khalib","Toxi$","MACAN. По снимку UpSound Research от 23.12.2026."],
  ["С кем MACAN записал «tipa»?","YASMI","Полка","Kiliana","Side Step","MACAN и YASMI. По снимку UpSound Research от 23.12.2026."],
  ["Кто на фите у ICEGERGERT в «Не виновен»?","A-THIS 52","OG Buda","Koss","madk1d","ICEGERGERT и A-THIS 52. По снимку UpSound Research от 23.12.2026."]
 ]),
 "Топ VK: кто на фите":group(vk,[
  ["Кто с Еленой Народной поёт «Нравишься»?","Чёрный капитал","Марат Альборов","Космонавтов Нет","ПЛУТТО","Чёрный капитал и Елена Народная. Снимок VK-чарта от 23.12.2026."],
  ["Кто с Koss записал «Земляк»?","ПЛУТТО","Side Step","Даник","Полка","Koss и ПЛУТТО. Снимок VK-чарта от 23.12.2026."],
  ["Кто вместе с NEXTIME на треке «КИС Ю»?","Даник","YASMI","A-THIS 52","madk1d","NEXTIME и Даник. Снимок VK-чарта от 23.12.2026."],
  ["Кто с Маратом Альборовым исполняет «По барам»?","Альберт Назранов","Леша СМИ","Егор Крид","Артур Пирожков","Марат Альборов и Альберт Назранов. Снимок VK-чарта от 23.12.2026."],
  ["Кто с Полкой на треке «Омут»?","YASMI","Kiliana","Дора","VILLIAN","Полка и YASMI. Снимок VK-чарта от 23.12.2026."]
 ]),
 "Мемы, которые пережили 2026":group(memes,[
  ["Что за зверь: львиная голова, тело зайца?","Черемша","Котость","Плаксик","Бурмалда","Черемша. Мем вошёл в топ русскоязычных соцмедиа 2026."],
  ["В тренде «Вот такая вот фигня, собачка» кто говорит?","Тигр","Капибара","Лиса","Пингвин","Тигр разговаривает с собакой. По рейтингу Медиалогии."],
  ["Как называется эстетика бесконечных пустых комнат?","Бекрумс","Сикс-севен","Бурмалда","Мукбанг","Бекрумс. Интерес вспыхнул с одноимённым фильмом."],
  ["«Возьми телефон, детка» — чей вирусный фрагмент?","Toxi$","Ганвест","MACAN","OG Buda","Toxi$; мем связан с клипом Nobody."],
  ["Кто стал интернет-феноменом после выкрика имени на стриме?","Данил Колбасенко","Марат Альборов","Эрлинг Холанд","Виллиан","Данил Колбасенко. По рейтингу Медиалогии."]
 ]),
 "TikTok: мир в 2026":group(globalTiktok,[
  ["Как звали обезьянку, покорившую ленты TikTok в 2026?","Punch","Kiki","Bongo","Coco","Punch. TikTok Newsroom назвал его одним из трендов года."],
  ["Чей трек «Raindance» занял 2-ю строчку мирового TikTok за 2026?","Dave & Tems","Zara Larsson","Ariana Grande","CORTIS","Dave и Tems. Официальный мировой итог TikTok 2026."],
  ["Какой трек Арианы Гранде возглавил мировой TikTok 2026?","hate that i made you love me","yes, and?","7 rings","positions","Официальный итог TikTok 2026."],
  ["Топ-артист мирового TikTok 2026 — корейская группа. Какая?","CORTIS","BTS","BLACKPINK","Stray Kids","CORTIS. Итог TikTok Newsroom."],
  ["Какой танцевальный трек подхватили под трендом Doobie Scoot Canoe?","Gut Genug","Raindance","REDRED","Quiet on the Creek","Gut Genug. Официальный годовой итог TikTok."]
 ])
};
