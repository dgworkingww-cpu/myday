import MediaCredit from "./MediaCredit";
import QuestionRevealMedia from "./QuestionRevealMedia";
import type {RevealMedia} from "../../../supabase/functions/myday-svoyak/reveal-media.ts";
import {MultimediaClueV16} from "./MultimediaClueV16";
import {pilotMedia} from "./multimedia-v16-model";
import {markGameLaunched,defaultTusnyaMood} from "./catalog-preferences";
import {contextMood24} from "./Themes24";
import {validThemes24} from "./Themes24";
/// <reference types="vite/client" />
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronRight, Copy, DoorOpen, Gamepad2, Radio, Timer, Users, Zap, Gift, ShieldCheck, Gavel, Maximize2, Sparkles, Gauge, TrendingUp, X, Flag, MoveRight, Check, ListChecks, UserRound } from "lucide-react";
import { getTelegramInitData, getTelegramWebApp } from "../platform/telegram";
import { getLocalProfileKey } from "../platform/cloud";
import {gameBrand,gameBot,isTusnya,inviteText,tusnyaOnlineKey} from "./game-brand";
import { parseArenaRules, partyTopics, type ArenaRules } from "../../../supabase/functions/myday-svoyak/rules";
import { HowTo, RoomRules, RuleHints } from "./Rules";
import "./online.css";
import "./tusnya-svoyak-show.css";
import { FinalStakes, FinalStandings, parseStake, type FinalSnapshot } from "./FinalStakes";
import { useQuestionVoice, VoiceControls } from "./QuestionVoice";
import { ClueMedia, type ClueMediaSource } from "./ClueMedia";
import PlayerBoard from "./PlayerBoard";
import LobbyInvite from "./LobbyInvite";
import CluePhoto from "./CluePhoto";
import {legacyVisualPhoto,legacyPromptPhoto,tusnyaCluePrompt} from "./legacy-visual";
import { RoundRecap, SceneFormat } from "./SvoyakScene";

type Member={name:string;points:number;ready:boolean;own:boolean;stake?:number;roundPoints?:number;correct?:number;streak?:number;best?:number};
export type OnlineState={code:string;rev:number;now:number;phase:"lobby"|"board"|"buzz"|"answer"|"reveal"|"wager"|"final"|"end"|"closed"|"break"|"gift"|"bid"|"race";me:number;host:boolean;reading?:boolean;max:number;picker:number;
 rules?:ArenaRules;arena?:{round:number;total:number};prices?:number[];players:Member[];themes:string[];seen:number[];finalTheme:string;openAt:number;deadline:number;ownWager:number|null;ownFinal:boolean;mediaSync?:1;mediaGate?:{key:string;ready:number;total:number;ownReady?:boolean;expiresAt?:number};
 clue:null|{partyMod?:{title:string;description:string;targeted:boolean;spent:boolean};partyEffects?:{seat:number;delta:number}[];cell:number;window:number;winner:number|null;tried:number[];lastName:string|null;selection?:number;value:number;rawPrice?:number;big:boolean;typed?:boolean;twist?:"gift"|"auction"|"free"|"race"|"wild"|"comeback";written?:string|null;ownBid?:number|null;offered?:number;bidMax?:number;outcome?:"right"|"missed"|"timeout"};
 question:null|{prompt:string;dj?:boolean;djUrl?:string;visual?:string;photo?:string;media?:ClueMediaSource;revealMedia?:RevealMedia;alt?:string;credit?:string;source?:string;reference?:string;license?:string;choices?:string[];correct?:number;answer?:string;explanation?:string};
};
type State=OnlineState;
export type OnlineReply={room?:State;error?:string;code?:string};
type Reply=OnlineReply;
type Params=Record<string,string|number|boolean|ArenaRules>;
const prices=[100,200,300,400];
const re=/^[A-HJ-NP-Z2-9]{6}$/;
function storage(){return isTusnya()?tusnyaOnlineKey(getTelegramWebApp()?.initDataUnsafe?.user?.id):getLocalProfileKey()+":svoyak-online";}
function read(){try{return localStorage.getItem(storage())||"";}catch{return "";}}
function save(code:string){try{if(code)localStorage.setItem(storage(),code);else localStorage.removeItem(storage());}catch{/* optional */}}
async function post(action:string,data:Params,signal:AbortSignal){
 const p=window.MYDAY_CONFIG;
 if(!p?.supabaseUrl||!p.supabaseAnonKey)throw Error("Онлайн не настроен.");
 const res=await fetch(p.supabaseUrl.replace(/\/+$/,"")+"/functions/v1/myday-svoyak",{
  method:"POST",headers:{apikey:p.supabaseAnonKey,"Content-Type":"application/json"},signal,
  body:JSON.stringify({action,...data,app:isTusnya()?"tusnya":"myday",format:"arena",hybridArt:true,partyEdition:true,mediaEdition:true,youthEdition:true,renewEdition:true,partyRoom:true,studioEdition:true,editorialEdition:isTusnya(),editorialRevision:isTusnya()?54:undefined,mediaSyncProtocol:isTusnya()?1:undefined,initData:getTelegramInitData()}),
 });
 const result=await res.json().catch(()=>({})) as Reply;
 if(result.code==="AUTH_REQUIRED"&&isTusnya())result.error="Открой ТУСНЮ через Telegram, чтобы войти в онлайн-комнату.";
 if(!res.ok&&!result.error)result.error="Не удалось связаться с комнатой. Попробуй ещё раз.";
 return result;
}
const fmt=(n:number)=>n<0?"−"+Math.abs(n):String(n);
const photoUrl=(file:string)=>new URL(import.meta.env.BASE_URL+"svoyak/"+file,window.location.origin).href;
export default function Online({onBack,inviteCode,hub}:{onBack:()=>void;inviteCode?:string;hub?:{initial:State;post:(action:string,data:Params,signal:AbortSignal)=>Promise<Reply>;onFinish:()=>void}}){
 const requestMove=hub?.post??post;
 const [room,setRoom]=useState<State|null>(hub?.initial??null);
 const [code,setCode]=useState(()=>isTusnya()&&inviteCode&&re.test(inviteCode)?inviteCode:read());
 const [name,setName]=useState(()=>getTelegramWebApp()?.initDataUnsafe?.user?.first_name?.slice(0,22)||"");
 const [max,setMax]=useState(4);
 const ruleKey=storage()+(isTusnya()?":party-rules-v6":":party-rules");
 const [rules,setRules]=useState<ArenaRules>(()=>{try{
  const tuned=localStorage.getItem(ruleKey);
  const old=localStorage.getItem(storage()+":party-rules")??localStorage.getItem(storage()+":rules");
  const saved=parseArenaRules(JSON.parse(tuned??old??"null"));
  // The new spicy theme must never be enabled by an older “dark humour” preference.
  return isTusnya()?{...saved,pack:tuned?saved.pack:"mix",topics:[],context24:tuned?saved.context24??defaultTusnyaMood():defaultTusnyaMood(),themes24:tuned?saved.themes24??[]:[]}:{...saved,topics:tuned?saved.topics.filter(t=>partyTopics.includes(t)):[]};
 }catch{return {...parseArenaRules(null),topics:[],...(isTusnya()?{context24:defaultTusnyaMood(),themes24:[]}: {})};}});
 useEffect(()=>{if(hub)return;try{localStorage.setItem(ruleKey,JSON.stringify(rules));}catch{/* optional */}},[rules,ruleKey]);
 const [pending,setPending]=useState(false);
 const [notice,setNotice]=useState("");
 const [connection,setConnection]=useState<"ok"|"retry">("ok");
 const [now,setNow]=useState(Date.now);
 const [wager,setWager]=useState("0");
 const [written,setWritten]=useState("");
 const [modifierTarget,setModifierTarget]=useState<number|undefined>(undefined);
 const [bid,setBid]=useState("");
 const [leaveConfirm,setLeaveConfirm]=useState(false);
 const [preview,setPreview]=useState<"create"|"join">(()=>isTusnya()&&inviteCode&&re.test(inviteCode)?"join":"create");
 const [acceptedSpicy,setAcceptedSpicy]=useState(false);
 const [photoError,setPhotoError]=useState(false);
 const active=useRef<string|null>(hub?.initial.code??null),offset=useRef(0),lastClock=useRef(-1),seq=useRef(0),busy=useRef(false);
 const request=useRef<AbortController|null>(null);
 const header=useRef<HTMLHeadingElement>(null);
 const artworkDialog=useRef<HTMLDialogElement>(null);
 const finalBefore=useRef<FinalSnapshot|null>(null);
 const cluePlayer=useRef<HTMLMediaElement|null>(null);
 const pauseClue=()=>cluePlayer.current?.pause();
 const report=useCallback((result:Reply,t0:number,token:number)=>{
  if(token!==seq.current)return;
  if(result.room){
   const next=result.room;
   if(active.current&&active.current!==next.code)return;
   if(!active.current){active.current=next.code;if(!hub)save(next.code);lastClock.current=-1;finalBefore.current=null;}
   if((next.phase==="wager"||next.phase==="final")&&(!finalBefore.current||finalBefore.current.code!==next.code||next.rev>finalBefore.current.rev)){
    finalBefore.current={code:next.code,rev:next.rev,scores:next.players.map(p=>p.points)};
   }
   if(next.now>=lastClock.current){lastClock.current=next.now;offset.current=next.now-(t0+Date.now())/2;setNow(Date.now()+offset.current);}
   setRoom(prev=>!prev||prev.code!==next.code||next.rev>=prev.rev?next:prev);
   setConnection("ok");
  }
  if(result.code==="ROOM_CLOSED"||result.code==="NOT_JOINED"){
   active.current=null;if(!hub)save("");setRoom(null);seq.current++;setPending(false);
  }
  if(result.error)setNotice(result.error);
 },[]);
 const act=async(action:string,data:Params={})=>{
  if(busy.current)return;
  busy.current=true;setPending(true);setNotice("");
  const token=seq.current,t0=Date.now();
  const controller=new AbortController();request.current=controller;
  const guard=window.setTimeout(()=>controller.abort(),9000);
  try{
   report(await requestMove(action,{code:active.current||code,...(room?.arena?{round:room.arena.round-1}:{}),...data},controller.signal),t0,token);
  }catch{if(token===seq.current)setNotice("Связь прервалась. Попробуй ещё раз.");}
  finally{clearTimeout(guard);busy.current=false;if(token===seq.current)setPending(false);}
 };
 useEffect(()=>()=>{seq.current++;request.current?.abort();},[]);
 const activeCode=room?.code, phase=room?.phase, question=room?.question?.photo;
 const markedLaunch=useRef<string|null>(null);
 useEffect(()=>{if(isTusnya()&&room&&room.phase!=="lobby"&&room.phase!=="closed"&&room.phase!=="end"&&markedLaunch.current!==room.code){markedLaunch.current=room.code;const c=room.rules?.context24??(room.rules?.pack==="dark"?"adult":room.rules?.pack==="stream"?"memes":room.rules?.pack==="classic"?"smart":room.rules?.topics?.includes("holiday")?"holiday":"party");markGameLaunched("svoyak",contextMood24(c));}},[room?.code,room?.phase]);
 const audible=!!room?.question&&(phase==="buzz"||phase==="answer"||phase==="race"||phase==="final");
 const voiceId=audible&&room?(phase==="final"?room.code+":final":room.code+":"+room.arena?.round+":"+room.clue?.cell):null;
 // New Hub44 media uses the same opaque pilot with unanimous server acknowledgement. Prior pinned Hub rooms keep their former controls.
 const hubMedia44=!!hub&&(room?.rules?.catalog===44||room?.rules?.catalog===45||room?.rules?.catalog===46||room?.rules?.catalog===47||room?.rules?.catalog===48||room?.rules?.catalog===49||room?.rules?.catalog===50||room?.rules?.catalog===51||room?.rules?.catalog===52||room?.rules?.catalog===53||room?.rules?.catalog===54)&&!!room.clue;
 const pilot=audible&&(!hub||hubMedia44)?pilotMedia(room?.question):undefined;
 const [pilotReady,setPilotReady]=useState<string|null>(null);
 const mediaGate=room?.mediaGate;
 const legacyPhotoGate=!!mediaGate&&!!room?.question?.photo&&!pilot;
 const [photoAttempt,setPhotoAttempt]=useState(0),[photoReady,setPhotoReady]=useState<string|null>(null);
 const photoKey=room?.mediaSync===1&&voiceId&&room.question?.photo&&!pilot?voiceId+":"+room.question.photo+":"+photoAttempt:null;
 const currentPhoto=useRef<string|null>(null);currentPhoto.current=photoKey;
 const pilotGate=legacyPhotoGate?(photoReady===photoKey||mediaGate?.ownReady===true):(!pilot||pilotReady===voiceId||mediaGate?.ownReady===true);
 const readyLegacyPhoto=(img:HTMLImageElement,key:string|null)=>{
  if(!key)return;
  void (typeof img.decode==="function"?img.decode():Promise.resolve()).then(()=>{
   if(currentPhoto.current===key&&img.isConnected&&img.naturalWidth>0){setPhotoError(false);setPhotoReady(key);}
  }).catch(()=>{if(currentPhoto.current===key)setPhotoError(true);});
 };
 const failLegacyPhoto=(key:string|null)=>{if(!key||currentPhoto.current===key)setPhotoError(true);};
 useEffect(()=>{if(!legacyPhotoGate||!photoKey||photoReady===photoKey||mediaGate?.ownReady||photoError)return;const timeout=window.setTimeout(()=>{if(currentPhoto.current===photoKey)setPhotoError(true);},12000);return()=>clearTimeout(timeout);},[legacyPhotoGate,photoKey,photoReady,photoError,mediaGate?.ownReady]);
 const retryLegacyPhoto=()=>{setPhotoReady(null);setPhotoError(false);setPhotoAttempt(n=>n+1);};
 const currentPilot=useRef<string|null>(null),attemptedAck=useRef<string|null>(null);
 const pilotKey=pilot&&voiceId?voiceId+":"+pilot.file:null;currentPilot.current=pilotKey;
 const acknowledgeMedia=()=>{if(mediaGate&&pilotGate&&!mediaGate.ownReady&&room?.clue&&!busy.current){attemptedAck.current=mediaGate.key;void act("media-ready",{cell:room.clue.cell,mediaKey:mediaGate.key,ready:true});}};
 useEffect(()=>{if(mediaGate&&pilotGate&&!mediaGate.ownReady&&!pending&&attemptedAck.current!==mediaGate.key)acknowledgeMedia();},[mediaGate?.key,mediaGate?.ownReady,pilotGate,pending]);
 const canOpenMedia=!mediaGate||mediaGate.ready===mediaGate.total;

 const voice=useQuestionVoice(voiceId,audible&&room?.question?(isTusnya()?tusnyaCluePrompt(room.question.prompt):room.question.prompt):null);
 const readSent=useRef<string|null>(null);
 useEffect(()=>{
  if(!room?.host||!room.reading||mediaGate||room.question?.media||pilot||!voiceId||voice.completed!==voiceId||readSent.current===voiceId)return;
  readSent.current=voiceId;
  void act("read-done",room.clue?{cell:room.clue.cell}:{});
 },[room?.host,room?.reading,voiceId,voice.completed,mediaGate?.key]);
 useEffect(()=>{setModifierTarget(undefined);setPhotoError(false);artworkDialog.current?.close();},[question,room?.clue?.cell]);
 useEffect(()=>{setWager("0");setWritten("");setBid("");setLeaveConfirm(false);header.current?.focus({preventScroll:true});},[phase,room?.clue?.cell,room?.clue?.window]);
 useEffect(()=>{
  if(!activeCode||phase==="closed"||phase==="end")return;
  let timer:number|undefined,closed=false,controller:AbortController|undefined;
  const token=seq.current;
  const poll=async()=>{
   if(closed||document.hidden)return;
   const current=new AbortController();
   controller=current;
   const guard=window.setTimeout(()=>current.abort(),6000);
   const started=Date.now();
   try{
    const r=await requestMove("state",{code:activeCode},current.signal);
    if(!closed&&controller===current){
     if(!r.room&&r.code!=="ROOM_CLOSED"&&r.code!=="NOT_JOINED"){
      setConnection("retry");if(r.code==="AUTH_REQUIRED"){setNotice(isTusnya()?"Открой ТУСНЮ заново через Telegram.":r.error||"Открой MyDay заново.");closed=true;}
     } else report(r,started,token);
    }
   }catch{if(!closed&&!current.signal.aborted&&controller===current)setConnection("retry");}
   finally{clearTimeout(guard);if(!closed&&!document.hidden&&controller===current)timer=window.setTimeout(poll,phase==="buzz"||phase==="answer"||phase==="race"?650:1150);}
  };
  const visible=()=>{clearTimeout(timer);controller?.abort();controller=undefined;if(!document.hidden&&!closed)timer=window.setTimeout(poll,25);};
  timer=window.setTimeout(poll,250);
  document.addEventListener("visibilitychange",visible);
  return ()=>{closed=true;clearTimeout(timer);controller?.abort();document.removeEventListener("visibilitychange",visible);};
 },[activeCode,phase,report]);
 useEffect(()=>{
  if(!room?.deadline&&!room?.openAt)return;
  const id=window.setInterval(()=>setNow(Date.now()+offset.current),120);
  return ()=>clearInterval(id);
 },[room?.deadline,room?.openAt]);
 const back=<button type="button" className="game-back" onClick={onBack}><ArrowLeft size={17} aria-hidden="true"/>{hub?"В каталог · матч сохранится":"К «Свояку»"}</button>;
 const title=(s:string,key?:string)=> <h2 key={key} tabIndex={-1} ref={header}>{s}</h2>;
 const err=notice&&<p className="online-error" role="status">{notice}</p>;

 if(!hub&&!getTelegramInitData())return <section className="games-zone sv-studio">{back}<div className="game-card online-room">
  <div className="game-kicker"><Radio size={16}/> ОНЛАЙН-ИГРА</div>{title("Каждый со своего телефона")}
  <p>Открой {gameBrand()} через Telegram. Для онлайн-партии нужен вход через бота; офлайн-режим работает и без него.</p>
  <a className="online-link" href={"https://t.me/"+gameBot()} target="_blank" rel="noreferrer">Открыть @{gameBot()} <ChevronRight size={17}/></a>
 </div></section>;
 if(!room)return <section className="games-zone sv-studio">{back}
  <form className="game-card online-room" onSubmit={e=>{e.preventDefault();void (preview==="create"?act("create",{name,max,rules,...(isTusnya()?{acceptedSpicy}:{})}):act("join",{name,code,...(isTusnya()?{acceptedSpicy}:{})}));}}>
   <div className="studio-banner"><span><Radio size={14}/> СВОЯК · ОНЛАЙН</span><strong>01<span> / СТУДИЯ</span></strong></div>{title("Каждый со своего телефона")}
   <p>Один создаёт комнату. Остальные заходят по коду.</p>
   {isTusnya()&&re.test(code)&&preview!=="join"&&<button type="button" className="game-ghost tusnya-resume" disabled={pending} onClick={()=>void act("join",{code,name,...(isTusnya()?{acceptedSpicy}:{})})}><DoorOpen size={18}/> Вернуться в свою комнату · {code}</button>}
   {!isTusnya()&&<VoiceControls voice={voice}/>}
   <div className="game-modes" role="group" aria-label="Подключение">
    <button type="button" aria-pressed={preview==="create"} onClick={()=>setPreview("create")}><Gamepad2 size={20}/><strong>Создать</strong><small>Новая комната</small></button>
    <button type="button" aria-pressed={preview==="join"} onClick={()=>setPreview("join")}><DoorOpen size={20}/><strong>Войти</strong><small>По коду друга</small></button>
   </div>
   <label className="game-stake">Имя в игре<input autoComplete="nickname" maxLength={22} placeholder="Как тебя звать?" value={name} onChange={e=>setName(e.target.value)}/></label>
   {preview==="create"?<RoomRules rules={rules} setRules={setRules} max={max} setMax={setMax}/>:
    <label className="game-stake">Код комнаты<input className="online-code-input" autoCapitalize="characters" spellCheck={false} autoCorrect="off" value={code} placeholder="K7PT5M" onChange={e=>setCode(e.target.value.toUpperCase().replace(/[^A-Z2-9]/g,"").slice(0,6))}/></label>}
   {isTusnya()&&(preview==="join"||rules.pack==="dark")&&<label className="game-stake" style={{display:"flex",alignItems:"center",gap:10}}><input type="checkbox" checked={acceptedSpicy} onChange={e=>setAcceptedSpicy(e.target.checked)} style={{width:22,height:22,flexShrink:0}}/> Мне 18+, согласен на жёсткие темы, если выбраны</label>}
   {isTusnya()&&preview==="create"&&<details className="studio-details tusnya-voice-settings"><summary>Голос ведущего <ChevronRight size={16}/></summary><VoiceControls voice={voice}/></details>}
   {err}
   <button type="submit" className={"game-primary"+(isTusnya()?" tusnya-room-submit":"")} disabled={pending||(preview==="join"&&!re.test(code))||(isTusnya()&&preview==="create"&&(!validThemes24(rules.context24??"holiday",rules.themes24??[],rules.size*3)||rules.pack==="dark"&&!acceptedSpicy))}>{pending?"Подключаем…":preview==="create"?"Создать комнату":"Войти в игру"}<ChevronRight size={17}/></button>
   {!isTusnya()&&preview!=="join"&&re.test(code)&&<button type="button" className="game-ghost" disabled={pending} onClick={()=>void act("join",{code,name,...(isTusnya()?{acceptedSpicy}:{})})}>Вернуться в {code}</button>}
  </form><HowTo/></section>;

 const me=room.players[room.me];
 const q=room.question;
 const turn=room.clue;
 const legacyPhoto=isTusnya()&&q&&!q.photo?(legacyVisualPhoto(q.visual)??legacyPromptPhoto(q.prompt)):undefined;
 const photoAlt=isTusnya()&&q&&(q.visual||legacyPromptPhoto(q.prompt))&&phase!=="reveal"?undefined:q?.alt;
 const hybrid=q?.photo?.startsWith("hybrid/")===true&&!q.photo.startsWith("hybrid/reel22-");
 const photoZoom=hybrid||q?.photo?.startsWith("hybrid/reel22-")===true||q?.photo?.startsWith("late/")===true;
 const surprise=turn?.big&&!turn.twist?{title:"Двойная цена",text:"Этот вопрос стоит вдвое больше.",icon:<Sparkles size={21}/>}:
  turn?.twist==="race"?{title:"Все в кадре",text:"Пиши или нажимай вариант без кнопки. Первый верный ответ забирает очки.",icon:<Gauge size={21}/>}:
  turn?.twist==="wild"?{title:"Ценник в конверте",text:`Сегодня ${turn.rawPrice} → ${turn.value} очков.`,icon:<Sparkles size={21}/>}:
  turn?.twist==="comeback"?{title:"Шанс отстающего",text:`Право ответа только у игрока «${room.players[turn.winner??-1]?.name??"—"}».`,icon:<TrendingUp size={21}/>}:
  null;
 const djWaiting=q?.dj&&phase==="buzz"&&!room.openAt;
 const raced=phase==="race";
 const answerable=!room.reading&&((phase==="answer"&&now>=room.openAt&&turn?.winner===room.me)||(raced&&now>=room.openAt&&!turn?.tried.includes(room.me)));
 const canPick=room.picker===room.me||(!room.arena&&room.host);
 const canAdvance=room.host||room.picker===room.me;
 const values=room.prices??prices;
 const rowSize=values.length;
 const cells=room.themes.length*rowSize;
 const seen=new Set(room.seen.filter(index=>Number.isInteger(index)&&index>=0&&index<cells));
 const remaining=cells-seen.size;
 const countLabel=(n:number)=>n%10===1&&n%100!==11?"вопрос":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"вопроса":"вопросов";
 const ended=phase==="end";
 const waiting=!room.reading&&(phase==="buzz"||raced)&&now<room.openAt;
 const seconds=Math.max(0,Math.ceil(((waiting?room.openAt:room.deadline)-now)/1000));
 const finish=()=>{if(hub){hub.onFinish();return;}active.current=null;seq.current++;save("");setRoom(null);setCode("");setNotice("");};
 const shareResults=async()=>{
  const results=[...room.players].sort((a,b)=>b.points-a.points).map(p=>p.name+": "+fmt(p.points)).join("\n");
  try{await navigator.clipboard.writeText("Свояк · "+gameBrand()+"\n"+winner(room.players)+"\n"+results);setNotice("Итоги скопированы.");}
  catch{setNotice("Не получилось скопировать итоги.");}
 };
 const copy=async()=>{
  const text=inviteText(room.code);
  try{await navigator.clipboard.writeText(text);setNotice("Приглашение скопировано.");}
  catch{setNotice("Код можно выделить и скопировать: "+room.code);}
 };
 const nameAt=(i:number|null|undefined)=>typeof i==="number"?room.players[i]?.name:"";
 const roster=isTusnya()?<PlayerBoard key={room.code} context={`${room.arena?.round??""}:${turn?.cell??phase}`} ended={ended} lobby={phase==="lobby"} compact={phase!=="lobby"&&phase!=="end"} observe
  players={room.players.map((p,i)=>({name:p.name,score:p.points,own:p.own,host:phase==="lobby"&&i===0,ready:phase==="lobby"&&p.ready,
   status:phase==="answer"&&turn?.winner===i?"Отвечает":phase==="board"&&room.picker===i?"Ход":phase==="reveal"&&turn?.outcome==="right"&&turn.winner===i?"Верно":undefined,
  }))}/>:<div className="online-roster" role="list" aria-label="Табло игроков">
  {room.players.map((p,i)=><div className="game-score" role="listitem" key={i} data-current={p.own}><span>{p.name}{i===0?" · ведущий":""}{p.ready?" ✓":""}{(p.streak??0)>1&&<small className="arena-streak">Серия {p.streak}</small>}</span><strong>{fmt(p.points)}</strong></div>)}
 </div>;
 const readStage=room.reading&&<div className="game-clue-media">{mediaGate&&<><p role="status">Медиа готово у {mediaGate.ready}/{mediaGate.total} игроков</p>{mediaGate.expiresAt&&<p className="game-note">До пропуска без штрафа: {Math.max(0,Math.ceil((mediaGate.expiresAt-now)/1000))} с</p>}{legacyPhotoGate&&photoError&&<button type="button" className="game-ghost" onClick={retryLegacyPhoto}>Повторить загрузку</button>}{legacyPhotoGate&&room.host&&<button type="button" className="game-plain" disabled={pending} onClick={()=>void act("media-skip",turn?{cell:turn.cell,mediaKey:mediaGate.key}:{})}>Пропустить вопрос</button>}{pilotGate&&!mediaGate.ownReady&&!pending&&attemptedAck.current===mediaGate.key&&<button type="button" className="game-ghost" onClick={acknowledgeMedia}>Повторить подтверждение</button>}</>}{room.mediaSync===1&&mediaGate&&room.host&&voice.status==="unavailable"&&<p className="game-note" role="status">Озвучка не сработала. Прочитай вопрос вслух, дождись готовности медиа у всех и запусти отсчёт или пропусти вопрос.</p>}<p className="game-note">{legacyPhotoGate?"Дождитесь загрузки картинки у всех. Если файл не откроется, вопрос будет пропущен без штрафа.":pilot?"Ведущий открывает общий отсчёт после готовности медиа. Если файл не загрузился, можно повторить или пропустить вопрос.":room.question?.media?"Сначала дослушайте фрагмент. Ведущий запустит отсчёт вручную. Если файл не загрузился, можно начать без него.":"Сначала ведущий читает вопрос."}</p>{room.host&&(!(voice.enabled&&(voice.status==="speaking"||voice.status==="starting")))&&<button type="button" className="game-ghost" disabled={pending||!pilotGate||!canOpenMedia} onClick={()=>void act("read-done",turn?{cell:turn.cell,...(mediaGate?{mediaKey:mediaGate.key}:{})}:{})}>{legacyPhotoGate?"Начать отсчёт после фото":pilot||room.question?.media?"Начать отсчёт после фрагмента":"Начать отсчёт"}</button>}</div>;
 const timer=!room.reading&&room.deadline>0?<div className="game-clock" data-low={seconds<=5}><Timer size={15}/>{seconds} с</div>
  :isTusnya()&&["buzz","answer","race","final"].includes(phase??"")?<span className="sv-clock-space" aria-hidden="true"/>:null;
 const closed=phase==="closed";
 return <section className="games-zone online-game sv-studio" data-phase={phase} data-tusnya-show={isTusnya()?"svoyak":undefined}>
  <div className="online-top">{back}<span className="online-chip" role="status" data-retry={connection==="retry"}><Radio size={13} aria-hidden="true"/>{connection==="retry"?"Переподключение…":"КОМНАТА "+room.code}</span></div>
  {!audible&&phase!=="closed"&&phase!=="end"&&phase!=="reveal"&&<VoiceControls voice={voice}/>}
  {room.arena&&phase!=="lobby"&&<ol className="arena-rounds" aria-label="Раунды матча">{[1,2,3].map(n=><li key={n} data-now={room.arena?.round===n&&!["wager","final","end"].includes(phase??"")} data-done={(room.arena?.round??0)>n}><span>0{n}</span><strong>{isTusnya()?n===1?"×1":n===2?"×2":"×3":n===1?"Разминка":n===2?"Разгон":"Высокие ставки"}</strong></li>)}<li data-now={["wager","final","end"].includes(phase??"")}><span><Flag size={14}/></span><strong>Финал</strong></li></ol>}
  {phase!=="lobby"&&roster}
  {phase==="lobby"&&<article className="game-card online-room">
   <div className="game-kicker"><Users size={15}/> ОЖИДАНИЕ ИГРОКОВ · {room.players.length}/{room.max}</div>
   {title("Собираем компанию")}<p>Отправь код друзьям. Им нужно открыть «Онлайн с друзьями» и нажать «Войти».</p>
   <div className="online-code" aria-label="Код комнаты">{room.code}</div>
   {isTusnya()&&<LobbyInvite game="svoyak" code={room.code}/>}
   <button type="button" className="game-ghost" onClick={()=>void copy()}><Copy size={17}/> {isTusnya()?"Пригласить друзей · копировать код":"Скопировать приглашение"}</button>
   <RuleHints rules={room.rules} people={room.max}/>{roster}
   {room.players.length<room.max&&<div className="sv-waitline"><Users size={15} aria-hidden="true"/>Свободно мест: {room.max-room.players.length}</div>}
   {room.host?<button type="button" disabled={pending||room.players.length<2} className="game-primary" onClick={()=>void act("start")}>Начать игру <ChevronRight size={17}/></button>:<p>Как только ведущий нажмёт «Начать», табло откроется у всех.</p>}
   {room.host&&room.players.length<2&&<p className="game-note">Нужен хотя бы ещё один игрок.</p>}
  </article>}
  {phase==="break"&&<article className="game-card game-finale arena-break">
   <div className="studio-eyebrow"><Flag size={16}/> РАУНД {room.arena?.round} ЗАКОНЧЕН</div>{title(room.arena?.round===1?"Дальше ставки ×2":"Финальный разгон: ставки ×3")}
   <p>Очки за этот раунд. Следующее табло открывается с новыми темами.</p>
   {isTusnya()?<RoundRecap players={room.players}/>:<div className="arena-recap">{[...room.players].sort((a,b)=>(b.roundPoints??0)-(a.roundPoints??0)).map((p,i)=><div key={i}><span>{p.name}</span><b>{(p.roundPoints??0)>0?"+":""}{fmt(p.roundPoints??0)}</b></div>)}</div>}
   {canAdvance?<button type="button" className="game-primary" disabled={pending} onClick={()=>void act("round")}>Открыть следующий раунд <MoveRight size={18}/></button>:<p>Ждём ведущего или того, кто выбирает вопрос.</p>}
  </article>}
  {phase==="board"&&<article className="game-card game-board" data-tusnya-stage={isTusnya()?"board":undefined}>
   <div className="game-board-top"><div><div className="studio-eyebrow">{room.arena?"ЭФИР · РАУНД "+room.arena.round:"ЭФИР · ТАБЛО"}</div>{title("Выбор вопроса")}</div></div>
   <div className="sv-board-context">
    <div className="sv-turn-pill" data-own={room.picker===room.me}><UserRound size={15} aria-hidden="true"/><strong>{room.picker===room.me?"Твой ход":nameAt(room.picker)?"Выбирает "+nameAt(room.picker):"Ждём выбора"}</strong>{canPick&&room.picker!==room.me&&<span>Ведущий тоже может выбрать</span>}</div>
    {cells>0&&<div className="sv-round-progress"><span>На табло: <b>{remaining} {countLabel(remaining)}</b></span><progress aria-label="Сыграно вопросов в раунде" max={cells} value={seen.size}/></div>}
   </div>
   {room.arena&&<div className="arena-difficulty"><span>Легче</span><i/><span>Сложнее</span></div>}
   {room.themes.map((category,c)=>{
    const left=values.reduce((n,_,i)=>n+Number(!seen.has(c*rowSize+i)),0);
    return <div className="game-category" data-color={c%3} data-exhausted={left===0} key={category}>
    <div className="sv-theme-title"><h3>{category}</h3><span>{left===0?"Сыграно":left+" из "+rowSize}</span></div>
    <div className="game-values online-values" data-five={rowSize===5}>{values.map((points,i)=>{const cell=c*rowSize+i,used=seen.has(cell);return <button type="button" key={cell} data-tier={i+1} disabled={!canPick||pending||used}
     aria-label={category+", "+points+" очков"+(used?", сыграно":"")} onClick={()=>void act("pick",{cell})}>{used?<Check size={15} aria-hidden="true"/>:points}</button>;})}</div>
   </div>;})}
   {!canPick&&<p className="game-note">{room.arena?"После правильного ответа право выбора перейдёт к тебе.":"Выбирает игрок, который взял прошлый вопрос, или ведущий."}</p>}
   {room.arena&&room.picker===room.me&&<button type="button" className="game-ghost arena-pass" disabled={pending} onClick={()=>void act("pass")}>Передать выбор <MoveRight size={16}/></button>}
  </article>}
  {phase==="gift"&&turn&&<article className="game-card game-question arena-special party-surprise" data-tusnya-stage={isTusnya()?"envelope":undefined}>
   <div className="game-question-top"><div className="studio-eyebrow"><Gift size={16}/> МОДИФИКАТОР · {turn.value} ОЧКОВ</div>{timer}</div>
   {title("Вопрос с секретом")}
   <p>{room.picker===room.me?"Выбери, кому передать закрытый вопрос. Он ответит без гонки за кнопку.":"Игрок "+nameAt(room.picker)+" решает, кому достанется закрытый вопрос."}</p>
   {room.picker===room.me&&<div className="game-choices">{room.players.map((p,i)=>i===room.me?null:<button type="button" disabled={pending||!seconds} key={i} onClick={()=>void act("gift",{target:i})}><Gift size={17}/><strong>{p.name}</strong></button>)}</div>}
   <p className="game-note">Если не выбрать, вопрос уйдёт следующему игроку.</p>
  </article>}
  {phase==="bid"&&turn&&<form className="game-card game-finale arena-special party-surprise" data-tusnya-stage={isTusnya()?"envelope":undefined} onSubmit={e=>{e.preventDefault();void act("bid",{amount:Number(bid||turn.value)});}}>
   <div className="game-question-top"><div className="studio-eyebrow"><Gavel size={17}/> СКРЫТЫЕ СТАВКИ</div>{timer}</div>
   {title("Аукцион на фантики")}
   <p>Кто поставит больше, тот заберёт закрытый вопрос. При ошибке ставка сгорает. Ставим только игровые очки. При равной ставке преимущество у игрока с правом хода.</p>
   {turn.ownBid==null?<><label className="game-stake">Твоя ставка: {turn.value}–{turn.bidMax}<input type="number" step={1} min={turn.value} max={turn.bidMax} inputMode="numeric" value={bid} placeholder={String(turn.value)} onChange={e=>setBid(e.target.value)}/></label>
    <button type="submit" className="game-primary" disabled={pending||!seconds}>Поставить {bid||turn.value}</button>
    <button type="button" className="game-ghost" disabled={pending||!seconds} onClick={()=>void act("bid",{amount:0})}>Пас</button></>:<p>{turn.ownBid===0?"Ты пасуешь.":`Ставка принята: ${turn.ownBid}.`} Ответили {turn.offered}/{room.players.length}.</p>}
  </form>}
  {q&&turn&&["buzz","answer","race","reveal"].includes(phase||"")&&<article className="game-card game-question" data-tusnya-stage={isTusnya()?"question":undefined}>
   <div className="game-question-top"><div><div className="studio-eyebrow">{room.themes[Math.floor(turn.cell/rowSize)]}</div>{isTusnya()&&<SceneFormat kind={q.media?.kind??(q.dj?"audio":(q.photo||legacyPhoto)?"photo":q.visual?"visual":turn.typed?"typed":"choice")}/>}<b className={isTusnya()?"tusnya-price-stamp":undefined} key={turn.cell}>{turn.value} очков{turn.big?" · ×2":""}</b></div>{timer}</div>
   {turn.partyMod&&<div className="party-reveal party-surprise" data-tusnya-seal={isTusnya()?"open":undefined} key={"mod:"+turn.cell}><span aria-hidden="true"><Sparkles size={21}/></span><div><small>СЕКРЕТНАЯ КЛЕТКА</small><strong>{turn.partyMod.title}</strong><p>{turn.partyMod.description}</p></div></div>}
   {turn.partyEffects&&turn.partyEffects.length>0&&<div className="arena-mod-chip" role="status">{turn.partyEffects.map(x=>nameAt(x.seat)+" "+(x.delta>0?"+":"")+x.delta).join(" · ")}</div>}
   {turn.twist==="free"&&<div className="arena-mod-chip party-surprise"><ShieldCheck size={16}/> Страховка: за ошибку очки не снимут</div>}
   {turn.twist==="gift"&&<div className="arena-mod-chip"><Gift size={16}/> Вопрос достался {nameAt(turn.winner)}</div>}
   {turn.twist==="auction"&&<div className="arena-mod-chip"><Gavel size={16}/> Аукцион взял игрок {nameAt(turn.winner)}</div>}
   {surprise&&<div className="party-reveal party-surprise" data-tusnya-seal={isTusnya()?"open":undefined} key={"surprise:"+turn.cell}><span aria-hidden="true">{surprise.icon}</span><div><small>СЕКРЕТНАЯ КЛЕТКА</small><strong>{surprise.title}</strong><p>{surprise.text}</p></div></div>}
   {isTusnya()&&phase!=="reveal"&&<ol className="tusnya-answer-steps" aria-label="Этап вопроса"><li data-active={room.reading||waiting}>1. Слушай</li><li data-active={!room.reading&&!waiting&&phase==="buzz"}>2. Жми</li><li data-active={phase==="answer"||phase==="race"&&!waiting}>3. Ответь</li></ol>}
   <div className="studio-stage" role="status" data-active={answerable||(phase==="buzz"&&!waiting&&!turn.tried.includes(room.me))}>
    {room.reading?"Слушай вопрос":phase==="buzz"?(djWaiting?"Диджей подбирает момент":waiting?"Читай вопрос":turn.tried.includes(room.me)?"Остальные ещё могут ответить":isTusnya()?"Знаешь? Жми кнопку!":"2. Кто первый нажмёт?"):phase==="answer"?(answerable?(isTusnya()?"Твой ход — выбери ответ":"3. Твой ответ"):"Отвечает "+nameAt(turn.winner)):raced?(waiting?"Читай. Старт через "+seconds+" с":turn.tried.includes(room.me)?"Ответ принят. Ждём других.":"Отвечай без кнопки сейчас"):turn.outcome==="right"?"Ответ засчитан":turn.outcome==="timeout"?"Время вышло":"Ответ раскрыт"}
   </div>
   {q.photo&&!pilot&&!photoError&&(photoZoom?
    <figure className="arena-hybrid">
     <button type="button" className="arena-hybrid-zoom" aria-label="Рассмотреть иллюстрацию" onClick={()=>artworkDialog.current?.showModal()}>
      <img key={photoKey??q.photo} src={photoUrl(q.photo)} alt={photoAlt||"Иллюстрация к загадке"} onLoad={e=>readyLegacyPhoto(e.currentTarget,photoKey)} onError={()=>failLegacyPhoto(photoKey)}/>
      <span aria-hidden="true"><Maximize2 size={16}/> Крупнее</span>
     </button>
     <figcaption>{hybrid?"Архив несуществующих видов":q.photo.startsWith("late/mq-")?"Кадр из фильма":q.photo.startsWith("late/mz26-")?"Иллюстрация мема":"Снято в реальном мире"}
      {(!isTusnya()||phase==="reveal")&&q.credit&&<span className="party-photo-credit">{q.credit}{q.source&&<> · <a href={q.source} target="_blank" rel="noreferrer">Оригинал</a></>}{q.license&&<> · <a href={q.license} target="_blank" rel="noreferrer">Лицензия</a></>}</span>}
     </figcaption>
     <dialog ref={artworkDialog} className="arena-hybrid-modal" aria-label="Иллюстрация крупным планом" onClick={e=>{if(e.currentTarget===e.target)e.currentTarget.close();}}>
      <div><button type="button" aria-label="Закрыть иллюстрацию" onClick={()=>artworkDialog.current?.close()}><X size={21}/></button>
       <img src={photoUrl(q.photo)} alt={photoAlt||"Иллюстрация к загадке"}/>
      </div>
     </dialog>
    </figure>:
    <figure className="online-photo"><img key={photoKey??q.photo} src={photoUrl(q.photo)} alt={photoAlt||"Фотоподсказка"} onLoad={e=>readyLegacyPhoto(e.currentTarget,photoKey)} onError={()=>failLegacyPhoto(photoKey)}/>{(!isTusnya()||phase==="reveal")&&q.credit&&<figcaption><MediaCredit credit={q.credit} source={q.source} license={q.license}/></figcaption>}</figure>)}

   {isTusnya()&&q.photo&&photoError&&phase!=="reveal"?<p className="online-alt" role="status">Картинка не загрузилась. Ответ не раскрывается.</p>:(photoError||!q.photo)&&photoAlt&&<p className="online-alt">{photoAlt}</p>}
   {isTusnya()&&!q.photo&&(q.visual||legacyPhoto)&&(legacyPhoto?<CluePhoto key={legacyPhoto} file={legacyPhoto}/>:<p className="online-alt" role="status">Картинка недоступна. Ответ не раскрывается.</p>)}
   {!isTusnya()&&q.visual&&<div className="arena-rebus" aria-hidden="true">{q.visual.trim().split(/\s+/u).map((mark,i)=><span key={i}>{mark}</span>)}{q.visual.trim().split(/\s+/u).length===2&&<b>+</b>}</div>}
   {title(isTusnya()?tusnyaCluePrompt(q.prompt):q.prompt,isTusnya()?String(room.arena?.round)+":"+String(turn?.cell??"final"):undefined)}
   {q.dj&&phase!=="reveal"&&<div className="game-clue-media">
    {room.host?<><p className="game-note">Ты диджей, не игрок в этом вопросе. Сначала включи трек, затем открой ответы.</p>
     {q.djUrl&&<a href={q.djUrl} target="_blank" rel="noreferrer" className="game-ghost" onClick={()=>voice.hush()}>Включить оригинал</a>}
     {djWaiting&&<button type="button" className="game-primary" disabled={pending} onClick={()=>void act("dj-start",{cell:turn.cell})}>Открыть ответы</button>}
     {phase==="buzz"&&<button type="button" className="game-plain" disabled={pending} onClick={()=>void act("dj-skip",{cell:turn.cell})}>Пропустить трек</button>}
    </>:<p className="game-note">{djWaiting?"Диджей включает трек. Ответы появятся, когда он нажмёт старт.":"Слушай трек на телефоне диджея и отвечай."}</p>}
   </div>}
   {q.media&&!pilot&&!(phase==="reveal"&&q.revealMedia)&&<ClueMedia key={q.media.file} source={q.media} mediaRef={cluePlayer} onPlay={()=>voice.hush()} credit={!isTusnya()||phase==="reveal"?q.credit:undefined} sourceUrl={!isTusnya()||phase==="reveal"?q.source:undefined} license={!isTusnya()||phase==="reveal"?q.license:undefined}/>}
   {pilot&&audible&&<MultimediaClueV16 key={hubMedia44||room.mediaSync===1?pilotKey??undefined:undefined} media={pilot} mediaRef={cluePlayer} opened={room.host&&!room.reading||mediaGate?.ownReady===true} onAnswerReady={ready=>{if(!(hubMedia44||room.mediaSync===1)||currentPilot.current===pilotKey)setPilotReady(prev=>ready?voiceId:prev===voiceId?null:prev);}} onPlaybackStart={voice.hush} allowSkip={room.host&&(!(hubMedia44||room.mediaSync===1)||!!mediaGate&&!!room.reading)} onSkip={()=>{if(!(hubMedia44||room.mediaSync===1)||currentPilot.current===pilotKey)void act("media-skip",turn?{cell:turn.cell,...(mediaGate?{mediaKey:mediaGate.key}:{})}:{});}}/> }
   {readStage}
   {audible&&(!isTusnya()||room.reading||!(phase==="buzz"||phase==="answer"))&&<VoiceControls voice={{...voice,replay:()=>{pauseClue();voice.replay();},toggle:()=>{if(!voice.enabled)pauseClue();voice.toggle();}}} question/>}
   {(phase==="buzz"||phase==="answer")&&<div className="game-buzz-slot">
   {phase==="buzz"&&!room.reading&&!djWaiting&&!(q.dj&&room.host)&&<button type="button" className="game-primary online-buzzer" disabled={waiting||pending||!seconds||turn.tried.includes(room.me)} onClick={()=>void act("buzz",{cell:turn.cell,window:turn.window})}>
    <Zap size={24}/>{turn.tried.includes(room.me)?"Ты уже ответил":waiting?`Кнопка через ${seconds} с`:"Ответить"}</button>
    }
   {isTusnya()&&phase==="answer"&&<span className="v18-buzz-locked" aria-hidden="true"><Check size={18}/>{answerable?"Кнопка принята":"Кнопка закрыта"}</span>}
   </div>}
   {isTusnya()&&phase!=="reveal"&&!turn.typed&&!turn.partyMod?.targeted&&<div className="sv-answer-cue" aria-live="polite">
    {room.reading?"Слушай ведущего":phase==="buzz"?(turn.tried.includes(room.me)?"Остальные ещё могут ответить":turn.window>1?"Окно снова открыто":"Сначала нажми «Ответить»"):raced?(waiting?"Гонка скоро начнётся":turn.tried.includes(room.me)?"Ответ принят. Ждём других.":"Выбери вариант сейчас"):answerable?"Твой ответ — выбери вариант":"Отвечает "+(nameAt(turn.winner)||"другой игрок")}
   </div>}
   {phase==="buzz"&&turn.window>1&&(!isTusnya()||turn.typed||turn.partyMod?.targeted)&&<p className="game-note">Предыдущая попытка не засчитана. У остальных снова открыт шанс.</p>}
   {phase==="answer"&&!answerable&&(!isTusnya()||turn.typed||turn.partyMod?.targeted)&&<p className="online-turn">{room.arena?(turn.typed?"Игрок печатает ответ без вариантов.":"Варианты видны всем. Отправить ответ может только игрок с правом хода."):"Варианты видит только игрок, который нажал первым."}</p>}
   {turn.typed&&phase==="buzz"&&<p className="game-note">Письменный вопрос. Вариантов не будет.</p>}
   {turn.typed&&answerable&&<form className="arena-written" onSubmit={e=>{e.preventDefault();if(written.trim())void act("answer",{cell:turn.cell,window:turn.window,text:written,...(modifierTarget===undefined?{}:{target:modifierTarget})});}}>
    <label className="game-stake">Напиши ответ<input maxLength={120} value={written} onChange={e=>setWritten(e.target.value)} autoComplete="off" autoCorrect="off" spellCheck={false} placeholder="Ответ без подсказок"/></label>
    <button type="submit" className="game-primary" disabled={pending||!seconds||!written.trim()}>Отправить ответ</button>
   </form>}
   {answerable&&turn.partyMod?.targeted&&!turn.partyMod.spent&&<label className="game-stake">На кого действует<select value={modifierTarget??""} onChange={e=>setModifierTarget(e.target.value?Number(e.target.value):undefined)}><option value="">Ближайший по счёту</option>{room.players.map((p,i)=>i===room.me?null:<option key={i} value={i}>{p.name}</option>)}</select></label>}
   {q.choices&&<div className={"game-choices"+(room.arena?" arena-public-options":"")} data-compact-options={q.choices.every(c=>c.length<=32)||undefined}>{q.choices.map((option,i)=><button type="button" key={i} disabled={pending||!answerable||!seconds}
    data-answer={q.correct===i?"right":turn.selection===i?"wrong":undefined} onClick={()=>void act("answer",{cell:turn.cell,window:turn.window,choice:i,...(modifierTarget===undefined?{}:{target:modifierTarget})})}><span className="game-letter">{i+1}</span><strong>{option}</strong></button>)}</div>}
   {audible&&isTusnya()&&!room.reading&&(phase==="buzz"||phase==="answer")&&<VoiceControls voice={{...voice,replay:()=>{pauseClue();voice.replay();},toggle:()=>{if(!voice.enabled)pauseClue();voice.toggle();}}} question/>}
   {phase==="reveal"&&<><div className={"game-explanation sv-reveal-card"+(isTusnya()?" tusnya-feedback":"")} data-outcome={turn.outcome} data-tusnya-result={isTusnya()?turn.outcome==="right"?"right":turn.outcome==="missed"?"miss":undefined:undefined}>
     <span className={"sv-reveal-kicker"+(isTusnya()?" tusnya-feedback-label":"")}>{turn.outcome==="right"?<><Check size={15} aria-hidden="true"/>{nameAt(turn.winner)?"Верно · "+nameAt(turn.winner):"Засчитано"}</>:turn.outcome==="timeout"?<><Timer size={15} aria-hidden="true"/>Время вышло</>:<>{isTusnya()&&turn.outcome==="missed"?<><X size={15} aria-hidden="true"/>Ответ не засчитан</>:<><ListChecks size={15} aria-hidden="true"/>Правильный вариант</>}</>}</span>
     <strong>Ответ: {q.answer??q.choices?.[q.correct??-1]}</strong>{turn.written&&<p>Введённый ответ: {turn.written}</p>}<p>{q.explanation}</p>{(pilot||q.revealMedia)&&q.credit&&<MediaCredit credit={q.credit} source={q.source} license={q.license}/>}{q.reference&&(!pilot||q.reference!==q.source)&&<a href={q.reference} target="_blank" rel="noreferrer">{q.reference==="https://www.justjared.com/2026/11/28/whitney-leavitt-reacts-after-viewers-spot-her-fake-texting-in-all-for-christmas/"?"Источник факта":turn&&room.themes[Math.floor(turn.cell/rowSize)]?.match(/плейлиста|новой школы/i)?"Оригинал / релиз":turn&&["Из русской ленты: ноябрь–декабрь 2026","Декабрьская лента: от котов до абсурда","Какие штуки придумали к Новому году","Декабрь: мемы из игр и не только","Хочу на Тайного Санту: декабрьские странности","Декабрь: чем закончился мем?","Новый год: подарки и декор с приколом"].includes(room.themes[Math.floor(turn.cell/rowSize)])?"Источник факта":"Первичный источник"}</a>}</div>
    {q.revealMedia&&<QuestionRevealMedia source={q.revealMedia} onPlay={voice.hush}/>} {canAdvance&&<button type="button" className="game-primary" disabled={pending} onClick={()=>void act("next")}>Дальше <ChevronRight size={17}/></button>}{!canAdvance&&!room.deadline&&<p className="game-note">Ждём, пока ведущий или игрок с правом хода откроет табло.</p>}</>}
  </article>}
  {phase==="wager"&&<form className="game-card game-finale sv-final-wager" onSubmit={e=>{e.preventDefault();const amount=parseStake(wager,Math.max(me.points,0));if(amount!==null&&room.ownWager===null)void act("wager",{amount});}}>
   <div className="game-question-top"><div className="game-kicker"><Flag size={15} aria-hidden="true"/> ФИНАЛ · СТАВКИ</div>{timer}</div>{title(room.finalTheme)}
   <p>Только игровые очки. Верный ответ прибавляет ставку, ошибка вычитает её. Ставки остальных скрыты.</p>
   {room.ownWager===null?<><FinalStakes points={me.points} value={wager} onChange={setWager}/>
    <button type="submit" className="game-primary" disabled={pending||parseStake(wager,Math.max(me.points,0))===null}>Подтвердить ставку</button></>:<p className="sv-final-confirm" role="status"><Check size={17} aria-hidden="true"/> Ставка принята: {room.ownWager}. Ждём остальных.</p>}
  </form>}
  {phase==="final"&&q&&<article className="game-card game-question" data-final data-tusnya-stage={isTusnya()?"question":undefined}><div className="game-question-top"><div className="game-kicker">ФИНАЛ · ОТВЕТЫ</div>{timer}</div>
   {title(isTusnya()?tusnyaCluePrompt(q.prompt):q.prompt,isTusnya()?String(room.arena?.round)+":"+String(turn?.cell??"final"):undefined)}
   {q.media&&!pilot&&<ClueMedia key={q.media.file} source={q.media} mediaRef={cluePlayer} onPlay={()=>voice.hush()}/>}
   {pilot&&audible&&<MultimediaClueV16 media={pilot} mediaRef={cluePlayer} opened={room.host&&!room.reading} onAnswerReady={ready=>setPilotReady(ready?voiceId:null)} onPlaybackStart={voice.hush} allowSkip={false} onSkip={()=>{}}/>}
   {readStage}
   {audible&&<VoiceControls voice={{...voice,replay:()=>{pauseClue();voice.replay();},toggle:()=>{if(!voice.enabled)pauseClue();voice.toggle();}}} question/>}
   {room.ownFinal?<p>Ответ принят. Остальные его не видят до конца.</p>:<div className="game-choices">{q.choices?.map((t,i)=><button type="button" key={i} disabled={room.reading||pending||!seconds} onClick={()=>void act("final",{choice:i})}><span className="game-letter">{i+1}</span><strong>{t}</strong></button>)}</div>}
  </article>}
  {(ended||closed)&&<article className="game-card game-finale" data-sv-end={ended} data-tusnya-stage={isTusnya()&&ended?"end":undefined}><div className="game-kicker">{ended?<><Flag size={15} className={isTusnya()?"tusnya-winner-mark":undefined} aria-hidden="true"/> ФИНАЛЬНОЕ ТАБЛО</>:"ОНЛАЙН"}</div>{title(closed?"Комната закрыта":winner(room.players))}
   {ended&&room.arena&&<FinalStandings players={room.players} baseline={finalBefore.current?.code===room.code?finalBefore.current.scores:undefined}/>}
   {q&&ended&&<><div className="game-explanation"><strong>Ответ в финале: {q.choices?.[q.correct??-1]}</strong><p>{q.explanation}</p></div>{q.revealMedia&&<QuestionRevealMedia source={q.revealMedia} onPlay={voice.hush} credit={q.credit} sourceUrl={q.source} license={q.license}/>}</>}
   {ended&&<button type="button" className="game-ghost sv-share-results" onClick={()=>void shareResults()}><Copy size={17} aria-hidden="true"/> Скопировать итоги</button>}
   {ended&&isTusnya()&&!hub&&<button type="button" className="game-primary sv-rematch" onClick={()=>{finish();setPreview("create");}}>Новая комната <MoveRight size={17} aria-hidden="true"/></button>}
   {hub&&!room.host?<p>Ведущий вернёт всех в общую комнату.</p>:<button type="button" className={ended&&isTusnya()?"game-ghost":"game-primary"} onClick={finish}>{hub?"В лобби · сохранить очки":"В меню онлайн"} <ChevronRight size={17}/></button>}
  </article>}
  {err}
  {phase==="lobby"&&room.host&&<button className="game-back" type="button" disabled={pending} onClick={()=>leaveConfirm?void act("close"):setLeaveConfirm(true)}>{leaveConfirm?"Да, закрыть комнату для всех":"Закрыть комнату"}</button>}
 </section>;
}
function winner(players:Member[]){
 const max=Math.max(...players.map(p=>p.points)), names=players.filter(p=>p.points===max).map(p=>p.name);
 return names.length===1?"Победил: "+names[0]:"Ничья: "+names.join(", ");
}
