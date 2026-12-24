import type {OnlineState} from "./Online";
import {getTelegramInitData} from "../platform/telegram";
export const gameNames={svoyak:"Свояк",flag:"Красный флаг",sync:"На одной волне",who:"Кто из нас?",spy:"Шпион",imposter:"Самозванец"} as const;
export type HubGame=keyof typeof gameNames;
export type HubRole="player"|"observer";
export type HubMood="party"|"memes"|"smart"|"holiday"|"mix"|"spicy";
export type HubView={code:string;rev:number;phase:"lobby"|"vote"|"selected"|"playing"|"closed";role:HubRole;me?:string;host?:string;max:number;players:{seat:string;name:string;score:number;ready:boolean;host:boolean}[];observerCount:number;now:number;available:HubGame[];implemented:HubGame[];
 adultHidden?:boolean;adult?:{own:boolean;consented:number;total:number;allowed:boolean;active:boolean;stopped:boolean};
 poll?:{id:number;options:HubGame[];deadline:number;voted:number;ownVote?:HubGame;counts?:Partial<Record<HubGame,number>>};
 selected?:{game:HubGame;counts:Partial<Record<HubGame,number>>};
 svoyak?:(Omit<OnlineState,"ownWager"|"ownFinal"> & {ownWager?:number|null;ownFinal?:boolean;match:number});
 history:{game:HubGame;awards:Record<string,number>}[];
 match?:{match?:number;game:HubGame;mood:HubMood;phase:"discuss"|"vote"|"reveal";round:number;total:number;deadline:number|null;prompt:string;choices?:string[];role?:{kind:"spy"|"word"|"civilian";word?:string;detail?:string};voted:number;ownVote?:number|null;finished:boolean;result?:{counts:number[];winner:number|null;secret?:string;otherSecret?:string;caught?:boolean;roleSeat?:string};scores:{seat:string;points:number}[]};
};
export type TvPair={code:string;token:string;expires?:number};
export type HubReply={room?:HubView;tvPair?:TvPair;left?:boolean;code?:string;error?:string};
export type HubTransport=(action:string,data:Record<string,unknown>,signal:AbortSignal)=>Promise<HubReply>;
export const normalizeHubCode=(code:string)=>code.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,"").slice(0,6);
export function readHubCache(key:string){try{return normalizeHubCode(localStorage.getItem(key)??"");}catch{return"";}}
export function writeHubCache(key:string,code:string){try{if(code)localStorage.setItem(key,code);else localStorage.removeItem(key);}catch{}}
export function acceptHubRoom(previous:HubView|null,next:HubView,expected?:string){if(expected&&next.code!==expected||previous&&previous.code===next.code&&previous.rev>next.rev)return previous;return next;}
export const requestHub:HubTransport=async(action,data,signal)=>{
 const config=window.MYDAY_CONFIG;if(!config?.supabaseUrl||!config.supabaseAnonKey)throw Error("Сервер лобби пока недоступен.");
 const res=await fetch(config.supabaseUrl.replace(/\/+$/,"")+"/functions/v1/tusnya-hub",{method:"POST",headers:{apikey:config.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({action,...data,initData:getTelegramInitData(),adultProtocol:1}),signal,cache:"no-store"});
 const reply=await res.json().catch(()=>({})) as HubReply;
 if(!res.ok&&!reply.error)reply.error="Не удалось связаться с лобби.";
 if(!reply.room&&!reply.left&&!reply.error)throw Error("Сервер не ответил.");return reply;
};
