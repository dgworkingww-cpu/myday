// Pure, deterministic, device-local party-night orchestration. No personal data,
// telemetry, payments, or wall clock. "Intensity" means tempo/interaction, never
// permission to expose 18+ material.
export type Vibe="holiday"|"party"|"memes"|"smart"|"spicy"|"mix";
export type Intensity=1|2|3;
export type Transport="local"|"online"|"either";
export type GameId="svoyak"|"flag"|"sync"|"identity"|"spy"|"charades"|"who"|"truth"|"five"|"alias"|"never"|"lie"|"imposter"|"phone"|"wrong"|"auction"|"court"|"caption"|"ranking"|"story";
type Family="poll"|"deduction"|"creative"|"speed"|"quiz"|"talk";
type CatalogGame={id:GameId;title:string;min:number;max:number;online:boolean;minutes:number;intensity:Intensity;family:Family};
const row=(id:GameId,title:string,min:number,max:number,online:boolean,minutes:number,intensity:Intensity,family:Family):CatalogGame=>({id,title,min,max,online,minutes,intensity,family});
export const NIGHT_CATALOG:readonly CatalogGame[]=[
 row("flag","Красный флаг",2,10,true,5,1,"poll"),row("sync","На одной волне",2,10,true,5,1,"poll"),
 row("identity","Кто я?",2,10,false,8,2,"deduction"),row("spy","Шпион",3,10,true,8,2,"deduction"),
 row("charades","Крокодил",4,10,false,8,3,"creative"),row("who","Кто из нас?",3,10,true,5,1,"poll"),
 row("truth","Правда или действие",3,10,false,7,2,"talk"),row("five","Пять секунд",3,10,false,5,3,"speed"),
 row("alias","Скажи иначе",4,10,false,8,3,"speed"),row("never","Я никогда не",3,10,false,5,1,"talk"),
 row("lie","Две правды, одна ложь",3,10,false,7,1,"deduction"),row("imposter","Самозванец",3,10,true,8,2,"deduction"),
 row("phone","Испорченный телефон",3,10,false,7,2,"creative"),row("wrong","Ответь неправильно",3,10,false,5,3,"speed"),
 row("svoyak","Свояк",2,4,true,20,2,"quiz"),row("auction","Аукцион",3,10,false,7,3,"speed"),
 row("court","Суд компании",3,10,false,7,2,"talk"),row("caption","Мем-баттл",3,10,false,7,2,"creative"),
 row("ranking","Угадай рейтинг",3,10,false,6,1,"poll"),row("story","Что было дальше?",3,10,false,7,2,"creative"),
] as const;
export type NightOptions={players:number;minutes:number;transport:Transport;vibe:Vibe;ceiling:Intensity;adultConsent:boolean;ramp:boolean;seed:number;exclude?:readonly GameId[]};
export type NightStep={game:GameId;vibe:Vibe;intensity:Intensity;minutes:number};
export type NightFeedback="good"|"boring"|"too-much"|"skip";
export type NightState={options:NightOptions;steps:readonly NightStep[];cursor:number;consumedMinutes:number;excluded:readonly GameId[];feedback:readonly {game:GameId;result:NightFeedback}[]};
export function permittedVibe(o:NightOptions):Vibe{return o.vibe==="spicy"&&!o.adultConsent?"party":o.vibe}
export function normalizeNightOptions(o:NightOptions):NightOptions{
 if(!Number.isInteger(o.players)||o.players<2||o.players>10)throw new RangeError("2–10 players required");
 if(!Number.isInteger(o.minutes)||o.minutes<5||o.minutes>180)throw new RangeError("5–180 minutes required");
 if(![1,2,3].includes(o.ceiling)||!["local","online","either"].includes(o.transport)||!["holiday","party","memes","smart","spicy","mix"].includes(o.vibe)||!Number.isSafeInteger(o.seed))throw new RangeError("Invalid night settings");
 return {...o,adultConsent:o.adultConsent===true,ramp:o.ramp===true,vibe:permittedVibe({...o,adultConsent:o.adultConsent===true}),exclude:[...new Set(o.exclude??[])]};
}
function hash(n:number,s:string){let h=n|0;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x45d9f3b);return (h>>>0)/4294967296;}
export function allowedIntensity(o:NightOptions,elapsedMinutes:number):Intensity{
 // Slow ramp 0–25–50% of selected time, never exceeds explicit ceiling.
 const step=o.ramp?(elapsedMinutes>=o.minutes*.5?3:elapsedMinutes>=o.minutes*.25?2:1):o.ceiling;
 return Math.min(o.ceiling,step) as Intensity;
}
function candidates(o:NightOptions,elapsed:number,used:ReadonlySet<GameId>,previous?:GameId):CatalogGame[]{
 const left=o.minutes-elapsed,limit=allowedIntensity(o,elapsed),prevFamily=NIGHT_CATALOG.find(g=>g.id===previous)?.family;
 const eligible=NIGHT_CATALOG.filter(g=>g.min<=o.players&&g.max>=o.players&&(o.transport!=="online"||g.online)&&g.intensity<=limit&&g.minutes<=left&&!used.has(g.id)&&!o.exclude?.includes(g.id));
 return eligible.sort((a,b)=>{
  // Mix distinct mechanics, find the highest legal pace after warmup, seeded tie-break.
  const rate=(g:CatalogGame)=>(g.family!==prevFamily?4:0)+g.intensity*2+hash(o.seed+elapsed,g.id);
  return rate(b)-rate(a);
 });
}
function makePlan(o:NightOptions,elapsed=0,used:ReadonlySet<GameId>=new Set(),previous?:GameId):NightStep[]{
 const seen=new Set(used),steps:NightStep[]=[];
 while(elapsed<o.minutes){
  const g=candidates(o,elapsed,seen,previous)[0];if(!g)break;
  steps.push({game:g.id,minutes:g.minutes,intensity:g.intensity,vibe:permittedVibe(o)});seen.add(g.id);elapsed+=g.minutes;previous=g.id;
 }
 return steps;
}
export function createEvening(options:NightOptions):NightState{
 const o=normalizeNightOptions(options);
 return {options:o,steps:makePlan(o),cursor:0,consumedMinutes:0,excluded:[],feedback:[]};
}
export function currentStep(s:NightState):NightStep|undefined{return s.steps[s.cursor]}
export function finishStep(s:NightState,result:NightFeedback,actualMinutes?:number):NightState{
 const current=currentStep(s);if(!current)return s;
 if(!(["good","boring","too-much","skip"] as string[]).includes(result))throw new RangeError("Invalid feedback");
 const actual=actualMinutes===undefined? (result==="skip"||result==="boring"?0:current.minutes):actualMinutes;
 if(!Number.isFinite(actual)||actual<0||actual>s.options.minutes-s.consumedMinutes)throw new RangeError("Invalid elapsed time");
 const elapsed=s.consumedMinutes+actual,history=[...s.feedback,{game:current.game,result}],past=s.steps.slice(0,s.cursor+1);
 const options=result==="too-much"?{...s.options,ceiling:Math.max(1,s.options.ceiling-1) as Intensity}:s.options;
 const excluded=result==="boring"||result==="skip"?[...new Set([...s.excluded,current.game])]:s.excluded;
 const used=new Set([...past.map(x=>x.game),...excluded]);
 const steps=[...past,...makePlan(options,elapsed,used,current.game)];
 return {...s,options,steps,cursor:s.cursor+1,consumedMinutes:elapsed,excluded,feedback:history};
}
export function lowerCeiling(s:NightState,ceiling:Intensity):NightState{
 if(![1,2,3].includes(ceiling)||ceiling>s.options.ceiling)throw new RangeError("Only lowering is allowed during a session");
 const options={...s.options,ceiling};
 // Replan before the next start. Do not retain unsafe/higher-pace suggestions.
 const previous=s.steps[s.cursor-1]?.game,past=s.steps.slice(0,s.cursor),used=new Set([...past.map(x=>x.game),...s.excluded]);
 return {...s,options,steps:[...past,...makePlan(options,s.consumedMinutes,used,previous)]};
}

export function adjustEvening(s:NightState,change:{duration?:number;seed?:number;exclude?:readonly GameId[]}):NightState{
 const options=normalizeNightOptions({...s.options,minutes:change.duration??s.options.minutes,seed:change.seed??s.options.seed,exclude:[...new Set([...(s.options.exclude??[]),...(change.exclude??[])])]});
 if(options.minutes<s.consumedMinutes)throw new RangeError("Cannot shorten below elapsed time");
 const past=s.steps.slice(0,s.cursor),previous=past.at(-1)?.game,used=new Set([...past.map(x=>x.game),...s.excluded]);
 return {...s,options,steps:[...past,...makePlan(options,s.consumedMinutes,used,previous)]};
}
