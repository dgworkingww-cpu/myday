import { ArrowDownRight, ArrowUpRight, Flag, Zap } from "lucide-react";

const fmt=(n:number)=>n<0?"−"+Math.abs(n):String(n);
const delta=(n:number)=>n>0?"+"+fmt(n):fmt(n);

export type FinalScore={name:string;points:number;stake?:number;correct?:number;best?:number;own?:boolean};
export type FinalSnapshot={code:string;rev:number;scores:ReadonlyArray<number>};

export function parseStake(value:string,maximum:number):number|null{
 if(!/^\d+$/.test(value.trim()))return null;
 const n=Number(value);
 return Number.isSafeInteger(n)&&n>=0&&n<=maximum?n:null;
}

export function FinalStakes({points,value,onChange}:{points:number;value:string;onChange:(value:string)=>void}){
 const max=Math.max(points,0), chosen=parseStake(value,max);
 const choices=[{name:"Без риска",amount:0},...(max>=2?[{name:"Полбанка",amount:Math.floor(max/2)}]:[]),...(max>0?[{name:"Ва-банк",amount:max}]:[])];
 return <div className="sv-final-stakes">
  <div className="sv-stake-bank"><span><Zap size={17} aria-hidden="true"/> Твой банк</span><strong>{fmt(points)} <small>очков</small></strong></div>
  {max>0&&<div className="sv-stake-presets" role="group" aria-label="Быстрая ставка">{choices.map(({name,amount})=>
   <button key={name} type="button" aria-pressed={chosen===amount} onClick={()=>onChange(String(amount))}><span>{name}</span><strong>{fmt(amount)}</strong></button>
  )}</div>}
  <label className="game-stake">Твоя ставка<input type="number" step={1} min={0} max={max} inputMode="numeric"
   value={value} onChange={e=>onChange(e.target.value)} aria-invalid={chosen===null||undefined} aria-describedby="sv-stake-help"/></label>
  <div id="sv-stake-help">
   {chosen===null?<p className="game-note">Введи целое число от 0 до {max}.</p>:max===0?<p className="game-note">Сейчас доступна только ставка 0. На финальный вопрос всё равно можно ответить.</p>:
    <dl className="sv-stake-forecast">
     <div><dt><ArrowUpRight size={17} aria-hidden="true"/> Если верно</dt><dd>{fmt(points+chosen)}</dd></div>
     <div><dt><ArrowDownRight size={17} aria-hidden="true"/> Если неверно</dt><dd>{fmt(points-chosen)}</dd></div>
    </dl>}
  </div>
 </div>;
}

export function FinalStandings({players,baseline}:{players:FinalScore[];baseline?:ReadonlyArray<number>}){
 const ranks=players.map((player,seat)=>({player,seat})).sort((a,b)=>b.player.points-a.player.points);
 return <ol className="sv-final-standings" aria-label="Итоги матча">
  {ranks.map(({player:p,seat})=>{
   const rank=1+ranks.findIndex(row=>row.player.points===p.points);
   const change=baseline?.[seat]===undefined?undefined:p.points-baseline[seat];
   return <li key={seat} data-leader={rank===1} data-own={!!p.own}>
    <span className="sv-final-rank" aria-label={"Место "+rank}>{String(rank).padStart(2,"0")}</span>
    <div className="sv-final-person"><strong>{p.name}{p.own&&<small> · Ты</small>}</strong><span>{p.correct??0} верно · серия {p.best??0}</span></div>
    <div className="sv-final-score"><strong>{fmt(p.points)}</strong>
     {change!==undefined&&change!==0?<span data-swing={change>0?"up":"down"}><Flag size={12} aria-hidden="true"/><span className="sv-final-sr">Изменение в финале: </span>{delta(change)}</span>
      :typeof p.stake==="number"&&p.stake>0?<span>Ставка: {fmt(p.stake)}</span>:null}
    </div>
   </li>;
  })}
 </ol>;
}
