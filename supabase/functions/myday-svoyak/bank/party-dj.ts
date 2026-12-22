import type { Question } from "../engine.ts";

const hits=[
 {title:"ДИНАСТИЯ",by:"VILLIAN, madk1d",url:"https://www.youtube.com/watch?v=J7NFL-eOxiQ",distractors:["8 миля","НЕпара","КИС Ю"]},
 {title:"Нас укроет ночь",by:"MACAN, Kiliana",url:"https://www.youtube.com/watch?v=nLKl9yWRTy0",distractors:["Запах духов","Корабли","Terminal C"]},
 {title:"КИС Ю",by:"NEXTIME, Даник",url:"https://www.youtube.com/watch?v=9qDC1yO7-D8",distractors:["Кинула","Нравишься","Земляк"]},
 {title:"Не виновен",by:"ICEGERGERT, A-THIS 52",url:"https://www.youtube.com/watch?v=uyiX_2QFWoc",distractors:["БАНК","Корпорация","Под капюшоном"]},
 {title:"НЕпара",by:"OG Buda",url:"https://www.youtube.com/watch?v=olAURjgzQAI",distractors:["Тетива","yessirski","Дожди-пистолеты"]},
] as const;
const cues=["Что сейчас играет?","Как называется этот трек?","Угадай трек на слух.","Что включил диджей?","Узнаёшь? Назови трек."];
export const hitTheme="Угадай трек из чартов";
export const djCards:readonly {tier:number;q:Question}[]=hits.map((x,i)=>({tier:i+1,q:{
 prompt:cues[i],choices:[x.title,...x.distractors],correct:0,reference:x.url,djUrl:x.url,
 explanation:x.title+" · "+x.by+"."
}}));
