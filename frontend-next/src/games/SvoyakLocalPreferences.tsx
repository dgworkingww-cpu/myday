import {useState} from "react";
import {useQuickFeedbackRevision} from "./QuickCardFeedback";
import {readQuickFeedback,readQuickHistory,resetQuickQuestionPreferences} from "./quick-deck-history";
import {LOCAL_RECENT_LIMIT} from "./svoyak-local-feedback";
import "./svoyak-local-preferences.css";
const plural=(n:number,one:string,few:string,many:string)=>n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?few:many;
export default function SvoyakLocalPreferences(){
 useQuickFeedbackRevision();const [confirm,setConfirm]=useState(false),[message,setMessage]=useState("");
 const count=Object.keys(readQuickFeedback("svoyak")).length,seen=readQuickHistory("svoyak").filter(x=>/^q1 [a-f0-9]{16} [1-9][0-9]{0,2}$/.test(x)).length;
 const clear=()=>{const persisted=resetQuickQuestionPreferences("svoyak");setConfirm(false);setMessage(persisted?"Оценки и история сброшены. Текущая партия не изменена.":"Память этой вкладки очищена. Хранилище недоступно, поэтому сохранённые оценки могут остаться. Текущая партия не изменена.");};
 return <details className="studio-details sv-local-preferences"><summary>Локальные предпочтения · {count} {plural(count,"оценка","оценки","оценок")}</summary><div><p className="game-note">На новые табло влияют твои оценки и до {LOCAL_RECENT_LIMIT} недавно показанных вопросов; не на текущую партию и не на онлайн. Запомнено: {seen}.</p>{confirm?<div className="sv-local-reset" role="group" aria-label="Подтверждение сброса"><p role="alert" className="game-note">Удалить только локальные оценки и историю «Свояка»? Счёт, настройки тем и сохранённая партия останутся.</p><div className="sv-local-reset-actions"><button type="button" className="game-ghost" onClick={()=>setConfirm(false)}>Отмена</button><button type="button" className="game-ghost" onClick={clear}>Да, сбросить</button></div></div>:<button type="button" className="game-ghost" disabled={!count&&!seen} onClick={()=>{setMessage("");setConfirm(true);}}>Сбросить оценки и историю</button>}{message&&<p role="status" className="game-note">{message}</p>}</div></details>;
}
