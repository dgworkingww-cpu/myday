import { useCallback, useEffect, useRef, useState } from "react";
import { AudioLines, Volume2, VolumeX } from "lucide-react";
import "./question-voice.css";

const intro="Ведущий включён. Следующий вопрос прочитаю вслух.";
type Status="idle"|"starting"|"speaking"|"unavailable";

export function useQuestionVoice(id:string|null,text:string|null){
 const supported=typeof window!=="undefined"&&!!window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==="function";
 const [enabled,setEnabled]=useState(false);
 const [completed,setCompleted]=useState<string|null>(null);
 const [status,setStatus]=useState<Status>("idle");
 const last=useRef<string|null>(null);
 const current=useRef<SpeechSynthesisUtterance|null>(null);
 const watchdog=useRef<number|undefined>(undefined);

 const cancel=useCallback(()=>{
  window.clearTimeout(watchdog.current);
  if(!current.current)return;
  // Ignore a cancellation event from an earlier question after the next starts.
  current.current.onstart=null;current.current.onend=null;current.current.onerror=null;
  current.current=null;
  window.speechSynthesis.cancel();
 },[]);

 const speak=useCallback((line:string,clueId?:string|null)=>{
  if(!supported||document.hidden||!line.trim())return;
  cancel();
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
 },[cancel,supported]);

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
  return ()=>{document.removeEventListener("visibilitychange",hide);cancel();};
 },[cancel]);

 const toggle=()=>{
  if(enabled){cancel();setEnabled(false);setStatus("idle");return;}
  if(id&&text)last.current=id;
  setEnabled(true);speak(text??intro,id);
 };
 const replay=()=>{
  if(!id||!text)return;
  last.current=id;setEnabled(true);speak(text,id);
 };
 return {enabled,status,completed,supported,toggle,replay,hush:()=>{cancel();setStatus("idle");}};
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
  {voice.status==="unavailable"&&<small className="question-voice-help" role="status">{question?"Звук не запустился. Нажми «Повторить вопрос».":"Звук не запустился. Его можно включить ещё раз на вопросе."}</small>}
 </div>;
}
