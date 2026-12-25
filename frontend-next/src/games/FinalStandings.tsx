import {Crown} from "lucide-react";
import type {ReactNode} from "react";
import {finalStandings} from "./final-standings";
import "./final-standings.css";

/** Final-only presentation. Keep live scoring rows and existing actions untouched. */
export default function FinalStandings({names,scores,children}:{names:readonly string[];scores:readonly number[];children:ReactNode}){
 const {highest,subtitle,rows}=finalStandings(names,scores);
 return <>
  <div className="np-final-summary" data-scored={highest>0}>
   {highest>0&&<Crown size={22} aria-hidden="true"/>}
   <p role="status">{subtitle}</p>
  </div>
  <div className="np-final-actions" role="group" aria-label="После партии">{children}</div>
  <div className="np-score np-final-standings" role="list" aria-label="Итоговый счёт">
   {rows.map(row=><div role="listitem" key={row.seat} data-leading={row.leading}>
    <span className="np-final-avatar" data-seat={row.seat%6} aria-hidden="true">{Array.from(row.name.trim())[0]?.toLocaleUpperCase("ru")||"?"}</span>
    <span className="np-final-player"><strong>{row.name}</strong>{row.leading&&<small>Лидер</small>}</span>
    <b>{row.score}</b>
   </div>)}
  </div>
 </>;
}
