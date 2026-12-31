import { useId, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";

export type SegmentOption<T> = {id:T;label:string;icon?:ReactNode;disabled?:boolean;title?:string};

/** Controlled, shared iOS-style selection. Native buttons remain usable with
 * keyboard, screen readers and touch; the moving indicator is decorative. */
export default function Segmented<T extends string | number>({label,value,options,onChange,className=""}:{
  label:string;value:T;options:readonly SegmentOption<T>[];onChange:(value:T)=>void;className?:string;
}) {
  const id=useId();
  const onKey=(event:KeyboardEvent<HTMLButtonElement>,index:number)=>{
    const keys=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"];
    if(!keys.includes(event.key))return;
    const enabled=options.map((option,i)=>option.disabled?-1:i).filter(i=>i>=0);
    if(!enabled.length)return;
    event.preventDefault();
    const current=enabled.indexOf(index);
    const back=event.key==="ArrowLeft"||event.key==="ArrowUp";
    const next=event.key==="Home"?enabled[0]:event.key==="End"?enabled.at(-1)!:enabled[(current+enabled.length+(back?-1:1))%enabled.length];
    const group=event.currentTarget.parentElement;
    group?.querySelectorAll<HTMLButtonElement>("button[data-segment]")[next]?.focus({preventScroll:true});
    onChange(options[next].id);
  };
  return <div className={`myday-segmented ${className}`} role="group" aria-label={label} data-count={options.length}
    style={{"--segment-count":Math.max(1,options.length)} as CSSProperties}>
    {options.map((option,index)=><button type="button" data-segment key={option.id} title={option.title} disabled={option.disabled}
      aria-pressed={option.id===value} className={option.id===value?"selected active":""}
      onKeyDown={event=>onKey(event,index)} onClick={()=>onChange(option.id)}>
      {option.id===value&&<motion.span className="myday-segment-indicator" layoutId={`segment-${id}`} initial={false}
        transition={{type:"spring",stiffness:420,damping:37,mass:.8}} aria-hidden="true"/>}
      <span className="myday-segment-label">{option.icon&&<span className="myday-segment-icon" aria-hidden="true">{option.icon}</span>}{option.label}</span>
    </button>)}
  </div>;
}
