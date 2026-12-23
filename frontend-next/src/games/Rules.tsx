import {Themes24,moodContext24,contextMood24} from "./Themes24";
import { ChevronDown, CircleHelp, Clock3, Gauge, Layers3, Users, Zap, SlidersHorizontal, Shuffle } from "lucide-react";
import {isTusnya} from "./game-brand";
import MoodCards,{type Mood} from "./MoodCards";
import { answerOptions, buzzOptions, finalOptions, type Rules, type ArenaRules, topicNames, partyTopics } from "../../../supabase/functions/myday-svoyak/rules";
export const packNames:Record<Rules["pack"],string>={mix:"Туса без душноты",stream:"Лента и стримеры",dark:"Чёрный юмор",classic:"Без жести"};
const packByMood:Record<Mood,Rules["pack"]>={party:"mix",mix:"mix",memes:"stream",spicy:"dark",smart:"classic",holiday:"mix"};
const tusnyaPackNames:Record<Rules["pack"],string>={mix:"Тусовка",stream:"Мемы",dark:"Горячее · 18+",classic:"Умное"};
export function RuleHints({rules,people}:{rules?:Rules;people:number}){
 return <ul className="studio-meta" aria-label="Правила матча">
  <li><Users size={15}/>{people} места</li>
  {rules&&<><li><Layers3 size={15}/>{("size" in rules?(rules as ArenaRules).size*15:rules.length*4)} вопросов + финал</li><li><Clock3 size={15}/>{rules.answer} с на ответ</li><li><Zap size={15}/>{rules.buzz} с на кнопку</li><li>{(isTusnya()?tusnyaPackNames:packNames)[rules.pack]}</li><li>{rules.penalty?"Со штрафом":"Без штрафа"}</li>{rules.bonus&&<li>Один вопрос ×2</li>}</>}
 </ul>;
}
function Segment<T extends number>({label,values,value,change,suffix=""}:{label:string;values:readonly T[];value:T;change:(n:T)=>void;suffix?:string}){
 return <fieldset className="studio-setting"><legend>{label}</legend><div className="studio-segments" data-count={values.length}>{values.map(n=><button type="button" aria-pressed={n===value} key={n} onClick={()=>change(n)}>{n}{suffix}</button>)}</div></fieldset>;
}
export function RoomRules({rules,setRules,max,setMax}:{rules:ArenaRules;setRules:(r:ArenaRules)=>void;max:number;setMax:(n:number)=>void}){
 const set=<K extends keyof ArenaRules,>(key:K,value:ArenaRules[K])=>setRules({...rules,[key]:value});
 const customTopics=!isTusnya()?partyTopics.filter(t=>t!=="holiday"):rules.pack==="stream"?partyTopics.filter(t=>["trend","tiktok","video","hits","audio","photo","film"].includes(t)):partyTopics.filter(t=>t!=="dark"&&t!=="logic");
 const showCustom=!isTusnya()||rules.pack==="mix"||rules.pack==="stream";
 return <div className="studio-settings">
  <button type="button" className="sv-quick-preset" aria-pressed={(isTusnya()||rules.pack==="mix")&&rules.size===3&&!rules.topics.length&&!rules.penalty} onClick={()=>setRules({...rules,pack:isTusnya()?rules.pack:"mix",size:3,topics:[],penalty:false})}>
   <Zap size={18} aria-hidden="true"/><span><strong>Быстрая партия</strong><small>{isTusnya()?"3 темы в раунде, без штрафа":"3 темы в раунде, случайный микс, без штрафа"}</small></span>
  </button>
  {isTusnya()?<MoodCards confirmAdult={false} value={contextMood24(rules.context24??(rules.pack==="dark"?"adult":rules.pack==="stream"?"memes":rules.pack==="classic"?"smart":"holiday"))} onChange={m=>{setRules({...rules,pack:packByMood[m],topics:[],context24:moodContext24(m),themes24:[]});}} choices={["holiday","party","memes","smart","spicy","mix"]} label="Какие вопросы хочется?"/>:<label className="studio-select">Готовая подборка
   <select value={rules.pack} onChange={e=>set("pack",e.target.value as Rules["pack"])}>{Object.entries(packNames).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select>
   <small>{rules.pack==="dark"?"Вымышленные похороны и чёрный юмор.":rules.pack==="mix"?"Короткие мемы, фото, ролики и хиты из чартов.":rules.pack==="stream"?"ТикТок-мемы, стримеры и раунд по фотографиям.":"Лёгкие вопросы для компании без чёрного юмора."}</small>
  </label>}
  {isTusnya()&&<Themes24 context={rules.context24??"holiday"} selected={rules.themes24??[]} set={v=>setRules({...rules,themes24:v})} required={rules.size*3}/>}
  {!isTusnya()&&showCustom&&<details className="studio-details arena-topics"><summary><SlidersHorizontal size={17}/> {isTusnya()?"Свои темы: ":"Темы: "}{rules.topics.length?rules.topics.length+" выбрано":"случайные"} <ChevronDown size={16}/></summary><div>
   <div className="arena-topic-list" role="group" aria-label="Какие темы включить">
    {customTopics.map(v=><button type="button" key={v} aria-pressed={rules.topics.includes(v)} onClick={()=>set("topics",rules.topics.includes(v)?rules.topics.filter(x=>x!==v):[...rules.topics,v])}>{topicNames[v]}</button>)}
   </div>
   <small>{rules.topics.length?"Будут только отмеченные направления. Если для трёх раундов их мало, добавь ещё или сократи число тем.":"Сейчас темы случайные, с учётом выбранной подборки. Чтобы убрать спорт или чёрный юмор, отметь только нужное."}</small>
   <div className="arena-topic-actions"><button type="button" onClick={()=>set("topics",[...customTopics])}>Выбрать всё</button><button type="button" onClick={()=>set("topics",[])}><Shuffle size={14}/> Случайные</button></div>
  </div></details>}
  <div className="studio-settings-main">
   <Segment label="Мест" values={[2,3,4]} value={max} change={setMax}/>
   <fieldset className="studio-setting"><legend>Тем в раунде</legend><div className="studio-segments">{([3,4,5] as const).map(n=><button type="button" key={n} aria-pressed={rules.size===n} onClick={()=>set("size",n)}>{n}</button>)}</div></fieldset>
  </div>
  <Segment label="Сколько секунд на ответ?" values={answerOptions} value={rules.answer} change={n=>set("answer",n)} suffix=" с"/>
  <details className="studio-details"><summary><Gauge size={17}/> Дополнительные правила <ChevronDown size={16}/></summary><div>
   <Segment label="Окно для кнопки «Ответить»" values={buzzOptions} value={rules.buzz} change={n=>set("buzz",n)} suffix=" с"/>
   <Segment label="Время на финальный вопрос" values={finalOptions} value={rules.final} change={n=>set("final",n)} suffix=" с"/>
   <label className="studio-toggle"><span><strong>Снимать баллы за ошибку</strong><small>Не влияет на аукцион и ставки в финале.</small></span><input type="checkbox" checked={rules.penalty} onChange={e=>set("penalty",e.target.checked)}/></label>
   <label className="studio-toggle"><span><strong>Случайный вопрос ×2</strong><small>По одному вопросу в каждом раунде.</small></span><input type="checkbox" checked={rules.bonus} onChange={e=>set("bonus",e.target.checked)}/></label>
   <label className="studio-toggle"><span><strong>Неожиданные модификаторы</strong><small>До шести секретных клеток: передача, аукцион, гонка ответов, страховка и другие сюрпризы.</small></span><input type="checkbox" checked={rules.twists!==false} onChange={e=>set("twists",e.target.checked)}/></label>
   <label className="studio-toggle"><span><strong>Иногда отвечать текстом</strong><small>У некоторых вопросов не будет вариантов.</small></span><input type="checkbox" checked={rules.typed!==false} onChange={e=>set("typed",e.target.checked)}/></label>
   <label className="studio-toggle"><span><strong>Листать ответы автоматически</strong><small>Через 10 секунд. Иначе ведущий нажимает «Дальше».</small></span><input type="checkbox" checked={rules.review==="auto"} onChange={e=>set("review",e.target.checked?"auto":"host")}/></label>
  </div></details>
 </div>;
}
export function HowTo(){return <details className="studio-details studio-how"><summary><CircleHelp size={17}/> Как играть <ChevronDown size={16}/></summary><ol><li>Ведущий выбирает первый вопрос. Дальше тему и цену выбирает тот, кто ответил правильно.</li><li>Все видят варианты сразу. Ответ отправляет только тот, кто первым нажал кнопку.</li><li>После ошибки кнопка снова открывается для остальных. За три раунда ставки растут, потом финал.</li><li>В теме «Шлакоблокунь» найди два образа в одном существе. Общие буквы в их названиях пишутся один раз. Картинку можно открыть крупнее.</li><li>{isTusnya()?"Музыку и видео можно включить внутри вопроса. Ведущий запускает таймер, когда фрагмент закончится.":"На треках ведущий включает оригинал для компании, остальные угадывают. В остальных медиа-вопросах нажми play."} <a href={import.meta.env.BASE_URL+"svoyak/media/CREDITS.md"} target="_blank" rel="noreferrer">Источники и лицензии</a>.</li></ol></details>;}
