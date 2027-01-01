import {catalog54,choices54} from "./local-editorial-54.ts";
import {catalog53,choices53} from "./local-editorial-53.ts";
import {catalog52,choices52} from "./local-editorial-52.ts";
import {catalog51,choices51} from "./local-editorial-51.ts";
import {catalog50,choices50} from "./local-editorial-50.ts";
import {catalog49,choices49} from "./local-editorial-49.ts";
import {catalog48,choices48} from "./local-editorial-48.ts";
import {catalog47,choices47} from "./local-editorial-47.ts";
import {catalog46,choices46} from "./local-editorial-46.ts";
import {catalog45,choices45} from "./local-editorial-45.ts";
import {catalog44,choices44} from "./local-editorial-44.ts";
import {catalog43,choices43} from "./local-editorial-43.ts";
import {catalog42,choices42} from "./local-editorial-42.ts";
import {catalog41,choices41} from "./local-editorial-41.ts";
import {catalog40,choices40} from "./local-editorial-40.ts";
import {catalog39,choices39} from "./local-editorial-39.ts";
import {catalog38,choices38} from "./local-editorial-38.ts";
import {catalog37,choices37} from "./local-editorial-37.ts";
import {catalog36,choices36} from "./local-editorial-36.ts";
import {catalog35,choices35} from "./local-editorial-35.ts";
import {catalog34,choices34} from "./local-editorial-34.ts";
import {catalog33,choices33} from "./local-editorial-33.ts";
import {catalog32,choices32} from "./local-editorial-32.ts";
import {catalog31,choices31} from "./local-editorial-31.ts";
import {catalog30,choices30} from "./local-editorial-30.ts";
import {catalog29,choices29} from "./local-editorial-29.ts";
import {catalog28,choices28} from "./local-editorial-28.ts";
import {catalog27,choices27} from "./local-editorial-27.ts";
import {catalog26,choices26} from "./local-editorial-26.ts";
import {catalog25,choices25} from "./local-editorial-25.ts";
import {catalog24,choices24} from "./local-editorial-24.ts";
import {holiday23,holidayFinal23} from "./local-holiday-23.ts";
import type { Category, Clue, Game } from "./svoyak.ts";
import {localEditorial22,localFinals22} from "./local-editorial-22.ts";
import {localEditorial21,localFinals21} from "./local-editorial-21.ts";
import {localEditorial20,localFinals20} from "./local-editorial-20.ts";
import {localEditorial19,localFinals19} from "./local-editorial-19.ts";
import {localEditorial18,localFinals18} from "./local-editorial-18.ts";
import { localEditorial17,localFinals17 } from "./local-editorial-17.ts";
import { localEditorial16,localFinals16 } from "./local-editorial-16.ts";
import { localMedia15,localText15 } from "./local-inline-15.ts";
import { localMedia14,localText14 } from "./local-inline-14.ts";
import { localInlineMedia,localInlineText,localInlineFinals } from "./local-inline.ts";
import { BANK, FINAL } from "./bank.ts";
import { localPartyGroups,localPartyFinal } from "./local-party.ts";

type Row=readonly [string,readonly string[],number,string,Clue["media"]?];
const q=([prompt,choices,answer,explanation,media]:Row):Clue=>({prompt,choices:[...choices],answer,explanation,media});
const audio=(i:string):Clue["media"]=>({kind:"audio",file:"media/beat-"+i+".mp3"});
const video=(i:string):Clue["media"]=>({kind:"video",file:"media/short-v"+i+".mp4"});
const rows:Record<string,readonly Row[]>={
 "Кто включил пуши?":[
  ["Поставил беседу на мьют. Что спрятал: чат или уведомления?",["Уведомления","Чат","Все сообщения","Историю поиска"],0,"Чат остаётся. Мьют глушит уведомления о нём."],
  ["Прислал другу не ссылку, а скрин. Почему другу нечего нажать?",["Ссылка стала частью картинки","Ему нужен VPN","Ссылка у друга просрочилась","Нужен админ"],0,"На обычном скриншоте адрес просто нарисован пикселями."],
  ["Сообщение закрепили. Что меняется для участников?",["Оно доступно из закрепов","Оно исчезает из чата","Все читают его вслух","Его нельзя открыть"],0,"Закреп закрепляет быстрый доступ, а не превращает сообщение в объявление от всех."],
  ["Где отличишь живую трансу от записи, если обе стартуют в 20:00?",["На записи нельзя изменить уже снятый кадр по просьбе зрителя","На трансе всегда ярче картинка","У записи всегда есть субтитры","У трансы нет названия"],0,"На живой эфир зритель может повлиять, когда участники реагируют на чат."],
  ["Нужна ссылка на конкретную секунду ролика, а не просто на его страницу. Что добавить?",["Момент воспроизведения","Имя зрителя","Название на английском","Цвет субтитров"],0,"Ссылка с таймкодом открывает нужное место."],
 ],
 "Пати: без тимкилла":[
  ["Напарник пишет «GG» сразу после игры. Что обычно означает сокращение?",["Хорошая игра","Иду в магазин","Где голос","Вышел из чата"],0,"GG — good game."],
  ["Смотришь запись от лица другого игрока. Как обычно называют такой ракурс в подписи?",["POV","AFK","DLC","FOV"],0,"POV — точка зрения. FOV обозначает размер поля зрения."],
  ["Что обычно делает зритель в режиме spectator?",["Смотрит игру, не управляя участником","Выдаёт предметы команде","Запускает патч","Рисует новую карту"],0,"Зритель наблюдает за игрой, а не играет за участника."],
  ["Играешь в комнате с друзьями, но чужие не должны находить её в списке. Какую настройку ищешь?",["Приватная комната","Графика ультра","Автоприцел","Язык меню"],0,"Приватность комнаты управляет видимостью и входом."],
  ["В игре сказали «нерфнули». Что сделали с предметом, если раньше он был слишком сильным?",["Ослабили","Усилили","Перевели название","Скопировали в инвентаре"],0,"Нерф снижает силу предмета или персонажа."],
 ],
 "Почему это из рекомендаций":[
  ["Как зовут жест-мем, в котором ладони ходят вверх-вниз?",["6–7","52","404","322"],0,"Это 6–7; у самого жеста нет одного прикладного значения."],
  ["Люди пишут «POV: ты — последний кусочек пиццы». Кто должен быть за камерой для буквального POV?",["Тот самый кусочек","Курьер","Пиццайоло","Кассир"],0,"Строго говоря, POV здесь вид из глаз того, кого назвали."],
  ["В ролике человек прыгает, и после склейки на нём другая куртка. Что создаёт иллюзию мгновенной смены?",["Склейка на одинаковом движении","Автосубтитры","Фильтр света","Выключенный микрофон"],0,"Совпадающий момент прыжка скрывает переход между дублями."],
  ["Клип начинается с реакции, а сам повод показывают ближе к концу. Что зритель получает первым?",["Эмоцию, но не её причину","Полный контекст","Биографию автора","Список подписчиков"],0,"Такой монтаж оставляет открытым вопрос «на что он так реагирует?»."],
  ["Вертикальное видео надо обрезать под широкую заставку. Что можно потерять, не заметив?",["Текст или лица сверху и снизу","Только звук","Только обложку альбома","Дату публикации в профиле"],0,"Кадрирование в широкий формат срезает верх и низ исходного вертикального кадра."],
 ],
 "Бит или показалось?":[
  ["В первом бите низкое «бум» и высокие хлопки. Что звучит ниже?",["Бочка","Хлопок","Они на одной высоте","Голоса"],0,"Бочка здесь даёт низкие басовые удары.",audio("01")],
  ["Что похоже на перкуссионный колокольчик, а не на голос?",["Звонкая мелодия поверх ритма","Низкие удары","Пауза перед ответом","Шорох между нотами"],0,"Яркий звенящий лид синтезирован с тембром ковбелла.",audio("02")],
  ["Во второй половине этого бита что стало плотнее?",["Удары малого барабана","Полная тишина","Мелодия исчезла","Голос стал шёпотом"],0,"Звонкие удары малого барабана во второй части идут чаще.",audio("03")],
  ["Что в этом бите нарезали и повторяли короткими кусками?",["Вокальное «а»","Фразу из интервью","Смех толпы","Гитарное соло"],0,"Повторяется короткий синтетический голосовой звук.",audio("04")],
  ["Пять нот реверснутой мелодии превращаются в подъём или спуск?",["Спуск","Подъём","Один тон","Чередование через одну"],0,"Каждая следующая из пяти нот звучит ниже предыдущей.",audio("05")],
 ],
 "Шорт на паузе":[
  ["Какой значок заранее спойлерит концовку ролика?",["Перечёркнутый микрофон","Батарейка","Пин на карте","Включённая камера"],0,"Перечёркнутый микрофон подсказывает, что рассказ не попадает в звонок.",video("071")],
  ["В ролике сам себе подписчик. Откуда пришло уведомление?",["Со второго аккаунта","Из чата соседей","Из магазина","От службы поддержки"],0,"После разворота пуша появляется подпись про второй аккаунт.",video("184")],
  ["Герой прыгает ради монтажного перехода. Что сообщает телефон?",["Память заполнена","Связь потеряна","Скачивание завершено","Камера сохранена"],0,"В конце вместо эффектной склейки показывается, что память заполнена.",video("296")],
  ["Что именно делают ладони в этом шорте?",["Чередуются по высоте","Хлопают друг об друга","Рисуют круг","Закрывают лицо"],0,"Одна ладонь поднимается, другая опускается, затем наоборот.",video("408")],
  ["Аура героя после «ПИК» пошла вверх или вниз?",["Вниз","Вверх","Не поменялась","Счёт исчез"],0,"После отказа карты знак на плашке меняется на минус.",video("513")],
 ],
 "Стрим уже начался":[
  ["На эфире ведущий закрепил сообщение будущего гостя. Может ли гость всё ещё не появиться?",["Да, закреп не гарантирует присутствия","Нет, закреп автоматически зовёт в эфир","Нет, гостя добавили в кадр","Только если заблокировали чат"],0,"Закреп и реальное подключение к эфиру — разные действия."],
  ["Кто на прямом эфире обычно общается со зрителями от имени канала?",["Ведущий","Люба́я музыка на заставке","Человек с лучшим пингом","Первый подписчик автоматически"],0,"Ведущий обращается к зрителям, а другие помогают по роли."],
  ["На эфире человеку видно экран друга, но он не может двигать курсором. Что больше всего похоже на включённый режим?",["Демонстрация экрана без удалённого управления","Передача аккаунта","Запись реакции","Виртуальная камера"],0,"Обычная демонстрация экрана транслирует изображение, не давая управление."],
  ["Чат голосует четырьмя реакциями. Что важнее для честного результата?",["Не считать повторные нажатия одного человека несколько раз","Все реакции должны быть красными","Голосование в полдень","Автор должен проголосовать первым"],0,"Если правило «один человек — один голос», повторную реакцию нельзя считать новым человеком."],
  ["Канал выпускает запись прямого эфира после эфира. Как это обычно называется?",["Вод / VOD","Бан","Пинг","Брейкдаун"],0,"VOD — запись, которую можно посмотреть по запросу."],
 ],
 "На кухне у инфлюенсера":[
  ["Друг поставил 0,5× на голосовом. Что услышишь?",["Речь медленнее","Речь вдвое громче","Обратный звук","Речь без гласных"],0,"Коэффициент 0,5× замедляет воспроизведение."],
  ["Что стоит снять первым, если хочешь сделать ролик «до и после»?",["Состояние «до»","Чужую реакцию","Результат «после»","Субтитры"],0,"Без исходного состояния сравнение превращается в «после и после»."],
  ["На обложке ролика текст «я удалил игру», но внутри он удаляет только ярлык. Что обещание не выполняет?",["Удаление самой игры","Удаление картинки ярлыка","Наличие клипа","Игра была установлена"],0,"Удалить ярлык и удалить приложение — разные вещи."],
  ["Какая из этих видимых частей ролика нужна тем, кто смотрит без звука?",["Субтитры","Высокая громкость","Панорама аудио","Дополнительные басы"],0,"Субтитры передают речь визуально."],
  ["На телефоне сразу две звуковые дорожки, но друг слышит только музыку. Что ему нужно проверить первым?",["Выбрана ли дорожка с голосом","Цвет обложки","Формат имени видео","Сколько людей в чате"],0,"Если есть отдельные дорожки, неправильный выбор может оставить только музыку."],
 ],
};
const groups:Category[]=Object.entries(rows).map(([title,items])=>({title,clues:items.map(q)}));
const finals:Clue[]=[
 q(["Ты смонтировал ответ до вопроса и выложил оба кадра. Зачем проиграть их с начала перед отправкой?",["Проверить смысл в нужном порядке","Увеличить громкость","Сменить сеть","Сохранить батарею"],0,"Просмотр с самого начала помогает поймать перепутанный порядок до публикации."]),
 q(["Чат получил спойлер в заголовке, а его текст скрыли под плашкой. Спасает ли плашка?",["Нет: спойлер уже в заголовке","Да: заголовок никто не читает","Да, но только на телефоне","Да, если добавить смайл"],0,"Отдельная плашка не прячет текст, доступный рядом с ней."]),
];
export function localDeck(game?:Pick<Game,"edition"|"seed"|"mood"|"themes24">|null):{groups:Category[];final:Clue}{
 if(game?.edition==="party-inline-v12"||game?.edition==="party-inline-v13"||game?.edition==="party-inline-v14"||game?.edition==="party-inline-v15"||game?.edition==="party-inline-v16"||game?.edition==="party-inline-v17"||game?.edition==="party-inline-v18"||game?.edition==="party-inline-v19"||game?.edition==="party-inline-v20"||game?.edition==="party-inline-v21"||game?.edition==="party-inline-v22"||game?.edition==="party-inline-v23"||game?.edition==="party-inline-v24"||game?.edition==="party-inline-v25"||game?.edition==="party-inline-v26"||game?.edition==="party-inline-v27"||game?.edition==="party-inline-v28"||game?.edition==="party-inline-v29"||game?.edition==="party-inline-v30"||game?.edition==="party-inline-v31"||game?.edition==="party-inline-v32"||game?.edition==="party-inline-v33"||game?.edition==="party-inline-v34"||game?.edition==="party-inline-v35"||game?.edition==="party-inline-v36"||game?.edition==="party-inline-v37"||game?.edition==="party-inline-v38"||game?.edition==="party-inline-v39"||game?.edition==="party-inline-v40"||game?.edition==="party-inline-v41"||game?.edition==="party-inline-v42"){
 const catalog=game.edition==="party-inline-v42"?catalog54:game.edition==="party-inline-v41"?catalog53:game.edition==="party-inline-v40"?catalog52:game.edition==="party-inline-v39"?catalog51:game.edition==="party-inline-v38"?catalog50:game.edition==="party-inline-v37"?catalog49:game.edition==="party-inline-v36"?catalog48:game.edition==="party-inline-v35"?catalog47:game.edition==="party-inline-v34"?catalog46:game.edition==="party-inline-v33"?catalog45:game.edition==="party-inline-v32"?catalog44:game.edition==="party-inline-v31"?catalog43:game.edition==="party-inline-v30"?catalog42:game.edition==="party-inline-v29"?catalog41:game.edition==="party-inline-v28"?catalog40:game.edition==="party-inline-v27"?catalog39:game.edition==="party-inline-v26"?catalog38:game.edition==="party-inline-v25"?catalog37:game.edition==="party-inline-v24"?catalog36:game.edition==="party-inline-v23"?catalog35:game.edition==="party-inline-v22"?catalog34:game.edition==="party-inline-v21"?catalog33:game.edition==="party-inline-v20"?catalog32:game.edition==="party-inline-v19"?catalog31:game.edition==="party-inline-v18"?catalog30:game.edition==="party-inline-v17"?catalog29:game.edition==="party-inline-v16"?catalog28:game.edition==="party-inline-v15"?catalog27:game.edition==="party-inline-v14"?catalog26:game.edition==="party-inline-v13"?catalog25:catalog24, choices=game.edition==="party-inline-v42"?((c:Parameters<typeof choices54>[0])=>choices54(c,game.themes24)):game.edition==="party-inline-v41"?((c:Parameters<typeof choices53>[0])=>choices53(c,game.themes24)):game.edition==="party-inline-v40"?((c:Parameters<typeof choices52>[0])=>choices52(c,game.themes24)):game.edition==="party-inline-v39"?((c:Parameters<typeof choices51>[0])=>choices51(c,game.themes24)):game.edition==="party-inline-v38"?((c:Parameters<typeof choices50>[0])=>choices50(c,game.themes24)):game.edition==="party-inline-v37"?((c:Parameters<typeof choices49>[0])=>choices49(c,game.themes24)):game.edition==="party-inline-v36"?((c:Parameters<typeof choices48>[0])=>choices48(c,game.themes24)):game.edition==="party-inline-v35"?((c:Parameters<typeof choices47>[0])=>choices47(c,game.themes24)):game.edition==="party-inline-v34"?((c:Parameters<typeof choices46>[0])=>choices46(c,game.themes24)):game.edition==="party-inline-v33"?((c:Parameters<typeof choices45>[0])=>choices45(c,game.themes24)):game.edition==="party-inline-v32"?((c:Parameters<typeof choices44>[0])=>choices44(c,game.themes24)):game.edition==="party-inline-v31"?((c:Parameters<typeof choices43>[0])=>choices43(c,game.themes24)):game.edition==="party-inline-v30"?((c:Parameters<typeof choices42>[0])=>choices42(c,game.themes24)):game.edition==="party-inline-v29"?((c:Parameters<typeof choices41>[0])=>choices41(c,game.themes24)):game.edition==="party-inline-v28"?((c:Parameters<typeof choices40>[0])=>choices40(c,game.themes24)):game.edition==="party-inline-v27"?((c:Parameters<typeof choices39>[0])=>choices39(c,game.themes24)):game.edition==="party-inline-v26"?((c:Parameters<typeof choices38>[0])=>choices38(c,game.themes24)):game.edition==="party-inline-v25"?((c:Parameters<typeof choices37>[0])=>choices37(c,game.themes24)):game.edition==="party-inline-v24"?((c:Parameters<typeof choices36>[0])=>choices36(c,game.themes24)):game.edition==="party-inline-v23"?((c:Parameters<typeof choices35>[0])=>choices35(c,game.themes24)):game.edition==="party-inline-v22"?((c:Parameters<typeof choices34>[0])=>choices34(c,game.themes24)):game.edition==="party-inline-v21"?((c:Parameters<typeof choices33>[0])=>choices33(c,game.themes24)):game.edition==="party-inline-v20"?((c:Parameters<typeof choices32>[0])=>choices32(c,game.themes24)):game.edition==="party-inline-v19"?((c:Parameters<typeof choices31>[0])=>choices31(c,game.themes24)):game.edition==="party-inline-v18"?((c:Parameters<typeof choices30>[0])=>choices30(c,game.themes24)):game.edition==="party-inline-v17"?((c:Parameters<typeof choices29>[0])=>choices29(c,game.themes24)):game.edition==="party-inline-v16"?((c:Parameters<typeof choices28>[0])=>choices28(c,game.themes24)):game.edition==="party-inline-v15"?((c:Parameters<typeof choices27>[0])=>choices27(c,game.themes24)):game.edition==="party-inline-v14"?((c:Parameters<typeof choices26>[0])=>choices26(c,game.themes24)):game.edition==="party-inline-v13"?choices25:choices24;
 const context=game.mood==="hot"?"adult":game.mood==="stream"?"memes":game.mood??"party";
 let seed=game.seed>>>0; const shuffle=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
 const selected=choices(context).filter(n=>!game.themes24?.length||game.themes24.includes(n));
 const randomize=(q:Clue)=>{const correct=q.choices[q.answer],choices=shuffle(q.choices);return {...q,choices,answer:choices.indexOf(correct)};};
 const ordered=shuffle(selected);
 const anchor=context==="holiday"||context==="party"||context==="memes"||context==="mix"?[ordered.find(n=>catalog[n].every(({q})=>q.photo)),ordered.find(n=>catalog[n].every(({q})=>q.media?.kind==="audio")),ordered.find(n=>catalog[n].every(({q})=>q.media?.kind==="video"))].filter((n):n is string=>!!n):[];
 const selectedSix=shuffle([...anchor,...ordered.filter(n=>!anchor.includes(n)).slice(0,6-anchor.length)]);
 const groups=selectedSix.map(title=>({title,clues:[1,2,3,4,5].map(t=>randomize(shuffle(catalog[title].filter(q=>q.tier===t))[0].q))}));
 const final=localDeck({...game,edition:"party-inline-v11",mood:game.mood==="mix"?"party":game.mood}).final;
 return {groups,final};
 }
 if(game?.edition==="party-inline-v11"){
  if(game.mood!=="holiday")return localDeck({...game,edition:"party-inline-v10"});
  let seed=game.seed>>>0;
  const sh=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
  const adapt=(q:typeof holidayFinal23[number]):Clue=>{const answer=q.choices[q.correct],choices=sh(q.choices);return {...q,choices,answer:choices.indexOf(answer)};};
  const shuffled=sh(Object.entries(holiday23));
  const groups=sh([...shuffled.filter(([,rows])=>rows.every(({q})=>q.photo||q.media)),...shuffled.filter(([,rows])=>rows.every(({q})=>!q.photo&&!q.media)).slice(0,3)]).map(([title,rows])=>({title,clues:rows.map(({q})=>adapt(q))}));
  return {groups,final:adapt(holidayFinal23[(game.seed>>>5)%holidayFinal23.length])};
 }

 if(game?.edition==="party-inline-v5"||game?.edition==="party-inline-v6"||game?.edition==="party-inline-v7"||game?.edition==="party-inline-v8"||game?.edition==="party-inline-v9"||game?.edition==="party-inline-v10"){
  const mood=game.mood??"party";
  let seed=game.seed>>>0;
  const shuffle=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
  const pool=(game.edition==="party-inline-v10"?localEditorial22:game.edition==="party-inline-v9"?localEditorial21:game.edition==="party-inline-v8"?localEditorial20:game.edition==="party-inline-v7"?localEditorial19:game.edition==="party-inline-v6"?localEditorial18:localEditorial17).filter(g=>{
   const hot=g.topics.includes("dark"),smart=g.topics.includes("logic")&&!hot;
   return mood==="hot"?hot:mood==="smart"?smart:mood==="stream"?(!hot&&!smart&&g.topics.some(x=>["trend","tiktok","video","hits","audio"].includes(x))):!hot&&!smart;
  });
  const pack=mood==="hot"?"dark":mood==="smart"?"classic":mood==="stream"?"stream":"mix";
  let selected=shuffle(pool);
  if(mood==="party"||mood==="stream"){
   const picture=selected.find(g=>g.clues.every(q=>q.photo));
   const audio=selected.find(g=>g.clues.every(q=>q.media?.kind==="audio"));
   const video=selected.find(g=>g.clues.every(q=>q.media?.kind==="video"));
   const text=selected.filter(g=>g.clues.every(q=>!q.photo&&!q.media));
   const visual=(game.seed&3)===0?[picture,audio]:[picture,audio,video];
   selected=[...visual.filter((g):g is NonNullable<typeof g>=>!!g),...text].slice(0,6);
  }else selected=selected.slice(0,6);
  const groups=shuffle(selected).map(({title,clues})=>({title,clues:[1,2,3,4,5].map(t=>shuffle(clues.filter(q=>q.tier===t))[0])}));
  const finals=game.edition==="party-inline-v10"?localFinals22:game.edition==="party-inline-v9"?localFinals21:game.edition==="party-inline-v8"?localFinals20:game.edition==="party-inline-v7"?localFinals19:game.edition==="party-inline-v6"?localFinals18:localFinals17;
  const final=finals[pack][(game.seed>>>5)%finals[pack].length];
  if(game.edition==="party-inline-v6"||game.edition==="party-inline-v7"||game.edition==="party-inline-v8"||game.edition==="party-inline-v9"||game.edition==="party-inline-v10"){
   const randomize=(q:Clue)=>{const correct=q.choices[q.answer],choices=shuffle(q.choices);return {...q,choices,answer:choices.indexOf(correct)};};
   return {groups:groups.map(g=>({...g,clues:g.clues.map(randomize)})),final:randomize(final)};
  }
  return {groups,final};
 }
 if(game?.edition==="party-inline-v4"){
  const mood=game.mood??"party";
  let seed=game.seed>>>0;
  const shuffle=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
  const text=localEditorial16.filter(g=>{
   const hot=g.topics.includes("dark"),smart=g.topics.includes("logic")&&!hot;
   return mood==="hot"?hot:mood==="smart"?smart:mood==="stream"?(!hot&&!smart&&g.topics.some(x=>["trend","tiktok","video","hits","audio"].includes(x))):!hot&&!smart;
  });
  const pack=mood==="hot"?"dark":mood==="smart"?"classic":mood==="stream"?"stream":"mix";
  const media=localMedia15.map(g=>g.title==="Фонк 2026: угадай эффект"?{...g,title:"На слух: что изменилось?"}:g);
  const groups=mood==="hot"||mood==="smart"?shuffle(text).slice(0,6):[...media,...shuffle([...localText15,...text]).slice(0,4)];
  return {groups:shuffle(groups),final:localFinals16[pack][(game.seed>>>5)%localFinals16[pack].length]};
 }
 if(game?.edition==="party-inline-v3"){
  let seed=game.seed>>>0;
  const shuffle=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
  const freshChart=shuffle(localText15.slice(0,2))[0];
  const freshMeme=shuffle(localText15.slice(2))[0];
  const text=shuffle([...localText15,...localText14].filter(g=>g!==freshChart&&g!==freshMeme));
  return {groups:shuffle([...localMedia15,freshChart,freshMeme,...text.slice(0,2)]),final:localInlineFinals[(game.seed>>>5)%localInlineFinals.length]};
 }
 if(game?.edition==="party-inline-v2"){
  let seed=game.seed>>>0;
  const shuffle=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
  const media=[...localInlineMedia,...localMedia14];
  const audio=shuffle(media.filter(g=>g.clues.every(q=>q.media?.kind==="audio")))[0];
  const video=shuffle(media.filter(g=>g.clues.every(q=>q.media?.kind==="video")))[0];
  return {groups:shuffle([audio,video,...shuffle([...localInlineText,...localText14]).slice(0,4)]),final:localInlineFinals[(game.seed>>>5)%localInlineFinals.length]};
 }
 if(game?.edition==="party-inline-2026"){
  let seed=game.seed>>>0;
  const shuffle=<T>(values:T[]):T[]=>{const out=[...values];for(let i=out.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1),t=out[i];out[i]=out[j];out[j]=t;}return out;};
  return {groups:shuffle([...localInlineMedia,...shuffle(localInlineText).slice(0,4)]),final:localInlineFinals[(game.seed>>>5)%localInlineFinals.length]};
 }
 if(game?.edition==="party-2026")return {groups:localPartyGroups,final:localPartyFinal};
 if(game?.edition!=="youth-2026")return {groups:BANK,final:FINAL};
 // The catalog ID pins the candidates; the saved seed pins the ordering and final.
 const ordered=[...groups];
 let seed=game.seed>>>0;
 for(let i=ordered.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=seed%(i+1),tmp=ordered[i];ordered[i]=ordered[j];ordered[j]=tmp;
 }
 return {groups:ordered.slice(0,6),final:finals[(game.seed>>>5)%finals.length]};
}
