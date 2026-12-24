import {feedbackFilters} from "./card-feedback.ts";
import {readCardFeedback} from "./card-feedback-storage.ts";
import {TOPICS,adultTopic,type TopicId,type Selection,type Intensity,type TopicGame} from "./topics-v15/party-topic-engine.ts";
import {getTelegramWebApp} from "../platform/telegram.ts";
export interface TopicDraft { topics:TopicId[];exclude:TopicId[];weights:Partial<Record<TopicId,number>>;match:"any"|"all";mode:"selected"|"random";intensity:Intensity;exactIntensity:boolean;audience:Selection["audience"];count:number }
export interface TopicPreset{title:string;draft:TopicDraft}
export const initialTopicDraft:TopicDraft={topics:[],exclude:[],weights:{},match:"any",mode:"random",intensity:3,exactIntensity:false,audience:"safe",count:3};
const isTopic=(id:unknown):id is TopicId=>typeof id==="string"&&Object.hasOwn(TOPICS,id);
export function normalizeTopicDraft(value:unknown):TopicDraft{
 const raw=value&&typeof value==="object"?value as Partial<TopicDraft>:{};
 const clean=(v:unknown)=>Array.isArray(v)?[...new Set(v.filter(isTopic))]:[];
 const topics=clean(raw.topics),exclude=clean(raw.exclude).filter(t=>!topics.includes(t));
 const weights:Partial<Record<TopicId,number>>={};
 if(raw.weights&&typeof raw.weights==="object")for(const t of topics){const w=raw.weights[t];if(Number.isInteger(w)&&w!>=1&&w!<=5&&!(t==="adult"&&topics.length>1))weights[t]=w;}
 return {topics,exclude,weights,match:raw.match==="all"?"all":"any",mode:raw.mode==="selected"?"selected":"random",intensity:[1,2,3,4,5].includes(Number(raw.intensity))?Number(raw.intensity) as Intensity:3,exactIntensity:raw.exactIntensity===true,audience:raw.audience==="adult"||raw.audience==="mixed"?raw.audience:"safe",count:Number.isInteger(raw.count)?Math.max(1,Math.min(10,raw.count!)):3};
}
export function topicSelection(game:TopicGame,draft:TopicDraft,consent:boolean,history:readonly string[],seed="preview"):Selection{
 const d=normalizeTopicDraft(draft);return {game,...d,adultConsent:consent,history,seed,...feedbackFilters(readCardFeedback(game))};
}
export function toggleTopic(draft:TopicDraft,id:TopicId,kind:"include"|"exclude"):TopicDraft{
 const key=kind==="include"?"topics":"exclude",other=kind==="include"?"exclude":"topics";
 const list=draft[key];return normalizeTopicDraft({...draft,[key]:list.includes(id)?list.filter(t=>t!==id):[...list,id],[other]:draft[other].filter(t=>t!==id),...(kind==="include"?{mode:"selected"}:{})});
}
export function wantsAdult(draft:TopicDraft){return draft.audience!=="safe"||draft.topics.some(adultTopic);}
const key=(game:TopicGame,kind:"history"|"presets",id?:number)=>"tusnya:topics:v1:"+game+":"+kind+":"+(id?"user:"+id:"preview");
const memory=new Map<string,unknown>();
function user(){return typeof window==="undefined"?undefined:getTelegramWebApp()?.initDataUnsafe?.user?.id;}
function storage(id?:number){return id?localStorage:sessionStorage;}
function read(game:TopicGame,kind:"history"|"presets"){const id=user(),k=key(game,kind,id);try{const v=storage(id).getItem(k);if(v!==null)return JSON.parse(v);}catch{/* fallback */}return memory.get(k);}
function write(game:TopicGame,kind:"history"|"presets",value:unknown){const id=user(),k=key(game,kind,id);memory.set(k,value);try{storage(id).setItem(k,JSON.stringify(value));}catch{/* fallback */}}
export function readTopicHistory(game:TopicGame):string[]{const v=read(game,"history");return Array.isArray(v)?[...new Set(v.filter((x):x is string=>typeof x==="string"))].slice(-15000):[];}
export function recordTopicSeen(game:TopicGame,id:string){const seen=readTopicHistory(game);if(!seen.includes(id))write(game,"history",[...seen,id].slice(-15000));}
export function clearTopicHistory(game:TopicGame){write(game,"history",[]);}
export function readTopicPresets(game:TopicGame):TopicPreset[]{
 const v=read(game,"presets");if(!Array.isArray(v))return [];
 return v.filter(x=>x&&typeof x.title==="string"&&x.title.trim()).slice(0,12).map(x=>({title:x.title.trim().slice(0,40),draft:normalizeTopicDraft(x.draft)}));
}
export function saveTopicPresets(game:TopicGame,presets:readonly TopicPreset[]){write(game,"presets",presets.slice(0,12).map(p=>({title:p.title.trim().slice(0,40),draft:normalizeTopicDraft(p.draft)})));}
