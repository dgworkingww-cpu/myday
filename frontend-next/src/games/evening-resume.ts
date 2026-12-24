import {getTelegramWebApp} from "../platform/telegram.ts";
import {allowedIntensity,NIGHT_CATALOG,normalizeNightOptions,normalizeNightRatings,type NightState,type NightStep,type NightReview,type NightFeedback,type GameId} from "./evening-plan.ts";
import type {EveningEvent} from "./evening-events.ts";

type AggregateEvent=Extract<EveningEvent,{kind:"played"|"skipped"}>;
export type EveningResume={version:1;night:NightState;events:AggregateEvent[];missionsEnabled:boolean;wasPlaying:boolean};
const ids=new Set<string>(NIGHT_CATALOG.map(g=>g.id));
const results=new Set<NightFeedback>(["good","boring","too-much","skip"]);
const plain=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);
const validGame=(x:unknown):x is GameId=>typeof x==="string"&&ids.has(x);
const keyFor=(id?:number)=>"tusnya:evening:v1:"+(id?"user:"+id:"preview");
function profile(){if(typeof window==="undefined")return undefined;const id=getTelegramWebApp()?.initDataUnsafe?.user?.id;return Number.isSafeInteger(id)&&id!>0?id:undefined;}
function storage(id?:number){return id?localStorage:sessionStorage;}
const memory=new Map<string,EveningResume>();

// Strict, bounded decode: never trust JSON from storage and never resume an
// adult route as safe (or vice versa). No names, private answers, individual
// votes, mission text, card hashes or unfinished game snapshots are retained.
export function normalizeEveningResume(raw:unknown):EveningResume|null{
 if(!plain(raw)||raw.version!==1||!plain(raw.night)||!Array.isArray(raw.events))return null;
 const n=raw.night;if(!plain(n.options)||!Array.isArray(n.steps)||!Array.isArray(n.feedback)||!Array.isArray(n.excluded))return null;
 if(n.steps.length>20||n.feedback.length>20||n.excluded.length>20||raw.events.length>20)return null;
 try{
  const o=n.options;if(typeof o.adultConsent!=="boolean"||typeof o.ramp!=="boolean")return null;
  if(o.exclude!==undefined&&(!Array.isArray(o.exclude)||o.exclude.length>20||!o.exclude.every(validGame)))return null;
  const options=normalizeNightOptions(o as unknown as NightState["options"]);
  if(options.vibe!==o.vibe||options.transport!=="local")return null;
  if(!Number.isInteger(n.cursor)||typeof n.cursor!=="number"||n.cursor<0||n.cursor>n.steps.length||n.feedback.length!==n.cursor||typeof n.consumedMinutes!=="number"||!Number.isFinite(n.consumedMinutes)||n.consumedMinutes<0||n.consumedMinutes>options.minutes)return null;
  if(!n.excluded.every(validGame)||new Set(n.excluded).size!==n.excluded.length)return null;
  let time=n.consumedMinutes;const seen=new Set<GameId>(),steps:NightStep[]=[];
  for(const [i,x] of n.steps.entries()){
   if(!plain(x)||!validGame(x.game)||seen.has(x.game)||x.vibe!==options.vibe)return null;
   const g=NIGHT_CATALOG.find(g=>g.id===x.game)!;
   if(g.min>options.players||g.max<options.players||x.minutes!==g.minutes||x.intensity!==g.intensity)return null;
   if(i>=n.cursor){if(n.excluded.includes(g.id)||options.exclude?.includes(g.id)||g.intensity>allowedIntensity(options,time))return null;time+=g.minutes;if(time>options.minutes)return null;}
   seen.add(g.id);steps.push({game:g.id,minutes:g.minutes,intensity:g.intensity,vibe:options.vibe});
  }
  const feedback:NightReview[]=[];
  for(const [i,x] of n.feedback.entries()){
   if(!plain(x)||x.game!==steps[i]?.game||typeof x.result!=="string"||!results.has(x.result as NightFeedback))return null;
   const ratings=normalizeNightRatings(x.ratings);feedback.push({game:steps[i].game,result:x.result as NightFeedback,...(ratings.great+ratings.boring+ratings.repeat?{ratings}:{})});
  }
  if(raw.events.length!==feedback.length)return null;
  let spent=0;const events:AggregateEvent[]=[];
  for(const [i,x] of raw.events.entries()){
   if(!plain(x)||x.game!==feedback[i].game||x.kind!==(feedback[i].result==="good"?"played":"skipped")||typeof x.minutes!=="number"||!Number.isFinite(x.minutes)||x.minutes<0||x.minutes>options.minutes)return null;
   spent+=x.minutes;events.push({game:feedback[i].game,kind:feedback[i].result==="good"?"played":"skipped",minutes:x.minutes});
  }
  if(Math.abs(spent-n.consumedMinutes)>0.001||typeof raw.missionsEnabled!=="boolean"||typeof raw.wasPlaying!=="boolean")return null;
  // Copy only declared option fields; never spread malicious extras.
  const safeOptions={players:options.players,minutes:options.minutes,transport:options.transport,vibe:options.vibe,ceiling:options.ceiling,adultConsent:options.adultConsent,ramp:options.ramp,seed:options.seed,exclude:options.exclude};
  return {version:1,night:{options:safeOptions,steps,cursor:n.cursor,consumedMinutes:n.consumedMinutes,excluded:[...n.excluded],feedback},events,missionsEnabled:raw.missionsEnabled,wasPlaying:raw.wasPlaying};
 }catch{return null;}
}
export function makeEveningResume(night:NightState,events:readonly EveningEvent[],missionsEnabled:boolean,wasPlaying:boolean):EveningResume|null{
 return normalizeEveningResume({version:1,night,events:events.filter(e=>e.kind==="played"||e.kind==="skipped"),missionsEnabled,wasPlaying});
}
export function readEveningResume():EveningResume|null{
 const id=profile(),key=keyFor(id);try{const raw=storage(id).getItem(key);if(raw!==null)return normalizeEveningResume(JSON.parse(raw));}catch{/* local storage unavailable */}
 return normalizeEveningResume(memory.get(key));
}
export function saveEveningResume(value:EveningResume):void{
 const checked=normalizeEveningResume(value);if(!checked)return;
 const id=profile(),key=keyFor(id);memory.set(key,checked);try{storage(id).setItem(key,JSON.stringify(checked));}catch{/* in-memory fallback */}
}
export function clearEveningResume():void{
 const id=profile(),key=keyFor(id);memory.delete(key);try{storage(id).removeItem(key);}catch{/* restricted storage */}
}
