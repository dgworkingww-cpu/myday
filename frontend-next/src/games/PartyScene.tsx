import { useLayoutEffect,useRef } from "react";
import { Check, Crown, EyeOff, MapPin, X } from "lucide-react";
import { useSystemReducedMotion } from "../hooks/useSystemReducedMotion";
import "./party-scenes.css";

export function SceneAvatar({name,seat}:{name:string;seat:number}){
 const words=name.trim().toUpperCase().match(/[\p{L}\p{N}]+/gu)??[];
 const [first,second]=words;
 const initials=first?second?Array.from(first)[0]+Array.from(second)[0]:Array.from(first).slice(0,2).join(""):String(seat+1);
 return <span aria-hidden="true" className="pg-avatar" data-seat={seat%6}>{initials}</span>;
}
export function SceneStandings({names,scores,active,final=false,delta,sort=false,unit="Очки",compact=false}:{
 names:string[];scores:number[];active?:number;final?:boolean;delta?:number[];sort?:boolean;unit?:string;compact?:boolean;
}){
 const rows=names.map((name,seat)=>({name,seat,score:scores[seat]??0}));
 const max=Math.max(0,...scores);
 if(sort)rows.sort((a,b)=>b.score-a.score);
 return <div className="pg-results pg-scene-table" data-compact={compact} role="list" aria-label={unit}>
  {rows.map(({name,seat,score})=><div role="listitem" key={seat} data-current={seat===active}>
   <SceneAvatar name={name} seat={seat}/><span className="pg-scene-person"><strong>{name}</strong>
    {seat===active&&!final&&<small>Сейчас ходит</small>}
    {final&&max>0&&score===max&&<small><Crown size={13} aria-hidden="true"/> {rows.filter(r=>r.score===max).length>1?"Лидеры":"Лидер"}</small>}
   </span><b key={score} className={score>0?"pg-score-pop":undefined}>{score}</b>
   {!!delta?.[seat]&&<small className="pg-scene-delta">+{delta[seat]}</small>}
  </div>)}
 </div>;
}
export function SceneVotes({players,seat,disabled,onVote,selfExcluded=false}:{players:string[];seat:number;disabled?:boolean;onVote:(i:number)=>void;selfExcluded?:boolean}){
 return <div className="pg-votes pg-portrait-votes">{players.map((name,i)=><button type="button" key={i} disabled={disabled||selfExcluded&&i===seat} onClick={()=>onVote(i)}>
  <SceneAvatar name={name} seat={i}/><strong>{name}</strong><span>{i===seat?"Это ты":"Выбрать"}</span>
 </button>)}</div>;
}

export function SceneTimer({seconds,deadline,total}:{seconds:number;deadline:number|null;total:number}){
 const reduce=useSystemReducedMotion(), arc=useRef<SVGCircleElement>(null);
 useLayoutEffect(()=>{
  let frame=0;
  const draw=()=>{
   const fraction=deadline&&total>0?Math.max(0,Math.min(1,(deadline-Date.now())/1000/total)):0;
   arc.current?.setAttribute("stroke-dashoffset",String(1-fraction));
   if(!reduce&&fraction>0)frame=requestAnimationFrame(draw);
  };
  if(reduce){arc.current?.setAttribute("stroke-dashoffset",String(1-(deadline&&total>0?Math.max(0,Math.min(1,Math.ceil((deadline-Date.now())/1000)/total)):0)));return;}
  draw();
  return ()=>cancelAnimationFrame(frame);
 },[deadline,total,reduce,seconds]);
 const remaining=deadline!==null?Math.max(0,Math.ceil((deadline-Date.now())/1000)):0;
 return <div className="pg-scene-clock" data-low={remaining>0&&remaining<=3} aria-label={"Осталось времени: "+remaining+" сек."}>
  <svg aria-hidden="true" viewBox="0 0 136 136">
   <circle cx="68" cy="68" r="56" fill="none" stroke="#ffe0ba25" strokeWidth="8"/>
   <circle ref={arc} className="pg-scene-arc" cx="68" cy="68" r="56" fill="none" strokeWidth="8" strokeLinecap="round" strokeDasharray="1" pathLength="1" strokeDashoffset="1" transform="rotate(-90 68 68)"/>
  </svg><div><strong>{remaining}</strong><span>{remaining?"СЕКУНД":"ВРЕМЯ ВЫШЛО"}</span></div>
 </div>;
}
export function AnonymousResult({yes,no,pass}:{yes:number;no:number;pass:number}){
 const total=yes+no+pass;
 return <div className="pg-anonymous-result" aria-label="Анонимные итоги">
  <div className="pg-anonymous-meter" aria-hidden="true">
   {[yes,no,pass].map((n,i)=>n>0&&<i key={i} data-answer={i} style={{flexGrow:n}}/>)}
  </div>
  <div className="pg-anonymous-legend">
   <span><i data-answer="0"/> Было <b>{yes}</b></span><span><i data-answer="1"/> Не было <b>{no}</b></span>{pass>0&&<span><i data-answer="2"/> Воздержались <b>{pass}</b></span>}
  </div><small><EyeOff size={15} aria-hidden="true"/> {total} голосов · без имён</small>
 </div>;
}
export function Dossier({statements,lie=-1}:{statements:string[];lie?:number}){
 return <div className="pg-dossier">{statements.map((s,i)=><div key={i} data-revealed={lie>=0} data-lie={lie===i}>
  <span>{lie<0?"0"+(i+1):lie===i?<X size={17} aria-hidden="true"/>:<Check size={17} aria-hidden="true"/>}</span><strong>{s}</strong>
  {lie>=0&&<small>{i===lie?"Ложь":"Правда"}</small>}
 </div>)}</div>;
}
export function SpySeal({name,seat}:{name:string;seat:number}){
 return <div className="pg-spy-seal"><EyeOff size={23} aria-hidden="true"/><SceneAvatar name={name} seat={seat}/><span><strong>{name}</strong><small>Только для тебя</small></span><MapPin size={20} aria-hidden="true"/></div>;
}
