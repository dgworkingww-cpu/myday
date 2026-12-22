import { useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import type { House } from "lucide-react";
import type { PrismTab } from "./domain/prism";

export type NavTab=PrismTab | "games";
type Item={id:NavTab;label:string;Icon:typeof House};
type Cell={id:NavTab;left:number;width:number};
type Finger={id:number;x:number;y:number;drag:boolean;kind:string;sampleX:number;sampleAt:number;velocity:number};
const lensEase: [number, number, number, number]=[.22,.78,.26,1];
// Allow a little finger drift but don't commit when the user pulls away
// from the tab bar. Pointer capture still delivers an out-of-bounds release.
const dockDropWithin=(y:number,rect:DOMRect,kind:string)=>{
 const slop=kind==="touch"||kind==="pen"?24:12;
 return y>=rect.top-slop&&y<=rect.bottom+slop;
};
const nearest=(cells:Cell[],px:number)=>cells.reduce<Cell|undefined>((best,cell)=>{
 const distance=(c:Cell)=>Math.abs(px-c.left-c.width/2);
 return !best||distance(cell)<distance(best)?cell:best;
},undefined);

export default function PrismNav({items,active,showActive,inert,reduce,onPick}:{
 items:Item[];active:NavTab;showActive:boolean;inert:boolean;reduce:boolean;onPick:(id:NavTab)=>void;
}){
 const ref=useRef<HTMLElement>(null),layout=useRef<Cell[]>([]),pointer=useRef<Finger|null>(null);
 const clickGuard=useRef(0), hold=useRef<number|undefined>(undefined), goal=useRef<string>("");
 const movers=useRef<Array<{stop:()=>void}>>([]);
 const x=useMotionValue(0),w=useMotionValue(0),scale=useMotionValue(1),glintX=useMotionValue(0);
 const [held,setHeld]=useState(false),[hover,setHover]=useState<NavTab|null>(null),[dragging,setDragging]=useState(false);
 const indexKey=items.map(i=>i.id).join(":");
 const live=useRef({active,reduce});live.current={active,reduce};
 const stop=()=>{movers.current.forEach(a=>a.stop());movers.current=[];goal.current="";};
 const snap=(cell:Cell|undefined,immediate=false,gesture?:{velocity:number})=>{
   if(!cell)return;
   const key=cell.id+":"+cell.left+":"+cell.width;
   if(!immediate&&goal.current===key)return;
   stop();goal.current=key;
   const left=cell.left+2,width=Math.max(0,cell.width-4);
   if(live.current.reduce||immediate||!w.get()){x.set(left);w.set(width);scale.set(1);glintX.set(0);return;}
   const distance=left-x.get();
   const releaseVelocity=gesture?.velocity??0;
   // Momentum affects only the lens: the tab is always the one under the
   // release point. Dampen fast flicks near the target rather than overshoot.
   const velocity=distance*releaseVelocity>0?Math.sign(distance)*Math.min(Math.abs(releaseVelocity),340,Math.abs(distance)*13):0;
   movers.current=[
     animate(x,left,gesture
       ? {type:"spring",stiffness:560,damping:39,mass:.62,velocity,restDelta:.35,restSpeed:10}
       : {duration:.19,ease:lensEase}),
     animate(w,width,{duration:.17,ease:lensEase}),
     animate(scale,1,{duration:.16,ease:lensEase}),
     animate(glintX,0,{duration:.17,ease:lensEase}),
   ];
 };
 const measure=()=>{
   const nav=ref.current;if(!nav)return;
   const rect=nav.getBoundingClientRect();
   const cells=[...nav.querySelectorAll<HTMLButtonElement>("[data-prism-tab]")].map(btn=>{
     const b=btn.getBoundingClientRect();return {id:btn.dataset.prismTab as NavTab,left:b.left-rect.left-nav.clientLeft,width:b.width};
   });
   layout.current=cells;return rect.left+nav.clientLeft;
 };
 useLayoutEffect(()=>{
   measure();
   if(!pointer.current)snap(layout.current.find(c=>c.id===active)||layout.current[0],reduce);
   else if(reduce){scale.set(1);glintX.set(0);}
   // Index key captures reorder; measured geometry is refreshed by ResizeObserver below.
 },[active,indexKey,reduce,showActive]);
 useLayoutEffect(()=>{
   const nav=ref.current;if(!nav)return;
   let bounds=nav.getBoundingClientRect();
   const resize=()=>{
     const next=nav.getBoundingClientRect();
     if(Math.max(Math.abs(next.width-bounds.width),Math.abs(next.left-bounds.left),Math.abs(next.top-bounds.top))<1)return;
     bounds=next;
     const previous=pointer.current;
     if(previous){
       // A release from the old geometry must not choose a newly moved tab.
       pointer.current=null;window.clearTimeout(hold.current);
       clickGuard.current=performance.now()+360;
       setHeld(false);setDragging(false);setHover(null);
       if(nav.hasPointerCapture(previous.id))nav.releasePointerCapture(previous.id);
     }
     measure();
     snap(layout.current.find(c=>c.id===live.current.active)||layout.current[0],true);
   };
   const observer=typeof ResizeObserver==="function"?new ResizeObserver(resize):null;
   observer?.observe(nav);
   window.addEventListener("resize",resize,{passive:true});
   return ()=>{observer?.disconnect();window.removeEventListener("resize",resize);};
 },[indexKey]);
 useLayoutEffect(()=>()=>{window.clearTimeout(hold.current);movers.current.forEach(a=>a.stop());},[]);
 const clear=(event?:ReactPointerEvent<HTMLElement>,commit=false)=>{
   const p=pointer.current;if(!p||(event&&p.id!==event.pointerId))return;
   pointer.current=null;window.clearTimeout(hold.current);setHeld(false);setDragging(false);
   const left=measure();
   const allowedDrop=event&&dockDropWithin(event.clientY,event.currentTarget.getBoundingClientRect(),p.kind);
   const chosen=typeof left==="number"&&event&&allowedDrop?nearest(layout.current,event.clientX-left):undefined;
   const current=layout.current.find(c=>c.id===active)||layout.current[0];
   if(p.drag){
     clickGuard.current=performance.now()+360;
     const velocity=event&&event.timeStamp-p.sampleAt<=70?p.velocity:0;
     if(commit&&chosen&&!inert){snap(chosen,false,{velocity});onPick(chosen.id);}
     else snap(current,false,{velocity:0});
   } else if(held) snap(current);
   setHover(null);
 };
 useLayoutEffect(()=>{if(inert&&pointer.current)clear();},[inert]);
 const down=(e:ReactPointerEvent<HTMLElement>)=>{
   if(inert||e.button!==0||pointer.current||!e.isPrimary)return;
   measure();clickGuard.current=0;pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false,kind:e.pointerType,sampleX:e.clientX,sampleAt:e.timeStamp,velocity:0};
   window.clearTimeout(hold.current);
   hold.current=window.setTimeout(()=>{if(pointer.current?.id===e.pointerId)setHeld(true);},145);
 };
 const move=(e:ReactPointerEvent<HTMLElement>)=>{
   const p=pointer.current;if(!p||p.id!==e.pointerId)return;
   const dx=e.clientX-p.x,dy=e.clientY-p.y;
   if(!p.drag&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)*1.12){clickGuard.current=performance.now()+360;clear(e);return;}
   if(!p.drag&&(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy)*1.14))return;
   if(!p.drag){
     p.drag=true;stop();setDragging(true);setHeld(true);window.clearTimeout(hold.current);
     try{e.currentTarget.setPointerCapture(e.pointerId);}catch{ /* Touch gestures may have been canceled by the OS. */ }
   }
   const elapsed=e.timeStamp-p.sampleAt;
   if(elapsed>=6){
     const velocity=(e.clientX-p.sampleX)/elapsed*1000;
     p.velocity=elapsed>70?0:p.velocity*.36+velocity*.64;
     p.sampleX=e.clientX;p.sampleAt=e.timeStamp;
   }
   const nav=e.currentTarget,rect=nav.getBoundingClientRect(),px=e.clientX-rect.left-nav.clientLeft;
   const within=dockDropWithin(e.clientY,rect,p.kind);
   const cells=layout.current, first=cells[0],last=cells.at(-1), candidate=nearest(cells,px);
   if(!first||!last||!candidate)return;
   const width=Math.max(0,candidate.width-4);const bounded=Math.max(first.left+2,Math.min(last.left+last.width-width-2,px-width/2));
   x.set(bounded);w.set(width);
   const tactile=p.kind==="touch"||p.kind==="pen";
   scale.set(reduce||!within?1:tactile?1.026+Math.min(.022,Math.abs(p.velocity)/42000):1.012);
   glintX.set(reduce||!within?0:Math.min(13,Math.max(-13,(px-bounded-width/2)*.34)));
   setHover(v=>within?(v===candidate.id?v:candidate.id):null);
 };
 const indicated=hover??active;
 return <nav ref={ref} className="bottom-nav prism-nav" aria-label="Основная навигация" inert={inert}
   data-dragging={dragging} data-held={held} data-indicator={showActive||dragging}
   onPointerDown={down} onPointerMove={move} onPointerUp={e=>clear(e,true)}
   onPointerCancel={e=>clear(e)} onLostPointerCapture={e=>{if(e.target===e.currentTarget)clear(e);}}
   onPointerLeave={e=>{if(e.pointerType==="mouse"&&!pointer.current?.drag)clear(e);}}
   onContextMenu={e=>e.preventDefault()}
   onClickCapture={e=>{if(e.detail&&performance.now()<clickGuard.current){e.preventDefault();e.stopPropagation();}}}>
   <motion.i className="prism-nav-lens" aria-hidden="true" style={{x,width:w,scaleY:scale}}>
     <motion.i className="prism-nav-glint" style={{x:glintX}} />
   </motion.i>
   {items.map(({id,label,Icon})=><button type="button" className={`nav-item ${active===id?"active":""}`} key={id}
     data-prism-tab={id} data-hovered={indicated===id&&(showActive||dragging)}
     aria-current={active===id&&showActive?"page":undefined} onClick={()=>onPick(id)}>
     <Icon size={20} strokeWidth={indicated===id?2.23:1.95} aria-hidden="true"/><span>{label}</span>
   </button>)}
 </nav>;
}
