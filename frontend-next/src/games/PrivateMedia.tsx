import {useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,AudioLines,Check,FileAudio,Film,LockKeyhole,RotateCcw,Upload} from "lucide-react";
import {type PrivateVariant,type Track,importTracks,makePrivateRound,CLIP_SECONDS,MAX_DURATION,clipStart,transformClip,wavClip,variantName} from "./private-media";
import "./private-media.css";

type Mode=PrivateVariant|"random";
const modes:Mode[]=["random","original","reverse","8bit","fast","slow"];
type Round=ReturnType<typeof makePrivateRound>[number];
type AudioContextCtor=typeof AudioContext;

export default function PrivateMedia({onBack}:{onBack:()=>void}){
 const [tracks,setTracks]=useState<Track[]>([]),[rejected,setRejected]=useState(0),[mode,setMode]=useState<Mode>("random");
 const [rounds,setRounds]=useState<Round[]>([]),[index,setIndex]=useState(0),[picked,setPicked]=useState<number|null>(null),[score,setScore]=useState(0);
 const [url,setUrl]=useState(""),[ready,setReady]=useState(false),[error,setError]=useState(""),[playing,setPlaying]=useState(false);
 const [actualVariant,setActualVariant]=useState<PrivateVariant>("original");
 const player=useRef<HTMLMediaElement|null>(null),fileInput=useRef<HTMLInputElement>(null),startAt=useRef(0),endAt=useRef(0);
 const round=rounds[index],ended=rounds.length>0&&index>=rounds.length;
 function reset(){setRounds([]);setIndex(0);setPicked(null);setScore(0);}
 function start(){setRounds(makePrivateRound(tracks,mode));setIndex(0);setPicked(null);setScore(0);}
 useEffect(()=>{
  let disposed=false,objectUrl:string|undefined,context:AudioContext|undefined,cancelProbe:(()=>void)|undefined;
  setUrl("");setReady(false);setError("");setPlaying(false);
  startAt.current=0;endAt.current=0;
  if(!round)return;
  const item=round;
  setActualVariant(item.variant);
  const local=(blob:Blob)=>{if(!disposed){objectUrl=URL.createObjectURL(blob);setUrl(objectUrl);}};
  async function prepare(){
   if(item.track.kind==="video"||item.variant==="original"){local(item.track.file);return;}
   // Probe metadata first, so a very long compressed file is never decoded into a large AudioBuffer.
   try{
    const duration=await new Promise<number>((resolve,reject)=>{
     const probe=document.createElement("audio"),u=URL.createObjectURL(item.track.file);
     let finished=false;
     const finish=(ok:boolean)=>{if(finished)return;finished=true;clearTimeout(timer);const d=probe.duration;probe.onloadedmetadata=null;probe.onerror=null;probe.removeAttribute("src");probe.load();URL.revokeObjectURL(u);cancelProbe=undefined;ok?resolve(d):reject(Error("audio metadata"));};
     const timer=window.setTimeout(()=>finish(false),8000);cancelProbe=()=>finish(false);probe.onloadedmetadata=()=>finish(true);probe.onerror=()=>finish(false);probe.preload="metadata";probe.src=u;
    });
    if(disposed)return;
    if(!Number.isFinite(duration)||duration>MAX_DURATION)throw Error("duration");
    const Ctx=window.AudioContext||((window as unknown as {webkitAudioContext?:AudioContextCtor}).webkitAudioContext);
    if(!Ctx)throw Error("decode");
    context=new Ctx();
    const buffer=await context.decodeAudioData(await item.track.file.arrayBuffer());
    if(disposed)return;
    if(buffer.duration>MAX_DURATION)throw Error("duration");
    const channels=Array.from({length:Math.min(2,buffer.numberOfChannels)},(_,i)=>buffer.getChannelData(i));
    local(new Blob([wavClip(transformClip(channels,buffer.sampleRate,item.variant,clipStart(buffer.duration,item.fraction)),buffer.sampleRate)],{type:"audio/wav"}));
   }catch{
    if(!disposed){setActualVariant("original");setError("Эффект недоступен для этого файла. Включим оригинал.");local(item.track.file);}
   }finally{if(context&&context.state!=="closed")void context.close().catch(()=>{});}
  }
  void prepare();
  return ()=>{disposed=true;cancelProbe?.();player.current?.pause();if(context&&context.state!=="closed")void context.close().catch(()=>{});if(objectUrl)URL.revokeObjectURL(objectUrl);};
 },[round]);
 function metadata(){
  const m=player.current;if(!m)return;
  if(!Number.isFinite(m.duration)||m.duration<=0){setError("Не удалось определить длительность. Пропусти этот файл.");return;}
  if(m.duration>MAX_DURATION){setError("Файл длиннее 12 минут. Пропусти его или выбери более короткий.");return;}
  const transformed=round?.track.kind==="audio"&&actualVariant!=="original";
  startAt.current=transformed?0:clipStart(m.duration,round?.fraction??0);
  endAt.current=transformed?m.duration:Math.min(m.duration,startAt.current+CLIP_SECONDS);
  try{m.currentTime=startAt.current;setReady(true);}catch{setError("Не удалось открыть фрагмент.");}
 }
 function toggle(){const m=player.current;if(!m||!ready)return;if(!m.paused){m.pause();return;}if(m.currentTime>=endAt.current-.1||m.currentTime<startAt.current-.1)m.currentTime=startAt.current;void m.play().catch(()=>setError("Не удалось воспроизвести. Проверь формат или пропусти."));}
 function answer(id:number){if(picked!==null||!round||!ready)return;player.current?.pause();setPicked(id);if(id===round.track.id)setScore(s=>s+100);}
 function next(){player.current?.pause();setIndex(i=>i+1);setPicked(null);}
 const back=<button type="button" className="game-back" onClick={onBack}><ArrowLeft size={17}/>К играм</button>;
 if(!rounds.length)return <section className="games-zone private-media-zone">{back}<article className="game-card">
  <div className="game-kicker"><LockKeyhole size={15}/> ТОЛЬКО НА ТВОЁМ УСТРОЙСТВЕ</div><h2>Свой медиараунд</h2>
  <p>Выбери свои треки и видео. Сыграем на одном телефоне: файлы не отправляются в сеть и не сохраняются после выхода.</p>
  <input ref={fileInput} type="file" accept="audio/*,video/*,.mp3,.m4a,.mp4,.mov,.wav,.webm,.flac" multiple hidden onChange={e=>{const r=importTracks(Array.from(e.target.files??[]));setTracks(r.tracks);setRejected(r.rejected);e.target.value="";}}/>
  <button type="button" className="game-ghost private-file-picker" onClick={()=>fileInput.current?.click()}><Upload size={20}/> {tracks.length?"Заменить подборку":"Выбрать файлы"}</button>
  <small>{tracks.length?tracks.length+" файлов выбрано":"2–24 файла · до 100 МБ вместе · до 12 минут каждый"}</small>
  {rejected>0&&<p role="status">{rejected} файлов пропущено: неподдерживаемый тип, размер, лимит или совпадающее имя.</p>}
  {tracks.length>0&&<div className="private-file-summary"><span><FileAudio size={16}/> {tracks.filter(t=>t.kind==="audio").length} аудио</span><span><Film size={16}/> {tracks.filter(t=>t.kind==="video").length} видео</span></div>}
  <p className="game-note">Ответы берутся из названий файлов. Назови их заранее, например «Артист — Трек» или «Фильм».</p>
  <fieldset><legend>Обработка музыки</legend><div className="private-modes">{modes.map(m=><button type="button" key={m} className="game-ghost" aria-pressed={mode===m} onClick={()=>setMode(m)}>{m==="random"?"Микс":variantName[m]}</button>)}</div></fieldset>
  <button type="button" className="game-primary" disabled={tracks.length<2} onClick={start}>Начать раунд <ArrowRight size={17}/></button>
 </article></section>;
 if(ended)return <section className="games-zone private-media-zone">{back}<article className="game-card"><div className="game-kicker">РАУНД ЗАВЕРШЁН</div><h2>{score} <small>очков</small></h2><p>{score/100} из {rounds.length} правильных ответов</p><button className="game-primary" onClick={start}><RotateCcw size={17}/> Сыграть снова</button><button className="game-ghost" onClick={reset}>Выбрать другую подборку</button></article></section>;
 if(!round)return null;
 const props={src:url||undefined,preload:"metadata" as const,onLoadedMetadata:metadata,onPlay:()=>setPlaying(true),onPause:()=>setPlaying(false),onEnded:()=>setPlaying(false),onError:()=>{setReady(false);setError("Не удалось открыть файл на этом устройстве.");},onTimeUpdate:()=>{const m=player.current;if(m&&endAt.current&&m.currentTime>=endAt.current){m.pause();m.currentTime=startAt.current;}}};
 return <section className="games-zone private-media-zone">{back}<article className="game-card">
  <div className="game-question-top"><div className="game-kicker"><AudioLines size={17}/> {index+1} / {rounds.length} · {round.track.kind==="video"?"Кино и видео":variantName[actualVariant]}</div><strong>{score} очков</strong></div>
  <h2>{round.track.kind==="video"?"Что за видео?":"Что играет?"}</h2>
  {!url&&<p role="status">Готовлю фрагмент…</p>}
  {url&&(round.track.kind==="video"?<video className="private-player" ref={n=>{player.current=n;}} playsInline disablePictureInPicture {...props}/>:<><div className="private-audio-art" data-playing={playing} aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{height:15+((i*37+11)%55)}}/>)}</div><audio ref={n=>{player.current=n;}} {...props}/></>)}
  <button type="button" className="game-ghost" disabled={!ready||picked!==null} onClick={toggle}>{playing?"Пауза":"Воспроизвести фрагмент"}</button>
  {error&&<p role="status">{error}</p>}
  <div className="game-choices">{round.choices.map(t=><button type="button" key={t.id} disabled={picked!==null||!ready} data-answer={picked!==null?(t.id===round.track.id?"right":t.id===picked?"wrong":undefined):undefined} onClick={()=>answer(t.id)}>{t.title}{picked!==null&&t.id===round.track.id&&<Check size={18}/>}</button>)}</div>
  {picked!==null&&<div className="game-explanation"><strong>{picked===round.track.id?"Верно! +100":"Мимо"}</strong><p>{round.track.title}</p></div>}
  <button type="button" className={picked!==null?"game-primary":"game-plain"} onClick={next}>{picked!==null?"Следующий вопрос":"Пропустить"} <ArrowRight size={17}/></button>
 </article></section>;
}
