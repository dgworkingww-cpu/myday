import type {Question} from "../engine.ts";

type Entry={tier:number;q:Question};
const music=[
 ["ia391","Как называется эта музыка из мемов?","Monkeys Spinning Monkeys","Sneaky Snitch","Carefree","Fluffing a Duck","USUAN1400011","original","обычный фрагмент"],
 ["ia843","Какую мемную мелодию превратили в звук старой приставки?","Fluffing a Duck","Sneaky Snitch","Carefree","Scheming Weasel","USUAN1100768","8bit","эффект 8 бит (биткраш)"],
 ["ia572","Какая музыка играет задом наперёд?","Sneaky Snitch","Monkeys Spinning Monkeys","Scheming Weasel","Carefree","USUAN1100772","reverse","реверс"],
 ["ia216","Как называется замедленная мелодия?","Carefree","Fluffing a Duck","Scheming Weasel","Monkeys Spinning Monkeys","USUAN1400037","slow","замедление"],
 ["ia619","Угадай забавную мелодию с ускорением.","Scheming Weasel","Sneaky Snitch","Monkeys Spinning Monkeys","Fluffing a Duck","USUAN1100085","fast","ускорение"],
] as const;
const movie=[
 ["iv314","Из какого мультфильма этот очень упитанный кролик?","Big Buck Bunny","Зверополис","Кунг-фу Панда","Бунт ушастых","Blender Foundation / Sacha Goedegebure","Big_Buck_Bunny_extract.ogv","3.0","by","6–13"],
 ["iv852","В какой серии приключений ламы появился этот хитрец?","Caminandes: Gran Dillama","Мадагаскар","Ледниковый период","Фердинанд","Blender Foundation / Pablo Vazquez","Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm","3.0","by-sa","34–41"],
 ["iv926","В какой короткометражке девушка ищет дракона?","Sintel","Райя и последний дракон","Храбрая сердцем","Как приручить дракона","Blender Foundation / Colin Levy","Sintel_webm_extract.webm","3.0","by","30–37"],
 ["iv637","Как называется короткометражка о двух героях в странной машине?","Elephants Dream","ВАЛЛ-И","Роботы","Город героев","Blender Foundation / Netherlands Media Art Institute","Elaphants_Dream.ogv","2.5","by","22–29"],
 ["iv479","Угадай название этой фэнтези-короткометражки.","Spring","Frozen","Sintel","Tears of Steel","Blender Foundation / Andy Goralczyk","Spring_-_Blender_Open_Movie.webm","4.0","by","145–152"],
] as const;
export const inlineClips:Record<string,readonly Entry[]>={
 "Мемный саунд: на слух":music.map(([file,prompt,answer,a,b,c,id,variant,edit],i)=>({
  tier:i+1,q:{prompt,choices:[answer,a,b,c],correct:0,explanation:answer+" — Kevin MacLeod.",media:{kind:"audio",file:"media/"+file+".mp3",variant},credit:answer+" — Kevin MacLeod (Incompetech); сокращено, "+edit+".",source:"https://incompetech.com/music/royalty-free/index.html?isrc="+id,license:"https://creativecommons.org/licenses/by/4.0/"}
 })),
 "Кино без подсказок":movie.map(([file,prompt,answer,a,b,c,creator,source,version,license,range],i)=>({
  tier:i+1,q:{prompt,choices:[answer,a,b,c],correct:0,explanation:"Это "+answer+".",media:{kind:"video",file:"media/"+file+".mp4",variant:"original"},credit:answer+" — "+creator+"; фрагмент "+range+" с, без звука, перекодирован.",source:"https://commons.wikimedia.org/wiki/File:"+source,license:"https://creativecommons.org/licenses/"+license+"/"+version+"/"}
 })),
};
