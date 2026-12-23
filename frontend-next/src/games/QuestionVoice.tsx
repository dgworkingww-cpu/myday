import { useCallback, useEffect, useRef, useState } from "react";
import { AudioLines, Volume2, VolumeX } from "lucide-react";
import "./question-voice.css";
import {gameKey,isTusnya} from "./game-brand";

const intro="Ведущий включён. Следующий вопрос прочитаю вслух.";
type Status="idle"|"starting"|"speaking"|"unavailable";
const studioBase=import.meta.env.BASE_URL+"svoyak/studio-voice/";
const modeKey="myday-svoyak-narrator";
type Mode="warm"|"studio"|"native";
const manifests:Partial<Record<"warm"|"studio",Promise<Record<string,string>|null>>>={};
function baseFor(mode:"warm"|"studio"){return studioBase+(mode==="warm"?"warm/":"");}
function loadManifest(mode:"warm"|"studio"="studio"){
 return manifests[mode]??=(fetch(baseFor(mode)+"manifest.json",{signal:AbortSignal.timeout(1800)})
  .then(r=>{if(!r.ok)throw Error("voice manifest unavailable");return r.json() as Promise<Record<string,string>>;})
  .catch(()=>{delete manifests[mode];return null;}));
}

export function useQuestionVoice(id:string|null,text:string|null){
 const nativeSupported=typeof window!=="undefined"&&!!window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==="function";
 const studioSupported=typeof window!=="undefined"&&typeof window.AudioContext==="function";
 const supported=nativeSupported||studioSupported;
 const [enabled,setEnabled]=useState(false);
 const [completed,setCompleted]=useState<string|null>(null);
 const [status,setStatus]=useState<Status>("idle");
 const last=useRef<string|null>(null);
 const current=useRef<SpeechSynthesisUtterance|null>(null);
 const watchdog=useRef<number|undefined>(undefined);
 const context=useRef<AudioContext|null>(null);
 const studioNode=useRef<AudioBufferSourceNode|null>(null);
 const serial=useRef(0);
 const [studioUsed,setStudioUsed]=useState(false);
 const [mode,setMode]=useState<Mode>(()=>{
  try{
   const saved=localStorage.getItem(gameKey(modeKey+(isTusnya()?"-v3":"")));
   if(saved==="native"||saved==="studio"||saved==="warm")return saved;
  }catch{/* preference is optional */}
  return isTusnya()?"warm":"studio";
 });
 const preferred=useRef(mode);
 const ready=()=>{
  if(!studioSupported)return;
  try {
   context.current??=new AudioContext();
   if(context.current.state!=="running")void context.current.resume().catch(()=>{});
   void loadManifest();
   if(isTusnya())void loadManifest("warm");
  } catch{/* Native fallback remains available. */}
 };

 const cancel=useCallback(()=>{
  serial.current++;
  window.clearTimeout(watchdog.current);
  if(studioNode.current){
   studioNode.current.onended=null;
   try{studioNode.current.stop();}catch{/* Already ended. */}
   studioNode.current.disconnect();studioNode.current=null;
  }
  if(!current.current)return;
  // Ignore a cancellation event from an earlier question after the next starts.
  current.current.onstart=null;current.current.onend=null;current.current.onerror=null;
  current.current=null;
  window.speechSynthesis.cancel();
 },[]);

 const speakNative=useCallback((line:string,clueId?:string|null)=>{
  if(document.hidden||!line.trim())return;
  setStudioUsed(false);
  if(!nativeSupported){setStatus("unavailable");return;}
  try{
   const synthesis=window.speechSynthesis;
   const utterance=new SpeechSynthesisUtterance(line.trim().replace(/\s+/gu," "));
   utterance.lang="ru-RU";utterance.rate=1;utterance.pitch=0.96;
   const russian=synthesis.getVoices().filter(v=>/^ru(?:[-_]|$)/i.test(v.lang));
   const voice=russian.find(v=>v.localService&&v.default)??russian.find(v=>v.localService)??russian[0];
   if(voice)utterance.voice=voice;
   const settle=(status:Status)=>{
    if(current.current!==utterance)return;
    window.clearTimeout(watchdog.current);current.current=null;setStatus(status);
   };
   current.current=utterance;setStatus("starting");
   utterance.onstart=()=>{if(current.current===utterance){window.clearTimeout(watchdog.current);setStatus("speaking");}};
   utterance.onend=()=>{if(current.current===utterance&&clueId)setCompleted(clueId);settle("idle");};
   utterance.onerror=()=>settle("unavailable");
   watchdog.current=window.setTimeout(()=>{if(current.current===utterance){cancel();setStatus("unavailable");}},3200);
   synthesis.speak(utterance);
  }catch{cancel();setStatus("unavailable");}
 },[cancel,nativeSupported]);

 const speak=useCallback((line:string,clueId?:string|null)=>{
  if(!supported||document.hidden||!line.trim())return;
  cancel();
  const version=serial.current;
  const ctx=context.current;
  let fellBack=false;
  const fallback=()=>{
   if(fellBack||version!==serial.current||document.hidden)return;
   fellBack=true;speakNative(line,clueId);
  };
  if(preferred.current==="native"||!ctx){fallback();return;}
  setStatus("starting");
  // Keep the game moving on a slow connection or a phone without Web Audio.
  let pending=true;
  const stopWaiting=()=>{
   if(!pending)return false;
   pending=false;window.clearTimeout(watchdog.current);
   return serial.current===version&&!document.hidden;
  };
  watchdog.current=window.setTimeout(()=>{if(stopWaiting())fallback();},3000);
  void (async()=>{
   try{
    const key=line.trim().replace(/\s+/gu," ");
    const candidates:("warm"|"studio")[]=preferred.current==="warm"?["warm","studio"]:["studio"];
    let audio:AudioBuffer|undefined;
    for(const voiceMode of candidates){
     if(!pending)break;
     try{
      const list=await loadManifest(voiceMode);
      const filename=list?.[key];
      if(!filename||!/^q-[a-f0-9]{16}\.mp3$/.test(filename)||!pending)continue;
      const result=await fetch(baseFor(voiceMode)+filename,{signal:AbortSignal.timeout(2000)});
      if(!result.ok)continue;
      audio=await ctx.decodeAudioData(await result.arrayBuffer());
      break;
     }catch{/* Try the previous studio voice before the device fallback. */}
    }
    if(!audio||!pending)throw Error("voice asset unavailable");
    if(ctx.state!=="running")await ctx.resume();
    if(!stopWaiting())return;
    if(ctx.state!=="running")throw Error("audio locked");
    const node=ctx.createBufferSource();
    node.buffer=audio;node.connect(ctx.destination);
    node.onended=()=>{
     if(studioNode.current!==node)return;
     node.disconnect();studioNode.current=null;
     setStatus("idle");
     if(clueId)setCompleted(clueId);
    };
    studioNode.current=node;
    try{node.start();}catch(e){studioNode.current=null;node.disconnect();throw e;}
    setStudioUsed(true);setStatus("speaking");
   } catch{
    if(pending){if(stopWaiting())fallback();}
    else if(!studioNode.current)fallback();
   }
  })();
 },[cancel,speakNative,supported]);

 useEffect(()=>{
  if(!id){setStatus(prev=>prev==="unavailable"?prev:"idle");return;}
  if(!enabled||!text||last.current===id||document.hidden)return;
  const timer=window.setTimeout(()=>{
   if(document.hidden)return;
   last.current=id;speak(text,id);
  },0);
  return ()=>{window.clearTimeout(timer);cancel();};
 },[id,text,enabled,speak,cancel]);

 useEffect(()=>{
  const hide=()=>{if(document.hidden){cancel();setStatus("idle");}};
  document.addEventListener("visibilitychange",hide);
  return ()=>{document.removeEventListener("visibilitychange",hide);cancel();if(context.current)void context.current.close().catch(()=>{});context.current=null;};
 },[cancel]);

 const toggle=()=>{
  if(enabled){cancel();setEnabled(false);setStatus("idle");return;}
  ready();
  if(id&&text)last.current=id;
  setEnabled(true);speak(text??intro,id);
 };
 const replay=()=>{
  if(!id||!text)return;
  ready();last.current=id;setEnabled(true);speak(text,id);
 };
 const chooseMode=(value:Mode)=>{
  preferred.current=value;setMode(value);
  try{localStorage.setItem(gameKey(modeKey+(isTusnya()?"-v3":"")),value);}catch{/* preference is optional */}
  if(value!=="native")ready();
  if(enabled&&text&&id)speak(text,id);
 };
 return {enabled,status,completed,studioUsed,supported,toggle,replay,mode,chooseMode,hush:()=>{cancel();setStatus("idle");}};
}

export function VoiceControls({voice,question=false}:{voice:ReturnType<typeof useQuestionVoice>;question?:boolean}){
 if(!voice.supported)return question?<small className="question-voice-help">Озвучка недоступна на этом устройстве.</small>:null;
 const reading=voice.status==="speaking"||voice.status==="starting";
 return <div className="question-voice" role="group" aria-label="Голосовой ведущий">
  <button type="button" className="question-voice-btn" aria-pressed={voice.enabled} onClick={voice.toggle}>
   {reading?<AudioLines size={17} aria-hidden="true"/>:voice.enabled?<Volume2 size={17} aria-hidden="true"/>:<VolumeX size={17} aria-hidden="true"/>}
   <span>Ведущий</span>
  </button>
  {question&&voice.enabled&&<button type="button" className="question-voice-btn" onClick={voice.replay}>Повторить вопрос</button>}
  {voice.enabled&&(isTusnya()&&question?<details className="question-voice-options"><summary>Голос</summary><label className="question-voice-style" aria-label="Голос ведущего">
   <select aria-label="Голос ведущего" value={voice.mode} onChange={e=>voice.chooseMode(e.target.value==="native"?"native":e.target.value==="warm"?"warm":"studio")}>
    <option value="warm">Тёплый · Денис</option><option value="studio">Живее</option><option value="native">Как раньше</option>
   </select></label></details>:<label className="question-voice-style" aria-label="Голос ведущего">
   <select aria-label="Голос ведущего" value={voice.mode} onChange={e=>voice.chooseMode(e.target.value==="native"?"native":e.target.value==="warm"?"warm":"studio")}>
    {isTusnya()&&<option value="warm">Тёплый · Денис</option>}<option value="studio">Живее</option><option value="native">Как раньше</option>
   </select></label>)}
  {voice.studioUsed&&voice.enabled&&!(isTusnya()&&question)&&<small className="question-voice-help">Студийный голос</small>}
  {voice.status==="unavailable"&&<small className="question-voice-help" role="status">{question?"Звук не запустился. Нажми «Повторить вопрос».":"Звук не запустился. Его можно включить ещё раз на вопросе."}</small>}
 </div>;
}
