import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { AudioLines, CircleAlert, Film, Pause, Play, RotateCcw } from "lucide-react";
import "./clue-media.css";
import {isTusnya} from "./game-brand";

export type ClueMediaSource={kind:"audio"|"video";file:string;variant?:"original"|"8bit"|"reverse"|"slow"|"fast"};
type MediaStatus="loading"|"ready"|"playing"|"paused"|"ended"|"error";

export function mediaLabel(source:ClueMediaSource){
 if(source.kind==="video")return "Видеовопрос";
 const variant=source.variant??(/(?:^|\/)rev-/.test(source.file)?"reverse":undefined);
 return variant==="8bit"?"8-битная версия":variant==="reverse"?"Задом наперёд":variant==="slow"?"Замедленная версия":variant==="fast"?"Ускоренная версия":"Вопрос на слух";
}
export function ClueMedia({source,mediaRef,onPlay,credit,sourceUrl,license,reveal=false}:{source:ClueMediaSource;mediaRef:MutableRefObject<HTMLMediaElement|null>;onPlay:()=>void;credit?:string;sourceUrl?:string;license?:string;reveal?:boolean}){
 const compact=isTusnya();
 const ref=useRef<HTMLMediaElement|null>(null);
 const [status,setStatus]=useState<MediaStatus>("loading");
 const [duration,setDuration]=useState(0);
 const [current,setCurrent]=useState(0);
 const [attempt,setAttempt]=useState(0);
 const [gestureError,setGestureError]=useState(false);
 const safe=/^[\w.-]+(?:\/[\w.-]+)*$/.test(source.file)&&!source.file.split("/").some(part=>part===".."||part===".");
 const url=safe?import.meta.env.BASE_URL+"svoyak/"+source.file:undefined;
 const bind=(node:HTMLMediaElement|null)=>{ref.current=node;mediaRef.current=node;};
 useEffect(()=>()=>{ref.current?.pause();},[]);
 useEffect(()=>{if(!reveal||status!=="loading")return;const timer=window.setTimeout(()=>setStatus(s=>s==="loading"?"error":s),12000);return()=>window.clearTimeout(timer)},[reveal,status,attempt]);
 async function play(){
  const m=ref.current;if(!m)return;
  if(!m.paused){m.pause();return;}
  if(m.ended)m.currentTime=0;
  setGestureError(false);
  try{await m.play();}catch{setGestureError(true);}
 }
 function restart(){
  const m=ref.current;if(!m)return;
  m.currentTime=0;if(m.paused)void play();
 }
 const attributes={
  src:url,preload:"metadata" as const,...(reveal?{muted:true}:{}),controls:!compact,controlsList:"nodownload noplaybackrate",
  onLoadedMetadata:()=>{const n=ref.current;if(!n)return;setDuration(Number.isFinite(n.duration)?n.duration:0);setStatus("ready");},
  onCanPlay:()=>setStatus(s=>s==="loading"?"ready":s),
  onTimeUpdate:()=>setCurrent(ref.current?.currentTime??0),
  onPlay:()=>{onPlay();setStatus("playing");setGestureError(false);},
  onPause:()=>setStatus(s=>s==="ended"||s==="error"?s:"paused"),
  onEnded:()=>setStatus("ended"),
  onError:()=>setStatus("error"),
 };
 const failed=status==="error"||!safe;
 const label=reveal?"Развязка вопроса":mediaLabel(source);
 const progress=duration>0?Math.max(0,Math.min(1,current/duration)):0;
 const seek=(value:number)=>{const node=ref.current;if(node&&duration>0){node.currentTime=Math.max(0,Math.min(duration,value));setCurrent(node.currentTime);}};
 return <figure className="game-clue-media sv-media-panel" data-kind={source.kind} data-playing={status==="playing"} data-compact={compact}>
  <figcaption className="sv-media-caption">{source.kind==="audio"?<AudioLines size={17}/>:<Film size={17}/>}<span>{label}</span><small>{duration>0?Math.ceil(duration)+" с":"МЕДИА"}</small></figcaption>
  {failed?<div className="sv-media-error" role="status"><CircleAlert size={18}/><span>{reveal?"Развязка не загрузилась. Повтори загрузку или переходи дальше.":"Фрагмент не загрузился. Повтори загрузку или начни без него."}</span></div>:null}
  {source.kind==="audio"&&!failed&&<div className="sv-audio-art" aria-hidden="true">
   {Array.from({length:27},(_,i)=><i key={i} style={{height:12+((i*37+13)%50),opacity:i/27<=progress?1:.32}}/>)}
  </div>}
  {safe&&(source.kind==="audio"?<audio key={attempt} ref={bind} aria-label="Послушать фрагмент" {...attributes}/>:<video key={attempt} ref={bind} aria-label={reveal?"Посмотреть развязку":"Посмотреть фрагмент"} playsInline disablePictureInPicture {...attributes}/>)}
  {compact&&!failed&&<div className="sv-media-progress"><input aria-label="Позиция фрагмента" type="range" min={0} max={duration||1} step={.1} value={Math.min(duration||1,current)} disabled={!duration} onChange={e=>seek(Number(e.target.value))}/><span>{Math.floor(current)} / {Math.ceil(duration)||0} с</span></div>}
  <div className="sv-clue-player-actions">
   {failed?<button type="button" className="game-ghost" disabled={!safe} onClick={()=>{setStatus("loading");setAttempt(a=>a+1);setDuration(0);setCurrent(0);}}><RotateCcw size={17}/> Повторить загрузку</button>:<>
    <button type="button" className="game-ghost" disabled={reveal&&status==="loading"} onClick={()=>void play()}>{status==="playing"?<Pause size={17}/>:<Play size={17}/>} {status==="playing"?"Пауза":status==="ended"?"Ещё раз":reveal?status==="loading"?"Загрузка развязки…":"Воспроизвести развязку":"Воспроизвести"}</button>
    <button type="button" className="game-ghost" aria-label="Сначала" disabled={!duration} onClick={restart}><RotateCcw size={17}/></button>
   </>}
  </div>
  {gestureError&&<small role="status">{compact?"Нажми «Воспроизвести» ещё раз.":"Нажми «Воспроизвести» или кнопку в самом плеере."}</small>}
  {credit&&<small>{credit}{sourceUrl&&<> · <a href={sourceUrl} target="_blank" rel="noreferrer">Источник</a></>}{license&&<> · <a href={license} target="_blank" rel="noreferrer">Лицензия</a></>}</small>}
 </figure>;
}
