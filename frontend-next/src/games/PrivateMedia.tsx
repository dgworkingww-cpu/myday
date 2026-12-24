import {useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,AudioLines,Check,FileAudio,Film,LockKeyhole,RotateCcw,Upload} from "lucide-react";
import {type PrivateVariant,type Track,importTracks,makePrivateRound,CLIP_SECONDS,MAX_DURATION,clipStart,variantName} from "./private-media";
import {MultimediaClueV16} from "./MultimediaClueV16";
import {uploadedAudioClue} from "./multimedia-v16-upload";
import type {PublicMedia} from "./multimedia-v16-model";
import "./private-media.css";

type Mode=PrivateVariant|"random";
const modes:Mode[]=["random","original","reverse","8bit","fast","slow"];
type Round=ReturnType<typeof makePrivateRound>[number];

// Only a user-selected file, never fetch a track or search a remote source.
async function localDuration(file:File,kind:Track["kind"]):Promise<number>{
 const probe=document.createElement(kind),url=URL.createObjectURL(file);
 try{return await new Promise<number>((resolve,reject)=>{const timeout=window.setTimeout(()=>reject(Error("Файл не открывается.")),8000);probe.onloadedmetadata=()=>{clearTimeout(timeout);const d=probe.duration;Number.isFinite(d)&&d>0&&d<=MAX_DURATION?resolve(d):reject(Error("Длительность должна быть не больше 12 минут."));};probe.onerror=()=>{clearTimeout(timeout);reject(Error("Формат файла не поддерживается."));};probe.preload="metadata";probe.src=url;});}
 finally{probe.removeAttribute("src");probe.load();URL.revokeObjectURL(url);}
}

export default function PrivateMedia({onBack}:{onBack:()=>void}){
 const [tracks,setTracks]=useState<Track[]>([]),[rejected,setRejected]=useState(0),[mode,setMode]=useState<Mode>("random"),[authorized,setAuthorized]=useState(false);
 const [rounds,setRounds]=useState<Round[]>([]),[index,setIndex]=useState(0),[picked,setPicked]=useState<number|null>(null),[score,setScore]=useState(0);
 const [media,setMedia]=useState<PublicMedia|null>(null),[ready,setReady]=useState(false),[error,setError]=useState(""),[attempt,setAttempt]=useState(0);
 const fileInput=useRef<HTMLInputElement>(null),answerLock=useRef(false),skipLock=useRef(false),exitDialog=useRef<HTMLDialogElement>(null);
 const round=rounds[index],ended=rounds.length>0&&index>=rounds.length;
 function reset(){setRounds([]);setIndex(0);setPicked(null);setScore(0);setAuthorized(false);}
 function start(){if(!authorized||tracks.length<2)return;setRounds(makePrivateRound(tracks,mode));setIndex(0);setPicked(null);setScore(0);setAttempt(0);}
 useEffect(()=>{
  let disposed=false,dispose:(()=>void)|undefined;
  setMedia(null);setReady(false);setError("");answerLock.current=false;skipLock.current=false;
  if(!round||!authorized)return;
  const item=round;
  async function prepare(){
   try{
    const duration=await localDuration(item.track.file,item.track.kind);
    if(disposed)return;
    const start=clipStart(duration,item.fraction);
    if(item.track.kind==="audio"&&item.variant!=="original"){
     const prepared=await uploadedAudioClue(item.track.file,authorized,item.variant,start,CLIP_SECONDS);
     if(disposed){prepared.dispose();return;}
     dispose=prepared.dispose;setMedia(prepared.media);
    }else{
     const url=URL.createObjectURL(item.track.file);
     dispose=()=>URL.revokeObjectURL(url);
     if(disposed){dispose();return;}
     setMedia({id:"local-"+item.track.id+"-"+index+"-"+attempt,kind:item.track.kind,file:"",uploadedUrl:url,duration,start,seconds:CLIP_SECONDS,variant:"original"});
    }
   }catch(e){if(!disposed)setError(e instanceof Error?e.message:"Не удалось подготовить фрагмент.");}
  }
  void prepare();return()=>{disposed=true;dispose?.();};
 },[round,attempt,authorized]);
 function answer(id:number){if(answerLock.current||picked!==null||!round||!ready)return;answerLock.current=true;setPicked(id);if(id===round.track.id)setScore(s=>s+100);}
 function next(){if(skipLock.current)return;skipLock.current=true;setIndex(i=>i+1);setPicked(null);setAttempt(0);}
 const back=<><button type="button" className="game-back" onClick={()=>tracks.length&&!ended?exitDialog.current?.showModal():onBack()}><ArrowLeft size={17}/>К «Свояку»</button><dialog ref={exitDialog} className="v18-private-exit" aria-label="Выйти из медиараунда?"><h2>Выйти из медиараунда?</h2><p>Выбранные файлы и текущий счёт не сохранятся.</p><button type="button" autoFocus className="game-primary" onClick={()=>exitDialog.current?.close()}>Продолжить</button><button type="button" className="game-ghost" onClick={onBack}>Выйти</button></dialog></>;
 if(!rounds.length)return <section className="games-zone private-media-zone">{back}<article className="game-card">
  <div className="game-kicker"><LockKeyhole size={15}/> ТОЛЬКО НА ТВОЁМ УСТРОЙСТВЕ</div><h2>Свой медиараунд</h2>
  <p>Выбери свои треки и видео. Сыграем на одном телефоне: файлы не отправляются в сеть и не сохраняются после выхода.</p>
  <input ref={fileInput} type="file" accept="audio/*,video/*,.mp3,.m4a,.mp4,.mov,.wav,.webm,.flac" multiple hidden onChange={e=>{const r=importTracks(Array.from(e.target.files??[]));setTracks(r.tracks);setRejected(r.rejected);setAuthorized(false);e.target.value="";}}/>
  <button type="button" className="game-ghost private-file-picker" onClick={()=>fileInput.current?.click()}><Upload size={20}/> {tracks.length?"Заменить подборку":"Выбрать файлы"}</button>
  <small>{tracks.length?tracks.length+" файлов выбрано":"2–24 файла · до 100 МБ вместе · до 12 минут каждый"}</small>
  {rejected>0&&<p role="status">{rejected} файлов пропущено: неподдерживаемый тип, размер, лимит или совпадающее имя.</p>}
  {tracks.length>0&&<div className="private-file-summary"><span><FileAudio size={16}/> {tracks.filter(t=>t.kind==="audio").length} аудио</span><span><Film size={16}/> {tracks.filter(t=>t.kind==="video").length} видео</span></div>}
  <p className="game-note">Ответы берутся из названий файлов. Назови их заранее, например «Артист — Трек» или «Фильм».</p>
  <fieldset><legend>Обработка выбранных аудиофайлов</legend><div className="private-modes">{modes.map(m=><button type="button" key={m} className="game-ghost" aria-pressed={mode===m} onClick={()=>setMode(m)}>{m==="random"?"Микс":variantName[m]}</button>)}</div><p className="game-note">Видео остаются оригинальными. Эффекты делаются только из существующего аудио, на устройстве.</p></fieldset>
  <label className="private-consent"><input type="checkbox" checked={authorized} onChange={e=>setAuthorized(e.target.checked)} disabled={tracks.length<2}/> Разрешаю использовать и обработать выбранные локальные файлы для этой игры.</label>
  <button type="button" className="game-primary" disabled={tracks.length<2||!authorized} onClick={start}>Начать раунд <ArrowRight size={17}/></button>
 </article></section>;
 if(ended)return <section className="games-zone private-media-zone">{back}<article className="game-card"><div className="game-kicker">РАУНД ЗАВЕРШЁН</div><h2>{score} <small>очков</small></h2><p>{score/100} из {rounds.length} правильных ответов</p><button className="game-primary" onClick={start}><RotateCcw size={17}/> Сыграть снова</button><button className="game-ghost" onClick={reset}>Выбрать другую подборку</button></article></section>;
 if(!round)return null;
 return <section className="games-zone private-media-zone">{back}<article className="game-card">
  <div className="game-question-top"><div className="game-kicker"><AudioLines size={17}/> {index+1} / {rounds.length} · {round.track.kind==="video"?"Кино и видео":variantName[round.variant]}</div><strong>{score} очков</strong></div>
  <h2>{round.track.kind==="video"?"Что за видео?":"Что играет?"}</h2>
  {!media&&!error&&<p role="status">Готовлю фрагмент…</p>}
  {error&&<div role="alert" className="mm16-error"><strong>Не удалось открыть выбранный эффект.</strong><p>{error} Оригинал не подмешивается автоматически.</p><button type="button" className="game-ghost" onClick={()=>setAttempt(a=>a+1)}>Повторить подготовку</button><button type="button" className="game-plain" onClick={next}>Пропустить файл</button></div>}
  {media&&picked===null&&<MultimediaClueV16 media={media} onAnswerReady={setReady} onSkip={next}/>}
  <div className="game-choices">{round.choices.map(t=><button type="button" key={t.id} disabled={picked!==null||!ready} data-answer={picked!==null?(t.id===round.track.id?"right":t.id===picked?"wrong":undefined):undefined} onClick={()=>answer(t.id)}>{t.title}{picked!==null&&t.id===round.track.id&&<Check size={18}/>}</button>)}</div>
  {picked!==null&&<div className="game-explanation"><strong>{picked===round.track.id?"Верно! +100":"Мимо"}</strong><p>{round.track.title}</p></div>}
  {picked!==null?<button type="button" className="game-primary" onClick={next}>Следующий вопрос <ArrowRight size={17}/></button>:!media&&!error&&<button type="button" className="game-plain" onClick={next}>Пропустить</button>}
 </article></section>;
}
