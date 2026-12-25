export const answerOptions=[10,15,20,30,45,60] as const;
export const buzzOptions=[10,15,20,30] as const;
export const finalOptions=[25,40,60] as const;
export type Pack="mix"|"stream"|"dark"|"classic";
export type Rules={pack:Pack; length:3|4|6; answer:number; buzz:number; final:number; penalty:boolean; bonus:boolean; review:"host"|"auto"};
export const defaults:Rules={pack:"mix",length:4,answer:30,buzz:20,final:40,penalty:true,bonus:true,review:"host"};
export function parseRules(raw:unknown):Rules{
 const r=(raw&&typeof raw==="object"&&!Array.isArray(raw)?raw:{}) as Record<string,unknown>;
 const has=(arr:readonly unknown[],x:unknown)=>arr.includes(x);
 return {
  pack:has(["mix","stream","dark","classic"],r.pack)?r.pack as Pack:defaults.pack,
  length:has([3,4,6],r.length)?r.length as Rules["length"]:defaults.length,
  answer:has(answerOptions,r.answer)?r.answer as number:defaults.answer,
  buzz:has(buzzOptions,r.buzz)?r.buzz as number:defaults.buzz,
  final:has(finalOptions,r.final)?r.final as number:defaults.final,
  penalty:typeof r.penalty==="boolean"?r.penalty:defaults.penalty,
  bonus:typeof r.bonus==="boolean"?r.bonus:defaults.bonus,
  review:r.review==="auto"?"auto":"host",
 };
}

export type ArenaRules=Rules & {size:3|4|5;topics:Topic[];artwork?:true;twists?:boolean;typed?:boolean;variety?:true;catalog?:1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54;context24?:"party"|"memes"|"smart"|"adult"|"holiday"|"mix";themes24?:string[]};
export function parseArenaRules(raw:unknown,maxThemes=100):ArenaRules{
 const parsed=parseRules(raw);
 const r=(raw&&typeof raw==="object"&&!Array.isArray(raw)?raw:{}) as Record<string,unknown>;
 const size=r.size;
 const topics=Array.isArray(r.topics)?(Object.keys(topicNames) as Topic[]).filter(n=>(r.topics as unknown[]).includes(n)):[];
 const context24=typeof r.context24==="string"&&["party","memes","smart","adult","holiday","mix"].includes(r.context24)?r.context24 as NonNullable<ArenaRules["context24"]>:undefined;
 const themes24=Array.isArray(r.themes24)?[...new Set(r.themes24.filter((x):x is string=>typeof x==="string"&&x.length<=150))].slice(0,maxThemes):undefined;
 return {...parsed,size:size===3||size===4?size:5,topics,...(context24?{context24,themes24:themes24??[]}:{}),twists:r.twists!==false,typed:r.typed!==false};
}

export const topicNames={
 holiday:"Новый год",trend:"Свежие мемы",retro:"Старые мемы",tiktok:"TikTok",video:"YouTube и стримы",
 sports:"Спорт",logic:"Логика и задачи",science:"Наука и космос",map:"География",
 culture:"Культура",dark:"Чёрный юмор",fusion:"Шлакоблокунь",photo:"Фотораунд",audio:"Музыка на слух",film:"Кино по кадру",hits:"Новая музыка",gaming:"Игры и Discord",
} as const;
export type Topic=keyof typeof topicNames;

// Release 4 rooms are a curated party pack, not a reskin of the general-school bank.
export const youthTopics:readonly Topic[]=["trend","tiktok","video","audio","hits","gaming","film","dark","fusion","photo","culture"];

export const partyTopics:readonly Topic[]=["holiday","trend","tiktok","video","audio","hits","gaming","dark","photo","culture"];

export const editorialCanJoin=(catalog:number,revision:unknown):boolean=>catalog<17||(typeof revision==="number"&&Number.isInteger(revision)&&revision>=catalog&&revision<=54);
