import {useCommittedActionGuard} from "./committed-action-guard";
import {useGameSceneScroll} from "./useGameSceneScroll";
import SetupJump,{SetupStart} from "./SetupJump";
import {useRosterState,useEveningRoster} from "./EveningRosterContext";
import {quickDeck,recordQuickSeen,quickDeckStats} from "./quick-deck-history";
import {QuickDeckNotice,QuickTurnReview,useQuickFeedbackRevision} from "./QuickCardFeedback";
import TopicConstructor from "./LazyTopicConstructor";
import CaptionVisualGame from "./CaptionVisualGame";
import {recordTopicSeen} from "./topic-constructor-model";
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
import {markGameLaunched,defaultTusnyaMood,tusnyaGameArt} from "./catalog-preferences";
import {useEffect,useRef,useState} from "react";
import MoodCards,{type Mood} from "./MoodCards";
import {newPartyMeta,newPartyDeck,shuffled,maxVotes,normalizeAuctionWords,rankingDelta,type NewPartySection} from "./new-party-data";
import {rosterForGame,saveCompany,nextPlayerName,normalizeCompany} from "./sessionRoster";
import "./new-party.css";
type Phase="setup"|"bid"|"answer"|"judge"|"defense"|"handoff"|"secret"|"vote-handoff"|"vote"|"result"|"done";
type Entry={owner:number;text:string};
const instructions:Record<NewPartySection,string>={
 auction:"Повышайте обещанное число ответов или пасуйте. Последний участник за 30 секунд называет столько разных подходящих слов. Компания проверяет результат. Только игровые баллы.",
 court:"Игрок защищается от вымышленного абсурдного обвинения. Остальные тайно голосуют: оправдать или виновен. Оправдание даёт балл.",
 caption:"Каждый тайно пишет мемную подпись к ситуации. Затем голосуйте за чужую подпись без имён. Победители получают балл.",
 ranking:"Один игрок тайно ставит ситуации оценку от 1 до 10. Остальные угадывают. Точное совпадение даёт 2 балла, промах в 1 — один.",
 story:"Каждый дописывает одну фразу к общей истории. После раскрытия проголосуйте за лучший чужой поворот. Победители получают балл."
};
type NewPartyProps={game:NewPartySection;onBack:()=>void;nightMood?:Mood};
export default function NewPartyGames(props:NewPartyProps){return props.game==="caption"?<CaptionVisualGame onBack={props.onBack} nightMood={props.nightMood}/>:<TextPartyGames {...props}/>;}
function TextPartyGames({game,onBack,nightMood}:NewPartyProps){
 const locked=useEveningRoster();
 const meta=newPartyMeta[game], [names,setNames]=useRosterState(()=>rosterForGame(3,3)),[mood,setMood]=useState<Mood>(nightMood??defaultTusnyaMood()),[rounds,setRounds]=useState(3),[phase,setPhase]=useState<Phase>("setup"),[deck,setDeck]=useState<string[]>([]),[turn,setTurn]=useState(0),[seat,setSeat]=useState(0),[scores,setScores]=useState<number[]>([]),[entries,setEntries]=useState<Entry[]>([]),[ordered,setOrdered]=useState<Entry[]>([]),[votes,setVotes]=useState<number[]>([]),[input,setInput]=useState(""),[rating,setRating]=useState(5),[guesses,setGuesses]=useState<number[]>([]),[bid,setBid]=useState(0),[leader,setLeader]=useState(-1),[passed,setPassed]=useState<number[]>([]),[deadline,setDeadline]=useState(0),[left,setLeft]=useState(30),[note,setNote]=useState("");
 const [constructorMode,setConstructorMode]=useState(false),[topicIds,setTopicIds]=useState<string[]>([]);
 const takeRankingAction=useCommittedActionGuard(phase+":"+turn+":"+seat);
 const dialog=useRef<HTMLDialogElement>(null),skipDialog=useRef<HTMLDialogElement>(null), [roster,setRoster]=useState<string[]>([]),[skipped,setSkipped]=useState(false);
 useQuickFeedbackRevision();const prompts=newPartyDeck(game,mood),available=quickDeckStats(game,prompts).available;
 const rosterKeys=names.map(n=>n.normalize("NFC").trim().toLocaleLowerCase("ru"));const rosterError=rosterKeys.some(n=>!n)?"Заполни все имена.":new Set(rosterKeys).size!==names.length?"Имена совпадают. Сделай их разными.":"";
 const feedbackAllowed=game==="auction"||game==="court";
 // A timed phase can expire while a confirmation is open. Do not retain a stale modal.
 useEffect(()=>{skipDialog.current?.close();},[phase,turn]);
 useEffect(()=>{const shown=game==="auction"?phase==="bid":game==="court"?phase==="handoff":phase==="secret";if(shown){if(topicIds[turn])recordTopicSeen(game,topicIds[turn]);if(deck[turn])recordQuickSeen(game,deck[turn]);}},[phase,game,turn,topicIds,deck]);
 const n=roster.length, host=n?turn%n:0, card=deck[turn]||"",valid=normalizeCompany(names);
 useEffect(()=>{if(!deadline)return;const tick=()=>setLeft(Math.max(0,Math.ceil((deadline-Date.now())/1000)));tick();const id=setInterval(tick,200);return()=>clearInterval(id)},[deadline]);
 useEffect(()=>{if(left!==0||!deadline)return;if(phase==="defense"){setDeadline(0);setSeat((host+1)%n);setPhase("vote-handoff");}if(phase==="answer"){setDeadline(0);setPhase("judge");}},[left,deadline,phase,host,n]);
 const begin=(players:string[],fresh:boolean,selected?:readonly TopicCard[])=>{if(constructorMode&&!selected){setPhase("setup");return;}if(fresh){const next=selected?selected.map(c=>c.prompt):quickDeck(game,prompts,s=>s).slice(0,rounds);if(!next.length){setPhase("setup");return;}markGameLaunched(game,selected?"constructor":mood);saveCompany(players);setRoster(players);setDeck(next);setTopicIds(selected?selected.map(c=>c.id):[]);setTurn(0);setScores(players.map(()=>0));}resetRound(0,players.length);};
 function resetRound(index:number,count:number){setSkipped(false);setEntries([]);setOrdered([]);setVotes([]);setGuesses([]);setRating(5);setInput("");setBid(0);setLeader(-1);setPassed([]);setNote("");setDeadline(0);setLeft(30);setSeat(index%count);setPhase(game==="auction"?"bid":"handoff");}
 const next=()=>{if(game==="ranking"&&(phase!=="result"||!takeRankingAction()))return;if(turn+1>=deck.length){setPhase("done");return}setTurn(t=>t+1);resetRound(turn+1,n)};
 const addPoints=(p:number,score:number)=>setScores(s=>s.map((v,i)=>i===p?v+score:v));
 const skip=()=>{if(game==="ranking"&&!takeRankingAction())return;skipDialog.current?.close();setSkipped(true);setDeadline(0);setNote("Раунд пропущен без штрафа.");setPhase("result");};
 const startTimer=()=>{setLeft(30);setDeadline(Date.now()+30000)};
 function bidAction(up:boolean){const b=up?bid+1:bid,l=up?seat:leader,p=up?passed:[...passed,seat];setBid(b);setLeader(l);setPassed(p);
  const remaining=Array.from({length:n},(_,i)=>i).filter(i=>!p.includes(i));
  if(!remaining.length&&l<0){skip();return}
  if((remaining.length===1&&l===remaining[0])||b>=12){setSeat(l);setPhase("answer");setInput("");startTimer();return}
  // Skip inactive seats. If the leader is next and other players remain, move beyond the leader.
  const nxt=Array.from({length:n},(_,i)=>(seat+i+1)%n).find(i=>!p.includes(i)&&i!==l);
  if(nxt===undefined){if(l>=0){setSeat(l);setPhase("answer");setInput("");startTimer();}else skip();return}setSeat(nxt);
 }
 const scoreAuction=(yes:boolean)=>{setDeadline(0);if(yes)addPoints(leader,bid);setNote(yes?roster[leader]+" получает "+bid+" балл(ов).":"Ставка не выполнена — без баллов.");setPhase("result")};
 function submitSecret(){
  if(game==="ranking"){
   if(phase!=="secret"||!Number.isInteger(Number(input))||Number(input)<1||Number(input)>10||!takeRankingAction())return;
   if(seat===host)setRating(Number(input)); else setGuesses(g=>[...g,Number(input)]);
  } else if(game==="caption"||game==="story"){const newEntries=[...entries,{owner:seat,text:input.trim()}];setEntries(newEntries);if(newEntries.length===n){setOrdered(shuffled(newEntries));setSeat(host);setPhase("vote-handoff");setInput("");return}}
  setInput("");
  if(game==="ranking"&&seat!==host&&guesses.length===n-2){const all=[...guesses,Number(input)],t=rating;setScores(s=>s.map((v,i)=>{if(i===host)return v;const g=all[(i-host+n)%n-1],d=rankingDelta(t,g);return v+(d===0?2:d===1?1:0)}));setGuesses(all);setNote("Тайная оценка: "+t+" из 10.");setPhase("result");return}
  setSeat((seat+1)%n);setPhase("handoff");
 }
 function vote(v:number){const all=[...votes,v];setVotes(all);const count=game==="court"?n-1:n;
  if(all.length<count){let next=(seat+1)%n;if(game==="court"&&next===host)next=(next+1)%n;setSeat(next);setPhase("vote-handoff");return}
  if(game==="court"){const ok=all.filter(x=>x===1).length,bad=all.filter(x=>x===0).length;if(ok>bad)addPoints(host,1);setNote(ok>bad?"Оправдан! +1 балл.":ok===bad?"Ничья.":"Виновен… но обвинение было вымышленным.");}
  else {const {winners}=maxVotes(all,ordered.length);setScores(s=>s.map((v,i)=>v+(winners.some(j=>ordered[j].owner===i)?1:0)));setNote(winners.length?"Победители: "+winners.map(j=>roster[ordered[j].owner]).join(", "):"Никто не голосовал — без баллов.");}
  setPhase("result");
 }
 const sceneRoot=useRef<HTMLDivElement>(null);useGameSceneScroll(sceneRoot,game==="story"?(phase==="setup"?"setup":phase+":"+turn+":"+seat):"");
 const button=(label:string,action:()=>void,disabled=false,secondary=false)=>{const control=<button type="button" className={secondary?"np-button np-secondary":"np-button"} disabled={disabled} onClick={action}>{label}</button>;return phase==="setup"&&label==="Играть"?<SetupStart>{control}</SetupStart>:control;};
 const people=<div className="np-score" aria-label="Счёт">{roster.map((p,i)=><div key={i}><span>{p}</span><b key={scores[i]??0} className={(scores[i]??0)>0?"np-motion-score":undefined}>{scores[i]??0}</b></div>)}</div>;
 const stage=(title:string,body:React.ReactNode,subtitle?:string)=><section className="np-card"><small>{game==="auction"?"АУКЦИОН":meta.name.toLocaleUpperCase("ru")}</small><h2 key={phase+":"+title} className="np-motion-heading">{title}</h2>{subtitle&&<p>{subtitle}</p>}{body}</section>;
 const passPhone=(voting=false)=>stage("Передай телефон",<>{button("Телефон у меня",()=>{if(game==="ranking"&&!takeRankingAction())return;setInput("");setPhase(voting?"vote":"secret")})}</>,roster[seat]+", теперь твой ход. Остальные отвернитесь.");
 let content:React.ReactNode;
 if(phase==="setup")content=<><section className="np-card"><h2>Как играть</h2><p>{instructions[game]}</p></section><section className="np-card"><h2>Компания</h2>{names.map((p,i)=><div className="np-name" key={i}><input aria-label={"Игрок "+(i+1)} aria-invalid={!rosterKeys[i]||rosterKeys.filter(x=>x===rosterKeys[i]).length>1} aria-describedby={rosterError?"np-roster-error":undefined} value={p} maxLength={24} readOnly={!!locked} onChange={e=>{if(!locked)setNames(a=>a.map((v,j)=>j===i?e.target.value:v));}}/><button type="button" className="np-button np-secondary" aria-label={"Удалить игрока "+(i+1)} disabled={!!locked||names.length<=3} onClick={()=>setNames(a=>a.filter((_,j)=>j!==i))}>−</button></div>)}{button("+ Игрок",()=>setNames(a=>[...a,nextPlayerName(a)]),!!locked||names.length>=10,true)}<p>От 3 до 10 разных имён</p>{rosterError&&<p id="np-roster-error" className="np-roster-error" role="status">{rosterError}</p>}</section>{!nightMood&&<button type="button" className="np-button np-secondary" aria-pressed={constructorMode} onClick={()=>setConstructorMode(v=>!v)}>{constructorMode?"Вернуться к обычной колоде":"Конструктор тем · пилот"}</button>}{!nightMood&&!constructorMode&&<MoodCards value={mood} onChange={setMood}/>} {constructorMode?<TopicConstructor game={game} disabled={!valid||valid.length<3} onStart={cards=>{if(valid&&valid.length>=3)begin(valid,true,cards)}}/>:<><section className="np-card"><h2>Раундов: {rounds}</h2><p className="np-deck-count">В этом настроении {available} уникальных карточек.</p><div className="np-grid">{[3,5,10].map(v=><button key={v} aria-pressed={rounds===v} onClick={()=>setRounds(v)}>{v}</button>)}</div></section>{feedbackAllowed&&<QuickDeckNotice game={game} prompts={prompts} requested={rounds}/>} {button("Играть",()=>{if(valid&&valid.length>=3)begin(valid,true)},!valid||valid.length<3||!available)}</>}</>;
 else if(phase==="bid")content=stage(card,<><p className="np-tally">{bid||"—"}</p><p>{leader<0?"Начни торги":roster[leader]+" обещает назвать "+bid}</p><p>Ход: <strong>{roster[seat]}</strong></p>{button("Назову "+(bid+1),()=>bidAction(true))}{button("Пас",()=>bidAction(false),false,true)}<p>Пасующие: {passed.map(i=>roster[i]).join(", ")||"никого"}</p></>,"Назовите разные подходящие варианты.");
 else if(phase==="answer")content=stage(card,<><p className="np-tally">{left} с</p><p>{roster[leader]}, назови {bid} разных вариантов. Введи их через запятую (можно диктовать).</p><textarea value={input} onChange={e=>setInput(e.target.value)} aria-label="Ответы через запятую"/><p>{normalizeAuctionWords(input).length} из {bid}</p>{button("Готово",()=>{setDeadline(0);setPhase("judge")})}</>);
 else if(phase==="judge")content=stage("Проверяем ставку",<><p>{card}</p><p>{normalizeAuctionWords(input).join(" · ")||"Нет ответов"}</p>{button("Все подходят, ставка выполнена",()=>scoreAuction(true),normalizeAuctionWords(input).length<bid)}{button("Не выполнена",()=>scoreAuction(false),false,true)}</>);
 else if(phase==="handoff")content=game==="court"?stage(card,<>{button("Начать защиту",()=>{setPhase("defense");startTimer()})}</>,"Подсудимый: "+roster[host]+". Выдуманный сюжет, не про реальные поступки."):passPhone();
 else if(phase==="defense")content=stage("Слово защиты",<><p className="np-tally">{left} с</p><p>{card}</p>{button("Защита окончена",()=>{setDeadline(0);setSeat((host+1)%n);setPhase("vote-handoff")})}</>,roster[host]+", придумай оправдание.");
 else if(phase==="secret")content=stage(card,<>{game==="ranking"?<><p>{seat===host?"Оцени по шкале от 1 до 10":"Угадай оценку игрока "+roster[host]}</p><div className="np-grid np-rating">{Array.from({length:10},(_,i)=><button key={i} aria-pressed={input===String(i+1)} onClick={()=>setInput(String(i+1))}>{i+1}</button>)}</div></>:<>{game==="story"&&entries.length>0&&<p>Предыдущая фраза: {entries.at(-1)?.text}</p>}<textarea maxLength={120} rows={3} value={input} aria-label={game==="caption"?"Твоя подпись":"Твой поворот"} placeholder={game==="caption"?"Короткая подпись":"Одна фраза продолжения"} onChange={e=>setInput(e.target.value)}/></>}{button("Скрыть и передать",submitSecret,!input.trim())}</>,roster[seat]+", никто не должен видеть твой ответ.");
 else if(phase==="vote-handoff")content=passPhone(true);
 else if(phase==="vote")content=stage("Тайный голос",game==="court"?<>{button("Оправдать",()=>vote(1))}{button("Виновен",()=>vote(0),false,true)}{button("Воздержаться",()=>vote(-1),false,true)}</>:<><p>Выбери чужую фразу:</p>{ordered.map((e,i)=><button key={i} className="np-vote" disabled={e.owner===seat} onClick={()=>vote(i)}>{e.text}{e.owner===seat?" · твоя":""}</button>)}{button("Воздержаться",()=>vote(-1),false,true)}</>,roster[seat]+", остальные отвернитесь.");
 else if(phase==="result")content=stage("Итоги",<><p>{note}</p>{game==="story"&&entries.length===n&&<div className="np-story"><b>{card}</b>{entries.map((e,i)=><p key={i}>{e.text} — {roster[e.owner]}</p>)}</div>}{game==="ranking"&&guesses.length===n-1&&<div className="np-score" aria-label="Ответы игроков">{guesses.map((g,i)=><div key={i}><span>{roster[(host+i+1)%n]}: {g} / 10</span><b>{rankingDelta(rating,g)===0?"+2":rankingDelta(rating,g)===1?"+1":"0"}</b></div>)}</div>}{game==="court"&&votes.length===n-1&&<p>Оправдать: {votes.filter(v=>v===1).length} · Виновен: {votes.filter(v=>v===0).length} · Воздержались: {votes.filter(v=>v===-1).length}</p>}{game==="caption"&&ordered.length>0&&<div>{ordered.map((e,i)=><p key={i}>{e.text} — {roster[e.owner]} ({votes.filter(v=>v===i).length})</p>)}</div>}{people}{button(turn+1>=deck.length?"Финал":"Следующий раунд",next)}{feedbackAllowed&&!skipped&&!topicIds.length&&<QuickTurnReview key={turn} game={game} prompts={[card]}/>}</>);
 else content=stage("Финальное табло",<>{people}{button("Реванш",()=>begin(roster,true))}{button("Настройки",()=>setPhase("setup"),false,true)}</>,"Победители: "+roster.filter((_,i)=>scores[i]===Math.max(...scores)).join(", "));
 return <div ref={sceneRoot} className="np-root" data-game={game}><header><button aria-label="Назад" onClick={()=>phase==="setup"||phase==="done"?onBack():dialog.current?.showModal()}>←</button><span>ТУСНЯ / {meta.name}</span>{phase!=="setup"&&phase!=="done"&&<span>{turn+1}/{deck.length}</span>}</header>{phase==="setup"&&<div className="np-intro"><div><h1>{meta.name}</h1><p>{meta.desc}</p></div><img src={tusnyaGameArt(game)} alt="" width={72} height={72}/></div>}{phase==="setup"&&!nightMood&&!constructorMode&&<SetupJump scope=".np-root"/>}{content}{phase!=="setup"&&phase!=="result"&&phase!=="done"&&button("Пропустить раунд",()=>skipDialog.current?.showModal(),false,true)}<dialog ref={skipDialog} className="np-skip-dialog" role="alertdialog" aria-label="Пропустить раунд?"><h2>Пропустить раунд?</h2><p>Это завершит весь раунд для компании без начисления баллов.{deadline?" Таймер продолжает идти.":""}</p>{button("Продолжить раунд",()=>skipDialog.current?.close())}{button("Да, пропустить",skip,false,true)}</dialog><dialog ref={dialog} className="np-dialog"><h2>Выйти из партии?</h2><p>Текущий результат не сохранится.</p>{button("Продолжить",()=>dialog.current?.close())}{button("В каталог",onBack,false,true)}</dialog></div>
}
