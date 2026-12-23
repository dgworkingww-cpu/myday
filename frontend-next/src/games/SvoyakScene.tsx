import { AudioLines, Camera, Film, Keyboard, ListChecks, Puzzle, TrendingDown, TrendingUp } from "lucide-react";
import "./svoyak-scene.css";

export function SceneFormat({kind}:{kind:"audio"|"video"|"photo"|"visual"|"typed"|"choice"}){
 const title=kind==="audio"?"На слух":kind==="video"?"Видео":kind==="photo"?"Фото":kind==="visual"?"Визуал":kind==="typed"?"Напиши ответ":"Выбери вариант";
 const Icon=kind==="audio"?AudioLines:kind==="video"?Film:kind==="photo"?Camera:kind==="visual"?Puzzle:kind==="typed"?Keyboard:ListChecks;
 return <span className="sv-scene-format"><Icon size={13} aria-hidden="true"/>{title}</span>;
}
export function RoundRecap({players}:{players:{name:string;roundPoints?:number}[]}){
 const rows=[...players].sort((a,b)=>(b.roundPoints??0)-(a.roundPoints??0));
 const max=Math.max(1,...rows.map(p=>Math.abs(p.roundPoints??0)));
 return <ul className="sv-scene-recap" aria-label="Очки за раунд">{rows.map((p,i)=>{
  const change=p.roundPoints??0;
  return <li key={i} data-negative={change<0}>
   <div><strong>{p.name}</strong><b>{change>0?<TrendingUp size={14} aria-hidden="true"/>:change<0?<TrendingDown size={14} aria-hidden="true"/>:null}{change>0?"+"+change:change<0?"−"+Math.abs(change):"0"}</b></div>
   <div className="sv-scene-recap-track" aria-hidden="true"><i style={{width:100*Math.abs(change)/max+"%"}}/></div>
  </li>;
 })}</ul>;
}
