import { useEffect, useRef, useState } from "react";
import { RotateCw, MessageCircle, Clapperboard } from "lucide-react";
import { useSystemReducedMotion } from "../hooks/useSystemReducedMotion";
import { wheelPick, wheelSectors, WHEEL_DURATION, WHEEL_SETTLE, type WheelKind } from "./truth-wheel";
import "./party-motion.css";

const displayName=(kind:WheelKind)=>kind==="truth"?"Правда":"Действие";

export default function TruthWheel({truthAvailable,dareAvailable,onDraw}:{
 truthAvailable:boolean;dareAvailable:boolean;onDraw:(kind:WheelKind)=>void;
}){
 const reduced=useSystemReducedMotion();
 const sectors=wheelSectors(truthAvailable,dareAvailable);
 const [spin,setSpin]=useState<NonNullable<ReturnType<typeof wheelPick>>|null>(null);
 const [landed,setLanded]=useState(false);
 const locked=useRef(false),delivered=useRef(false);
 const callback=useRef(onDraw);
 useEffect(()=>{callback.current=onDraw;},[onDraw]);
 useEffect(()=>{
  if(!spin||delivered.current)return;
  const finish=()=>{if(delivered.current)return;delivered.current=true;callback.current(spin.kind);};
  if(reduced){finish();return;}
  const settle=window.setTimeout(()=>setLanded(true),WHEEL_DURATION);
  const timeout=window.setTimeout(finish,WHEEL_DURATION+WHEEL_SETTLE);
  return ()=>{window.clearTimeout(settle);window.clearTimeout(timeout);};
 },[spin,reduced]);
 const choose=()=>{
  if(locked.current)return;
  const choice=wheelPick(sectors,Math.random());if(!choice)return;
  locked.current=true;
  if(reduced){delivered.current=true;onDraw(choice.kind);}
  else setSpin(choice);
 };
 if(!sectors.length)return null;
 return <div className="pg-wheel-wrap">
  <div className="pg-wheel" data-spinning={!!spin}>
   <svg viewBox="0 0 300 300" className="pg-wheel-svg" aria-hidden="true">
     <defs>
      <linearGradient id="tusnya-wheel-rim" x1="0" x2="1" y1="0" y2="1">
       <stop stopColor="#ffe2ae"/><stop offset=".36" stopColor="#bc7252"/>
       <stop offset=".69" stopColor="#512530"/><stop offset="1" stopColor="#f4b075"/>
      </linearGradient>
      <radialGradient id="tusnya-wheel-hub" cx=".35" cy=".2" r=".9">
       <stop stopColor="#965958"/><stop offset="1" stopColor="#3c1a28"/>
      </radialGradient>
     </defs>
     <circle cx="150" cy="150" r="143" fill="#260f1b" stroke="url(#tusnya-wheel-rim)" strokeWidth="5"/>
     <g className="pg-wheel-rotor" style={{transform:`rotate(${spin?.rotation??0}deg)`,transitionDuration:`${WHEEL_DURATION}ms`}}>
      <circle cx="150" cy="150" r="134" fill="#351421" stroke="#84434c" strokeWidth="2"/>
      {sectors.map((kind,index)=><g key={index} transform={`rotate(${index*90} 150 150)`}>
       <path d="M150 150 L150 25 A125 125 0 0 1 275 150 Z" fill={kind==="truth"?"#973b57":"#e7905e"} stroke="#45202a" strokeWidth="1.5"/>
       <g transform="rotate(45 150 150)">
        <g transform="translate(150 56)">
         {kind==="truth"?<MessageCircle x="-10" y="-7" size={20} strokeWidth={2.2} stroke="#fff1df"/>:<Clapperboard x="-10" y="-7" size={20} strokeWidth={2.2} stroke="#421c24"/>}
         <text y="31" fill={kind==="truth"?"#fff1df":"#421c24"} textAnchor="middle" fontSize="15" fontWeight="800">{displayName(kind)}</text>
        </g>
       </g>
      </g>)}
      <circle cx="150" cy="150" r="125" fill="none" stroke="#ffdaac" strokeWidth="1.4" opacity=".8"/>
      {Array.from({length:16},(_,index)=><circle key={index} cx="150" cy="20" r="2" fill="#ffcc9a" transform={`rotate(${index*22.5} 150 150)`}/>)}
     </g>
     <circle cx="150" cy="153" r="42" fill="#281019" opacity=".75"/>
     <circle cx="150" cy="150" r="40" fill="url(#tusnya-wheel-hub)" stroke="#ffbb82" strokeWidth="2"/>
     <circle cx="150" cy="150" r="34" fill="#5b2b3c" stroke="#b65f63"/>
     <text x="150" y="146" textAnchor="middle" fill="#ffcd9c" fontWeight="900" fontSize="10" letterSpacing="2">ТУСНЯ.</text>
     <text x="150" y="162" textAnchor="middle" fill="#fff1e0" fontWeight="760" fontSize="10">ВЫБОР</text>
     <path d="M138 3 H162 Q165 3 163 8 L151 31 Q150 34 148 31 L137 8 Q135 3 138 3Z" fill="#ffe2ae" stroke="#4a2130" strokeWidth="2"/>
   </svg>
  </div>
  <button type="button" className="pg-primary pg-wheel-button" onClick={choose} disabled={!!spin}>
   <RotateCw aria-hidden="true" size={20}/>{spin?landed?displayName(spin.kind)+"!":"Колесо крутится…":"Крутить колесо"}
  </button>
  {!truthAvailable||!dareAvailable?<p className="pg-wheel-note">Остались только карточки {truthAvailable?"«Правда»":"«Действие»"}.</p>:<p className="pg-wheel-note">Поровну шансов. Или выбирай сам ниже.</p>}
 </div>;
}
