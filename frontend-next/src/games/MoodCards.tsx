import {Check} from "lucide-react";
import "./mood-cards.css";
import {isTusnya} from "./game-brand";

export type Mood="party"|"memes"|"smart"|"spicy"|"holiday"|"mix";
const moods:ReadonlyArray<{id:Mood;name:string;description:string}>=[
 {id:"holiday",name:"Новый год",description:"Мандарины, ностальгия и мемы 2026"},
 {id:"party",name:"Тусовка",description:"Угар, друзья, ситуации"},
 {id:"memes",name:"Мемы",description:"Лента, стримы, интернет"},
 {id:"smart",name:"Умное",description:"Логика и неожиданные факты"},
 {id:"spicy",name:"Горячее · 18+",description:"Мат, дерзость и неудобные вопросы"},
 {id:"mix",name:"Случайный микс",description:"Перемешать без 18+"},
];
export default function MoodCards({value,onChange,label="Настроение компании",choices}:{value:Mood;onChange:(mood:Mood)=>void;label?:string;choices?:readonly Mood[]}){
 return <fieldset className="tusnya-moods">
  <legend>{label}</legend>
  <div className="tusnya-mood-grid">
   {moods.filter(m=>(m.id!=="holiday"||isTusnya())&&(!choices||choices.includes(m.id))).map(m=>
    <button className="tusnya-mood-card" data-mood={m.id} type="button" aria-pressed={value===m.id} key={m.id} onClick={()=>onChange(m.id)}>
     <img src={import.meta.env.BASE_URL+"tusnya/moods/"+m.id+(m.id==="holiday"?".svg":".webp")} alt="" width={100} height={100} decoding="async" loading="lazy"/>
     <span className="tusnya-mood-copy"><strong>{m.name}</strong><small>{m.description}</small></span>
     {value===m.id&&<span className="tusnya-mood-check" aria-hidden="true"><Check size={14} strokeWidth={3}/></span>}
    </button>)}
  </div>
  {value==="spicy"&&<p className="tusnya-mood-note" role="status">Только для совершеннолетней компании: чёрный юмор, мат и пошлые шутки. Любое задание можно пропустить.</p>}
 </fieldset>;
}
