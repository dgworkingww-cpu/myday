import {useCommittedActionGuard} from "./committed-action-guard";
import {recordQuickSeen} from "./quick-deck-history";
import {useEffect,useRef,useState,type PointerEvent} from "react";
import {appendTelephone,constrainPoint,inputFor,type ChainItem,type Stroke} from "./telephone-chain";
import "./draw-telephone.css";

function Sketch({strokes,editable,onPointerDown,onPointerMove,onPointerUp}:{strokes:Stroke[];editable?:boolean;onPointerDown?:(e:PointerEvent<SVGSVGElement>)=>void;onPointerMove?:(e:PointerEvent<SVGSVGElement>)=>void;onPointerUp?:(e:PointerEvent<SVGSVGElement>)=>void}){
 return <svg className="dt-sketch" role={editable?"application":"img"} aria-label={editable?"Поле для рисунка":"Рисунок игрока"} viewBox="0 0 300 220" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} style={editable?{touchAction:"none"}:undefined}>
 {strokes.map((line,i)=>line.length===1?<circle key={i} cx={line[0].x} cy={line[0].y} r={2.5} fill="#572032"/>:<polyline key={i} points={line.map(p=>p.x+","+p.y).join(" ")} fill="none" stroke="#572032" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>)}</svg>
}
function Item({item}:{item:ChainItem}){return item.kind==="draw"?<Sketch strokes={item.strokes}/>:item.kind==="text"?<p className="dt-phrase">{item.text}</p>:<p className="dt-phrase">Шаг пропущен. Придумай что-нибудь своё!</p>}
type Props={names:string[];nextPhrase:()=>string;onReplay:()=>void;onFinish:()=>void;onReturn:()=>void};
export default function DrawTelephone({names,nextPhrase,onReplay,onFinish,onReturn}:Props){
 const [chain,setChain]=useState<ChainItem[]>(()=>[{kind:"text",text:nextPhrase()}]);
 const [seat,setSeat]=useState(0),[phase,setPhase]=useState<"settings"|"handoff"|"play"|"result">("settings"),[duration,setDuration]=useState(45),[deadline,setDeadline]=useState<number|null>(null),[left,setLeft]=useState(0),[strokes,setStrokes]=useState<Stroke[]>([]),[text,setText]=useState(""),[reveal,setReveal]=useState(1);
 const pointer=useRef<number|null>(null);const commitLock=useRef(false);
 const takeTransition=useCommittedActionGuard(phase+":"+seat+":"+reveal);
 const expected=inputFor(seat),previous=chain[chain.length-1];
 useEffect(()=>{if(phase==="play"&&seat===0&&chain[0]?.kind==="text")recordQuickSeen("phone",chain[0].text);},[phase,seat,chain]);
 function submit(pass=false){
  if(commitLock.current||phase!=="play")return;
  const item:ChainItem=pass?{kind:"pass",expected}:expected==="draw"?{kind:"draw",strokes}:{kind:"text",text};
  const next=appendTelephone(chain,item,names.length);if(next===chain||!takeTransition())return;
  commitLock.current=true;pointer.current=null;setChain(next);setDeadline(null);setText("");setStrokes([]);
  if(seat+1===names.length){setReveal(1);setPhase("result");onFinish();}else{setSeat(seat+1);setPhase("handoff");}
 }
 useEffect(()=>{if(deadline===null)return;const tick=()=>{setLeft(Math.max(0,Math.ceil((deadline-Date.now())/1000)))};tick();const id=window.setInterval(tick,150);return()=>window.clearInterval(id)},[deadline]);
 // Time expiry leaves the existing work intact for a conscious submit/skip;
 // editing stops, so no extra time and no silent loss.
 const expired=deadline!==null&&(left<=0||Date.now()>=deadline);
 // A timer callback can be delayed by a busy or backgrounded WebView. Event
 // handlers must enforce the wall-clock deadline, not only the last UI tick.
 const canEdit=()=>{if(deadline!==null&&Date.now()>=deadline){setLeft(0);return false;}return true;};
 function point(e:PointerEvent<SVGSVGElement>){const svg=e.currentTarget, matrix=svg.getScreenCTM();if(matrix){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const local=p.matrixTransform(matrix.inverse());return constrainPoint(local.x,local.y)}const rect=svg.getBoundingClientRect();return constrainPoint((e.clientX-rect.left)*300/rect.width,(e.clientY-rect.top)*220/rect.height)}
 function down(e:PointerEvent<SVGSVGElement>){if(!canEdit()||expired||pointer.current!==null||strokes.length>=120)return;pointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);const p=point(e);setStrokes(s=>[...s,[p]])}
 function move(e:PointerEvent<SVGSVGElement>){if(!canEdit()||expired||pointer.current!==e.pointerId)return;const p=point(e);setStrokes(s=>s.map((line,i)=>i===s.length-1&&line.length<600?[...line,p]:line))}
 function up(e:PointerEvent<SVGSVGElement>){if(pointer.current===e.pointerId)pointer.current=null}
 const replay=()=>{if(!takeTransition())return;setChain([{kind:"text",text:nextPhrase()}]);setSeat(0);setReveal(1);setPhase("settings");onReplay()};
 return <section className="tg-stage dt-root" aria-label="Рисованный телефон">
 {phase==="settings"?<><div className="tg-kicker">РИСОВАННАЯ ЦЕПОЧКА</div><h2>Фраза → рисунок → догадка</h2><p>Каждый видит только предыдущий шаг. В конце открываем всё по порядку.</p><div className="tg-options">{[30,45,60,0].map(d=><button type="button" key={d} aria-pressed={duration===d} onClick={()=>setDuration(d)}>{d?d+" с":"Без таймера"}</button>)}</div><button className="tg-primary" onClick={()=>{if(takeTransition())setPhase("handoff");}}>Начать цепочку</button></>:null}
 {phase==="handoff"?<><div className="tg-kicker">ИГРОК {seat+1}/{names.length}</div><h2>Телефон к {names[seat]}</h2><p>Остальные не смотрят. {expected==="draw"?"Тебе предстоит рисовать.":"Тебе предстоит описать рисунок."}</p><button className="tg-primary" onClick={()=>{if(!takeTransition())return;commitLock.current=false;setLeft(duration);setDeadline(duration?Date.now()+duration*1000:null);setPhase("play")}}>Мне можно смотреть</button></>:null}
 {phase==="play"?<><div className="tg-kicker">ШАГ {seat+1}/{names.length} · {expected==="draw"?"РИСУЙ":"ОПИШИ"}</div><h2>{expected==="draw"?"Нарисуй фразу":"Что здесь нарисовано?"}</h2><Item item={previous}/>{duration>0&&<p role="status">{expired?"Время вышло — передай или пропусти":left+" с"}</p>}
 {expected==="draw"?<><Sketch strokes={strokes} editable onPointerDown={down} onPointerMove={move} onPointerUp={up}/><div className="dt-tools"><button className="tg-secondary" disabled={!strokes.length||expired} onClick={()=>{if(canEdit())setStrokes(s=>s.slice(0,-1));}}>Отменить штрих</button><button className="tg-secondary" disabled={!strokes.length||expired} onClick={()=>{if(canEdit())setStrokes([]);}}>Очистить</button></div><p>Рисуй пальцем, мышью или стилусом. Если не удобно — можно пропустить.</p></>:<label>Твоя догадка<textarea className="dt-text" aria-label="Твоя догадка" rows={3} maxLength={240} value={text} readOnly={expired} onChange={e=>{if(canEdit())setText(e.target.value);}}/></label>}
 <button className="tg-primary" disabled={expected==="draw"?!strokes.length:!text.trim()} onClick={()=>submit()}>Скрыть и передать</button><button className="tg-secondary" onClick={()=>submit(true)}>Пропустить шаг</button></>:null}
 {phase==="result"?<><div className="tg-kicker">РАСКРЫТИЕ ЦЕПОЧКИ</div><h2>Вот что получилось!</h2><p>Открывайте по шагу. Никаких баллов за красоту рисунка.</p><ol className="dt-reveal">{chain.slice(0,reveal).map((item,i)=><li key={i}><strong>{i?names[i-1]:"Оригинал"}</strong><Item item={item}/></li>)}</ol>{reveal<chain.length?<button className="tg-primary" onClick={()=>{if(takeTransition())setReveal(r=>Math.min(chain.length,r+1));}}>Следующий шаг · {reveal}/{chain.length}</button>:<button className="tg-primary" onClick={replay}>Ещё цепочка</button>}<button className="tg-secondary" onClick={()=>{if(takeTransition())onReturn();}}>Сменить режим</button></>:null}
 </section>
}
