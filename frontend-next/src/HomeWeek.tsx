import { useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type WeekDay = { key: string; date: Date; label: string; count: number };
const short = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" });
const weekday = new Intl.DateTimeFormat("ru-RU", { weekday: "short" });

export default function HomeWeek({ days, selected, today, onPick, shift, weekLabel }: {
  days: WeekDay[]; selected: string; today: string; onPick: (date: string) => void;
  shift: (step: number) => void; weekLabel: string;
}) {
  const tracking = useRef(false);
  const resetTracking=(node:HTMLDivElement)=>{tracking.current=false;node.removeAttribute("data-prism-pan");node.style.removeProperty("--prism-pan");};
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressUntil = useRef(0);
  const [direction,setDirection]=useState<"prev"|"next"|undefined>();
  const selectedIndex=days.findIndex(day=>day.key===selected);
  const move=(step:number)=>{setDirection(step<0?"prev":"next");shift(step);};
  const start = days[0].date, end = days[6].date;
  const range = (start.getMonth() === end.getMonth() ? start.getDate() : short.format(start)) + " – " + short.format(end);
  return <div className="home-week" role="group" aria-label="Неделя">
    <div className="week-controls">
      <button type="button" aria-label="Предыдущая неделя" onClick={()=>move(-7)}><ChevronLeft size={19}/></button>
      <div aria-live="polite" aria-atomic="true"><strong>{range}</strong><small>{weekLabel}</small></div>
      <button type="button" className="week-reset" onClick={()=>onPick(today)} disabled={today===selected}>Сегодня</button>
      <button type="button" aria-label="Следующая неделя" onClick={()=>move(7)}><ChevronRight size={19}/></button>
    </div>
    <div className="week-days" key={days[0].key} data-prism-dir={direction}
      onPointerDown={e=>{
        if(e.button!==0 || pointer.current || !e.isPrimary) return;
        pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY};
        suppressUntil.current=0;
        if(e.pointerType==="mouse") (e.target as Element).setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const start=pointer.current;if(!start||start.id!==e.pointerId)return;
        const dx=e.clientX-start.x,dy=e.clientY-start.y;
        if(!tracking.current && Math.abs(dy)>9 && Math.abs(dy)>Math.abs(dx)){
          suppressUntil.current=performance.now()+360;pointer.current=null;resetTracking(e.currentTarget);return;
        }
        if(!tracking.current && (Math.abs(dx)<6||Math.abs(dx)<1.45*Math.abs(dy)))return;
        if(!tracking.current){tracking.current=true;e.currentTarget.setAttribute("data-prism-pan","true");}
        e.currentTarget.style.setProperty("--prism-pan",Math.max(-24,Math.min(24,dx*.32))+"px");
      }}
      onPointerCancel={e=>{if(pointer.current?.id===e.pointerId){pointer.current=null;resetTracking(e.currentTarget);}}}
      onLostPointerCapture={e=>{if(pointer.current?.id===e.pointerId){pointer.current=null;resetTracking(e.currentTarget);}}}
      onPointerUp={e=>{
        const origin=pointer.current;
        if(!origin || origin.id!==e.pointerId) return;
        const swiping=tracking.current;
        pointer.current=null;resetTracking(e.currentTarget);
        const dx=e.clientX-origin.x,dy=e.clientY-origin.y;
        if(swiping || Math.hypot(dx,dy)>9) suppressUntil.current=performance.now()+360;
        if(Math.abs(dx)>=42 && Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?7:-7);
      }}
      onClickCapture={e=>{if(e.detail && performance.now()<suppressUntil.current){e.preventDefault();e.stopPropagation();}}}>
      {selectedIndex>=0 && <div className="prism-week-selection" aria-hidden="true">
        <div style={{"--prism-week-index":selectedIndex} as CSSProperties}/>
      </div>}
      {days.map(({key,date,label,count})=><button type="button" key={key} data-date={key}
        aria-pressed={key===selected} aria-current={key===today?"date":undefined}
        aria-label={label + (count ? ", в плане " + count : ", свободно")} onClick={()=>onPick(key)}>
        <span>{weekday.format(date)}</span><strong>{date.getDate()}</strong>
        <i aria-hidden="true">{Array.from({length:Math.min(count,3)},(_,i)=><b key={i}/>)}</i>
      </button>)}
    </div>
  </div>;
}
