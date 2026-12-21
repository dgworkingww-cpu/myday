import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Clock3, Plus } from "lucide-react";
import type { DayEntry } from "./domain/day";
import { layoutPrismWeekBlocks, prismClock, prismMinuteAt, timeFromMinute, weekRange } from "./domain/prismSchedule";
import "./prism-week-edit.css";

export type PrismDate = { key: string; date: Date; entries: DayEntry[]; due: number; count: number };
const dayCaption = new Intl.DateTimeFormat("ru-RU", {weekday:"long",day:"numeric",month:"long"});
const monthCaption = new Intl.DateTimeFormat("ru-RU", {month:"short",day:"numeric"});
const monthFull = new Intl.DateTimeFormat("ru-RU", {month:"long",day:"numeric"});
const dayShort = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];

type Gesture = { id: number; x: number; y: number; horizontal: boolean };

export default function PrismWeek({ days, selected, today, onPick, onShift, onCreate, onEdit }: {
  days:PrismDate[]; selected:string; today:string; onPick:(key:string)=>void; onShift:(step:number)=>void;
  onCreate:(date:string, time:string)=>void; onEdit:(entry:DayEntry, date:string)=>void;
}) {
  const pointer=useRef<Gesture|null>(null);
  const muteClick=useRef(0);
  const [dir,setDir]=useState<"next"|"prev">();
  const shift=(step:number)=>{setDir(step>0?"next":"prev"); onShift(step);};
  const {start,end,ticks}=weekRange(days.flatMap(d=>d.entries));
  const pct=(min:number)=>Math.max(0,Math.min(100,(min-start)/(end-start)*100));
  const reset=(e:PointerEvent<HTMLDivElement>,commit=false)=>{
    const state=pointer.current;
    if(!state||e.pointerId!==state.id)return;
    pointer.current=null;
    e.currentTarget.removeAttribute("data-prism-pan");
    e.currentTarget.style.removeProperty("--prism-pan");
    const x=e.clientX-state.x,y=e.clientY-state.y;
    if(state.horizontal||Math.hypot(x,y)>9)muteClick.current=performance.now()+360;
    if(commit&&state.horizontal&&Math.abs(x)>42&&Math.abs(x)>1.45*Math.abs(y))shift(x<0?7:-7);
  };
  return <section className="prism-week-card prism-week-edit" aria-label="Сетка недели">
    <div className="calendar-head">
      <button className="quiet-icon" type="button" onClick={()=>shift(-7)} aria-label="Назад на неделю"><ChevronLeft size={20}/></button>
      <strong aria-live="polite">{days[0].date.getMonth()===days[6].date.getMonth()
        ?days[0].date.getDate()+"–"+monthFull.format(days[6].date)
        :monthCaption.format(days[0].date)+" – "+monthCaption.format(days[6].date)}</strong>
      <button className="quiet-icon" type="button" onClick={()=>shift(7)} aria-label="Вперёд на неделю"><ChevronRight size={20}/></button>
    </div>
    <div className="prism-week-viewport">
    <div className="prism-week-track" key={days[0].key} data-prism-dir={dir}
      onPointerDown={e=>{if(e.button===0&&e.isPrimary&&!pointer.current){pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,horizontal:false};muteClick.current=0;}}}
      onPointerMove={e=>{
        const state=pointer.current;
        if(!state||state.id!==e.pointerId)return;
        const x=e.clientX-state.x,y=e.clientY-state.y;
        if(!state.horizontal){
          if(Math.abs(y)>9&&Math.abs(y)>Math.abs(x)){reset(e);return;}
          if(Math.abs(x)<8||Math.abs(x)<Math.abs(y)*1.45)return;
          state.horizontal=true;
          try{e.currentTarget.setPointerCapture(e.pointerId);}catch{ /* The browser may have canceled a touch. */ }
          e.currentTarget.setAttribute("data-prism-pan","true");
        }
        e.currentTarget.style.setProperty("--prism-pan",Math.max(-30,Math.min(30,x*.32))+"px");
      }}
      onPointerCancel={e=>reset(e)}
      onLostPointerCapture={e=>{if(e.target===e.currentTarget)reset(e);}}
      onPointerLeave={e=>{if(e.pointerType==="mouse"&&!pointer.current?.horizontal)reset(e);}}
      onPointerUp={e=>reset(e,true)}
      onClickCapture={e=>{if(e.detail&&performance.now()<muteClick.current){e.preventDefault();e.stopPropagation();}}}>
      <div className="prism-grid-axis">
        <Clock3 size={15} aria-hidden="true"/>
        {ticks.slice(0,-1).map(min=><button type="button" key={min} style={{top:pct(min)+"%"}}
          aria-label={"Новое событие в "+timeFromMinute(min)+" · "+dayCaption.format(new Date(selected+"T12:00:00"))}
          onClick={()=>onCreate(selected,timeFromMinute(min))}>{timeFromMinute(min)}</button>)}
      </div>
      <div className="prism-grid-days">
        {days.map(({key,date,entries,due,count},index)=>{
          const allDay=entries.some(e=>prismClock(e.start)===null);
          const blocks=layoutPrismWeekBlocks(entries,start,end);
          return <div className="prism-grid-day" key={key} data-active={key===selected}>
            <button type="button" className="prism-grid-date" aria-pressed={key===selected} aria-current={key===today?"date":undefined}
              aria-label={dayCaption.format(date)+", записей: "+count} onClick={()=>onPick(key)}>
              <span>{dayShort[index]}</span><b>{date.getDate()}</b><i data-has-entry={allDay||due>0} aria-hidden="true"/>
            </button>
            <div className="prism-grid-rail" onClick={e=>{
              // At the rounded edge Chromium can retarget a touch click from
              // the free-space button to its rail. Never handle a block click here.
              if(e.target!==e.currentTarget||!e.detail)return;
              const bounds=e.currentTarget.getBoundingClientRect();
              onCreate(key,timeFromMinute(prismMinuteAt(e.clientY-bounds.top,bounds.height,start,end)));
            }}>
              <button type="button" className="prism-grid-free" aria-label={"Добавить событие · "+dayCaption.format(date)}
                onClick={e=>{
                  const bounds=e.currentTarget.getBoundingClientRect();
                  const minute=e.detail?prismMinuteAt(e.clientY-bounds.top,bounds.height,start,end):Math.max(start,Math.min(end-15,12*60));
                  onCreate(key,timeFromMinute(minute));
                }}><Plus size={14} aria-hidden="true"/></button>
              {ticks.map(min=><i className="prism-grid-rule" key={min} style={{top:pct(min)+"%"}} aria-hidden="true"/>)}
              {blocks.map(({e,a,b,lane,lanes})=><button type="button" className="prism-grid-block" data-kind={e.source?.kind||e.kind} key={e.id}
                aria-label={dayCaption.format(date)+", "+e.title+", "+(e.start||"")+" "+(e.end||"")}
                title={e.title} onClick={()=>onEdit(e,key)}
                style={{top:pct(a)+"%",height:(pct(b)-pct(a))+"%",left:(lane/lanes*100)+"%",width:(100/lanes)+"%"}}>
                {lanes===1&&!e.carriedOver&&pct(b)-pct(a)>=3.2&&<span>{timeFromMinute(prismClock(e.start)??a)}</span>}
                {lanes===1&&pct(b)-pct(a)>8&&<b>{e.title}</b>}
              </button>)}
            </div>
          </div>;
        })}
      </div>
    </div>
    </div>
    <p className="prism-week-hint">Тап по записи — изменить. Тап по свободному времени — добавить.</p>
  </section>;
}
