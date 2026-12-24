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
/** Exact normalized duplicates collapse. First use all unseen in random order,
 * then least-recently displayed; never add cards from another mood. */
export function orderQuickDeck<T>(items:readonly T[],history:readonly string[],prompt:(item:T)=>string,rng=Math.random):T[]{
 const prior=new Map(normalizeQuickHistory(history).map((text,index)=>[text,index]));const unique=new Map<string,T>();for(const item of items){const k=normalize(prompt(item));if(k&&!unique.has(k))unique.set(k,item);}
 const fresh:T[]=[],used:{item:T,index:number}[]=[];
 for(const [k,item] of unique){const index=prior.get(k);if(index===undefined)fresh.push(item);else used.push({item,index});}
 return [...shuffle(fresh,rng),...used.sort((a,b)=>a.index-b.index).map(x=>x.item)];
}
export function quickDeck<T>(game:TopicGame,items:readonly T[],prompt:(item:T)=>string,rng=Math.random):T[]{return orderQuickDeck(items,readQuickHistory(game),prompt,rng);}

/** The Never UI already renders «Я никогда не…»; show an imported full sentence only once. */
export function neverPromptBody(prompt:string):string{return prompt.replace(/^\s*(?:Я\s+никогда\s+не(?:\s|[.…,:—-])+|[.…]+\s*)/iu,"").trim()||prompt;}
