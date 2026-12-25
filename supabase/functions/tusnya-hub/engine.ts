import type {LieRound} from "./lie-engine.ts";
import type {PhoneRound} from "./phone-engine.ts";
import type {CaptionRound} from "./caption-engine.ts";
import type {Room as SvoyakRoom} from "../myday-svoyak/engine.ts";
import type {PartyRoom} from "../tusnya-party/engine.ts";
export const hubGames=["svoyak","flag","sync","who","spy","imposter","caption","phone","lie"] as const;
export type HubGame=typeof hubGames[number];
export type HubPhase="lobby"|"vote"|"selected"|"playing"|"closed";
type Player={actor:string;seat:string;name:string;ready:boolean;score:number;captionV1?:boolean;captionVisualV1?:boolean;captionV5?:boolean;captionV6?:boolean;captionV7?:boolean;captionV8?:boolean;phoneV1?:boolean;lieV1?:boolean;svoyakV42?:boolean;svoyakV43?:boolean;svoyakV44?:boolean;svoyakV45?:boolean;svoyakV46?:boolean;svoyakV47?:boolean;svoyakV48?:boolean;svoyakV49?:boolean;svoyakV50?:boolean;svoyakV51?:boolean;svoyakV52?:boolean;svoyakV53?:boolean;svoyakV54?:boolean;svoyakMediaSync?:true};
type Observer={actor:string};
type Poll={id:number;options:HubGame[];votes:Record<string,HubGame>;deadline:number};
type Choice={game:HubGame;counts:Partial<Record<HubGame,number>>};
type Active={game:HubGame;ref:string;seats:string[];party?:PartyRoom;svoyak?:SvoyakRoom;svoyakMedia?:{key:string;actors:string[]};caption?:CaptionRound;phone?:PhoneRound;lie?:LieRound;matchProtocol?:2};
type Result={game:HubGame;ref:string;awards:Record<string,number>};
export type HubRoom={version:1;phase:HubPhase;host:string;max:number;nextSeat:number;players:Player[];observers:Observer[];pollNumber:number;poll?:Poll;selected?:Choice;active?:Active;history:Result[];blocked:string[];tv?:{hash:string;expires:number};adultConsent?:string[];adultStopped?:number};
export type HubMutation={action:"join"|"ready"|"rename"|"transfer"|"kick"|"leave"|"poll"|"vote"|"resolve"|"reset"|"close"|"adultConsent"|"adultClear";accepted?:unknown;ageConfirmed?:unknown;adultProtocol?:unknown;captionProtocol?:unknown;captionVisualProtocol?:unknown;captionRevision?:unknown;phoneProtocol?:unknown;lieProtocol?:unknown;svoyakCatalog?:unknown;mediaSyncProtocol?:unknown;name?:unknown;role?:unknown;ready?:unknown;target?:unknown;games?:unknown;poll?:unknown;vote?:unknown};
export type HubCreate={name:string;max:number};
export class HubError extends Error{code:string;status:number;constructor(code:string,message:string,status=409){super(message);this.code=code;this.status=status;}}
const fail=(code:string,message:string,status=409):never=>{throw new HubError(code,message,status);};
const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const validCode=/^[A-HJ-NP-Z2-9]{6}$/;
export function generateCode(){return Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>alphabet[v&31]).join("");}
const min=(game:HubGame)=>["svoyak","flag","sync"].includes(game)?2:3;
const maxFor=(g:HubGame)=>g==="svoyak"?4:10;
const validGame=(value:unknown):value is HubGame=>hubGames.includes(value as HubGame);
const clean=(input:unknown)=>typeof input==="string"?input.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,"").normalize("NFC").trim().slice(0,22):"";
export const member=(r:HubRoom,actor:string)=>r.players.some(p=>p.actor===actor)||r.observers.some(p=>p.actor===actor);
export const hostActor=(r:HubRoom,actor:string)=>r.host===actor;
const canPlay=(game:HubGame,n:number)=>n>=min(game)&&n<=maxFor(game);
export const captionReady=(r:HubRoom)=>r.players.length>=3&&r.players.every(p=>p.captionV1===true);
export const captionVisualReady=(r:HubRoom)=>captionReady(r)&&r.players.every(p=>p.captionVisualV1===true);
export const captionRevision8Ready=(r:HubRoom)=>captionVisualReady(r)&&r.players.every(p=>p.captionV8===true);
export const captionRevision7Ready=(r:HubRoom)=>captionVisualReady(r)&&r.players.every(p=>p.captionV7===true);
export const captionRevision6Ready=(r:HubRoom)=>captionVisualReady(r)&&r.players.every(p=>p.captionV6===true);
export const captionRevision5Ready=(r:HubRoom)=>captionVisualReady(r)&&r.players.every(p=>p.captionV5===true);
export const phoneReady=(r:HubRoom)=>r.players.length>=3&&r.players.every(p=>p.phoneV1===true);
export const svoyakCatalog42Ready=(r:HubRoom)=>r.players.length>=2&&r.players.every(p=>p.svoyakV42===true);
export const svoyakCatalog43Ready=(r:HubRoom)=>svoyakCatalog42Ready(r)&&r.players.every(p=>p.svoyakV43===true);
export const svoyakCatalog44Ready=(r:HubRoom)=>svoyakCatalog43Ready(r)&&r.players.every(p=>p.svoyakV44===true);
export const svoyakCatalog54Ready=(r:HubRoom)=>svoyakCatalog53Ready(r)&&r.players.every(p=>p.svoyakV54===true);
export const svoyakCatalog53Ready=(r:HubRoom)=>svoyakCatalog52Ready(r)&&r.players.every(p=>p.svoyakV53===true);
export const svoyakCatalog52Ready=(r:HubRoom)=>svoyakCatalog51Ready(r)&&r.players.every(p=>p.svoyakV52===true);
export const svoyakCatalog51Ready=(r:HubRoom)=>svoyakCatalog50Ready(r)&&r.players.every(p=>p.svoyakV51===true);
export const svoyakCatalog50Ready=(r:HubRoom)=>svoyakCatalog49Ready(r)&&r.players.every(p=>p.svoyakV50===true);
export const svoyakCatalog49Ready=(r:HubRoom)=>svoyakCatalog48Ready(r)&&r.players.every(p=>p.svoyakV49===true);
export const svoyakCatalog48Ready=(r:HubRoom)=>svoyakCatalog47Ready(r)&&r.players.every(p=>p.svoyakV48===true);
export const svoyakCatalog47Ready=(r:HubRoom)=>svoyakCatalog46Ready(r)&&r.players.every(p=>p.svoyakV47===true);
export const svoyakCatalog46Ready=(r:HubRoom)=>svoyakCatalog45Ready(r)&&r.players.every(p=>p.svoyakV46===true);
export const svoyakCatalog45Ready=(r:HubRoom)=>svoyakCatalog44Ready(r)&&r.players.every(p=>p.svoyakV45===true);
export const lieReady=(r:HubRoom)=>r.players.length>=3&&r.players.every(p=>p.lieV1===true);
const canPlayHere=(r:HubRoom,game:HubGame)=>canPlay(game,r.players.length)&&(game!=="caption"||captionReady(r))&&(game!=="phone"||phoneReady(r))&&(game!=="lie"||lieReady(r));
function ensureName(r:HubRoom,input:unknown,own?:string){const name=clean(input);if(!name)return fail("BAD_NAME","Введи псевдоним.",400);if(r.players.some(p=>p.actor!==own&&p.name.toLocaleLowerCase("ru")===name.toLocaleLowerCase("ru")))return fail("NAME_TAKEN","Такой псевдоним уже занят.");return name;}
export function readCreate(d:Record<string,unknown>):HubCreate{const max=d.max??10;if(typeof max!=="number"||!Number.isInteger(max)||max<2||max>10)return fail("BAD_INPUT","От 2 до 10 игроков.",400);const name=clean(d.name);if(!name)return fail("BAD_NAME","Введи псевдоним.",400);return{name,max};}
export function createHub(actor:string,o:HubCreate):HubRoom{return{version:1,phase:"lobby",host:actor,max:o.max,nextSeat:2,players:[{actor,seat:"p1",name:o.name,ready:false,score:0}],observers:[],pollNumber:0,history:[],blocked:[]};}
// Only authenticated player's own current room seat is used. Old rooms have no
// array and are therefore unconsented, including re-used join identities.
export const adultAllowed=(r:HubRoom)=>r.players.length>=2&&r.players.every(p=>r.adultConsent?.includes(p.seat)===true);
export const activeAdult=(r:HubRoom)=>r.phase==="playing"&&(r.active?.party?.mood==="spicy"||r.active?.svoyak?.rules?.pack==="dark"||r.active?.caption?.mood==="spicy");
export const canReadAdult=(r:HubRoom,actor:string)=>adultAllowed(r)&&r.players.some(p=>p.actor===actor&&r.adultConsent?.includes(p.seat));
function stopAdult(r:HubRoom){if(activeAdult(r)){r.active=undefined;r.adultStopped=r.pollNumber;reset(r);}}
const lobby=(r:HubRoom)=>{if(r.phase!=="lobby")return fail("BAD_PHASE","Сначала вернитесь в лобби.");};
function counts(poll:Poll){const out:Partial<Record<HubGame,number>>={};for(const g of poll.options)out[g]=0;for(const g of Object.values(poll.votes))out[g]=(out[g]??0)+1;return out;}
function reset(r:HubRoom){r.phase="lobby";r.poll=undefined;r.selected=undefined;r.players.forEach(p=>p.ready=false);}
export const hostActions=new Set(["transfer","kick","poll","resolve","reset","close","adultClear"]);
export function mutateHub(old:HubRoom,actor:string,c:HubMutation,now=Date.now()):HubRoom{
 if(old.phase==="closed")return fail("ROOM_CLOSED","Комната закрыта.");
 if(c.action==="join"){
  if(member(old,actor))return old;
  if(old.blocked.includes(actor))return fail("NOT_FOUND","Комната не найдена или недоступна.",404);
  const r=structuredClone(old);
  if(c.role==="observer"){if(r.observers.length>=20)return fail("ROOM_FULL","Мест для зрителей нет.");r.observers.push({actor});return r;}
  if(c.role!==undefined&&c.role!=="player")return fail("BAD_INPUT","Неизвестный тип участия.",400);
  lobby(r);if(r.players.length>=r.max)return fail("ROOM_FULL","Свободных мест нет.");
  const name=ensureName(r,c.name);r.players.push({actor,seat:"p"+r.nextSeat++,name,ready:false,score:0});return r;
 }
 if(!member(old,actor))return fail("NOT_FOUND","Комната не найдена или недоступна.",404);
 const player=old.players.find(p=>p.actor===actor);
 if(!player){if(c.action!=="leave")return fail("OBSERVER_ONLY","Зритель не управляет игрой.",403);const r=structuredClone(old);r.observers=r.observers.filter(p=>p.actor!==actor);return r;}
 if(hostActions.has(c.action)&&!hostActor(old,actor))return fail("HOST_ONLY","Это может сделать только ведущий.",403);
 const r=structuredClone(old),p=r.players.find(p=>p.actor===actor)!;
 switch(c.action){
 case "adultConsent":{
  if(typeof c.accepted!=="boolean")return fail("BAD_INPUT","Подтверди или отзови согласие.",400);
  const seats=r.adultConsent??[];
  if(c.accepted){
   if(c.adultProtocol!==1||c.ageConfirmed!==true)return fail("AGE_CONFIRMATION","Подтверди, что тебе исполнилось 18 лет и ты согласен на этот режим.",403);
   if(seats.includes(p.seat))return old;
   r.adultConsent=[...seats,p.seat];return r;
  }
  if(!seats.includes(p.seat)&&!activeAdult(r))return old;
  r.adultConsent=seats.filter(seat=>seat!==p.seat);stopAdult(r);return r;
 }
 case "adultClear":{
  if(!(r.adultConsent?.length)&&!activeAdult(r))return old;
  r.adultConsent=[];stopAdult(r);return r;
 }
 case "rename":lobby(r);p.name=ensureName(r,c.name,actor);return p.name===player.name?old:r;
 case "ready":lobby(r);if(typeof c.ready!=="boolean")return fail("BAD_INPUT","Укажи готовность.",400);const cap=c.captionProtocol===1,visual=cap&&c.captionVisualProtocol===1,caption5=visual&&(c.captionRevision===5||c.captionRevision===6||c.captionRevision===7||c.captionRevision===8),caption6=visual&&(c.captionRevision===6||c.captionRevision===7||c.captionRevision===8),caption7=visual&&(c.captionRevision===7||c.captionRevision===8),caption8=visual&&c.captionRevision===8,phone=c.phoneProtocol===1,lie=c.lieProtocol===1,svoyak42=c.svoyakCatalog===42||c.svoyakCatalog===43||c.svoyakCatalog===44||c.svoyakCatalog===45||c.svoyakCatalog===46||c.svoyakCatalog===47||c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak43=c.svoyakCatalog===43||c.svoyakCatalog===44||c.svoyakCatalog===45||c.svoyakCatalog===46||c.svoyakCatalog===47||c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak44=c.svoyakCatalog===44||c.svoyakCatalog===45||c.svoyakCatalog===46||c.svoyakCatalog===47||c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak45=c.svoyakCatalog===45||c.svoyakCatalog===46||c.svoyakCatalog===47||c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak46=c.svoyakCatalog===46||c.svoyakCatalog===47||c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak47=c.svoyakCatalog===47||c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak48=c.svoyakCatalog===48||c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak49=c.svoyakCatalog===49||c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak50=c.svoyakCatalog===50||c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak51=c.svoyakCatalog===51||c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak52=c.svoyakCatalog===52||c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak53=c.svoyakCatalog===53||c.svoyakCatalog===54,svoyak54=c.svoyakCatalog===54,mediaSync=svoyak53&&c.mediaSyncProtocol===1;if(p.ready===c.ready&&!!p.captionV1===cap&&!!p.captionVisualV1===visual&&!!p.captionV5===caption5&&!!p.captionV6===caption6&&!!p.captionV7===caption7&&!!p.captionV8===caption8&&!!p.phoneV1===phone&&!!p.lieV1===lie&&!!p.svoyakV42===svoyak42&&!!p.svoyakV43===svoyak43&&!!p.svoyakV44===svoyak44&&!!p.svoyakV45===svoyak45&&!!p.svoyakV46===svoyak46&&!!p.svoyakV47===svoyak47&&!!p.svoyakV48===svoyak48&&!!p.svoyakV49===svoyak49&&!!p.svoyakV50===svoyak50&&!!p.svoyakV51===svoyak51&&!!p.svoyakV52===svoyak52&&!!p.svoyakV53===svoyak53&&!!p.svoyakV54===svoyak54&&!!p.svoyakMediaSync===mediaSync)return old;p.ready=c.ready;p.captionV1=cap||undefined;p.captionVisualV1=visual||undefined;p.captionV5=caption5||undefined;p.captionV6=caption6||undefined;p.captionV7=caption7||undefined;p.captionV8=caption8||undefined;p.phoneV1=phone||undefined;p.lieV1=lie||undefined;p.svoyakV42=svoyak42||undefined;p.svoyakV43=svoyak43||undefined;p.svoyakV44=svoyak44||undefined;p.svoyakV45=svoyak45||undefined;p.svoyakV46=svoyak46||undefined;p.svoyakV47=svoyak47||undefined;p.svoyakV48=svoyak48||undefined;p.svoyakV49=svoyak49||undefined;p.svoyakV50=svoyak50||undefined;p.svoyakV51=svoyak51||undefined;p.svoyakV52=svoyak52||undefined;p.svoyakV53=svoyak53||undefined;p.svoyakV54=svoyak54||undefined;if(mediaSync)p.svoyakMediaSync=true;else delete p.svoyakMediaSync;return r;
 case "transfer":{if(r.active?.svoyak)return fail("BAD_PHASE","Ведущий Свояка меняется после матча.");const target=r.players.find(p=>p.seat===c.target);if(!target)return fail("BAD_INPUT","Игрок не найден.",400);if(r.host===target.actor)return old;r.host=target.actor;return r;}
 case "kick":{
  if(r.phase==="playing")return fail("BAD_PHASE","Дождись завершения текущей игры.");
  const target=r.players.find(p=>p.seat===c.target);if(!target||target.actor===r.host)return fail("BAD_INPUT","Игрок не найден.",400);
  if(r.blocked.length>=100)return fail("ROOM_LIMIT","Слишком много исключений в комнате.");
  r.blocked.push(target.actor);r.adultConsent=r.adultConsent?.filter(seat=>seat!==target.seat);r.players=r.players.filter(p=>p.actor!==target.actor);reset(r);return r;
 }
 case "leave":if(r.phase==="playing")return fail("BAD_PHASE","Дождись завершения текущей игры.");r.adultConsent=r.adultConsent?.filter(seat=>seat!==p.seat);r.players=r.players.filter(p=>p.actor!==actor);if(!r.players.length){r.phase="closed";r.observers=[];r.poll=undefined;r.selected=undefined;return r;}if(r.host===actor)r.host=r.players[0].actor;reset(r);return r;
 case "poll":{
  lobby(r);if(r.players.length<2||r.players.some(p=>!p.ready))return fail("NOT_READY","Дождись готовности всех игроков.");
  if(!Array.isArray(c.games)||c.games.length<1||c.games.length>hubGames.length||!c.games.every(validGame)||new Set(c.games).size!==c.games.length||!c.games.every(g=>canPlayHere(r,g)))return fail("BAD_INPUT","Выбери доступные для этой компании игры.",400);
  r.phase="vote";r.poll={id:++r.pollNumber,options:[...c.games],votes:{},deadline:now+60_000};return r;
 }
 case "vote":{
  if(r.phase!=="vote"||!r.poll||r.poll.id!==c.poll)return fail("STALE","Голосование уже изменилось.");
  if(now>=r.poll.deadline)return fail("TIMEOUT","Время голосования вышло.");
  if(!validGame(c.vote)||!r.poll.options.includes(c.vote))return fail("BAD_INPUT","Нет такой игры в голосовании.",400);
  const before=r.poll.votes[p.seat];if(before===c.vote)return old;if(before!==undefined)return fail("ALREADY_VOTED","Голос уже принят.");
  r.poll.votes[p.seat]=c.vote;return r;
 }
 case "resolve":{
  if(r.phase!=="vote"||!r.poll||r.poll.id!==c.poll)return fail("STALE","Голосование уже изменилось.");
  if(Object.keys(r.poll.votes).length<r.players.length&&now<r.poll.deadline)return fail("VOTING_OPEN","Ещё не все проголосовали.");
  const totals=counts(r.poll),high=Math.max(0,...Object.values(totals)),leaders=r.poll.options.filter(g=>totals[g]===high);
  const game=leaders.length===1?leaders[0]:validGame(c.vote)&&leaders.includes(c.vote)?c.vote:fail("TIE","Ничья. Выбери одну из лидирующих игр.");
  // A unique winner cannot be overridden by a host.
  r.phase="selected";r.selected={game,counts:totals};r.poll=undefined;return r;
 }
 case "reset":if(!["vote","selected","lobby"].includes(r.phase))return fail("BAD_PHASE","Текущая игра ещё не завершена.");reset(r);return r;
 case "close":delete r.adultConsent;delete r.adultStopped;r.phase="closed";r.poll=undefined;r.selected=undefined;r.active=undefined;r.observers=[];return r;
 default:return fail("BAD_INPUT","Неизвестное действие.",400);
 }
}
// Internal integration seam only. Never invoke these methods from an untrusted
// public action. The adapter verifies its authoritative game completion first.
export function attachTrustedMatch(old:HubRoom,game:HubGame,ref:string):HubRoom{
 if(old.phase!=="selected"||old.selected?.game!==game||typeof ref!=="string"||!ref||ref.length>128||!canPlayHere(old,game))return fail("BAD_PHASE","Игра не выбрана.");
 if(old.history.some(match=>match.ref===ref))return fail("STALE","Этот матч уже учтён.");
 const r=structuredClone(old);r.phase="playing";r.active={game,ref,seats:r.players.map(p=>p.seat)};return r;
}
export function abortTrustedCaption(old:HubRoom):HubRoom{if(old.phase!=="playing"||!old.active?.caption)return fail("BAD_PHASE","Нет активного Мем-баттла.");const r=structuredClone(old);r.active=undefined;reset(r);return r;}
export function abortTrustedPhone(old:HubRoom):HubRoom{if(old.phase!=="playing"||!old.active?.phone)return fail("BAD_PHASE","Нет активного Испорченного телефона.");const r=structuredClone(old);r.active=undefined;reset(r);return r;}
export function abortTrustedLie(old:HubRoom):HubRoom{if(old.phase!=="playing"||!old.active?.lie)return fail("BAD_PHASE","Нет активной игры.");const r=structuredClone(old);r.active=undefined;reset(r);return r;}
export function completeTrustedMatch(old:HubRoom,ref:string,awards:Record<string,number>):HubRoom{
 if(old.phase!=="playing"||old.active?.ref!==ref)return fail("STALE","Матч уже завершён или не совпадает.");
 if(old.history.length>=200)return fail("ROOM_LIMIT","Лимит сыгранных игр достигнут.");
 const seats=old.active.seats;
 if(!awards||Object.keys(awards).length!==seats.length||seats.some(s=>!Object.hasOwn(awards,s)||!Number.isInteger(awards[s])||awards[s]<0||awards[s]>1_000_000))return fail("BAD_INPUT","Некорректный счёт.",400);
 const r=structuredClone(old);for(const p of r.players){if(!Number.isSafeInteger(p.score+awards[p.seat]))return fail("BAD_INPUT","Некорректный счёт.",400);p.score+=awards[p.seat];}
 r.history.push({game:r.active!.game,ref,awards:{...awards}});r.active=undefined;reset(r);return r;
}
export function hubView(r:HubRoom,actor:string,code:string,rev:number,now=Date.now()){
 if(!member(r,actor))return fail("NOT_FOUND","Комната не найдена или недоступна.",404);
 const me=r.players.find(p=>p.actor===actor),host=r.players.find(p=>p.actor===r.host);
 const players=r.players.map(p=>({seat:p.seat,name:p.name,score:p.score,ready:p.ready,host:p.actor===r.host}));
 // Explicit allowlist; never spread state. Observer receives neither actor ids,
 // choice of anyone in poll, child-room ref, internal adapter state, nor blocklist.
 return{code,rev,phase:r.phase,role:me?"player":"observer",me:me?.seat,host:host?.seat,max:r.max,players,observerCount:r.observers.length,now,
 poll:r.poll?{id:r.poll.id,options:[...r.poll.options],deadline:r.poll.deadline,voted:Object.keys(r.poll.votes).length,ownVote:me?r.poll.votes[me.seat]:undefined,counts:Object.keys(r.poll.votes).length===r.players.length||now>=r.poll.deadline?counts(r.poll):undefined}:undefined,selected:r.selected?{game:r.selected.game,counts:{...r.selected.counts}}:undefined,
 active:r.active?{game:r.active.game}:undefined,history:r.history.map(x=>({game:x.game,awards:{...x.awards}})),available:hubGames.filter(g=>canPlayHere(r,g)),
 // Only aggregate/current player's own consent, never the consent seat array or
 // the identity of anyone who refused or revoked. TV receives no consent DTO.
 adult:me?{own:r.adultConsent?.includes(me.seat)===true,consented:r.players.filter(p=>r.adultConsent?.includes(p.seat)).length,total:r.players.length,allowed:adultAllowed(r),active:!!activeAdult(r),stopped:r.adultStopped===r.pollNumber}:undefined};
}
