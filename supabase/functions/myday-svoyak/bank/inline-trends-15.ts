import type {Question} from "../engine.ts";

type Entry={tier:number;q:Question};
type Variant="original"|"reverse"|"slow"|"fast"|"8bit";
type Audio=readonly [string,string,string,string,string,string,string,string,Variant,string];
const songs:readonly Audio[]=[
 ["tr1501","Какой жанр у этого низкого клубного бита?","Фонк","Вальс","Регги","Кантри","ONLY HUMAN","only-human","original","оригинальный фрагмент"],
 ["tr1530","Что сделали со второй половиной звука?","Развернули задом наперёд","Подняли громкость","Добавили голос","Убрали бас","Re Adusjtment","re-adusjtment","reverse","сравнение исходного мотива и реверса"],
 ["tr1559","Темп после первой половины стал…","Медленнее","Быстрее","Не изменился","Ушёл в тишину","Pantheon","pantheon","slow","сравнение оригинала и замедления"],
 ["tr1588","Что произошло при повторе бита?","Ускорился","Замедлился","Развернулся","Стал тише без изменения темпа","Phonk Remix","phonk-remix","fast","сравнение оригинала и ускорения"],
 ["tr1617","Какой эффект слышен после повтора?","8-битный цифровой хруст","Эхо стадиона","Звук задом наперёд","Тишина","Phonk ish","phonk-ish","8bit","сравнение оригинала и биткраша"],
];
const video=[
 ["tv1512","Какой мем повторяет парень?","6–7","Даб","Манекен","Флосс","67_Meme_Performance_(6-7,_6_7).webm","Kpubkalanami","https://creativecommons.org/publicdomain/zero/1.0/","январь 2026; без звука"],
 ["tv1531","Что у человечка вместо головы?","Экран","Тостер","Бургер","Шлем","Italian_Brainrot_by_404_for_the_Wikimedia_Foundation.webm","404 for Wikimedia Foundation; другие заимствованные материалы: Nohat (Paullusmagnus), @noxaasht, Duchamp, Satie, Debussy (см. источник)","https://creativecommons.org/licenses/by-sa/4.0/","май 2026; фрагмент 10–17 с, без звука"],
 ["tv1550","Куда направилась нашумевшая миссия Artemis II?","В облёт Луны","На Марс","К Юпитеру","На МКС","Artemis_II_Launch_-_Kennedy_Space_Center_(1001792).webm","Gwendolyn Kurzen, U.S. Space Force","https://creativecommons.org/publicdomain/mark/1.0/","апрель 2026; реальный старт, фрагмент 13–20 с, без звука"],
 ["tv1569","Болельщики какой страны празднуют победу?","Мексики","Испании","Бразилии","Португалии","Celebración_en_el_Ángel_CDMX_por_victoria_de_México_ante_Sudáfrica_en_el_Mundial_2026_04.webm","Wotancito","https://creativecommons.org/licenses/by/4.0/","июнь 2026; ЧМ по футболу, без звука"],
 ["tv1588","Что видно прямо под крышей стадиона?","Огромный экран-кольцо","Люстра","Гигантские часы","Кабинка комментатора","2026_FIFA_World_Cup_Match_26,_Switzerland_v_Bosnia_and_Herzegovina_(short_video).webm","Alexis Doine","https://creativecommons.org/publicdomain/zero/1.0/","июнь 2026; зрительское видео ЧМ, без звука"]
] as const;
export const inlineTrends15:Record<string,readonly Entry[]>={
 "Фонк 2026: угадай эффект":songs.map(([file,prompt,answer,a,b,c,title,slug,variant,edit],i)=>({
  tier:i+1,q:{prompt,choices:[answer,a,b,c],correct:0,
   explanation:answer+". "+title+" — HoliznaCC0 (релиз 22 апреля 2026).",
   media:{kind:"audio",file:"media/"+file+".mp3"},
   credit:title+" — HoliznaCC0; Free Music Archive, 22.04.2026, "+edit+".",
   source:"https://freemusicarchive.org/music/holiznacc0/phonk-aura-farming/"+slug+"/",
   license:"https://creativecommons.org/publicdomain/zero/1.0/"
  }
 })),
 "В кадре 2026":video.map(([file,prompt,answer,a,b,c,source,creator,license,edit],i)=>({
  tier:i+1,q:{prompt,choices:[answer,a,b,c],correct:0,explanation:answer+".",
   media:{kind:"video",file:"media/"+file+".mp4",variant:"original"},
   credit:source.replaceAll("_"," ")+" — "+creator+"; "+edit+", перекодировано, условия исходной лицензии.",
   source:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(source),license
  }
 }))
};
