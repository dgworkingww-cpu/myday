import type {Question} from "../engine.ts";
import type {Topic} from "../rules.ts";
// Verified unusual 2026 world records, original prompts and wrong answers.
export const rewrite22Records:Record<string,{tier:number;q:Question}[]>={
 "Гиннесс, вы серьёзно?":[
  {tier:1,q:{prompt:"Кот Донат в декабре 2026 попал в книгу рекордов с результатом 82,7 дБ. Что он сделал?",choices:["Громко мяукнул","Скинул холодильник","Завёл мотоцикл","Мурлыкал на концерте"],correct:0,explanation:"Громкость мяуканья кота Donut измерили в Ноттингеме; 82,7 дБА. Соседям не позавидуешь.",reference:"https://www.guinnessworldrecords.com/news/2026/12/instagram-star-donut-is-officially-the-loudest-cat-in-the-world-after-record-meow"}},
  {tier:2,q:{prompt:"Комик Блейн поднялся на заснеженную вершину, чтобы 30 минут рассказывать шутки. На какую гору?",choices:["Эльбрус","Килиманджаро","Фудзи","Монблан"],correct:1,explanation:"Его стендап на вершине Килиманджаро официально получил рекорд высоты в 2026 году.",reference:"https://www.guinnessworldrecords.com/news/2026/12/american-comedian-climbs-kilimanjaro-to-break-record-with-comedy-in-the-clouds-set"}},
  {tier:3,q:{prompt:"Пёс Симба в июне 2026 за минуту положил в ванну 14 предметов. Что?",choices:["Мыло","Тапочки","Резиновых уточек","Пустые бутылки"],correct:2,explanation:"Рекорд пса Симбы — 14 резиновых уток за 60 секунд. Человек за это время обычно ищет полотенце.",reference:"https://www.guinnessworldrecords.com/world-records/780916-most-rubber-ducks-retrieved-by-a-dog-in-one-minute"}},
  {tier:4,q:{prompt:"Собака Джава в 2026 побила рекорд по домашней работе: 8 штук за минуту. Что она делала?",choices:["Сортировала носки","Мыла тарелки","Складывала тапочки","Вешала прищепки на верёвку"],correct:3,explanation:"Джава установила рекорд по числу прищепок на бельевой верёвке. У её хозяев явно меньше дел.",reference:"https://www.guinnessworldrecords.com/news/2026/11/clever-pup-javas-service-dog-training-leads-to-world-record-glory-with-very-unique-trick"}},
  {tier:5,q:{prompt:"Самая длинная шоколадная скульптура 2026 состояла из 22 частей по 160 кг. Что изображали эти части?",choices:["Вагоны поезда","Этажи небоскрёба","Брусья моста","Палубы корабля"],correct:0,explanation:"Шоколадный состав включал 22 вагона. На такую электричку лучше не опаздывать.",reference:"https://www.guinnessworldrecords.com/news/2026/12/best-world-records-of-2026-from-huge-chocolate-sculpture-to-woman-with-the-longest-hair"}}
 ]
};
export const rewrite22RecordsTopics:Record<string,Topic[]>={"Гиннесс, вы серьёзно?":["trend","culture"]};
