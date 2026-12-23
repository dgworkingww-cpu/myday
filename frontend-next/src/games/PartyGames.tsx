import {useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,Check,Eye,EyeOff,Flame,RotateCcw,SkipForward,Timer,Users} from "lucide-react";
import {charadePrompts,normalizePlayers,shuffleParty,spyDeal,voteLeaders,whoPrompts,type PartyGame} from "./party-data";
import "./party-games.css";

const meta={
 spy:{title:"Шпион",sub:"Кто не знает, где вы?",tag:"ДЕТЕКТИВ · 3–10 ИГРОКОВ",icon:"🕶️",rules:"Все, кроме шпиона, знают место встречи и свои роли. Задавайте друг другу вопросы. Шпион пытается не спалиться, а другие вычисляют его голосованием."},
 charades:{title:"Крокодил",sub:"Объясняй руками. Ни единого слова.",tag:"2 КОМАНДЫ · 4+ ИГРОКА",icon:"🐊",rules:"Один игрок показывает то, что на экране, без слов и звуков. За каждый правильный ответ команда получает балл. Можно пропускать сколько угодно."},
 who:{title:"Кто из нас?",sub:"Устройте дружеское голосование.",tag:"ГОЛОСОВАНИЕ · 3–10 ИГРОКОВ",icon:"👀",rules:"Прочитайте вопрос вслух. Каждый выбирает, кому из компании подходит описание. Голосуйте за любого, включая себя, или пропустите. Результат виден только после всех голосов."},
};
function Primary({children,onClick,disabled=false}:{children:React.ReactNode;onClick:()=>void;disabled?:boolean}){
 return <button className="pg-primary" onClick={onClick} disabled={disabled}>{children}</button>;
}
function useCountdown(deadline:number|null,onDone:()=>void){
 const [left,setLeft]=useState(0);const latest=useRef(onDone);latest.current=onDone;
 useEffect(()=>{
  if(deadline===null){setLeft(0);return;}
  let finished=false;let handle:number|undefined;
  const tick=()=>{const remain=Math.max(0,Math.ceil((deadline-Date.now())/1000));setLeft(remain);
   if(remain===0&&!finished){finished=true;if(handle!==undefined)window.clearInterval(handle);latest.current();}
  };
  tick();if(!finished)handle=window.setInterval(tick,200);
  return ()=>{if(handle!==undefined)window.clearInterval(handle);};
 },[deadline]);return left;
}
function TimerBadge({seconds}:{seconds:number}){return <div className={"pg-timer"+(seconds<=10?" pg-timer-hot":"")} aria-label="Осталось времени"><Timer size={19}/>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</div>}
function NameSetup({players,setPlayers}:{players:string[];setPlayers:(p:string[])=>void}){
 return <div className="pg-panel"><div className="pg-label"><Users size={17}/> ИГРОКИ <small>{players.length}/10</small></div>
 <div className="pg-names">{players.map((n,i)=><div className="pg-name" key={i}><span>{String(i+1).padStart(2,"0")}</span><input aria-label={"Имя игрока "+(i+1)} value={n} placeholder={"Игрок "+(i+1)} maxLength={24} onChange={e=>setPlayers(players.map((v,j)=>j===i?e.target.value:v))}/>{players.length>3&&<button aria-label={"Удалить "+(n||"игрока")} onClick={()=>setPlayers(players.filter((_,j)=>i!==j))}>×</button>}</div>)}</div>
 {players.length<10&&<button className="pg-ghost" onClick={()=>setPlayers([...players,"Игрок "+(players.length+1)])}>＋ Добавить игрока</button>}
 </div>
}
function Durations({values,current,onChange}:{values:number[];current:number;onChange:(n:number)=>void}){
 return <div className="pg-options">{values.map(n=><button type="button" className={n===current?"pg-selected":""} key={n} aria-pressed={n===current} onClick={()=>onChange(n)}>{n<60?`${n} сек`:`${n/60} мин`}</button>)}</div>;
}
function Spy(){
 type Phase="setup"|"handoff"|"role"|"discussion"|"vote-handoff"|"vote"|"result";
 const [phase,setPhase]=useState<Phase>("setup");
 const [players,setPlayers]=useState(["Игрок 1","Игрок 2","Игрок 3","Игрок 4"]);
 const [discussion,setDiscussion]=useState(180);
 const [deal,setDeal]=useState<ReturnType<typeof spyDeal>|null>(null);
 const [seat,setSeat]=useState(0),[votes,setVotes]=useState<number[]>([]);
 const [deadline,setDeadline]=useState<number|null>(null);
 const left=useCountdown(deadline,()=>{setDeadline(null);setSeat(0);setVotes([]);setPhase("vote-handoff")});
 const names=normalizePlayers(players);
 const start=()=>{if(!names)return;setPlayers(names);setDeal(spyDeal(names,deal?.place));setSeat(0);setVotes([]);setDeadline(null);setPhase("handoff")};
 const voteStart=()=>{setDeadline(null);setSeat(0);setVotes([]);setPhase("vote-handoff")};
 const voted=(index:number)=>{const updated=[...votes,index];setVotes(updated);if(seat===players.length-1)setPhase("result");else{setSeat(seat+1);setPhase("vote-handoff")}};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/><div className="pg-panel"><div className="pg-label">Время обсуждения</div><Durations values={[120,180,300,480]} current={discussion} onChange={setDiscussion}/></div>{!names&&<p className="pg-alert">Имена должны быть непустыми и разными.</p>}<Primary onClick={start} disabled={!names}>Раздать роли <ArrowRight size={20}/></Primary></>;
 if(!deal)return null;
 if(phase==="handoff"||phase==="vote-handoff")return <div className="pg-stage"><div className="pg-step">{seat+1} / {players.length}</div><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[seat]}</h2><p>{phase==="handoff"?"Остальные, отвернитесь! Сейчас только этот игрок увидит свою карточку.":"Этот голос увидишь только ты. Не подсказывайте друг другу!"}</p><Primary onClick={()=>setPhase(phase==="handoff"?"role":"vote")}><Eye size={20}/> {phase==="handoff"?"Показать мою роль":"Голосовать"}</Primary></div>;
 if(phase==="role")return <div className={"pg-stage pg-secret"+(seat===deal.spy?" pg-spy":"")}><div className="pg-step">ЛИЧНАЯ КАРТОЧКА · {players[seat]}</div><div className="pg-big-icon">{seat===deal.spy?"🕶️":"📍"}</div><h2>{seat===deal.spy?"Ты шпион":deal.place}</h2><p>{seat===deal.spy?"Место неизвестно. Внимательно слушай остальных и делай вид, что всё понимаешь.":`Твоя роль: ${deal.roles[seat]}. Не называй место напрямую.`}</p><Primary onClick={()=>{if(seat===players.length-1){setSeat(0);setDeadline(Date.now()+discussion*1000);setPhase("discussion")}else{setSeat(seat+1);setPhase("handoff")}}}><EyeOff size={20}/> Скрыть карточку {seat===players.length-1?"и начать":"и передать"}</Primary></div>;
 if(phase==="discussion")return <div className="pg-stage"><TimerBadge seconds={left}/><div className="pg-big-icon">🕵️</div><h2>Кто здесь шпион?</h2><p>Задавайте друг другу вопросы о месте. Например: «Тут бывает много людей?» — без прямых подсказок.</p><div className="pg-list">{players.map(n=><span key={n}>{n}</span>)}</div><Primary onClick={voteStart}>Переходим к голосованию <ArrowRight size={20}/></Primary></div>;
 if(phase==="vote")return <div className="pg-stage"><div className="pg-step">ГОЛОС · {players[seat]}</div><h2>Кого подозреваешь?</h2><div className="pg-votes">{players.map((n,i)=><button onClick={()=>voted(i)} key={n} disabled={i===seat}>{n}<span>{i===seat?"Это ты":"Выбрать"}</span></button>)}</div><button className="pg-ghost" onClick={()=>voted(-1)}>Воздержаться</button></div>;
 const summary=voteLeaders(votes,players.length);
 const caught=summary.winners.length===1&&summary.winners[0]===deal.spy;
 return <div className="pg-stage"><div className="pg-big-icon">{caught?"🎯":"🕶️"}</div><h2>{caught?"Шпион раскрыт!":"Шпион ушёл от погони!"}</h2><p>{summary.winners.length>1?"Голоса разделились поровну.":summary.winners.length===0?"Никто не проголосовал.":""} Место: <strong>{deal.place}</strong>. Шпион — <strong>{players[deal.spy]}</strong>.</p><div className="pg-results">{players.map((n,i)=><div key={n}><span>{n}{i===deal.spy?" 🕶️":""}</span><b>{summary.scores[i]}</b></div>)}</div><Primary onClick={start}><RotateCcw size={20}/> Новый раунд</Primary><button className="pg-ghost" onClick={()=>{setPhase("setup");setDeadline(null)}}>Изменить игроков</button></div>;
}
function Charades(){
 type Phase="setup"|"ready"|"play"|"summary"|"done";
 const [phase,setPhase]=useState<Phase>("setup"),[teams,setTeams]=useState(["Команда 1","Команда 2"]);
 const [duration,setDuration]=useState(60),[rounds,setRounds]=useState(3),[team,setTeam]=useState(0),[turn,setTurn]=useState(0);
 const [score,setScore]=useState([0,0]),[turnScore,setTurnScore]=useState(0);
 const [deck,setDeck]=useState(()=>shuffleParty(charadePrompts)),[pos,setPos]=useState(0);
 const [deadline,setDeadline]=useState<number|null>(null);
 const left=useCountdown(deadline,()=>{setDeadline(null);setPhase("summary")});
 const valid=teams.every(n=>n.trim())&&teams[0].trim().toLowerCase()!==teams[1].trim().toLowerCase();
 const reset=()=>{setScore([0,0]);setTurnScore(0);setDeck(shuffleParty(charadePrompts));setPos(0);setTeam(0);setTurn(0);setDeadline(null);setPhase("ready")};
 const advance=(right:boolean)=>{if(phase!=="play"||deadline===null||Date.now()>=deadline||pos>=deck.length)return;
  if(right){setScore(s=>s.map((n,i)=>i===team?n+1:n));setTurnScore(n=>n+1)}
  if(pos+1>=deck.length){setPos(pos+1);setDeadline(null);setPhase("summary")}else setPos(p=>p+1);
 };
 const continueGame=()=>{if(turn+1>=rounds*2||pos>=deck.length){setPhase("done");return}setTurn(t=>t+1);setTeam(t=>1-t);setPhase("ready");setTurnScore(0)};
 const scoreboard=<div className="pg-scoreboard">{teams.map((n,i)=><div className={i===team?"pg-current-team":""} key={i}><small>{n}</small><b>{score[i]}</b></div>)}</div>;
 if(phase==="setup")return <><div className="pg-panel"><div className="pg-label">Команды</div>{teams.map((n,i)=><div className="pg-name" key={i}><span>{i+1}</span><input aria-label={"Название команды "+(i+1)} maxLength={24} value={n} onChange={e=>setTeams(teams.map((x,j)=>i===j?e.target.value:x))}/></div>)}</div><div className="pg-panel"><div className="pg-label">На один ход</div><Durations values={[30,60,90]} current={duration} onChange={setDuration}/><div className="pg-label pg-space">Ходов на команду</div><div className="pg-options">{[2,3,5].map(n=><button key={n} className={rounds===n?"pg-selected":""} aria-pressed={rounds===n} onClick={()=>setRounds(n)}>{n}</button>)}</div></div><Primary onClick={reset} disabled={!valid}>Играть <ArrowRight size={20}/></Primary></>;
 if(phase==="ready")return <>{scoreboard}<div className="pg-stage"><div className="pg-step">ХОД {turn+1} / {rounds*2}</div><div className="pg-big-icon">🤫</div><h2>{teams[team]}</h2><p>Телефон только у того, кто будет показывать. Остальные смотрят на актёра, а не на экран.</p><Primary onClick={()=>{setTurnScore(0);setDeadline(Date.now()+duration*1000);setPhase("play")}}>Начать показ <Timer size={20}/></Primary></div></>;
 if(phase==="play")return <>{scoreboard}<div className="pg-stage pg-charade"><TimerBadge seconds={left}/><div className="pg-step">{teams[team]} · +{turnScore}</div><h2>{deck[pos]}</h2><p>Покажи жестами. Не произноси слова.</p><div className="pg-actions"><button onClick={()=>advance(false)} className="pg-secondary"><SkipForward size={20}/> Пропустить</button><Primary onClick={()=>advance(true)}><Check size={22}/> Угадали</Primary></div><button className="pg-ghost" onClick={()=>{setDeadline(null);setPhase("summary")}}>Закончить ход</button></div></>;
 if(phase==="summary")return <>{scoreboard}<div className="pg-stage"><div className="pg-big-icon">⏱️</div><h2>+{turnScore} за ход!</h2><p>{teams[team]} закончили показ.{pos>=deck.length?" Все карточки сыграны.":""}</p><Primary onClick={continueGame}>Продолжить <ArrowRight size={20}/></Primary></div></>;
 return <>{scoreboard}<div className="pg-stage"><div className="pg-big-icon">🏆</div><h2>{score[0]===score[1]?"Ничья!":teams[score[0]>score[1]?0:1]+" побеждает!"}</h2><p>Вот и выяснили, кто актёр века.</p><Primary onClick={reset}><RotateCcw size={20}/> Реванш</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить настройки</button></div></>;
}
function Who(){
 type Phase="setup"|"question"|"handoff"|"vote"|"result"|"done";
 const [phase,setPhase]=useState<Phase>("setup"),[players,setPlayers]=useState(["Игрок 1","Игрок 2","Игрок 3"]);
 const [deck,setDeck]=useState(()=>shuffleParty(whoPrompts)),[pos,setPos]=useState(0),[seat,setSeat]=useState(0);
 const [votes,setVotes]=useState<number[]>([]),[won,setWon]=useState<number[]>([]);
 const names=normalizePlayers(players);
 const start=()=>{if(!names)return;setPlayers(names);setDeck(shuffleParty(whoPrompts));setPos(0);setSeat(0);setVotes([]);setWon(names.map(()=>0));setPhase("question")};
 const next=()=>{if(pos+1>=deck.length){setPhase("done");return};setPos(p=>p+1);setSeat(0);setVotes([]);setPhase("question")};
 const vote=(choice:number)=>{const v=[...votes,choice];setVotes(v);if(seat+1>=players.length){
  const winners=voteLeaders(v,players.length).winners;setWon(old=>old.map((n,i)=>n+(winners.includes(i)?1:0)));setPhase("result");
 }else{setSeat(s=>s+1);setPhase("handoff")}};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/>{!names&&<p className="pg-alert">Имена должны быть непустыми и разными.</p>}<Primary onClick={start} disabled={!names}>Первый вопрос <ArrowRight size={20}/></Primary></>;
 if(phase==="done")return <div className="pg-stage"><div className="pg-big-icon">👑</div><h2>Финальное табло</h2><p>Сколько раз человек получил большинство голосов.</p><div className="pg-results">{players.map((n,i)=>({n,s:won[i]})).sort((a,b)=>b.s-a.s).map(x=><div key={x.n}><span>{x.n}</span><b>{x.s}</b></div>)}</div><Primary onClick={start}>Ещё партия</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить игроков</button></div>;
 if(phase==="question")return <div className="pg-stage"><div className="pg-step">ВОПРОС {pos+1} / {deck.length}</div><div className="pg-big-icon">👀</div><h2>{deck[pos]}</h2><p>Прочитайте вслух, не выкрикивайте ответ. Дальше каждый проголосует тайно.</p><Primary onClick={()=>{setSeat(0);setVotes([]);setPhase("handoff")}}>Голосование <ArrowRight size={20}/></Primary><button className="pg-ghost" onClick={next}>Пропустить вопрос</button><button className="pg-ghost" onClick={()=>setPhase("done")}>Посмотреть итоги</button></div>;
 if(phase==="handoff")return <div className="pg-stage"><div className="pg-step">ГОЛОС {seat+1} / {players.length}</div><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[seat]}</h2><p>Другие не подсматривают. Голос тайный.</p><Primary onClick={()=>setPhase("vote")}>Мне можно смотреть <Eye size={20}/></Primary></div>;
 if(phase==="vote")return <div className="pg-stage"><div className="pg-step">{players[seat]}, ТВОЙ ГОЛОС</div><h2>{deck[pos]}</h2><div className="pg-votes">{players.map((n,i)=><button key={n} onClick={()=>vote(i)}>{n}<span>{i===seat?"Это ты":"Выбрать"}</span></button>)}</div><button className="pg-ghost" onClick={()=>vote(-1)}>Воздержаться</button></div>;
 const result=voteLeaders(votes,players.length);
 return <div className="pg-stage"><div className="pg-big-icon">✨</div><h2>{result.winners.length?result.winners.map(i=>players[i]).join(" и "):"Без победителя"}</h2><p>{deck[pos]}</p><div className="pg-results">{players.map((n,i)=><div key={n}><span>{n}</span><b>{result.scores[i]}</b></div>)}</div><Primary onClick={next}>Следующий вопрос <ArrowRight size={20}/></Primary><button className="pg-ghost" onClick={()=>setPhase("done")}>Посмотреть итоги</button></div>;
}
export default function PartyGames({game,onBack}:{game:PartyGame;onBack:()=>void}){
 const m=meta[game];const [showRules,setShowRules]=useState(false);
 const [askExit,setAskExit]=useState(false);const body=game==="spy"?<Spy key="spy"/>:game==="charades"?<Charades key="charades"/>:<Who key="who"/>;
 return <section className="pg-root" aria-label={m.title}>
  <header className="pg-header"><button className="pg-round-icon" onClick={()=>setAskExit(true)} aria-label="Назад"><ArrowLeft size={22}/></button><span>ТУСНЯ / {m.title.toUpperCase()}</span><button className="pg-round-icon" onClick={()=>setShowRules(s=>!s)} aria-label="Правила" aria-expanded={showRules}>?</button></header>
  {askExit&&<div className="pg-dialog-shade"><div className="pg-dialog" role="dialog" aria-modal="true" aria-label="Закончить игру"><h2>Выйти из игры?</h2><p>Текущая партия не сохранится.</p><Primary onClick={onBack}>Выйти</Primary><button className="pg-ghost" onClick={()=>setAskExit(false)}>Продолжить игру</button></div></div>}
  <div className="pg-intro"><span className="pg-kicker"><Flame size={14}/>{m.tag}</span><div className="pg-headline"><h1>{m.title}</h1><span>{m.icon}</span></div><p>{m.sub}</p></div>
  {showRules&&<div className="pg-panel pg-rules"><strong>Как играть</strong><p>{m.rules}</p><button className="pg-ghost" onClick={()=>setShowRules(false)}>Понятно</button></div>}
  <div className="pg-body">{body}</div>
 </section>;
}
