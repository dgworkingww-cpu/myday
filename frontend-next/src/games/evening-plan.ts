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
export type NightRatings={great:number;boring:number;repeat:number};
export type NightReview={game:GameId;result:NightFeedback;ratings?:NightRatings};
export type NightState={options:NightOptions;steps:readonly NightStep[];cursor:number;consumedMinutes:number;excluded:readonly GameId[];feedback:readonly NightReview[]};
export type NightRecommendation={step:NightStep;reason:string};
const gameInfo=(id:GameId)=>NIGHT_CATALOG.find(g=>g.id===id);
export const FAMILY_LABELS:Record<Family,string>={poll:"голосование",deduction:"угадывание",creative:"импровизация",speed:"скорость",quiz:"викторина",talk:"разговоры"};
export function normalizeNightRatings(value:unknown):NightRatings{
 const row=value&&typeof value==="object"?value as Partial<NightRatings>:{};
 const count=(n:unknown)=>typeof n==="number"&&Number.isFinite(n)?Math.max(0,Math.min(500,Math.floor(n))):0;
 return {great:count(row.great),boring:count(row.boring),repeat:count(row.repeat)};
}
const ratingsTotal=(r:NightRatings)=>r.great+r.boring+r.repeat;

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
function candidates(o:NightOptions,elapsed:number,used:ReadonlySet<GameId>,previous?:GameId,feedback:readonly NightReview[]=[]):CatalogGame[]{
 const left=o.minutes-elapsed,limit=allowedIntensity(o,elapsed),prevFamily=previous?gameInfo(previous)?.family:undefined;
 const counts=new Map<Family,number>();
 for(const id of used){const family=gameInfo(id)?.family;if(family)counts.set(family,(counts.get(family)??0)+1);}
 const preference=new Map<Family,number>();
 // Only actual session feedback. A few negative cards influence the next
 // format, never the consent gate, the selected mood, or an active round.
 for(const review of feedback.slice(-5)){
  const family=gameInfo(review.game)?.family;if(!family)continue;
  const r=normalizeNightRatings(review.ratings),sum=ratingsTotal(r);
  const ratingSignal=sum?3*(r.great-r.boring-r.repeat)/sum:0;
  const resultSignal=review.result==="good"?1:review.result==="boring"?-4:review.result==="skip"?-2:-3;
  preference.set(family,Math.max(-7,Math.min(3,(preference.get(family)??0)+resultSignal+ratingSignal)));
 }
 const eligible=NIGHT_CATALOG.filter(g=>g.min<=o.players&&g.max>=o.players&&(o.transport!=="online"||g.online)&&g.intensity<=limit&&g.minutes<=left&&!used.has(g.id)&&!o.exclude?.includes(g.id));
 return eligible.sort((a,b)=>{
  const score=(g:CatalogGame)=>(g.family!==prevFamily?5:0)-Math.min(6,(counts.get(g.family)??0)*2)+(preference.get(g.family)??0)+g.intensity*2+Math.min(2,g.minutes/Math.max(1,left)*2)+hash(o.seed+elapsed,g.id);
  return score(b)-score(a);
 });
}
const toStep=(g:CatalogGame,o:NightOptions):NightStep=>({game:g.id,minutes:g.minutes,intensity:g.intensity,vibe:permittedVibe(o)});
function makePlan(o:NightOptions,elapsed=0,used:ReadonlySet<GameId>=new Set(),previous?:GameId,feedback:readonly NightReview[]=[]):NightStep[]{
 const seen=new Set(used),steps:NightStep[]=[];
 while(elapsed<o.minutes){
  const g=candidates(o,elapsed,seen,previous,feedback)[0];if(!g)break;
  steps.push(toStep(g,o));seen.add(g.id);elapsed+=g.minutes;previous=g.id;
 }
 return steps;
}
const usedBefore=(s:NightState)=>new Set([...s.steps.slice(0,s.cursor).map(x=>x.game),...s.excluded]);
function reasonFor(g:CatalogGame,s:NightState,alternative=false):string{
 const prev=s.feedback.at(-1),family=prev?gameInfo(prev.game)?.family:undefined;
 if(prev&&family!==g.family){
  const r=normalizeNightRatings(prev.ratings);
  if(prev.result==="boring"||prev.result==="skip"||r.boring+r.repeat>r.great)return "После прошлой игры меняем формат: "+FAMILY_LABELS[g.family]+".";
  if(prev.result==="too-much")return "Снизили темп по вашей отметке и сменили формат.";
  return "Меняем формат для разнообразия: "+FAMILY_LABELS[g.family]+".";
 }
 if(s.options.minutes-s.consumedMinutes<=12)return "Укладывается в оставшееся время без повтора игр.";
 if(alternative)return "Другой доступный вариант: "+FAMILY_LABELS[g.family]+", в вашем темпе.";
 return "Подходит вашей компании, времени и выбранному темпу.";
}
/** The selected current recommendation stays first (including an explicit alternative).
 * Alternatives are not skips, consume no time and are never added to history. */
export function eveningRecommendations(s:NightState,limit=3):NightRecommendation[]{
 const ranked=candidates(s.options,s.consumedMinutes,usedBefore(s),s.steps[s.cursor-1]?.game,s.feedback);
 const selected=ranked.find(g=>g.id===currentStep(s)?.game);
 if(!selected)return [];
 return [selected,...ranked.filter(g=>g!==selected)].slice(0,Math.max(1,Math.min(3,limit))).map((g,i)=>({step:toStep(g,s.options),reason:reasonFor(g,s,i>0)}));
}
export function chooseEveningNext(s:NightState,game:GameId):NightState{
 if(!currentStep(s))return s;
 const used=usedBefore(s),chosen=candidates(s.options,s.consumedMinutes,used,s.steps[s.cursor-1]?.game,s.feedback).find(g=>g.id===game);
 if(!chosen||chosen.id===currentStep(s)?.game)return s;
 const next=toStep(chosen,s.options);used.add(chosen.id);
 return {...s,steps:[...s.steps.slice(0,s.cursor),next,...makePlan(s.options,s.consumedMinutes+next.minutes,used,next.game,s.feedback)]};
}
export function createEvening(options:NightOptions):NightState{
 const o=normalizeNightOptions(options);
 return {options:o,steps:makePlan(o),cursor:0,consumedMinutes:0,excluded:[],feedback:[]};
}
export function currentStep(s:NightState):NightStep|undefined{return s.steps[s.cursor]}
export function finishStep(s:NightState,result:NightFeedback,actualMinutes?:number,ratings?:NightRatings):NightState{
 const current=currentStep(s);if(!current)return s;
 if(!(["good","boring","too-much","skip"] as string[]).includes(result))throw new RangeError("Invalid feedback");
 const actual=actualMinutes===undefined? (result==="skip"||result==="boring"?0:current.minutes):actualMinutes;
 if(!Number.isFinite(actual)||actual<0||actual>s.options.minutes-s.consumedMinutes)throw new RangeError("Invalid elapsed time");
 const elapsed=s.consumedMinutes+actual,r=normalizeNightRatings(ratings),history=[...s.feedback,{game:current.game,result,...(ratingsTotal(r)?{ratings:r}:{})}],past=s.steps.slice(0,s.cursor+1);
 const options=result==="too-much"?{...s.options,ceiling:Math.max(1,s.options.ceiling-1) as Intensity}:s.options;
 const excluded=result==="boring"||result==="skip"?[...new Set([...s.excluded,current.game])]:s.excluded;
 const used=new Set([...past.map(x=>x.game),...excluded]);
 const steps=[...past,...makePlan(options,elapsed,used,current.game,history)];
 return {...s,options,steps,cursor:s.cursor+1,consumedMinutes:elapsed,excluded,feedback:history};
}
export function lowerCeiling(s:NightState,ceiling:Intensity):NightState{
 if(![1,2,3].includes(ceiling)||ceiling>s.options.ceiling)throw new RangeError("Only lowering is allowed during a session");
 const options={...s.options,ceiling};
 // Replan before the next start. Do not retain unsafe/higher-pace suggestions.
 const previous=s.steps[s.cursor-1]?.game,past=s.steps.slice(0,s.cursor),used=new Set([...past.map(x=>x.game),...s.excluded]);
 return {...s,options,steps:[...past,...makePlan(options,s.consumedMinutes,used,previous,s.feedback)]};
}

export function adjustEvening(s:NightState,change:{duration?:number;seed?:number;exclude?:readonly GameId[]}):NightState{
 const options=normalizeNightOptions({...s.options,minutes:change.duration??s.options.minutes,seed:change.seed??s.options.seed,exclude:[...new Set([...(s.options.exclude??[]),...(change.exclude??[])])]});
 if(options.minutes<s.consumedMinutes)throw new RangeError("Cannot shorten below elapsed time");
 const past=s.steps.slice(0,s.cursor),previous=past.at(-1)?.game,used=new Set([...past.map(x=>x.game),...s.excluded]);
 return {...s,options,steps:[...past,...makePlan(options,s.consumedMinutes,used,previous,s.feedback)]};
}
