import {bank as legacyBank} from "./bank.ts";
import {bankV9} from "./bank-v9.ts";
import {bankV11} from "./bank-v11.ts";
import {bankV12} from "./bank-v12.ts";
import {bankV13} from "./bank-v13.ts";
import {bankV14} from "./bank-v14.ts";
import {bankV15} from "./bank-v15.ts";
import {bankV16} from "./bank-v16.ts";
import {bankV17} from "./bank-v17.ts";
import {bankV18} from "./bank-v18.ts";
import {bankV19} from "./bank-v19.ts";
import {bankV20} from "./bank-v20.ts";
import {bankV21} from "./bank-v21.ts";
import {bankV22} from "./bank-v22.ts";
import {bankV26} from "./bank-v26.ts";
import {bankV25} from "./bank-v25.ts";
import {bankV24} from "./bank-v24.ts";
import {bankV23} from "./bank-v23.ts";
export const currentPartyBankRevision=26;
export const strictPartyRevision=(revision:unknown):revision is 15|16|17|18|19|20|21|22|23|24|25|26=>revision===15||revision===16||revision===17||revision===18||revision===19||revision===20||revision===21||revision===22||revision===23||revision===24||revision===25||revision===26;
export const legacyPartyBankRevision=14;
export const games=["flag","sync","who","imposter","spy"] as const;
export type Game=typeof games[number];
export const moods=["party","memes","smart","spicy","mix","holiday"] as const;
export type Mood=typeof moods[number];
export type Phase="lobby"|"discuss"|"vote"|"reveal"|"closed";
type Player={actor:string;name:string;points:number;ready:boolean};
type Result={counts:number[];winner:number|null;correct?:number|null;secret?:string;otherSecret?:string;roleSeat?:number|null;delta?:number[];caught?:boolean};
type Card={prompt:string;choices:string[];roleSeat?:number;secret?:string;otherSecret?:string;details?:string[]};
export type PartyRoom={game:Game;mood:Mood;phase:Phase;max:number;total:number;round:number;players:Player[];deck:number[];bankRevision?:number;card?:Card;votes:(number|null)[];result?:Result;deadline:number|null};
export type Mutation={action:"join"|"ready"|"start"|"vote"|"reveal"|"next"|"close"|"kick"|"leave"|"adultRevoke";target?:unknown;name?:unknown;choice?:unknown;ready?:unknown;round?:unknown;acceptedSpicy?:unknown;ageConfirmed?:unknown;partyBankRevision?:unknown};
export type Create={game:Game;mood:Mood;name:string;max:number;total:number;bankRevision?:14|15|16|17|18|19|20|21|22|23|24|25|26};
export class PartyError extends Error{code:string;status:number;constructor(code:string,message:string,status=409){super(message);this.code=code;this.status=status;}}
const fail=(code:string,msg:string,status?:number):never=>{throw new PartyError(code,msg,status);};
const secretGame=(game:Game)=>game==="spy"||game==="imposter";
export const minPlayers=(game:Game)=>game==="flag"||game==="sync"?2:3;
const clean=(input:unknown)=>typeof input==="string"?input.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,"").normalize("NFC").trim().slice(0,22):"";
export const validCode=/^[A-HJ-NP-Z2-9]{6}$/;
const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function generateCode(){return Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>alphabet[v&31]).join("");}
export function secureRandom(){return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;}
function pick(n:number,random:()=>number){return Math.min(n-1,Math.max(0,Math.floor(random()*n)));}
function shuffle<T>(list:readonly T[],random:()=>number){const a=[...list];for(let i=a.length-1;i>0;i--){const j=pick(i+1,random);[a[i],a[j]]=[a[j],a[i]];}return a;}
// Existing rooms store their selected deck indices. Never reinterpret them against a refreshed bank.
type Bank={flag:Record<Mood,readonly string[]>;who:Record<Mood,readonly string[]>;sync:Record<Mood,readonly {prompt:string;choices:readonly string[]}[]>;spy:Record<Mood,readonly (readonly string[])[]>;imposter:Record<Mood,readonly (readonly string[])[]>};
function bankFor(revision:number|undefined,mood:Mood):Bank{
 if(revision===26)return bankV26;
 if(revision===25)return bankV25;
 if(revision===24)return bankV24;
 if(revision===23)return bankV23;
 if(revision===22)return bankV22;
 if(revision===21)return bankV21;
 if(revision===20)return bankV20;
 if(revision===19)return bankV19;
 if(revision===18)return bankV18;
 if(revision===17)return bankV17;
 if(revision===16)return bankV16;
 if(revision===15)return bankV15;
 if(revision===14)return bankV14;
 if(revision===13)return bankV13;
 if(mood==="holiday")return fail("BANK_VERSION","Версия карточек недоступна.",409);
 const bank=revision===undefined?legacyBank:revision===9?bankV9:revision===11?bankV11:revision===12?bankV12:fail("BANK_VERSION","Версия карточек недоступна.",409);
 // Legacy snapshots have no holiday property. Add unreachable empty decks to
 // preserve their precise indices and keep the bank type consistent.
 return {flag:{...bank.flag,holiday:[]},who:{...bank.who,holiday:[]},sync:{...bank.sync,holiday:[]},spy:{...bank.spy,holiday:[]},imposter:{...bank.imposter,holiday:[]}};
}
function integer(value:unknown,lo:number,hi:number,fallback:number){return value===undefined?fallback:typeof value==="number"&&Number.isInteger(value)&&value>=lo&&value<=hi?value:fail("BAD_INPUT","Неверные параметры комнаты.",400);}
export function readCreate(data:Record<string,unknown>):Create{
 if(!games.includes(data.game as Game))return fail("BAD_INPUT","Неизвестная игра.",400);
 const game=data.game as Game;
 const requestedBankRevision=data.partyBankRevision===undefined||data.partyBankRevision===14?14:strictPartyRevision(data.partyBankRevision)?data.partyBankRevision:fail("UPDATE_REQUIRED","Обнови ТУСНЮ: версия колоды недоступна.",409);
 const mood=data.mood===undefined?"party":data.mood as Mood;
 if(!moods.includes(mood))return fail("BAD_INPUT","Неизвестное настроение.",400);
 const bankRevision=(requestedBankRevision===22||requestedBankRevision===23||requestedBankRevision===24||requestedBankRevision===25||requestedBankRevision===26)&&mood==="spicy"?21:requestedBankRevision;
 if(mood==="spicy"&&(data.acceptedSpicy!==true||strictPartyRevision(bankRevision)&&data.ageConfirmed!==true))return fail("SPICY_CONSENT","Эта комната с горячими темами. Подтверди участие.",403);
 const name=clean(data.name)||"Ведущий";
 const max=integer(data.max,minPlayers(game),10,Math.max(4,minPlayers(game)));
 const total=integer(data.total,3,10,5);
 if(bankFor(bankRevision,mood)[game][mood].length<total)return fail("BANK_EXHAUSTED","Для этого настроения пока недостаточно карточек.",422);
 return {game,mood,max,total,name,bankRevision};
}
export function createParty(actor:string,options:Create,random=secureRandom):PartyRoom{
 const {game,mood,max,total,name,bankRevision:requested=legacyPartyBankRevision}=options;
 const bankRevision=(requested===22||requested===23||requested===24||requested===25||requested===26)&&mood==="spicy"?21:requested;
 const pool=bankFor(bankRevision,mood)[game][mood];
 return {game,mood,max,total,round:0,bankRevision,phase:"lobby",players:[{actor,name,points:0,ready:true}],deck:shuffle(Array.from({length:pool.length},(_,i)=>i),random).slice(0,total),votes:[],deadline:null};
}
export function seatOf(room:PartyRoom,actor:string){return room.players.findIndex(p=>p.actor===actor);}
function begin(room:PartyRoom,now:number,random:()=>number){
 const n=room.players.length,index=room.deck[room.round],names=room.players.map(p=>p.name);
 const {game,mood}=room;
 const bank=bankFor(room.bankRevision,mood);
 let card:Card;
 switch(game){
  case "flag":card={prompt:bank.flag[mood][index],choices:["Красный флаг","Зелёный флаг","Без разницы"]};break;
  case "sync":{const a=bank.sync[mood][index];card={prompt:a.prompt,choices:[...a.choices]};break;}
  case "who":card={prompt:bank.who[mood][index],choices:names};break;
  case "spy":{const place=bank.spy[mood][index],roleSeat=pick(n,random),roles=shuffle(place.slice(1),random);card={prompt:"Обсудите свои роли, не называя место. Кто шпион?",choices:names,roleSeat,secret:place[0],details:names.map((_,i)=>i===roleSeat?"":roles[i%roles.length])};break;}
  case "imposter":{const pair=bank.imposter[mood][index],roleSeat=pick(n,random),[secret,otherSecret]=random()<.5?pair:[pair[1],pair[0]];card={prompt:"По очереди дайте ассоциацию к своему слову. Кто самозванец?",choices:names,roleSeat,secret,otherSecret};break;}
 }
 room.round++;
 room.phase=secretGame(game)?"discuss":"vote";
 room.card=card;
 room.votes=Array(n).fill(null);
 room.result=undefined;
 room.deadline=now+(secretGame(game)?90_000:60_000);
}
function tally(room:PartyRoom){
 const card=room.card!;
 const counts=Array(card.choices.length).fill(0) as number[];
 room.votes.forEach(v=>{if(v!==null&&v>=0)counts[v]++;});
 const high=Math.max(0,...counts),leaders=high?counts.flatMap((v,i)=>v===high?[i]:[]):[];
 const winner=leaders.length===1?leaders[0]:null;
 const result:Result={counts,winner};
 let delta:number[]|undefined;
 if(room.game==="sync")delta=room.votes.map(v=>v===null||v<0?0:Math.max(0,counts[v]-1));
 if(room.game==="who"&&winner!==null)delta=room.players.map((_,i)=>i===winner?1:0);
 if(secretGame(room.game)){
  const roleSeat=card.roleSeat!,caught=winner===roleSeat;
  result.roleSeat=roleSeat;result.correct=roleSeat;result.secret=card.secret;result.otherSecret=card.otherSecret;result.caught=caught;
  delta=room.players.map((_,i)=>high===0?0:caught?(i===roleSeat?0:1):(i===roleSeat?2:0));
 }
 if(delta){result.delta=delta;room.players.forEach((p,i)=>p.points+=delta![i]);}
 room.result=result;
 room.phase="reveal";room.deadline=null;
}
export function applyParty(old:PartyRoom,actor:string,command:Mutation,now=Date.now(),random=secureRandom):PartyRoom{
 const room=structuredClone(old);
 const seat=seatOf(room,actor);
 if(room.phase==="closed")return fail("ROOM_CLOSED","Комната закрыта.");
 if(command.action==="join"){
  if(seat>=0)return old; // Never rename or create duplicate seat on reconnect.
  if(room.mood==="spicy"&&(command.acceptedSpicy!==true||strictPartyRevision(room.bankRevision)&&(command.ageConfirmed!==true||!strictPartyRevision(command.partyBankRevision))))return fail("SPICY_CONSENT","Эта комната с горячими темами. Подтверди участие.",403);
  if(room.phase!=="lobby")return fail("ROOM_STARTED","Игра уже началась.");
  if(room.players.length>=room.max)return fail("ROOM_FULL","В комнате нет свободных мест.");
  const name=clean(command.name)||"Игрок "+(room.players.length+1);
  if(room.players.some(p=>p.name.toLocaleLowerCase("ru")===name.toLocaleLowerCase("ru")))return fail("NAME_TAKEN","Такое имя уже занято.");
  room.players.push({actor,name,points:0,ready:false});return room;
 }
 if(seat<0)return fail("NOT_FOUND","Комната не найдена или недоступна.",404);
 if(["start","reveal","next","close","kick"].includes(command.action)&&seat!==0)return fail("HOST_ONLY","Это может сделать только ведущий.",403);
 switch(command.action){
  case "adultRevoke":
   if(!strictPartyRevision(room.bankRevision)||room.mood!=="spicy")return fail("BAD_PHASE","Нет активной взрослой комнаты.");
   room.phase="closed";room.card=undefined;room.result=undefined;room.votes=[];room.deadline=null;return room;
  case "kick":
   if(room.phase!=="lobby")return fail("BAD_PHASE","Игроков можно убрать только до старта.");
   if(typeof command.target!=="number"||!Number.isInteger(command.target)||command.target<1||command.target>=room.players.length)return fail("BAD_INPUT","Некорректный игрок.",400);
   room.players.splice(command.target,1);return room;
  case "leave":
   if(room.phase!=="lobby")return fail("BAD_PHASE","Выйти из комнаты можно до старта.");
   if(seat===0)return fail("HOST_ONLY","Ведущий может закрыть комнату.");
   room.players.splice(seat,1);return room;
  case "ready":
   if(room.phase!=="lobby")return fail("BAD_PHASE","Игра уже началась.");
   if(typeof command.ready!=="boolean")return fail("BAD_INPUT","Укажи готовность.",400);
   if(room.players[seat].ready===command.ready)return old;
   room.players[seat].ready=command.ready;return room;
  case "start":
   if(room.phase!=="lobby")return fail("BAD_PHASE","Игра уже началась.");
   if(room.players.length<minPlayers(room.game))return fail("NOT_ENOUGH","Недостаточно игроков.");
   if(room.players.some(p=>!p.ready))return fail("NOT_READY","Дождись готовности всех игроков.");
   begin(room,now,random);return room;
  case "vote":{
   if(room.phase!=="vote")return fail("BAD_PHASE","Голосование сейчас недоступно.");
   if(command.round!==room.round)return fail("STALE","Раунд уже изменился.");
   if(room.deadline!==null&&now>=room.deadline)return fail("TIMEOUT","Время голосования вышло.");
   const v=command.choice;
   if(typeof v!=="number"||!Number.isInteger(v)||v< -1||v>=room.card!.choices.length)return fail("BAD_INPUT","Некорректный выбор.",400);
   if((room.game==="who"||secretGame(room.game))&&v===seat)return fail("SELF_VOTE","За себя голосовать нельзя.");
   if(room.votes[seat]!==null){if(room.votes[seat]===v)return old;return fail("ALREADY_VOTED","Ты уже проголосовал.");}
   room.votes[seat]=v;return room;
  }
  case "reveal":
   if(room.phase==="discuss"){room.phase="vote";room.deadline=now+60_000;return room;}
   if(room.phase!=="vote")return fail("BAD_PHASE","Раскрывать сейчас нечего.");
   if(room.votes.some(v=>v===null)&&room.deadline!==null&&now<room.deadline)return fail("VOTING_OPEN","Дождись всех голосов или окончания таймера.");
   tally(room);return room;
  case "next":
   if(room.phase!=="reveal")return fail("BAD_PHASE","Сначала подведи итоги.");
   if(room.round>=room.total)return fail("FINISHED","Все раунды сыграны.");
   begin(room,now,random);return room;
  case "close":
   room.phase="closed";room.card=undefined;room.result=undefined;room.votes=[];room.deadline=null;return room;
 }
}
export function partyView(room:PartyRoom,actor:string,code:string,rev:number,now=Date.now()){
 const me=seatOf(room,actor);
 if(me<0)return fail("NOT_FOUND","Комната не найдена или недоступна.",404);
 const players=room.players.map(({name,points,ready},seat)=>({seat,name,points,ready,own:seat===me}));
 const common={code,game:room.game,mood:room.mood,phase:room.phase,bankRevision:strictPartyRevision(room.bankRevision)?room.bankRevision:undefined,rev,me,host:0,players,round:room.round,total:room.total,max:room.max,deadline:room.deadline,now,finished:room.phase==="reveal"&&room.round===room.total};
 if(room.phase==="lobby"||room.phase==="closed"||!room.card)return common;
 const {prompt,choices,roleSeat,secret,otherSecret,details}=room.card;
 const active=room.phase==="vote"||room.phase==="discuss";
 let role:{kind:"spy"|"word"|"civilian";word?:string;detail?:string}|undefined;
 if(active&&secretGame(room.game)){
  if(room.game==="spy")role=roleSeat===me?{kind:"spy"}:{kind:"civilian",word:secret,detail:details?.[me]};
  else role={kind:"word",word:roleSeat===me?otherSecret:secret};
 }
 // Private selection is returned only to this actor. No per-person vote
 // indicator; a flag tally contains counts only, never per-player deltas.
 return {...common,prompt,choices:room.phase==="discuss"?undefined:choices,ownVote:room.phase==="vote"||room.phase==="reveal"?room.votes[me]:undefined,voted:room.votes.filter(v=>v!==null).length,role,result:room.phase==="reveal"?room.result:undefined};
}
