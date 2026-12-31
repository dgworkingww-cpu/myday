import {useState} from "react";
import {motion} from "motion/react";
import {ArrowRight, CalendarDays, X} from "lucide-react";
import DateTimeField from "./DateTimeField";
import {PrismBackdrop, prismSheetMotion} from "./PrismTools";
import {timeFromMinute, type PrismSlot} from "./domain/prismSchedule";
import type {MydayTask} from "./types/profile";
import "./prism-planner.css";

const shortDate=new Intl.DateTimeFormat("ru",{day:"numeric",month:"long"});
const dateLabel=(date:string)=>{
 const civilDate=new Date(date+"T12:00:00");
 return Number.isNaN(civilDate.getTime())?date:shortDate.format(civilDate);
};

export default function PrismPlanner({date,minDate,onDate,nextDate,duration,overdue,reason,tasks,chosen,onTask,options,feedback,plan,onConfirm,onClear,onCreateTask,onClose,reduce}:{
 date:string;minDate:string;onDate:(date:string)=>void;nextDate?:string;duration:number;overdue:boolean;reason:string;
 tasks:MydayTask[];chosen:string;onTask:(id:string)=>void;options:Array<{start:number;end:number;free:number}>;
 feedback:string;plan:PrismSlot|null;onConfirm:(start:number)=>void;onClear:()=>void;onCreateTask:()=>void;onClose:()=>void;reduce:boolean;
}) {
 const [selected,setSelected]=useState<number|undefined>();
 const value=options.find(o=>o.start===selected)??options[0];
 const chooseDate=(next:string)=>{setSelected(undefined);onDate(next);};
 return <PrismBackdrop reduce={reduce} onDismiss={onClose}>
  <motion.section className="task-modal prism-planning" role="dialog" aria-modal="true" aria-labelledby="prism-plan-title" {...prismSheetMotion(reduce)}>
   <div className="modal-grabber"/><div className="modal-head"><h2 id="prism-plan-title">Найти окно</h2>
    <button type="button" className="quiet-icon" data-close-modal aria-label="Закрыть" onClick={onClose}><X size={20}/></button></div>
   {tasks.length ? <>
    <label className="field-label" htmlFor="prism-plan-task">Задача</label>
    <select id="prism-plan-task" data-initial-focus className="text-field" value={chosen} onChange={event=>{setSelected(undefined);onTask(event.target.value);}}>
     {tasks.map(task=><option key={task.id} value={task.id}>{task.title}</option>)}
    </select>
    <div className="prism-planning-date">
     <label className="field-label" htmlFor="prism-plan-date">Дата поиска</label>
     <DateTimeField id="prism-plan-date" type="date" min={minDate} value={date} onChange={event=>chooseDate(event.target.value)}/>
    </div>
    <p className="settings-footnote prism-plan-summary">На задачу: {duration} мин.{overdue?" Срок уже прошёл, но задачу можно запланировать.":""}</p>
    {plan&&<p className="settings-footnote prism-current-slot"><CalendarDays size={15} aria-hidden="true"/>В плане: {dateLabel(plan.date)}, {plan.start}–{plan.end}. Срок задачи не меняется.</p>}
    {value ? <div className="prism-slots" role="group" aria-label="Подходящие окна">
      {options.map(o=><button type="button" className="prism-pressable" key={o.start} aria-pressed={o.start===value.start} onClick={()=>setSelected(o.start)}>
       <strong>{timeFromMinute(o.start)}–{timeFromMinute(o.end)}</strong><small>Свободно {o.free} мин</small></button>)}</div>
    :<div className="prism-no-slot">
      <p className="settings-footnote" role="status">{reason}</p>
      {nextDate&&<button type="button" className="sync-retry" onClick={()=>chooseDate(nextDate)}>Ближайшее окно: {dateLabel(nextDate)} <ArrowRight size={16} aria-hidden="true"/></button>}
    </div>}
    <div className="prism-studio-actions">
     {plan&&<button type="button" className="text-action" onClick={onClear}>Убрать блок, оставить задачу</button>}
     <button type="button" className="primary-button" disabled={!value} onClick={()=>value&&onConfirm(value.start)}>{plan?"Перенести блок":"Поставить в план"}</button>
    </div>
   </>:<div className="prism-no-slot"><p className="settings-footnote">Нет открытых задач. Добавь дело, и MyDay подберёт свободное время.</p><button className="primary-button" type="button" onClick={onCreateTask}>Добавить задачу</button></div>}
   {feedback&&<p className="settings-footnote" role="status">{feedback}</p>}
  </motion.section>
 </PrismBackdrop>;
}
