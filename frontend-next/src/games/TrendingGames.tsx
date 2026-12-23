import {useEffect,useRef,useState,type ReactNode} from "react";
import {ArrowLeft,ArrowRight,Check,Eye,EyeOff,Flame,RotateCcw,Timer,Users,X} from "lucide-react";
import {dealImposter,imposterGroups,imposterResult,normalizeTrendingPlayers,phoneGroups,trendingDeck,trendingMoodLabels,wrongGroups,nextWrongScore,type ImposterPair,type TrendingGame,type TrendingMood,type WrongCard} from "./trending-data";
import "./trending-games.css";

const meta:Record<TrendingGame,{title:string;sub:string;rules:string}>={
 imposter:{title:"Самозванец",sub:"У одного совсем другое слово. Не спалитесь!",rules:"Каждый тайно смотрит слово. Один получает похожее, но другое. По кругу скажите по одной ассоциации, не называя слова. Затем тайно голосуйте; если поймали единственного лидера голосования — компания победила."},
 phone:{title:"Испорченный телефон",sub:"Передай фразу по памяти и посмотри, что от неё осталось.",rules:"Каждый игрок смотрит предыдущую фразу, скрывает её и записывает по памяти. Никто не видит остальные записи. В конце сравниваем оригинал и всю цепочку."},
 wrong:{title:"Ответь неправильно",sub:"Самая простая ошибка — ответить правильно.",rules:"Игрок отвечает вслух на простые вопросы, но каждый ответ должен быть заведомо неверным, не бессмысленной отговоркой. Остальные судят: неправильный ответ — один балл, правильный или пас — ноль."}
};
function Btn({children,onClick,disabled=false,secondary=false}:{children:ReactNode;onClick:()=>void;disabled?:boolean;secondary?:boolean}){
 return <button type="button" className={secondary?"tg-secondary":"tg-primary"} disabled={disabled} onClick={onClick}>{children}</button>;
}
function Stage({label,title,detail,children}:{label?:string;title:string;detail?:string;children:ReactNode}){
 return <section className="tg-stage"><div>{label&&<div className="tg-kicker">{label}</div>}<h2>{title}</h2>{detail&&<p>{detail}</p>}</div>{children}</section>;
}
function Handoff({name,index,total,onNext,detail="Остальные, отвернитесь! Только этот игрок видит карточку."}:{name:string;index:number;total:number;onNext:()=>void;detail?:string}){
 return <Stage label={`ИГРОК ${index+1} ИЗ ${total}`} title={`Телефон к ${name}`} detail={detail}><div className="tg-private"><EyeOff size={42} aria-hidden="true"/></div><Btn onClick={onNext}><Eye size={18}/> Мне можно смотреть</Btn></Stage>;
}
function Players({names,setNames}:{names:string[];setNames:(s:string[])=>void}){
 const valid=normalizeTrendingPlayers(names);
 return <section className="tg-panel"><div className="tg-label"><Users size={17}/> Игроки <span>{names.length}/10</span></div>
  {names.map((n,i)=><div className="tg-name" key={i}><span>{String(i+1).padStart(2,"0")}</span><input aria-label={`Имя игрока ${i+1}`} maxLength={24} value={n} onChange={e=>setNames(names.map((x,j)=>j===i?e.target.value:x))}/>{names.length>3&&<button type="button" aria-label={`Удалить игрока ${i+1}`} onClick={()=>setNames(names.filter((_,j)=>j!==i))}><X size={18}/></button>}</div>)}
  {names.length<10&&<Btn secondary onClick={()=>{let i=names.length+1;while(names.includes(`Игрок ${i}`))i++;setNames([...names,`Игрок ${i}`])}}>＋ Добавить игрока</Btn>}
  {!valid&&<p className="tg-error">Укажи уникальные непустые имена.</p>}
 </section>;
}
function ScoreList({names,scores}:{names:string[];scores:number[]}){
 return <div className="tg-score-list">{names.map((name,i)=>({name,points:scores[i]??0})).sort((a,b)=>b.points-a.points).map((p,i)=><div key={p.name}><span>{i===0?"🏆":`${i+1}.`} {p.name}</span><strong>{p.points}</strong></div>)}</div>;
}
function useQueue<T>(bank:Record<Exclude<TrendingMood,"mix">,readonly T[]>,mood:TrendingMood){
 const queue=useRef<T[]>([]),last=useRef<T|undefined>(undefined),previousMood=useRef(mood);
 return ()=>{
  if(previousMood.current!==mood){queue.current=[];last.current=undefined;previousMood.current=mood;}
  if(!queue.current.length){queue.current=trendingDeck(bank,mood);if(queue.current.length>1&&queue.current[0]===last.current)[queue.current[0],queue.current[1]]=[queue.current[1],queue.current[0]];}
  return last.current=queue.current.shift()!;
 }
}
type GameProps={names:string[];mood:TrendingMood;start:()=>void;end:()=>void;returnSetup:()=>void};
function Imposter({names,mood,start,end,returnSetup}:GameProps){
 type Phase="handoff"|"secret"|"talk"|"vote-handoff"|"vote"|"result";
 const nextPair=useQueue<ImposterPair>(imposterGroups,mood);
 const [deal,setDeal]=useState(()=>dealImposter(nextPair(),names.length)),[seat,setSeat]=useState(0),[phase,setPhase]=useState<Phase>("handoff"),[votes,setVotes]=useState<number[]>([]);
 const [speakers,setSpeakers]=useState(0);
 function replay(){setDeal(dealImposter(nextPair(),names.length));setSeat(0);setVotes([]);setSpeakers(0);setPhase("handoff");start();}
 function record(v:number){const next=[...votes,v];setVotes(next);if(seat+1===names.length){setPhase("result");end();}else{setSeat(seat+1);setPhase("vote-handoff");}}
 const result=imposterResult(votes,deal.spy,names.length);
 if(phase==="handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>setPhase("secret")}/>;
 if(phase==="secret")return <Stage label="ТВОЁ СЕКРЕТНОЕ СЛОВО" title={deal.cards[seat]} detail="Не говори вслух. Запомни и передай телефон."><div className="tg-private"><Eye size={44}/></div><Btn onClick={()=>{if(seat+1===names.length){setSeat(0);setPhase("talk");}else{setSeat(seat+1);setPhase("handoff");}}}>Запомнил — скрыть <ArrowRight size={19}/></Btn></Stage>;
 if(phase==="talk")return <Stage label={`АССОЦИАЦИИ · ${speakers+1}/${names.length}`} title={`Говорит ${names[speakers]}`} detail="Назови одну подсказку к своему слову, не произнося его. Остальные слушают."><div className="tg-meter" role="progressbar" aria-label="Ассоциации" aria-valuenow={speakers+1} aria-valuemax={names.length}><i style={{width:`${(speakers+1)/names.length*100}%`}}/></div><Btn onClick={()=>{if(speakers+1===names.length){setSeat(0);setPhase("vote-handoff");}else setSpeakers(speakers+1);}}>{speakers+1===names.length?"К тайному голосованию":"Следующий игрок"} <ArrowRight size={19}/></Btn></Stage>;
 if(phase==="vote-handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>setPhase("vote")} detail="Тайное голосование. Никто, кроме тебя, не смотрит." />;
 if(phase==="vote")return <Stage label={`ГОЛОС ${seat+1}/${names.length}`} title="Кто самозванец?" detail="Выбери того, чья ассоциация не вписывается."><div className="tg-vote">{names.map((n,i)=>i!==seat&&<Btn key={i} secondary onClick={()=>record(i)}>{n}</Btn>)}</div><Btn secondary onClick={()=>record(-1)}>Пропустить голос</Btn></Stage>;
 return <Stage label="ИТОГ" title={result.caught?"Компания вычислила самозванца!":"Самозванец не спалился!"} detail={`Самозванец — ${names[deal.spy]}. ${result.leaders.length>1?"Ничья в голосовании.":""}`}><div className="tg-pair"><div><small>У большинства</small><strong>{deal.word}</strong></div><div><small>У самозванца</small><strong>{deal.other}</strong></div></div><ScoreList names={names} scores={result.scores}/><Btn onClick={replay}><RotateCcw size={19}/> Ещё раунд</Btn><Btn secondary onClick={returnSetup}>Изменить игроков</Btn></Stage>;
}
function Phone({names,mood,start,end,returnSetup}:GameProps){
 type Phase="handoff"|"read"|"write"|"result";
 const nextPhrase=useQueue(phoneGroups,mood);
 const [chain,setChain]=useState(()=>[nextPhrase()]),[seat,setSeat]=useState(0),[phase,setPhase]=useState<Phase>("handoff"),[text,setText]=useState("");
 const replay=()=>{setChain([nextPhrase()]);setSeat(0);setText("");setPhase("handoff");start();};
 const submit=()=>{const phrase=text.trim();if(!phrase)return;setChain(c=>[...c,phrase]);setText("");if(seat+1===names.length){setPhase("result");end();}else{setSeat(seat+1);setPhase("handoff");}};
 if(phase==="handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>setPhase("read")} detail="Никому не показывай фразу. Прочитай, а затем напиши её по памяти."/>;
 if(phase==="read")return <Stage label={`ЗАПОМНИ · ${seat+1}/${names.length}`} title={chain[seat]} detail="Можно смотреть сколько угодно, но после скрытия — только по памяти."><Btn onClick={()=>{setText("");setPhase("write");}}>Запомнил — скрыть <EyeOff size={20}/></Btn></Stage>;
 if(phase==="write")return <section className="tg-stage"><div><div className="tg-kicker">ПАМЯТЬ · {seat+1}/{names.length}</div><h2>Напиши, как запомнил</h2><p>Даже если помнишь только кусочек — так веселее!</p></div><form className="tg-form" onSubmit={e=>{e.preventDefault();submit();}}><label>Твоя версия<textarea aria-label="Твоя версия" autoComplete="off" autoCorrect="off" spellCheck={false} rows={4} maxLength={240} value={text} onChange={e=>setText(e.target.value)} placeholder="Ну там было что-то про…"/></label><button className="tg-primary" type="submit" disabled={!text.trim()}>Скрыть и передать <ArrowRight size={19}/></button></form></section>;
 return <Stage label="ВОТ ЭТО ПОВОРОТ" title="Что осталось от оригинала?" detail="Прочитайте всю цепочку вслух."><ol className="tg-chain">{chain.map((phrase,i)=><li key={i} data-first={!i}><small>{i===0?"ОРИГИНАЛ":names[i-1]}</small><p>{phrase}</p></li>)}</ol><Btn onClick={replay}><RotateCcw size={19}/> Ещё фраза</Btn><Btn secondary onClick={returnSetup}>Изменить игроков</Btn></Stage>;
}
function Wrong({names,mood,start,end,returnSetup}:GameProps){
 type Phase="rules"|"handoff"|"play"|"round-result"|"result";
 const draw=useQueue<WrongCard>(wrongGroups,mood);
 const [duration,setDuration]=useState(20),[rounds,setRounds]=useState(1),[turn,setTurn]=useState(0),[phase,setPhase]=useState<Phase>("rules");
 const [card,setCard]=useState<WrongCard|null>(null),[scores,setScores]=useState(()=>names.map(()=>0)),[turnScore,setTurnScore]=useState(0);
 const [deadline,setDeadline]=useState<number|null>(null),[left,setLeft]=useState(0);
 const seat=turn%names.length, total=rounds*names.length;
 const lastJudge=useRef(0);const roundRef=useRef(0);
 useEffect(()=>{if(deadline===null)return;const tick=()=>{const leftMs=deadline-Date.now();setLeft(Math.max(0,Math.ceil(leftMs/1000)));if(leftMs<=0){setDeadline(null);setPhase("round-result");}};tick();const id=window.setInterval(tick,100);document.addEventListener("visibilitychange",tick);return()=>{window.clearInterval(id);document.removeEventListener("visibilitychange",tick);};},[deadline]);
 const reset=()=>{setScores(names.map(()=>0));setTurn(0);setTurnScore(0);setDeadline(null);setCard(null);setPhase("rules");start();};
 const openTurn=()=>{setTurnScore(0);roundRef.current=0;lastJudge.current=0;setCard(draw());setLeft(duration);setDeadline(Date.now()+duration*1000);setPhase("play");};
 const judge=(wrong:boolean|undefined)=>{
  const t=Date.now();if(deadline===null||t>=deadline||t-lastJudge.current<300)return;lastJudge.current=t;
  if(wrong===true){roundRef.current++;setTurnScore(roundRef.current);setScores(s=>nextWrongScore(s,seat,true));}
  setCard(draw());
 };
 if(phase==="rules")return <Stage label="НАСТРОЙКА БЛИЦА" title="Сколько секунд на игрока?" detail="На каждый ход — целый поток коротких вопросов."><div className="tg-options">{[10,20,30].map(n=><button type="button" key={n} aria-pressed={duration===n} onClick={()=>setDuration(n)}>{n} с</button>)}</div><div className="tg-label">Кругов по компании</div><div className="tg-options">{[1,2,3].map(n=><button type="button" key={n} aria-pressed={rounds===n} onClick={()=>setRounds(n)}>{n}</button>)}</div><Btn onClick={()=>setPhase("handoff")}>Начать блиц <ArrowRight size={19}/></Btn></Stage>;
 if(phase==="handoff")return <Stage label={`ХОД ${turn+1}/${total}`} title={`Отвечает ${names[seat]}`} detail="Игрок отвечает вслух, остальные нажимают кнопки судьи. Отвечать правильно нельзя!"><Btn onClick={openTurn}>Старт <Timer size={20}/></Btn></Stage>;
 if(phase==="play"&&card)return <Stage label={`ХОД ${turn+1}/${total} · +${turnScore}`} title={card[0]} detail="Назови любой заведомо НЕверный ответ!"><div className="tg-timer" data-hot={left<=5} aria-label="Осталось времени"><Timer size={20}/>{left} с</div><div className="tg-judge"><details key={card[0]}><summary>Верный ответ для судьи</summary><p>{card[1]}</p></details><Btn onClick={()=>judge(true)}><Check size={19}/> Неправильно! +1</Btn><Btn secondary onClick={()=>judge(false)}><X size={19}/> Правильно — 0</Btn><Btn secondary onClick={()=>judge(undefined)}>Пропустить вопрос</Btn></div></Stage>;
 if(phase==="round-result")return <Stage label="ВРЕМЯ ВЫШЛО" title={`+${turnScore} за ход`} detail={names[seat]}><ScoreList names={names} scores={scores}/><Btn onClick={()=>{if(turn+1>=total){setPhase("result");end();}else{setTurn(n=>n+1);setPhase("handoff");}}}>{turn+1>=total?"Финальные результаты":"Передать ход"} <ArrowRight size={19}/></Btn></Stage>;
 return <Stage label="БЛИЦ ЗАКОНЧЕН" title="Кто мастер неправильных ответов?"><ScoreList names={names} scores={scores}/><Btn onClick={reset}><RotateCcw size={19}/> Реванш</Btn><Btn secondary onClick={returnSetup}>Изменить игроков</Btn></Stage>;
}
export default function TrendingGames({game,onBack,mood="party"}:{game:TrendingGame;onBack:()=>void;mood?:TrendingMood}){
 const [names,setNames]=useState(["Игрок 1","Игрок 2","Игрок 3","Игрок 4"]),[gameNames,setGameNames]=useState<string[]|null>(null),[running,setRunning]=useState(false),[exit,setExit]=useState(false);
 const title=meta[game];const fixedMood=trendingMoodLabels[mood]?mood:"party";const valid=normalizeTrendingPlayers(names);
 const backButton=useRef<HTMLButtonElement>(null),keepButton=useRef<HTMLButtonElement>(null);
 const start=()=>setRunning(true),end=()=>setRunning(false),returnSetup=()=>{setRunning(false);setGameNames(null);};
 const cancelExit=()=>{setExit(false);requestAnimationFrame(()=>backButton.current?.focus());};
 useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"});},[gameNames]);
 useEffect(()=>{if(!exit)return;keepButton.current?.focus();const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();cancelExit();}};window.addEventListener("keydown",esc);return ()=>window.removeEventListener("keydown",esc);},[exit]);
 const props=gameNames?{names:gameNames,mood:fixedMood,start,end,returnSetup}:null;
 return <section className="tg-root" aria-label={title.title}><div className="tg-content" inert={exit}><header className="tg-header"><button type="button" ref={backButton} onClick={()=>running?setExit(true):onBack()} aria-label="Все игры"><ArrowLeft size={22}/></button><span>ТУСНЯ / {title.title}</span><span className="tg-mood">{trendingMoodLabels[fixedMood]}</span></header>
  <div className="tg-intro"><div className="tg-kicker"><Flame size={15}/> 3–10 ИГРОКОВ · НА ОДНОМ ТЕЛЕФОНЕ</div><div className="tg-title"><h1>{title.title}</h1><img src={import.meta.env.BASE_URL+`tusnya/games/${game}.webp`} width={76} height={76} alt="" onError={e=>{e.currentTarget.style.display="none"}}/></div><p>{title.sub}</p></div>
  {!props?<><details className="tg-panel tg-rules"><summary>Как играть</summary><p>{title.rules}</p></details><Players names={names} setNames={setNames}/><Btn onClick={()=>{if(!valid)return;setGameNames(valid);start();}} disabled={!valid}>Играть <ArrowRight size={20}/></Btn></>:game==="imposter"?<Imposter key={game} {...props}/>:game==="phone"?<Phone key={game} {...props}/>:<Wrong key={game} {...props}/>}
 </div>{exit&&<div className="tg-shade"><div className="tg-dialog" role="dialog" aria-modal="true" aria-label="Закончить игру"><h2>Выйти из партии?</h2><p>Текущий результат не сохранится.</p><button type="button" ref={keepButton} className="tg-primary" onClick={cancelExit}>Продолжить игру</button><Btn secondary onClick={onBack}>Выйти из партии</Btn></div></div>}
 </section>;
}
