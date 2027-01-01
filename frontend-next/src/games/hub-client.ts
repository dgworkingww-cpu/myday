import type {OnlineState} from "./Online";
import {getTelegramInitData} from "../platform/telegram";
export const gameNames={svoyak:"Свояк",flag:"Красный флаг",sync:"На одной волне",who:"Кто из нас?",spy:"Шпион",imposter:"Самозванец",caption:"Мем-баттл",phone:"Испорченный телефон",lie:"Две правды, одна ложь"} as const;
export type HubGame=keyof typeof gameNames;
export type HubRole="player"|"observer";
export type HubMood="party"|"memes"|"smart"|"holiday"|"mix"|"spicy";
export type HubView={code:string;rev:number;phase:"lobby"|"vote"|"selected"|"playing"|"closed";role:HubRole;me?:string;host?:string;max:number;players:{seat:string;name:string;score:number;ready:boolean;host:boolean}[];observerCount:number;now:number;available:HubGame[];implemented:HubGame[];
 svoyakHidden?:boolean;svoyakCatalog42Ready?:boolean;svoyakCatalog43Ready?:boolean;svoyakCatalog44Ready?:boolean;svoyakCatalog45Ready?:boolean;svoyakCatalog46Ready?:boolean;svoyakCatalog47Ready?:boolean;svoyakCatalog48Ready?:boolean;svoyakCatalog49Ready?:boolean;svoyakCatalog50Ready?:boolean;svoyakCatalog51Ready?:boolean;svoyakCatalog52Ready?:boolean;svoyakCatalog53Ready?:boolean;svoyakCatalog54Ready?:boolean;adultHidden?:boolean;captionHidden?:boolean;captionVisualAvailable?:boolean;captionBankRevision?:3|4|5|6|7|8;captionRevision8Ready?:boolean;captionRevision7Ready?:boolean;captionRevision6Ready?:boolean;captionRevision5Ready?:boolean;caption?:CaptionView;lieHidden?:boolean;lie?:LieView;phoneHidden?:boolean;phone?:PhoneView;adult?:{own:boolean;consented:number;total:number;allowed:boolean;active:boolean;stopped:boolean};
 poll?:{id:number;options:HubGame[];deadline:number;voted:number;ownVote?:HubGame;counts?:Partial<Record<HubGame,number>>};
 selected?:{game:HubGame;counts:Partial<Record<HubGame,number>>};
 svoyak?:(Omit<OnlineState,"ownWager"|"ownFinal"> & {ownWager?:number|null;ownFinal?:boolean;match:number});
 history:{game:HubGame;awards:Record<string,number>}[];
 match?:{match?:number;bankRevision?:15|16|17|18|19|20|21|22|23|24|25|26|27;game:HubGame;mood:HubMood;phase:"discuss"|"vote"|"reveal";round:number;total:number;deadline:number|null;prompt:string;choices?:string[];role?:{kind:"spy"|"word"|"civilian";word?:string;detail?:string};voted:number;ownVote?:number|null;finished:boolean;result?:{counts:number[];winner:number|null;secret?:string;otherSecret?:string;caught?:boolean;roleSeat?:string};scores:{seat:string;points:number}[]};
};
export type CaptionVisualView={photo:{id:string;file:string;alt:string;source:string;author:string;credit:string;license:string;licenseName:string;date:string;edit:string;context?:{note:string;reference:string;verifiedOn:string}};ready:number;failed:number;loadDeadline:number|null;ownReady?:boolean;skipped?:boolean};
export type CaptionView={visual?:CaptionVisualView;match:number;game:"caption";mood:HubMood;round:number;total:number;phase:"submit"|"vote"|"reveal";deadline:number|null;prompt:string;submitted:number;voted:number;ownSubmitted?:boolean;ownText?:string|null;ownVoted?:boolean;entries?:{id:string;text:string;own?:boolean;votes?:number;winner?:boolean}[];scores?:{seat:string;points:number}[];finished:boolean};
export type PhoneStroke=[number,number][];
export type PhoneItem={kind:"text";text:string}|{kind:"draw";strokes:PhoneStroke[]}|{kind:"pass"};
export type PhoneView={match:number;game:"phone";step:number;phase:"text"|"draw"|"describe"|"reveal";deadline:number|null;submitted:number;ownSubmitted?:boolean;previous?:PhoneItem;chains?:{id:number;items:PhoneItem[]}[];finished:boolean};
export type TvPair={code:string;token:string;expires?:number};
export type HubReply={room?:HubView;tvPair?:TvPair;left?:boolean;code?:string;error?:string};
export type HubTransport=(action:string,data:Record<string,unknown>,signal:AbortSignal)=>Promise<HubReply>;
export const normalizeHubCode=(code:string)=>code.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,"").slice(0,6);
export function readHubCache(key:string){try{return normalizeHubCode(localStorage.getItem(key)??"");}catch{return"";}}
export function writeHubCache(key:string,code:string){try{if(code)localStorage.setItem(key,code);else localStorage.removeItem(key);}catch{}}
export function acceptHubRoom(previous:HubView|null,next:HubView,expected?:string){if(expected&&next.code!==expected||previous&&previous.code===next.code&&previous.rev>next.rev)return previous;return next;}
export const requestHub:HubTransport=async(action,data,signal)=>{
 const config=window.MYDAY_CONFIG;if(!config?.supabaseUrl||!config.supabaseAnonKey)throw Error("Сервер лобби пока недоступен.");
 const res=await fetch(config.supabaseUrl.replace(/\/+$/,"")+"/functions/v1/tusnya-hub",{method:"POST",headers:{apikey:config.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({action,...data,initData:getTelegramInitData(),adultProtocol:1,captionProtocol:1,captionVisualProtocol:1,captionRevision:8,phoneProtocol:1,lieProtocol:1,partyBankRevision:27,svoyakCatalog:54,mediaSyncProtocol:1}),signal,cache:"no-store"});
 const reply=await res.json().catch(()=>({})) as HubReply;
 if(!res.ok&&!reply.error)reply.error="Не удалось связаться с лобби.";
 if(!reply.room&&!reply.left&&!reply.error)throw Error("Сервер не ответил.");return reply;
};

export type LieView={match:number;game:"lie";round:number;total:number;phase:"submit"|"vote"|"reveal";deadline:number|null;owner:string;ownTurn?:boolean;statements?:string[];ownVote?:number;voted:number;lie?:number;counts?:number[];scores?:{seat:string;points:number}[];skipped:boolean;finished:boolean};
