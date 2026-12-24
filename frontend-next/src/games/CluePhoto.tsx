import {useEffect,useRef,useState} from "react";
import {Maximize2,X,ImageOff,RotateCcw} from "lucide-react";
import "./clue-photo.css";

export default function CluePhoto({file,alt,onReady}:{file:string;alt?:string;onReady?:(ready:boolean)=>void}){
 const safe=/^[\w.-]+(?:\/[\w.-]+)*$/.test(file)&&!file.split("/").some(part=>part===".."||part===".");
 const src=safe?import.meta.env.BASE_URL+"svoyak/"+file:"";
 const [status,setStatus]=useState<"loading"|"ready"|"error">("loading"),[attempt,setAttempt]=useState(0);
 const fail=()=>{setStatus("error");onReady?.(false)};
 useEffect(()=>{if(!onReady||status!=="loading")return;const timer=window.setTimeout(fail,12000);return ()=>clearTimeout(timer)},[status,attempt]);
 const imageSrc=src+(attempt?"?retry="+attempt:"");
 const dialog=useRef<HTMLDialogElement>(null);
 if(!safe||status==="error")return <div><p className="game-note clue-photo-error" role="status"><ImageOff size={17} aria-hidden="true"/> Картинка не загрузилась. Можно пропустить вопрос.</p>{safe&&onReady&&<button type="button" className="game-ghost" onClick={()=>{onReady(false);setStatus("loading");setAttempt(a=>a+1)}}><RotateCcw size={17}/> Повторить загрузку</button>}</div>;
 return <figure className="tusnya-clue-photo">
  <button type="button" className="tusnya-clue-photo-zoom" aria-label="Рассмотреть иллюстрацию" disabled={!!onReady&&status!=="ready"} onClick={()=>dialog.current?.showModal()}>
   <img key={attempt} src={imageSrc} alt={alt||"Иллюстрация к загадке"} onLoad={()=>{setStatus("ready");onReady?.(true)}} onError={fail}/>
   <span><Maximize2 size={16}/> Крупнее</span>
  </button>{onReady&&status==="loading"&&<p role="status" className="game-note">Загружаем иллюстрацию…</p>}
  <dialog ref={dialog} className="arena-hybrid-modal" aria-label="Иллюстрация крупным планом" onClick={e=>{if(e.currentTarget===e.target)e.currentTarget.close();}}>
   <div><button type="button" aria-label="Закрыть иллюстрацию" onClick={()=>dialog.current?.close()}><X size={21}/></button><img src={imageSrc} alt={alt||"Иллюстрация к загадке"}/></div>
  </dialog>
 </figure>;
}
