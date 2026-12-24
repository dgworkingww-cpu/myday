import {useEffect,useRef,useState} from "react";
import {AudioLines,Play,Pause,Timer,RotateCcw} from "lucide-react";
import {SceneTimer} from "./PartyScene";
import "./five-audio-blitz.css";

// One source, one short own spoken performance; no new song or original viral recording.
const file="media-opaque/a2e486327bf0618ba069eb3f4.mp3";
const source="https://commons.wikimedia.org/wiki/File:67_Meme_Performance_(6-7,_6_7).webm";
const license="https://creativecommons.org/publicdomain/zero/1.0/";
type Status="loading"|"ready"|"playing"|"paused"|"heard"|"error"|"timed"|"done";
export default function FiveAudioBlitz({seconds,onFinish,paused=false}:{seconds:number;onFinish:()=>void;paused?:boolean}){
 const audio=useRef<HTMLAudioElement>(null),attempted=useRef(false),finished=useRef(false),started=useRef(false);
 const [status,setStatus]=useState<Status>("loading"),[attempt,setAttempt]=useState(0),[deadline,setDeadline]=useState<number|null>(null),[left,setLeft]=useState(seconds),[playError,setPlayError]=useState(false),[timedOut,setTimedOut]=useState(false);
 const stop=()=>audio.current?.pause();
 function finish(){if(finished.current)return;finished.current=true;stop();onFinish();}
 useEffect(()=>{const node=audio.current;return()=>node?.pause()},[attempt]);
 useEffect(()=>{if(paused)stop()},[paused]);
 useEffect(()=>{const hide=()=>{if(document.hidden)stop()};document.addEventListener("visibilitychange",hide);return()=>document.removeEventListener("visibilitychange",hide)},[]);
 useEffect(()=>{if(status!=="loading")return;const t=window.setTimeout(()=>setStatus(s=>s==="loading"?"error":s),12000);return()=>clearTimeout(t)},[status,attempt]);
 useEffect(()=>{if(deadline===null)return;const tick=()=>{const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));setLeft(left);if(left===0){setDeadline(null);setTimedOut(true);setStatus("done");}};tick();const id=window.setInterval(tick,100);return()=>clearInterval(id)},[deadline]);
 function retry(){stop();attempted.current=false;setPlayError(false);setStatus("loading");setAttempt(a=>a+1)}
 async function play(){const node=audio.current;if(!node||paused||!["loading","ready","paused","heard","playing"].includes(status))return;if(!node.paused){node.pause();return;}if(node.ended||status==="heard"){node.currentTime=0;attempted.current=false;setStatus("ready");}setPlayError(false);try{await node.play();}catch{setPlayError(true)}}
 function start(){if(status!=="heard"||started.current||paused)return;started.current=true;stop();setLeft(seconds);setDeadline(Date.now()+seconds*1000);setStatus("timed")}
 function done(){stop();setDeadline(null);setStatus("done")}
 const preparing=!["timed","done"].includes(status);
 return <section className="pg-stage five-audio-blitz" data-audio-status={status}>
  <div className="pg-step">ОБЩИЙ БЛИЦ · БЕЗ БАЛЛОВ</div>
  <div className="five-audio-art" aria-hidden="true"><AudioLines size={42}/></div>
  <h2>{status==="done"?(timedOut?"Время вышло":"Блиц завершён"):status==="timed"?"Три ситуации для этого мема":"Сначала послушайте"}</h2>
  {preparing?<><p>Все слушают короткую реплику. После неё за {seconds} сек назовите три смешные ситуации, где она подходит.</p>
   <div className="five-audio-panel" aria-label="Звуковая подсказка">
    <p>Повтор мема автором записи · не вирусный оригинал</p>
    {status!=="error"&&<audio key={attempt} ref={audio} src={import.meta.env.BASE_URL+"svoyak/"+file+(attempt?"?retry="+attempt:"")} preload="auto"
      onCanPlay={()=>setStatus(s=>s==="loading"?"ready":s)}
      onPlay={()=>{attempted.current=true}}
      onPlaying={()=>setStatus("playing")}
      onPause={()=>setStatus(s=>s==="playing"?"paused":s)}
      onEnded={e=>{if(attempted.current&&Number.isFinite(e.currentTarget.duration)&&e.currentTarget.currentTime>=e.currentTarget.duration-.1)setStatus("heard");else setStatus("error")}}
      onError={()=>setStatus("error")}/>}
    {status==="loading"&&<p role="status">Загружаем фрагмент…</p>}{status==="error"?<><p role="alert">Фрагмент недоступен. Повторите или пропустите блиц.</p><button type="button" className="pg-secondary" onClick={retry}><RotateCcw size={19}/> Повторить загрузку</button></>:<button type="button" className="pg-secondary" onClick={()=>void play()} disabled={paused}>{status==="playing"?<><Pause size={20}/> Пауза</>:<><Play size={20}/>{status==="heard"?"Послушать ещё раз":status==="paused"?"Продолжить":"Послушать"}</>}</button>}
    {playError&&<p role="status">Воспроизведение не началось. Нажмите ещё раз или пропустите блиц.</p>}
    {status==="heard"&&<p role="status">Реплика прозвучала. Теперь можно начать отсчёт.</p>}
   </div>
   <button type="button" className="pg-primary" disabled={status!=="heard"||paused} onClick={start}>Начать отсчёт <Timer size={20}/></button>
   <button type="button" className="pg-ghost" onClick={finish}>Пропустить аудиоблиц</button>
  </>:status==="timed"?<><SceneTimer seconds={left} deadline={deadline} total={seconds}/><p>Любой из компании называет ситуацию. Всего три разных!</p><button type="button" className="pg-primary" onClick={done}>Три ситуации названы</button><button type="button" className="pg-ghost" onClick={finish}>Пропустить аудиоблиц</button></>:<>
    <p>Это «6–7», исполнение автора Kpubkalanami от 22 января 2026 г., не оригинальный звук вирусного трека. Из исходного видео взята только произнесённая реплика; музыки нет.</p>
    <p className="five-audio-credit"><a href={source} target="_blank" rel="noreferrer">Первоисточник</a> · <a href={license} target="_blank" rel="noreferrer">CC0 1.0</a></p>
    <p className="pg-field-hint">Разминка не влияет на счёт. Дальше — обычные равные ходы.</p><button type="button" className="pg-primary" onClick={finish}>К первому ходу</button>
  </>}
 </section>
}
