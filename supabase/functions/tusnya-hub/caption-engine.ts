import {currentPhoto,resetVisual,visualDeck,visualProjection,visualWaitMs,type VisualState} from "./caption-visual-engine.ts";
import {captionBank} from "./caption-bank.ts";
export type CaptionMood=keyof typeof captionBank|"mix";
export type CaptionEntry={id:string;seat:string;text:string};
export type CaptionRound={version:1;mood:CaptionMood;seats:string[];prompts:string[];round:number;total:number;phase:"submit"|"vote"|"reveal";deadline:number|null;submissions:Record<string,string|null>;entries:CaptionEntry[];votes:Record<string,string|null>;points:Record<string,number>;counts?:Record<string,number>;winners?:string[];visual?:VisualState};
export class CaptionError extends Error{code:string;status:number;constructor(code:string,message:string,status=409){super(message);this.code=code;this.status=status;}}
const fail=(code:string,message:string,status=409):never=>{throw new CaptionError(code,message,status);};
const has=(x:object,k:string)=>Object.hasOwn(x,k);
const shuffle=<T>(a:readonly T[],rng:()=>number)=>{const copy=[...a];for(let i=copy.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;};
export const captionDeadline={submit:60_000,vote:40_000} as const;
export function readCaption(mood:unknown,total:unknown){
 if(typeof mood!=="string"||!(mood==="mix"||Object.hasOwn(captionBank,mood)))return fail("BAD_INPUT","Выбери категорию.",400);
 if(typeof total!=="number"||!Number.isInteger(total)||total<3||total>10)return fail("BAD_INPUT","От 3 до 10 раундов.",400);
 return{mood:mood as CaptionMood,total};
}
export function createCaption(seats:string[],mood:CaptionMood,total:number,now:number,rng=Math.random):CaptionRound{
 if(seats.length<3||seats.length>10||new Set(seats).size!==seats.length)return fail("BAD_INPUT","Нужно 3–10 игроков.",400);
 const pool=mood==="mix"?[...captionBank.party,...captionBank.memes,...captionBank.smart]:[...captionBank[mood]];
 const prompts=shuffle([...new Set(pool)],rng).slice(0,total);if(prompts.length!==total)return fail("BAD_INPUT","Недостаточно вопросов.",400);
 return{version:1,mood,seats:[...seats],prompts,round:1,total,phase:"submit",deadline:now+captionDeadline.submit,submissions:{},entries:[],votes:{},points:Object.fromEntries(seats.map(s=>[s,0]))};
}
export function cleanCaption(v:unknown){if(typeof v!=="string")return fail("BAD_INPUT","Напиши подпись или нажми «Пропустить».",400);const text=v.normalize("NFC").replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g," ").replace(/\s+/gu," ").trim();if(!text||[...text].length>160)return fail("BAD_INPUT","Подпись должна содержать 1–160 символов.",400);return text;}
export function createVisualCaption(seats:string[],mood:CaptionMood,total:number,now:number,rng=Math.random,revision?:2|3|4|5|6|7|8):CaptionRound{
 const r=createCaption(seats,mood,total,now,rng);
 const deck=visualDeck(mood,total,rng,revision);if(deck.length!==total)return fail("BAD_INPUT","Для этой категории недостаточно фотографий. Выбери меньше раундов.",400);
 r.prompts=deck.map(x=>x.prompt);r.visual={ids:deck.map(x=>x.scene.id),ready:{},loadDeadline:now+visualWaitMs,...(revision===2||revision===3||revision===4||revision===5||revision===6||revision===7||revision===8?{revision}: {})};r.deadline=null;return r;
}
function skipVisual(r:CaptionRound){r.visual!.skipped=true;r.visual!.loadDeadline=null;r.entries=[];r.submissions={};r.votes={};reveal(r);return r;}
function reveal(r:CaptionRound){
 const counts=Object.fromEntries(r.entries.map(e=>[e.id,0]));for(const v of Object.values(r.votes))if(v!==null&&has(counts,v))counts[v]++;
 const max=Math.max(0,...Object.values(counts));r.counts=counts;r.winners=max>0?r.entries.filter(e=>counts[e.id]===max).map(e=>e.id):[];
 // Every winning caption gets one round point, including tied winners. No points if all abstain.
 for(const e of r.entries)if(r.winners.includes(e.id))r.points[e.seat]++;
 r.phase="reveal";r.deadline=null;
}
export function advanceCaption(old:CaptionRound,now:number,rng=Math.random):CaptionRound{
 if(old.phase==="reveal")return old;
 if(old.visual?.loadDeadline!=null)return now>=old.visual.loadDeadline?skipVisual(structuredClone(old)):old;
 const done=old.phase==="submit"?Object.keys(old.submissions).length===old.seats.length:Object.keys(old.votes).length===old.seats.length;
 if(!done&&(old.deadline===null||now<old.deadline))return old;
 const r=structuredClone(old);
 if(r.phase==="submit"){
  const valid=r.seats.flatMap(seat=>typeof r.submissions[seat]==="string"?[{seat,text:r.submissions[seat]!}]:[]);
  r.entries=shuffle(valid,rng).map((e,i)=>({id:`c${i+1}`,seat:e.seat,text:e.text}));
  if(r.entries.length<2){reveal(r);return r;}
  r.phase="vote";r.deadline=now+captionDeadline.vote;return r;
 }
 reveal(r);return r;
}
export function moveCaption(old:CaptionRound,seat:string,action:string,value:unknown,now:number,rng=Math.random):CaptionRound{
 if(!old.seats.includes(seat))return fail("OBSERVER_ONLY","Зритель не играет.",403);
 if(action==="captionNext"){
  if(old.phase!=="reveal"||old.round>=old.total)return fail("BAD_PHASE","Раунд или матч ещё не завершён.");
  const r=structuredClone(old);r.round++;r.phase="submit";r.deadline=now+captionDeadline.submit;r.submissions={};r.entries=[];r.votes={};delete r.counts;delete r.winners;resetVisual(r,now);return r;
 }
 if(old.visual&&old.phase!=="reveal"&&action==="captionMediaSkip"){
  if(old.visual.loadDeadline===null||!Object.values(old.visual.ready).includes(false))return fail("BAD_PHASE","Пропуск доступен при ошибке загрузки.");return skipVisual(structuredClone(old));
 }
 if(old.visual&&old.phase!=="reveal"&&action==="captionMediaReady"){
  if(old.visual.loadDeadline!==null&&now>=old.visual.loadDeadline)return fail("TIMEOUT","Время загрузки вышло.");
  if(old.deadline!==null&&now>=old.deadline)return fail("TIMEOUT","Время раунда вышло.");
  if(typeof value!=="object"||value===null||!("photo" in value)||value.photo!==currentPhoto(old)?.id||!("ready" in value)||typeof value.ready!=="boolean")return fail("BAD_INPUT","Некорректный статус фотографии.",400);
  if(old.visual.ready[seat]===value.ready)return old;
  const r=structuredClone(old);r.visual!.ready[seat]=value.ready;
  if(r.seats.every(s=>r.visual!.ready[s]===true)){r.visual!.loadDeadline=null;r.deadline=now+(r.phase==="submit"?captionDeadline.submit:captionDeadline.vote);}
  else if(r.visual!.loadDeadline===null){r.visual!.loadDeadline=now+visualWaitMs;r.deadline=null;}
  return r;
 }
 if(old.visual?.loadDeadline!=null)return fail("MEDIA_WAIT","Ждём загрузку фото у всех игроков.");
 if(old.deadline!==null&&now>=old.deadline)return fail("TIMEOUT","Время раунда вышло.");
 if(action==="captionSubmit"){
  if(old.phase!=="submit")return fail("BAD_PHASE","Приём подписей завершён.");
  const text=value===null?null:cleanCaption(value);
  if(has(old.submissions,seat)){if(old.submissions[seat]===text)return old;return fail("ALREADY_SUBMITTED","Подпись уже принята.");}
  const r=structuredClone(old);r.submissions[seat]=text;return advanceCaption(r,now,rng);
 }
 if(action==="captionVote"){
  if(old.phase!=="vote")return fail("BAD_PHASE","Голосование закрыто.");
  if(value!==null&&(typeof value!=="string"||!old.entries.some(e=>e.id===value&&e.seat!==seat)))return fail("BAD_INPUT","За свою подпись голосовать нельзя.",400);
  if(has(old.votes,seat)){if(old.votes[seat]===value)return old;return fail("ALREADY_VOTED","Голос уже принят.");}
  const r=structuredClone(old);r.votes[seat]=value as string|null;return advanceCaption(r,now,rng);
 }
 return fail("BAD_INPUT","Неизвестное действие.",400);
}
// Explicit projection. No client receives seat→caption, and TV receives no
// submission text until reveal. During voting, players get an anonymous list
// and only their own option marked to prevent self-voting.
export function captionView(r:CaptionRound,seat:string|undefined,match:number){
 const own=seat&&r.seats.includes(seat)?seat:undefined;
 const show=r.phase==="reveal"||r.phase==="vote"&&!!own;
 return{match,game:"caption" as const,mood:r.mood,round:r.round,total:r.total,phase:r.phase,deadline:r.deadline,prompt:r.prompts[r.round-1],submitted:Object.keys(r.submissions).length,voted:Object.keys(r.votes).length,
  ownSubmitted:own?has(r.submissions,own):undefined,ownText:own&&r.phase==="submit"?r.submissions[own]:undefined,ownVoted:own?has(r.votes,own):undefined,
  entries:show?r.entries.map(e=>({id:e.id,text:e.text,own:r.phase==="vote"&&own?e.seat===own:undefined,votes:r.phase==="reveal"?r.counts?.[e.id]:undefined,winner:r.phase==="reveal"?r.winners?.includes(e.id):undefined})):undefined,
  scores:r.phase==="reveal"?r.seats.map(s=>({seat:s,points:r.points[s]})):undefined,finished:r.phase==="reveal"&&r.round===r.total,...(r.visual?{visual:visualProjection(r,own)}:{})};
}
