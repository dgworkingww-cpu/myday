import {getTelegramWebApp} from "../platform/telegram.ts";
import type {TopicGame} from "./topics-v15/party-topic-engine.ts";
const MAX=15000;
const memory=new Map<string,string[]>();
const normalize=(text:string)=>text.normalize("NFKC").toLocaleLowerCase("ru").replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim().slice(0,480);
function scope(){const id=typeof window==="undefined"?undefined:getTelegramWebApp()?.initDataUnsafe?.user?.id;return Number.isSafeInteger(id)&&id!>0?id:undefined;}
function storage(id?:number){return id?localStorage:sessionStorage;}
function key(game:TopicGame,id?:number){return `tusnya:quick-seen:v1:${game}:${id?`user:${id}`:"preview"}`;}
export function normalizeQuickHistory(raw:unknown):string[]{
 if(!Array.isArray(raw))return [];
 const result=new Set<string>();for(const item of raw.slice(-MAX)){if(typeof item!=="string")continue;const k=normalize(item);if(k){result.delete(k);result.add(k);}}
 return [...result];
}
export function appendQuickSeen(history:readonly string[],prompt:string):string[]{const k=normalize(prompt);if(!k)return [...history];const ordered=normalizeQuickHistory(history);return [...ordered.filter(s=>s!==k),k].slice(-MAX);}
export function readQuickHistory(game:TopicGame):string[]{const id=scope(),k=key(game,id);try{const raw=storage(id).getItem(k);if(raw!==null)return normalizeQuickHistory(JSON.parse(raw));}catch{/* restricted storage */}return normalizeQuickHistory(memory.get(k));}
/** Record only a card displayed to a player, not the pre-shuffled deck. */
export function recordQuickSeen(game:TopicGame,prompt:string){if(typeof prompt!=="string"||!normalize(prompt))return;const id=scope(),k=key(game,id),previous=readQuickHistory(game),next=appendQuickSeen(previous,prompt);if(next.length===previous.length&&next.every((v,i)=>v===previous[i]))return;memory.set(k,next);try{storage(id).setItem(k,JSON.stringify(next));}catch{/* in-memory fallback */}}
function shuffle<T>(input:readonly T[],rng:()=>number){const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(rng()*(i+1))));[a[i],a[j]]=[a[j],a[i]];}return a;}
/** Exact normalized duplicates collapse. Unseen cards normally precede seen;
 * likes prioritize within freshness, boring goes last, repeat is excluded.
 * Never add cards from another mood. */
export function orderQuickDeck<T>(items:readonly T[],history:readonly string[],prompt:(item:T)=>string,rng=Math.random,ratings:QuickFeedback={}):T[]{
 const prior=new Map(normalizeQuickHistory(history).map((text,index)=>[text,index]));const unique=new Map<string,T>();for(const item of items){const k=normalize(prompt(item));if(k&&!unique.has(k))unique.set(k,item);}
 const clean=normalizeQuickFeedback(ratings),fresh:T[]=[],liked:T[]=[],likedUsed:{item:T,index:number}[]=[],used:{item:T,index:number}[]=[],boringFresh:T[]=[],boringUsed:{item:T,index:number}[]=[];
 for(const [k,item] of unique){const index=prior.get(k),rating=clean[quickCardId(prompt(item))];if(rating==="repeat")continue;
  if(rating==="boring"){if(index===undefined)boringFresh.push(item);else boringUsed.push({item,index});}
  else if(index===undefined){if(rating==="great")liked.push(item);else fresh.push(item);}
  else if(rating==="great")likedUsed.push({item,index});else used.push({item,index});
 }
 return [...shuffle(liked,rng),...shuffle(fresh,rng),...likedUsed.sort((a,b)=>a.index-b.index).map(x=>x.item),...used.sort((a,b)=>a.index-b.index).map(x=>x.item),...shuffle(boringFresh,rng),...boringUsed.sort((a,b)=>a.index-b.index).map(x=>x.item)];
}
export function quickDeck<T>(game:TopicGame,items:readonly T[],prompt:(item:T)=>string,rng=Math.random):T[]{return orderQuickDeck(items,readQuickHistory(game),prompt,rng,readQuickFeedback(game));}

/** The Never UI already renders «Я никогда не…»; show an imported full sentence only once. */
export function neverPromptBody(prompt:string):string{return prompt.replace(/^\s*(?:Я\s+никогда\s+не(?:\s|[.…,:—-])+|[.…]+\s*)/iu,"").trim()||prompt;}

/** Ordinary quick-deck feedback is scoped, local and deliberately stores only
 * opaque hashes of published card prompts plus a single rating. No answers,
 * votes or player names. It is not part of topic feedback export. */
export const QUICK_FEEDBACK_EVENT="tusnya:quick-card-feedback";
export const QUICK_RATINGS=["great","boring","repeat"] as const;
export type QuickRating=typeof QUICK_RATINGS[number];
export type QuickFeedback=Record<string,QuickRating>;
const ratingMemory=new Map<string,QuickFeedback>();
const ratingKey=(game:TopicGame,id?:number)=>`tusnya:quick-rating:v1:${game}:${id?`user:${id}`:"preview"}`;
const validRating=(value:unknown):value is QuickRating=>(QUICK_RATINGS as readonly unknown[]).includes(value);
export function quickCardId(prompt:string):string{
 const text=normalize(prompt);if(!text)return "";
 let a=2166136261,b=0x9e3779b9;for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,2246822519);}
 return `q1-${(a>>>0).toString(16).padStart(8,"0")}${(b>>>0).toString(16).padStart(8,"0")}-${text.length}`;
}
export function normalizeQuickFeedback(raw:unknown):QuickFeedback{
 const result:QuickFeedback=Object.create(null);if(!raw||typeof raw!=="object"||Array.isArray(raw))return result;
 for(const [id,value] of Object.entries(raw).slice(-MAX))if(/^q1-[a-f0-9]{16}-[1-9][0-9]{0,2}$/.test(id)&&validRating(value))result[id]=value;
 return result;
}
export function readQuickFeedback(game:TopicGame):QuickFeedback{
 const id=scope(),k=ratingKey(game,id);try{const raw=storage(id).getItem(k);if(raw!==null)return normalizeQuickFeedback(JSON.parse(raw));}catch{/* restricted storage */}return normalizeQuickFeedback(ratingMemory.get(k));
}
function writeQuickFeedback(game:TopicGame,raw:QuickFeedback):QuickFeedback{
 const id=scope(),k=ratingKey(game,id),next=normalizeQuickFeedback(raw);ratingMemory.set(k,next);try{storage(id).setItem(k,JSON.stringify(next));}catch{/* in-memory fallback */}
 if(typeof window!=="undefined")window.dispatchEvent(new CustomEvent(QUICK_FEEDBACK_EVENT,{detail:{game}}));return next;
}
export function setQuickRating(game:TopicGame,prompt:string,rating:QuickRating):QuickFeedback{
 const id=quickCardId(prompt),old=readQuickFeedback(game);if(!id||!validRating(rating))return old;
 const next={...old};if(next[id]===rating)delete next[id];else{delete next[id];next[id]=rating;}return writeQuickFeedback(game,next);
}
/** Explicitly undo repeat exclusions only for the chosen deck; keep other
 * preferences, other games, and ordinary seen history unchanged. */
export function restoreQuickExcluded(game:TopicGame,prompts:readonly string[]):QuickFeedback{
 const next={...readQuickFeedback(game)};let changed=false;for(const prompt of prompts){const id=quickCardId(prompt);if(next[id]==="repeat"){delete next[id];changed=true;}}return changed?writeQuickFeedback(game,next):next;
}
export function quickFeedbackStats(prompts:readonly string[],raw:QuickFeedback){
 const ids=new Set(prompts.map(quickCardId).filter(Boolean)),ratings=normalizeQuickFeedback(raw);let excluded=0,boring=0,liked=0;
 for(const id of ids){if(ratings[id]==="repeat")excluded++;else if(ratings[id]==="boring")boring++;else if(ratings[id]==="great")liked++;}
 return {total:ids.size,available:ids.size-excluded,excluded,boring,liked};
}
export function quickDeckStats(game:TopicGame,prompts:readonly string[]){return quickFeedbackStats(prompts,readQuickFeedback(game));}

/** Clear just this game's local question ratings and seen history in the current
 * account/preview scope. Never touches saved games, player text or other games. */
export function resetQuickQuestionPreferences(game:TopicGame):boolean{
 const id=scope(),seen=key(game,id),rated=ratingKey(game,id);memory.delete(seen);ratingMemory.delete(rated);
 let persisted=true;try{const target=storage(id);target.removeItem(seen);target.removeItem(rated);}catch{persisted=false;}
 if(typeof window!=="undefined")window.dispatchEvent(new CustomEvent(QUICK_FEEDBACK_EVENT,{detail:{game}}));return persisted;
}
