import {useState} from "react";
import {Check} from "lucide-react";
import "./mood-cards.css";
import {isTusnya} from "./game-brand";
import {tusnyaHaptic} from "./tusnya-navigation-motion";

export type Mood="party"|"memes"|"smart"|"spicy"|"holiday"|"mix";
const moods:ReadonlyArray<{id:Mood;name:string;description:string}>=[
 {id:"holiday",name:"Новый год",description:"Праздничные ситуации и новогодняя ностальгия"},
 {id:"party",name:"Тусовка",description:"Смешные ситуации из жизни компании"},
 {id:"memes",name:"Мемы",description:"Узнаваемые мемы, тренды и интернет"},
 {id:"smart",name:"Умное",description:"Загадки, логика, неожиданные факты"},
 {id:"spicy",name:"Горячее · 18+",description:"Неловкие признания, флирт, дерзкие шутки"},
 {id:"mix",name:"Случайный микс",description:"Тусовка, мемы и умное · без 18+"},
];
export default function MoodCards({value,onChange,label="Настроение компании",choices,confirmAdult=true}:{value:Mood;onChange:(mood:Mood)=>void;label?:string;choices?:readonly Mood[];confirmAdult?:boolean}){
 const [confirmSpicy,setConfirmSpicy]=useState(false);
 const choose=(mood:Mood)=>{if(confirmAdult&&mood==="spicy"&&value!=="spicy"){setConfirmSpicy(true);return;}setConfirmSpicy(false);if(isTusnya()&&mood!==value)tusnyaHaptic("selection");onChange(mood);};
 return <fieldset className="tusnya-moods">
  <legend>{label}</legend>
  <div className="tusnya-mood-grid">
   {moods.filter(m=>(m.id!=="holiday"||isTusnya())&&(!choices||choices.includes(m.id))).map(m=>
    <button className="tusnya-mood-card" data-mood={m.id} type="button" aria-pressed={value===m.id} key={m.id} onClick={()=>choose(m.id)}>
     <img src={import.meta.env.BASE_URL+"tusnya/moods/"+m.id+(m.id==="holiday"?".svg":".webp")} alt="" width={100} height={100} decoding="async" loading="lazy"/>
     <span className="tusnya-mood-copy"><strong>{m.name}</strong><small>{m.description}</small></span>
     {value===m.id&&<span className="tusnya-mood-check" aria-hidden="true"><Check size={14} strokeWidth={3}/></span>}
    </button>)}
  </div>
  {confirmSpicy&&<div className="tusnya-mood-confirm" role="group" aria-label="Подтверждение режима 18+"><strong>Все участники — совершеннолетние?</strong><p>Неловкие признания и острые шутки. Только по общему согласию; пропуск доступен.</p><div><button type="button" onClick={()=>{setConfirmSpicy(false);if(isTusnya()&&value!=="spicy")tusnyaHaptic("selection");onChange("spicy");}}>Да, выбираем 18+</button><button type="button" onClick={()=>setConfirmSpicy(false)}>Не сейчас</button></div></div>}
  {value==="spicy"&&<p className="tusnya-mood-note" role="status">Только для совершеннолетней компании и если все согласны. Неудобный вопрос? Можно пропустить без объяснений.</p>}
 </fieldset>;
}
