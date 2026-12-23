import {useRef,useState} from "react";
import {Maximize2,X,ImageOff} from "lucide-react";
import "./clue-photo.css";

export default function CluePhoto({file,alt}:{file:string;alt?:string}){
 const safe=/^[\w.-]+(?:\/[\w.-]+)*$/.test(file)&&!file.split("/").some(part=>part===".."||part===".");
 const src=safe?import.meta.env.BASE_URL+"svoyak/"+file:"";
 const [failed,setFailed]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 if(!safe||failed)return <p className="game-note clue-photo-error" role="status"><ImageOff size={17} aria-hidden="true"/> Картинка не загрузилась. Можно пропустить вопрос.</p>;
 return <figure className="tusnya-clue-photo">
  <button type="button" className="tusnya-clue-photo-zoom" aria-label="Рассмотреть иллюстрацию" onClick={()=>dialog.current?.showModal()}>
   <img src={src} alt={alt||"Иллюстрация к загадке"} onError={()=>setFailed(true)}/>
   <span><Maximize2 size={16}/> Крупнее</span>
  </button>
  <dialog ref={dialog} className="arena-hybrid-modal" aria-label="Иллюстрация крупным планом" onClick={e=>{if(e.currentTarget===e.target)e.currentTarget.close();}}>
   <div><button type="button" aria-label="Закрыть иллюстрацию" onClick={()=>dialog.current?.close()}><X size={21}/></button><img src={src} alt={alt||"Иллюстрация к загадке"}/></div>
  </dialog>
 </figure>;
}
