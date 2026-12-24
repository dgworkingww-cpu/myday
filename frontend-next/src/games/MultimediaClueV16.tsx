import {useEffect,useReducer,useRef,useState} from 'react';
import {clipWindow,initialMediaState,isOpaqueMediaPath,mediaReducer,phaseLabel,type PublicMedia,type PhotoMode} from './multimedia-v16-model';
import './multimedia-v16.css';
export function MultimediaClueV16({media,next,onAnswerReady,onSkip,onPlaybackStart,allowSkip=true}:{media:PublicMedia;next?:PublicMedia;onAnswerReady:(ready:boolean)=>void;onSkip:()=>void;onPlaybackStart?:()=>void;allowSkip?:boolean}){return <MediaSession key={media.id+':'+media.file+':'+media.uploadedUrl} media={media} next={next} onAnswerReady={onAnswerReady} onSkip={onSkip} onPlaybackStart={onPlaybackStart} allowSkip={allowSkip}/>}
function mediaUrl(m:PublicMedia){return m.uploadedUrl&&m.uploadedUrl.startsWith('blob:')?m.uploadedUrl:isOpaqueMediaPath(m.file)?import.meta.env.BASE_URL+'svoyak/'+m.file:null;}
function MediaSession({media,next,onAnswerReady,onSkip,onPlaybackStart,allowSkip=true}:{media:PublicMedia;next?:PublicMedia;onAnswerReady:(ready:boolean)=>void;onSkip:()=>void;onPlaybackStart?:()=>void;allowSkip?:boolean}){
 const [s,dispatch]=useReducer(mediaReducer,undefined,initialMediaState),[pos,setPos]=useState(0),[duration,setDuration]=useState(0),[gesture,setGesture]=useState(false);
 const node=useRef<HTMLMediaElement|null>(null),img=useRef<HTMLImageElement|null>(null),canvas=useRef<HTMLCanvasElement|null>(null),windowRef=useRef<{start:number;end:number}|null>(null),started=useRef(false),ending=useRef(false),readyCallback=useRef(onAnswerReady);
 const url=mediaUrl(media),photoMode=media.photoMode??'progressive';
 useEffect(()=>{readyCallback.current=onAnswerReady},[onAnswerReady]);useEffect(()=>{readyCallback.current(s.gate)},[s.gate]);
 useEffect(()=>{if(!url)dispatch({type:'error'});else{const timer=setTimeout(()=>{if(s.status==='loading')dispatch({type:'error'});},10000);return ()=>clearTimeout(timer)}},[url,s.attempt,s.status]);
 useEffect(()=>()=>{node.current?.pause();readyCallback.current(false)},[]);
 // At most one next item, loaded only when current clue is ready, no answer-bearing URL.
 useEffect(()=>{if(s.status==='loading'||!next||next.uploadedUrl||next.id===media.id)return;const u=mediaUrl(next);if(!u)return;let p:HTMLImageElement|HTMLMediaElement;if(next.kind==='image'){p=new Image();p.src=u}else{p=document.createElement(next.kind);p.preload='metadata';p.src=u;}return()=>{p.removeAttribute('src');if(p instanceof HTMLMediaElement){p.pause();p.load();}};},[next?.id,next?.file,media.id,s.status==='loading']);
 const showPixel=media.kind==='image'&&(effectiveMode(photoMode,s.stage)==='pixel');
 useEffect(()=>{if(!showPixel||!canvas.current||!img.current?.complete)return;const c=canvas.current,im=img.current,scale=[12,24,48,150][s.stage],ratio=im.naturalWidth/im.naturalHeight;c.width=ratio>=1?scale:Math.max(1,Math.round(scale*ratio));c.height=ratio>=1?Math.max(1,Math.round(scale/ratio)):scale;const ctx=c.getContext('2d');if(ctx){ctx.imageSmoothingEnabled=false;ctx.drawImage(im,0,0,c.width,c.height)}},[showPixel,s.stage,s.status]);
 function metadata(){const m=node.current;if(!m)return;const w=clipWindow(m.duration,media.start,media.seconds);if(!w){dispatch({type:'error'});return;}windowRef.current=w;setDuration(w.end-w.start);m.currentTime=w.start;}
 const finish=()=>{if(!started.current||ending.current)return;ending.current=true;const m=node.current;if(m)m.pause();dispatch({type:'end'});};
 const tick=()=>{const m=node.current,w=windowRef.current;if(!m||!w)return;setPos(Math.max(0,Math.min(w.end-w.start,m.currentTime-w.start)));if(started.current&&m.currentTime>=w.end-.04)finish();};
 async function play(){const m=node.current,w=windowRef.current;if(!m||!w||s.status==='loading'||s.status==='error')return;if(!m.paused){m.pause();return;}if(m.currentTime>=w.end-.05||m.currentTime<w.start||s.status==='complete'){m.currentTime=w.start;setPos(0);}ending.current=false;setGesture(false);try{await m.play();}catch{setGesture(true);}}
 function replay(){const m=node.current,w=windowRef.current;if(!m||!w)return;m.pause();m.currentTime=w.start;setPos(0);void play();}
 function retry(){started.current=false;ending.current=false;windowRef.current=null;setPos(0);setDuration(0);setGesture(false);dispatch({type:'retry'});}
 const props={src:url??undefined,preload:'metadata' as const,onLoadedMetadata:metadata,onCanPlay:()=>dispatch({type:'ready'}),onPlay:()=>{started.current=true;onPlaybackStart?.();dispatch({type:'play'})},onPause:()=>{if(!ending.current)dispatch({type:'pause'})},onEnded:finish,onError:()=>dispatch({type:'error'}),onTimeUpdate:tick,onSeeking:()=>{const m=node.current,w=windowRef.current;if(m&&w&&(m.currentTime<w.start||m.currentTime>w.end))m.currentTime=w.start;},controls:false};
 return <figure className="mm16-clue" data-status={s.status} data-kind={media.kind} data-gate={s.gate}>
  <figcaption>{media.kind==='image'?'Фотозагадка':media.kind==='audio'?'Аудиовопрос':'Видеовопрос'} {s.status==='loading'&&<small role="status">Загрузка…</small>}</figcaption>
  {s.status==='error'?<div className="mm16-error" role="alert">Фрагмент недоступен. Повторить загрузку или пропустить вопрос.<div><button onClick={retry}>Повторить загрузку</button>{allowSkip&&<button onClick={onSkip}>Пропустить</button>}</div></div>:media.kind==='image'?<>
   <div className="mm16-photo" data-effect={effectiveMode(photoMode,s.stage)} data-stage={s.stage}><img key={s.attempt} src={url??undefined} ref={img} alt="Визуальная подсказка к вопросу" onLoad={()=>dispatch({type:'photoReady'})} onError={()=>dispatch({type:'error'})} className={showPixel?'mm16-source':''}/>{showPixel&&<canvas ref={canvas} role="img" aria-label="Пиксельная подсказка"/>}</div>
   <p role="status">{phaseLabel(photoMode,s.stage)} · {s.stage+1}/4</p><div className="mm16-actions"><button onClick={()=>dispatch({type:'advance'})} disabled={s.status==='loading'||s.stage===3}>Ещё подсказка</button><button onClick={()=>dispatch({type:'photoAnswer'})} disabled={s.status==='loading'||s.gate}>Готов отвечать</button></div>
  </>:<>
   {media.kind==='audio'?<audio key={s.attempt} ref={n=>{node.current=n}} {...props}/>:<video key={s.attempt} ref={n=>{node.current=n}} playsInline disablePictureInPicture aria-label="Видеофрагмент" {...props}/>}
   {media.kind==='audio'&&<div className="mm16-wave" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{height:10+(i*29)%45,opacity:i/24<pos/(duration||1)?1:.35}}/>)}</div>}
   <progress max={duration||1} value={pos} aria-label="Прослушано или просмотрено"/><p role="status">{Math.floor(pos)} / {Math.ceil(duration)} с · {s.gate?'Пора отвечать':s.status==='loading'?'Подождите':'Сначала фрагмент'}</p><div className="mm16-actions"><button onClick={()=>void play()} disabled={s.status==='loading'}>{s.status==='playing'?'Пауза':s.status==='complete'?'Ещё раз':'Воспроизвести'}</button><button onClick={replay} disabled={s.status==='loading'}>Сначала</button></div>{gesture&&<p role="status">Воспроизведение не началось. Нажмите ещё раз или пропустите.</p>}
  </>}
  {allowSkip&&s.status!=='error'&&<button className="mm16-skip" onClick={onSkip}>Пропустить вопрос</button>}
 </figure>
}
function effectiveMode(mode:PhotoMode,stage:number){return stage===3?'original':mode==='progressive'?(['silhouette','blur','crop'] as const)[stage]:mode;}
