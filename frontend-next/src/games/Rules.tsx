import { ChevronDown, CircleHelp, Clock3, Gauge, Layers3, Users, Zap } from "lucide-react";
import { answerOptions, buzzOptions, finalOptions, type Rules } from "../../../supabase/functions/myday-svoyak/rules";
export const packNames:Record<Rules["pack"],string>={mix:"Всё вперемешку",stream:"Лента и стримеры",dark:"Чёрный юмор",classic:"Первый выпуск"};
export function RuleHints({rules,people}:{rules?:Rules;people:number}){
 return <ul className="studio-meta" aria-label="Правила матча">
  <li><Users size={15}/>{people} места</li>
  {rules&&<><li><Layers3 size={15}/>{rules.length*4} вопросов + финал</li><li><Clock3 size={15}/>{rules.answer} с на ответ</li><li><Zap size={15}/>{rules.buzz} с на кнопку</li><li>{packNames[rules.pack]}</li><li>{rules.penalty?"Со штрафом":"Без штрафа"}</li>{rules.bonus&&<li>Один вопрос ×2</li>}</>}
 </ul>;
}
function Segment<T extends number>({label,values,value,change,suffix=""}:{label:string;values:readonly T[];value:T;change:(n:T)=>void;suffix?:string}){
 return <fieldset className="studio-setting"><legend>{label}</legend><div className="studio-segments" data-count={values.length}>{values.map(n=><button type="button" aria-pressed={n===value} key={n} onClick={()=>change(n)}>{n}{suffix}</button>)}</div></fieldset>;
}
export function RoomRules({rules,setRules,max,setMax}:{rules:Rules;setRules:(r:Rules)=>void;max:number;setMax:(n:number)=>void}){
 const set=<K extends keyof Rules,>(key:K,value:Rules[K])=>setRules({...rules,[key]:value});
 return <div className="studio-settings">
  <label className="studio-select">Вопросы
   <select value={rules.pack} onChange={e=>set("pack",e.target.value as Rules["pack"])}>{Object.entries(packNames).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select>
   <small>{rules.pack==="dark"?"Вымышленные похороны и чёрный юмор.":rules.pack==="mix"?"Мемы, фотографии, абсурд и чёрный юмор.":rules.pack==="stream"?"ТикТок-мемы, стримеры и раунд по фотографиям.":"Тот самый шлакоблок и вопросы первой версии."}</small>
  </label>
  <div className="studio-settings-main">
   <Segment label="Мест" values={[2,3,4]} value={max} change={setMax}/>
   <fieldset className="studio-setting"><legend>Вопросов</legend><div className="studio-segments">{([3,4,6] as const).map(n=><button type="button" key={n} aria-pressed={rules.length===n} onClick={()=>set("length",n)}>{n*4}</button>)}</div></fieldset>
  </div>
  <Segment label="Сколько секунд на ответ?" values={answerOptions} value={rules.answer} change={n=>set("answer",n)} suffix=" с"/>
  <details className="studio-details"><summary><Gauge size={17}/> Дополнительные правила <ChevronDown size={16}/></summary><div>
   <Segment label="Окно для кнопки «Ответить»" values={buzzOptions} value={rules.buzz} change={n=>set("buzz",n)} suffix=" с"/>
   <Segment label="Время на финальный вопрос" values={finalOptions} value={rules.final} change={n=>set("final",n)} suffix=" с"/>
   <label className="studio-toggle"><span><strong>Снимать баллы за ошибку</strong><small>Не влияет на ставки в финале.</small></span><input type="checkbox" checked={rules.penalty} onChange={e=>set("penalty",e.target.checked)}/></label>
   <label className="studio-toggle"><span><strong>Случайный вопрос ×2</strong><small>Один вопрос стоит вдвое больше.</small></span><input type="checkbox" checked={rules.bonus} onChange={e=>set("bonus",e.target.checked)}/></label>
   <label className="studio-toggle"><span><strong>Листать ответы автоматически</strong><small>Через 10 секунд. Иначе ведущий нажимает «Дальше».</small></span><input type="checkbox" checked={rules.review==="auto"} onChange={e=>set("review",e.target.checked?"auto":"host")}/></label>
  </div></details>
 </div>;
}
export function HowTo(){return <details className="studio-details studio-how"><summary><CircleHelp size={17}/> Как играть <ChevronDown size={16}/></summary><ol><li>Ведущий выбирает тему и цену.</li><li>Все читают вопрос. Как только загорится кнопка, можно нажать «Ответить».</li><li>Первый увидит варианты. После ошибки шанс переходит другим.</li></ol></details>;}
