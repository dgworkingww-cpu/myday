import {useState,useRef} from 'react';
import {eveningReport,postcardLabels,EVENING_POSTCARD_TITLE} from './evening-report';
import {makeEveningPostcard} from './evening-postcard';
import type {EveningEvent} from './evening-events';
import type {NightReview} from './evening-plan';
import './evening-report.css';
const word=(n:number,forms:readonly [string,string,string])=>forms[n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2];
const reasons={good:'Сыграли',boring:'Не зашло','too-much':'Слишком активно',skip:'Пропустили'};
export default function EveningReport({events,players,feedback,onContinue,onBack}:{events:readonly EveningEvent[];players:readonly string[];feedback:readonly NightReview[];onContinue:()=>void;onBack:()=>void}){
 const report=eveningReport(events,players,feedback),{postcard}=report,[busy,setBusy]=useState(false),[message,setMessage]=useState(''),inProgress=useRef(false);
 const hasEvents=report.timeline.length>0;
 async function save(){if(inProgress.current||!hasEvents)return;inProgress.current=true;setBusy(true);setMessage('');try{
  const blob=await makeEveningPostcard(postcard);const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='tusnya-evening.png';document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),60_000);setMessage('Карточка готова к сохранению или отправке друзьям.');
 }catch{setMessage('Не получилось создать PNG на этом устройстве. Итоги по-прежнему доступны.');}finally{inProgress.current=false;setBusy(false);}}
 return <div className="ev-report" aria-label="Итоги вечера"><div className="ev-report-title"><small>ФИНАЛЬНОЕ ТАБЛО</small><h1>Итоги вечера<span>.</span></h1><p>Ваши игры, победы и отметки ведущего.</p></div>
 <section className="ev-report-share" aria-label="Карточка для друзей"><small>ТУСНЯ / ВЕСЬ ВЕЧЕР</small><h2>{EVENING_POSTCARD_TITLE}</h2><div className="ev-report-stats">{postcardLabels(postcard).map(t=><div key={t.label}><strong>{t.value}</strong><span>{t.label}</span></div>)}</div><p>Карточка без имён, ответов, личных номинаций и настроения вечера.</p>{hasEvents?<button type="button" className="ev-primary" disabled={busy} onClick={save}>{busy?'Готовим PNG…':'Сохранить карточку PNG'}</button>:<p>Пока нет отметок игр. Карточка появится после первой отметки.</p>}{message&&<p role="status">{message}</p>}</section>
 <section className="ev-card ev-report-rank"><small>ТОЛЬКО НА ЭТОМ ЭКРАНЕ</small><h2>Кубок компании</h2>{report.leaders.length>0?<p className="ev-report-leaders">{report.leaders.length>1?'Лидеры':'Лидер'} по отмеченным победам: <strong>{report.leaders.join(', ')}</strong></p>:<p>Победителя пока не отмечали.</p>}<p>Победы и выполненные миссии отмечаются вручную. После восстановления вечера старые личные отметки не возвращаются.</p>{report.tally.filter(x=>x.wins||x.missions).map(x=><div className="ev-report-player" key={x.player}><strong>{x.player}</strong><span>{x.wins} {word(x.wins,["победа","победы","побед"])} · {x.missions} {word(x.missions,["миссия","миссии","миссий"])}</span></div>)}</section>
 <section className="ev-card"><h2>Ход вечера</h2>{hasEvents?report.timeline.map(row=><div key={row.game} className="ev-report-row"><span><b>{row.title}</b><small>{row.played?'Сыграли':row.reason&&row.reason!=='good'?reasons[row.reason]:'Пропустили'}</small></span><strong>{row.minutes} мин</strong></div>):<p>Ни одной игры ещё не отметили.</p>}<p>Минуты — по отметкам ведущего, не измерение активности.</p></section>
 <button type="button" className="ev-primary" onClick={onContinue}>Продолжить вечер</button><button type="button" className="ev-secondary" onClick={onBack}>В каталог</button>
 </div>;
}
