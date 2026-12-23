import type {Question} from "../engine.ts";

type Entry={tier:number;q:Question};
const clips=[
 ["mv1431","Чем угощают этого гурмана?","Фруктовым льдом","Красным перцем","Леденцом","Клубникой","Lurcher-frozen-lick.webm","HoppityHello","by-sa/4.0","оригинал"],
 ["mv1583","Как зовут вид этого рыжего пушистого товарища?","Красная панда","Енот","Росомаха","Лиса","Малая_панда_Red_panda.webm","Zelio007","by-sa/4.0","оригинал"],
 ["mv1450","Что вытворяет кот на бетонной площадке?","Перекатывается","Лезет на дерево","Тащит пакет","Гоняется за хвостом","Cat_Plays.webm","Riverarvi","by-sa/4.0","оригинал"],
 ["mv1507","Сколько капибар засветилось в кадре?","Две","Одна","Три","Четыре","Capybaras_at_Kaliningrad_Zoo.webm","Alexander Grebenkov","by/3.0","оригинал"],
 ["mv1545","Что держит чёрный пёс в замедленной погоне?","Мячик","Палку","Канат","Тапок","Goldendoodle_and_Black_Lab_puppies_playing_in_slow_motion.webm","Tim Sweet","by-sa/3.0","исходная замедленная съёмка"],
] as const;
export const inlineVideos14:Record<string,readonly Entry[]>={
 "Залипательные видосы":clips.map(([file,prompt,answer,a,b,c,source,creator,license,edit],i)=>({
   tier:i+1,q:{
    prompt,choices:[answer,a,b,c],correct:0,explanation:answer+".",
    media:{kind:"video",file:"media/"+file+".mp4",variant:"original"},
    credit:source.replaceAll("_"," ")+" — "+creator+"; 1–8 с, "+edit+", без звука, перекодировано; фрагмент на условиях исходной лицензии.",
    source:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(source),
    license:"https://creativecommons.org/licenses/"+license+"/",
   }
 }))
};
