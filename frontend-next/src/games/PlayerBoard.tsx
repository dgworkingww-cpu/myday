import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, ChevronRight, Crown, Mic, Trophy } from "lucide-react";
import "./player-board.css";

type Player = {
 name: string;
 score: number;
 status?: "Ход" | "Отвечает" | "Верно";
 own?: boolean;
 host?: boolean;
 ready?: boolean;
 delta?: number;
};

const scoreText = (score:number) => score<0 ? "−"+Math.abs(score) : String(score);
const deltaText = (delta:number) => delta>0 ? "+"+delta : scoreText(delta);
function initials(name:string,seat:number){
 const words=name.trim().toLocaleUpperCase("ru").match(/[\p{L}\p{N}]+/gu)??[];
 const [first,second]=words;
 if(!first)return String(seat+1);
 if(!second)return Array.from(first).slice(0,2).join("");
 return (Array.from(first)[0]??"")+(Array.from(second)[0]??"");
}

function PlayerCard({player,seat,leader,result,context,showScore,observe,compact}:{player:Player;seat:number;leader:boolean;result:"winner"|"tie"|null;context:string;showScore:boolean;observe:boolean;compact:boolean}){
 const {name,score,status,own,host,ready}=player;
 const [last,setLast]=useState({score,context,delta:0,version:0});
 // Compare committed point totals rather than guessing penalties, bonuses or
 // modifiers. Repeated polls/countdown ticks never replay a score change.
 if(observe&&(last.context!==context||last.score!==score)){
  const delta=score-last.score;
  setLast({score,context,delta,version:last.version+1});
 }
 const delta=player.delta??(observe&&last.context===context?last.delta:0);
 const edge=result?"result":status==="Верно"?"right":status==="Отвечает"?"answer":status==="Ход"?"turn":undefined;
 return <li className="tusnya-player" data-seat={seat%6} data-edge={edge} data-own={own||undefined}>
  <span className="tusnya-player-avatar" aria-hidden="true">{initials(name,seat)}</span>
  <div className="tusnya-player-body">
   <div className="sv-player-name-line"><strong className="tusnya-player-name" title={compact?name:undefined}>{name}</strong>{own&&compact&&<span className="sv-player-own">Ты</span>}</div>
   <div className="tusnya-player-cues">
    {status&&<span className="tusnya-player-cue is-status">
     {status==="Верно"?<Check aria-hidden="true"/>:status==="Отвечает"?<Mic aria-hidden="true"/>:<ChevronRight aria-hidden="true"/>}{status}
    </span>}
    {result==="winner"?<span className="tusnya-player-cue is-rank"><Trophy aria-hidden="true"/>Победа</span>
      :result==="tie"?<span className="tusnya-player-cue is-rank"><Trophy aria-hidden="true"/>Ничья</span>
      :leader?<span className="tusnya-player-cue is-rank"><Crown aria-hidden="true"/>Лидер</span>:null}
    {own&&!compact&&<span className="tusnya-player-cue">Ты</span>}
    {host&&<span className="tusnya-player-cue">Ведущий</span>}
    {ready&&<span className="tusnya-player-cue"><Check aria-hidden="true"/>Готов</span>}
   </div>
  </div>
  {showScore&&<div className="tusnya-player-tally"><strong aria-label={"Очки: "+scoreText(score)}>{scoreText(score)}</strong>
   {compact&&!delta&&<span className="sv-score-space" aria-hidden="true"/>}{!!delta&&<span key={"d"+last.version+":"+context+":"+delta} className="tusnya-player-delta" data-up={delta>0}
     aria-label={delta>0?"Прибавлено очков: "+delta:"Снято очков: "+Math.abs(delta)}>
     {delta>0?<ArrowUpRight aria-hidden="true"/>:<ArrowDownRight aria-hidden="true"/>}{deltaText(delta)}
    </span>}
  </div>}
 </li>;
}

export default function PlayerBoard({players,context="",ended=false,lobby=false,observe=false,label="Табло игроков",compact=false}:{
 players:Player[];context?:string;ended?:boolean;lobby?:boolean;observe?:boolean;label?:string;compact?:boolean;
}){
 const highest=Math.max(...players.map(p=>p.score));
 const shared=players.filter(p=>p.score===highest).length;
 return <ul className="tusnya-players" role="list" aria-label={label} data-sv-compact={compact||undefined}>{players.map((player,seat)=>{
  const atTop=player.score===highest;
  return <PlayerCard key={seat+":"+player.name} player={player} seat={seat}
   leader={!lobby&&!ended&&atTop&&shared<players.length} result={ended&&players.length>1&&atTop?(shared>1?"tie":"winner"):null}
   context={context} showScore={!lobby} observe={observe} compact={compact}/>;
 })}</ul>;
}
