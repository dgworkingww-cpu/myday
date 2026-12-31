import { CalendarClock, ChevronRight } from "lucide-react";
import { timeFromMinute, type summarizePrismWindow } from "./domain/prismSchedule";

type Capacity=ReturnType<typeof summarizePrismWindow>;
const duration=(mins:number)=> [mins>=60?Math.floor(mins/60)+" ч":"",mins%60?mins%60+" мин":""].filter(Boolean).join(" ")||"0 мин";
export default function DayCapacity({value,isToday,estimatedTasks,unknownTasks,onPlan}:{value:Capacity;isToday:boolean;estimatedTasks:number;unknownTasks:number;onPlan:()=>void}){
  const total=value.end-value.start;
  const gap=value.gaps[0];
  return <section className="myday-capacity" aria-label="Нагрузка дня">
    <header className="myday-capacity-head"><span className="myday-capacity-icon"><CalendarClock size={18} aria-hidden="true"/></span>
      <div><h2>{isToday?"Остаток дня":"Нагрузка дня"}</h2><small>{total?`${timeFromMinute(value.start)}–${timeFromMinute(value.end)} · по местному времени`:"Планирование до 22:00"}</small></div>
      <button type="button" className="text-action" onClick={onPlan} aria-label="Найти свободное окно">Окна <ChevronRight size={15} aria-hidden="true"/></button></header>
    {total>0?<><div className="myday-capacity-numbers"><div><small>Занято</small><strong>{duration(value.busy)}</strong></div><div><small>Без записей</small><strong className="myday-free-number">{duration(value.free)}</strong></div></div>
      <div className="myday-capacity-track" role="img" aria-label={`Занято ${duration(value.busy)}, без записей ${duration(value.free)}`}>
        {value.busyRanges.map(range=><span key={range.start} style={{left:`${100*(range.start-value.start)/total}%`,width:`${100*(range.end-range.start)/total}%`}}/>)}</div>
      {gap&&<p className="myday-capacity-gap">Ближайший промежуток: <strong>{timeFromMinute(gap.start)}–{timeFromMinute(gap.end)}</strong></p>}
      {(value.estimated>0||value.untimed>0)&&<p className="myday-capacity-note">{value.untimed?`${value.untimed} без времени не учтено`:""}{value.untimed&&value.estimated?" · ":""}{value.estimated?`${value.estimated} без окончания: по 30 мин`:""}</p>}
      {(estimatedTasks>0||unknownTasks>0)&&<div className={`myday-capacity-demand ${estimatedTasks>value.free?"overloaded":""}`}><span>Дела без блока: {estimatedTasks?duration(estimatedTasks):"без оценки"}{unknownTasks&&estimatedTasks?` · ещё ${unknownTasks} без оценки`:unknownTasks?` (${unknownTasks})`:""}</span>{estimatedTasks>value.free&&<strong>По оценке не помещаются</strong>}</div>}
    </>:<p className="myday-capacity-gap">Сегодня рабочий диапазон закончился. Можно подобрать время на завтра.</p>}
    <p className="myday-capacity-foot">По расписанию, включая смены; время без записей не обязательно свободно.</p>
  </section>;
}
