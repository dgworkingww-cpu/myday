import type { Tuple } from "./editorial.ts";
import type { Question } from "../engine.ts";

const ru="https://www.mlg.ru/ratings/research/15270/";
const words="https://www.mlg.ru/ratings/research/15251/";
const tiktok="https://newsroom.tiktok.com/year-on-tiktok-2026-the-moments-we-already-miss?lang=en-GB";
export const studioMemes:Record<string,readonly Tuple[]>={
 "Это было в ленте":[
  ["Кто разговаривал на мемном «фа ватафа»?",["Ганвест","NILETTO","MACAN","Токсис"],0,"Ганвест. Звучит как пароль от вайфая.",1,ru],
  ["Чью беговую манеру передразнивали в Erling Core?",["Мбаппе","Холанда","Месси","Ямаля"],1,"Холанда. Чтобы повторить мем, мяч даже не нужен.",2,tiktok],
  ["Что зажимают рукой в Scuba Dance?",["Ухо","Рот","Нос","Глаза"],2,"Нос. Даже на поле танцор выглядит так, будто ныряет.",3,tiktok],
  ["Что надо прихлопнуть в эффекте Mosquito Squish?",["Муху","Паука","Осу","Комара"],3,"Комара. Единственный, которого можно прихлопнуть без пятна на стене.",4,tiktok],
  ["Что скорее всего означает «Коч братан» в чате?",["Спам ради троллинга","Заявку в друзья","Приглашение в игру","Назначение тренера"],0,"Это троллинг, не рабочее поручение.",5,ru],
 ],
 "Переведи с ленты":[
  ["Друг ответил «газ» на «едем за шаурмой?». Это…",["Погнали","Надо заправиться","Нужна кола","Давай отменим"],0,"«Погнали». Искать заправку не надо.",1,words],
  ["Кого назовут воздуханом в чате?",["Любителя проветривать","Того, кто обещает и не делает","Того, кто всегда офлайн","Человека со сломанным микрофоном"],1,"Слов много, а дел не дождёшься.",2,words],
  ["Что убирает выдуманный робот «пухосос»?",["Пыль с клавиатуры","Шерсть с дивана","Тополиный пух","Снег с машины"],2,"Тополиный пух. Для остального ещё три модели.",3,words],
  ["Друг в интернете изображает миллионера. Он…",["Шипперит","Фармит","Ребрендится","Ларпит"],3,"Ларпит: играет роль и выдаёт себя за другого.",4,words],
  ["Вертикальный сериал, серии по минуте. Это…",["Микродрама","Подкаст","Летсплей","Слайд-шоу"],0,"Микродрама: сериал для телефона, где эпизоды совсем короткие.",5,"https://corp.oup.com/news/shortlist-unveiled-for-oxford-word-of-the-year-2026/"],
 ],
};
const hits=[
 {title:"Запах духов",by:"MACAN, Полка",url:"https://zvuk.com/track/192857433",distractors:["Из-за тебя","Нас укроет ночь","Ничего не бойся, я с тобой"]},
 {title:"Земляк",by:"Koss, ПЛУТТО",url:"https://zvuk.com/track/186710578",distractors:["Весь этот мир","Забываю дышать","Украсть тебя"]},
 {title:"Международная",by:"Weeka",url:"https://zvuk.com/track/188648526",distractors:["Лампочки","Нравишься","Не могла я"]},
 {title:"Весь этот мир",by:"NEMIGA, Дорогой Дневник",url:"https://zvuk.com/track/184251139",distractors:["Дыхание города","Земляк","Времени вагон"]},
 {title:"ЗНАК",by:"Toxi$, Дора",url:"https://zvuk.com/track/184512337",distractors:["КИС Ю","Флирт","Мало 2.0"]},
] as const;
const cues=["Какой хит сейчас пошёл?","Угадай песню по фрагменту.","Что диджей поставил дальше?","Как называется этот припев?","Узнай хит с первых секунд."];
export const secondHitTheme="Хиты: ещё по одной";
export const secondHits:readonly {tier:number;q:Question}[]=hits.map((x,i)=>({tier:i+1,q:{
 prompt:cues[i],choices:[x.title,...x.distractors],correct:0,reference:x.url,djUrl:x.url,
 explanation:x.title+" · "+x.by+"."
}}));

type Song = readonly [title:string,artist:string,url:string];
const moreCharts:Record<string,readonly Song[]>={
 "Из топа на колонку":[
  ["Украсть тебя","МАЯК X","https://zvuk.com/track/188593280"],
  ["Сгореть","NAVAI","https://www.youtube.com/watch?v=ZE1Af3MPDE8"],
  ["Шадэ","By Индия, Xcho, МОТ","https://music.mts.ru/artist/1636897/albums/41920857/151020719"],
  ["ЭКСПОНАТ","MIA BOYKA","https://zvuk.com/track/180260193"],
  ["Феникс","BEARWOLF","https://zvuk.com/track/175307447"],
 ],
 "Лента на максималках":[
  ["А её демоны имба","NoНейма, ANAKIRA","https://zvuk.com/track/188973230"],
  ["Туча","Miyagi","https://zvuk.com/track/192618963"],
  ["МАТРИАРХАТ","Остап Парфёнов","https://zvuk.com/track/191643179"],
  ["Корабли","MACAN","https://www.youtube.com/watch?v=57J1dhqxnRE"],
  ["Божья коровка","Хаски","https://zvuk.com/track/191712212"],
 ],
 "TikTok: мировой топ":[
  ["hate that i made you love me","Ariana Grande","https://www.youtube.com/watch?v=82-jTNka3uc"],
  ["Raindance","Dave, Tems","https://www.youtube.com/watch?v=SOJpE1KMUbo"],
  ["Stateside + Zara Larsson","PinkPantheress, Zara Larsson","https://zvuk.com/track/174086447"],
  ["REDRED","CORTIS","https://music.apple.com/us/music-video/redred/1894784433"],
  ["PINKY UP","KATSEYE","https://www.youtube.com/watch?v=7F1ET2XHQfk"],
 ],
};
const moreCues=[
 ["Как называется трек, который сейчас крутится?","Что диджей вкинул в очередь?","Угадай музыку с этого фрагмента.","Узнай трек, пока не кончился припев.","Что играет на колонке?"],
 ["Какую песню сейчас крутит ведущий?","Назови трек, пока играет.","Как называется песня у диджея?","Какой хит играет сейчас?","Что за песня у нас в колонке?"],
 ["Какой хит мирового TikTok включили?","Узнай трек из мировой ленты.","Как называется этот звук из TikTok?","Что за хит из глобальных трендов?","Какая песня играет в этом фрагменте?"],
];
// The DJ title index is kept server-side. The app plays links to licensed
// platforms, never a copied master or stripped-down provider player.
export const moreHits=Object.fromEntries(Object.entries(moreCharts).map(([name,songs],n)=>[name,songs.map(([title,by,url],i)=>({
 tier:i+1,
 q:{
  prompt:moreCues[n][i],choices:[title,...[1,2,3].map(offset=>songs[(i+offset)%songs.length][0])],correct:0,
  reference:url,djUrl:url,explanation:title+" · "+by+(n===2?". По итоговому мировому списку TikTok 2026 года.":". В российском чарте 22 декабря."),
 } satisfies Question
}))])) as Record<string,readonly {tier:number;q:Question}[]>;
