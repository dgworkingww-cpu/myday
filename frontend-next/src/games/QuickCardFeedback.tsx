import {useEffect,useState} from "react";
import {ThumbsUp,Meh,RotateCcw} from "lucide-react";
import type {TopicGame} from "./topics-v15/party-topic-engine";
import {QUICK_FEEDBACK_EVENT,quickCardId,readQuickFeedback,setQuickRating,quickDeckStats,restoreQuickExcluded,type QuickRating} from "./quick-deck-history";
import "./quick-card-feedback.css";

export function useQuickFeedbackRevision(){
 const [revision,setRevision]=useState(0);
 useEffect(()=>{const update=()=>setRevision(n=>n+1);window.addEventListener(QUICK_FEEDBACK_EVENT,update);window.addEventListener("storage",update);return()=>{window.removeEventListener(QUICK_FEEDBACK_EVENT,update);window.removeEventListener("storage",update);};},[]);
 return revision;
}
const choices=[{id:"great",label:"Класс",Icon:ThumbsUp},{id:"boring",label:"Скучно",Icon:Meh},{id:"repeat",label:"Уже было",Icon:RotateCcw}] as const;
const notes:Record<QuickRating,string>={great:"Сохранено. Среди повторных карточек понравившиеся выше, новые всё равно раньше.",boring:"Сохранено. В следующей партии эта карточка будет в конце колоды.",repeat:"Сохранено. В следующей партии эта карточка будет скрыта."};
const boardNotes:Record<QuickRating,string>={great:"Сохранено. Предпочтём этот вопрос среди одинаково свежих вариантов новых партий.",boring:"Сохранено. Постараемся реже выбирать этот вопрос в новых партиях.",repeat:"Сохранено. Постараемся заменить этот вопрос в новой партии. Если в выбранных темах нет замены, он может повториться."};
/** Only mount on a revealed/public question or public result, never private votes. */
export default function QuickCardFeedback({game,prompt,policy="deck"}:{game:TopicGame;prompt:string;policy?:"deck"|"board"}){
 useQuickFeedbackRevision();
 const id=quickCardId(prompt),selected=readQuickFeedback(game)[id];if(!id)return null;
 return <section className="qcf" aria-label="Оценка карточки"><div className="qcf-heading">Как карточка? <span>Необязательно</span></div><div className="qcf-choices" role="group" aria-label="Поставить оценку">{choices.map(({id:choice,label,Icon})=><button type="button" key={choice} aria-pressed={selected===choice} onClick={()=>setQuickRating(game,prompt,choice)}><Icon size={16} aria-hidden="true"/><span>{label}</span></button>)}</div><p role="status" className="qcf-note">{selected?(policy==="board"?boardNotes:notes)[selected]:"Оценка только на этом устройстве. Не влияет на текущую партию."}</p></section>;
}
export function QuickDeckNotice({game,prompts,label,requested=1,minimum=1}:{game:TopicGame;prompts:readonly string[];label?:string;requested?:number;minimum?:number}){
 useQuickFeedbackRevision();const stats=quickDeckStats(game,prompts);
 if(!stats.excluded&&!stats.boring&&stats.available>=requested)return null;
 return <div className="qcf-deck-note" role="status"><strong>{label?label+": ":""}Доступно {stats.available} из {stats.total}</strong>
 {stats.available<minimum?<p>Не хватает карточек для партии. Выбери другое настроение или верни отмеченные.</p>:stats.available<requested?<p>Карточек меньше выбранного количества. Партия будет короче.</p>:null}
 {stats.excluded>0&&<p>Скрыто по отметке «Уже было»: {stats.excluded}.</p>}{stats.boring>0&&<p>Скучные карточки в конце колоды: {stats.boring}.</p>}
 {stats.excluded>0&&<button type="button" onClick={()=>restoreQuickExcluded(game,prompts)}>Вернуть отмеченные{label?" · "+label:""}</button>}</div>;
}

/** Review only published prompts that were actually presented, outside a timed turn.
 * Collapsed by default to keep the scoring/next-player controls prominent. */
export function QuickTurnReview({game,prompts}:{game:TopicGame;prompts:readonly string[]}){
 const [index,setIndex]=useState(0);const cards=[...new Set(prompts.filter(Boolean))];if(!cards.length)return null;
 const current=Math.min(index,cards.length-1);
 return <details className="qcf-review"><summary>Оценить карточки · {cards.length}</summary><div className="qcf-review-body"><p>Только уже показанные карточки. На очки не влияет.</p>{cards.length>1&&<label>Карточка<select aria-label="Карточка для оценки" value={current} onChange={e=>setIndex(Number(e.target.value))}>{cards.map((prompt,i)=><option key={i} value={i}>{i+1}. {prompt}</option>)}</select></label>}<p className="qcf-review-prompt">{cards[current]}</p><QuickCardFeedback key={current} game={game} prompt={cards[current]}/></div></details>;
}
