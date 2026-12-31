import { useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, useIsPresent, type MotionProps } from "motion/react";
import { Pause, Play, RotateCcw, X } from "lucide-react";
import "./prism-focus.css";

// Shared motion language: the surface moves, the backdrop only fades.
export const prismEaseOut: [number, number, number, number] = [.22,.78,.26,1];
const prismEaseIn: [number, number, number, number] = [.32,0,.67,1];

export function prismSheetMotion(reduce: boolean, placement: "bottom" | "top" = "bottom"): MotionProps {
 const bottom=placement==="bottom";
 return {
  initial:reduce?false:{y:bottom?30:-9,opacity:.88},
  animate:{y:0,opacity:1,transition:reduce?{duration:0}:{
   y:{duration:bottom?.245:.18,ease:prismEaseOut},
   opacity:{duration:.12,ease:"easeOut"},
  }},
  exit:{y:reduce?0:bottom?20:-7,opacity:0,transition:reduce?{duration:0}:{
   y:{duration:.16,ease:prismEaseIn},
   opacity:{duration:.10,ease:"easeIn"},
  }},
 };
}

export function PrismBackdrop({children,reduce,onDismiss}:{children:ReactNode;reduce:boolean;onDismiss?:()=>void}) {
 const present=useIsPresent();
 const backdrop=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
   const viewport=window.visualViewport, node=backdrop.current;
   if(!viewport||!node)return;
   const update=()=>{
     const outer=window.innerHeight;
     // This is a keyboard-sized, unzoomed split between layout and visual
     // viewports. Do not bind the ordinary dock to the moving browser viewport.
     const narrowed=Math.abs(viewport.scale-1)<.01&&outer-viewport.height>85;
     if(!narrowed){
       node.style.removeProperty("--prism-sheet-top");
       node.style.removeProperty("--prism-sheet-bottom");
       return;
     }
     const top=Math.max(0,Math.min(outer-viewport.height,viewport.offsetTop));
     node.style.setProperty("--prism-sheet-top",top+"px");
     node.style.setProperty("--prism-sheet-bottom",Math.max(0,outer-top-viewport.height)+"px");
   };
   update();
   viewport.addEventListener("resize",update,{passive:true});
   viewport.addEventListener("scroll",update,{passive:true});
   window.addEventListener("resize",update,{passive:true});
   return ()=>{
     viewport.removeEventListener("resize",update);
     viewport.removeEventListener("scroll",update);
     window.removeEventListener("resize",update);
   };
 },[]);
 return <motion.div ref={backdrop} className="modal-backdrop" inert={!present} aria-hidden={!present}
  style={{pointerEvents:present?undefined:"none"}}
  initial={reduce?false:{opacity:0}}
  animate={{opacity:1,transition:reduce?{duration:0}:{duration:.15,ease:prismEaseOut}}}
  exit={{opacity:0,transition:reduce?{duration:0}:{duration:.16,ease:prismEaseIn}}}
  onMouseDown={onDismiss?event=>{if(event.target===event.currentTarget)onDismiss();}:undefined}>
  {children}
 </motion.div>;
}

export type PrismTimerState={remaining:number;until:number;total:number;title:string;taskId?:string;paused?:boolean};
export function PrismFocusPanel({timer,clock,tasks,onConfigure,onToggle,onReset,onClose,reduce}:{
 timer:PrismTimerState;clock:number;tasks:Array<{id:string;title:string}>;onConfigure:(minutes:number,taskId:string)=>void;onToggle:()=>void;onReset:()=>void;onClose:()=>void;reduce:boolean;
}) {
 const remaining=Math.max(0,Math.ceil(timer.until?(timer.until-clock)/1000:timer.remaining));
 const active=timer.until>clock;
 const state=remaining===0?"done":active?"running":timer.paused?"paused":"ready";
 const minutes=String(Math.floor(remaining/60)).padStart(2,"0"), seconds=String(remaining%60).padStart(2,"0");
 const elapsed=Math.max(0,Math.min(timer.total,timer.total-remaining)), progress=100*elapsed/Math.max(1,timer.total);
 const status={done:"Сессия завершена",running:"В процессе",paused:"На паузе",ready:"Готов к старту"}[state];
 const hint={done:"Можно начать новую сессию. Задача осталась открытой.",running:"Таймер идёт, пока ты переключаешь разделы.",paused:"Продолжи с того же места, когда будешь готов.",ready:"Отложи остальное и займись одной задачей."}[state];
 return <PrismBackdrop reduce={reduce} onDismiss={onClose}>
  <motion.section className="task-modal prism-focus-surface" role="dialog" aria-modal="true" aria-labelledby="prism-focus-title" data-focus-state={state} {...prismSheetMotion(reduce)}>
   <div className="modal-grabber" aria-hidden="true"/>
   <header className="modal-head prism-focus-header"><h2 id="prism-focus-title">Фокус</h2><button type="button" className="quiet-icon" data-close-modal data-initial-focus aria-label="Закрыть" onClick={onClose}><X size={20} aria-hidden="true"/></button></header>
   <div className="prism-focus-display">
    <div className="prism-focus-meta"><span role="status">{status}</span><span>{Math.round(timer.total/60)} мин</span></div>
    <div className="prism-focus-digits" role="timer" aria-label="Осталось"><span>{minutes}</span><span className="prism-focus-colon">:</span><span>{seconds}</span></div>
    <div className="prism-focus-track" role="progressbar" aria-label="Прогресс сессии" aria-valuemin={0} aria-valuemax={timer.total} aria-valuenow={elapsed} aria-valuetext={Math.round(progress)+"%"}><span aria-hidden="true" style={{width:progress+"%"}}/></div>
   </div>
   {(state==="ready"||state==="done")&&<div className="myday-focus-options"><div role="group" aria-label="Длительность фокуса" className="filter-row">{[15,25,45].map(min=><button type="button" key={min} aria-pressed={timer.total===min*60} className={timer.total===min*60?"selected":""} onClick={()=>onConfigure(min,timer.taskId||"")}>{min} мин</button>)}</div><label className="field-label" htmlFor="focus-task">На чём сосредоточиться?</label><select className="text-field" id="focus-task" value={tasks.some(t=>t.id===timer.taskId)?timer.taskId:""} onChange={e=>onConfigure(timer.total/60,e.target.value)}><option value="">Без задачи</option>{tasks.map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select></div>}
   <div className="prism-focus-context"><span>{timer.title==="Тихий блок"?"Сессия без задачи":"Текущая задача"}</span><strong>{timer.title}</strong></div>
   <div className="prism-focus-actions">
    <button type="button" className="primary-button" onClick={onToggle}>{active?<Pause size={18} aria-hidden="true"/>:<Play size={18} aria-hidden="true"/>}{active?"Пауза":state==="done"?"Начать заново":state==="paused"?"Продолжить":"Начать"}</button>
    <button type="button" className="prism-focus-reset" onClick={onReset} disabled={state==="ready"}><RotateCcw size={17} aria-hidden="true"/>Сбросить</button>
   </div>
   <p className="prism-focus-hint">{hint}</p>
  </motion.section>
 </PrismBackdrop>;
}
