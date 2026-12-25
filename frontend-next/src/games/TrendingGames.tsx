import {useCommittedActionGuard} from "./committed-action-guard";
import {useRosterState,useEveningRoster} from "./EveningRosterContext";
import {quickDeck,recordQuickSeen,quickDeckStats} from "./quick-deck-history";
import {QuickDeckNotice,QuickTurnReview,useQuickFeedbackRevision} from "./QuickCardFeedback";
import {quickPairKey} from "./quick-pair-key";
import {markGameLaunched,tusnyaGameArt} from "./catalog-preferences";
import {rosterForGame,saveCompany,nextPlayerName,normalizeCompany} from "./sessionRoster";
import {useEffect,useRef,useState,type ReactNode} from "react";
import {ArrowLeft,ArrowRight,Check,Eye,EyeOff,Flame,RotateCcw,Timer,Users,X} from "lucide-react";
import {dealImposter,imposterGroups,imposterResult,normalizeTrendingPlayers,phoneGroups,trendingDeck,trendingMoodLabels,wrongGroups,nextWrongScore,type ImposterPair,type TrendingGame,type TrendingMood,type WrongCard} from "./trending-data";
import "./trending-games.css";
import DrawTelephone from "./DrawTelephone";
import TopicConstructor from "./LazyTopicConstructor";
import {recordTopicSeen} from "./topic-constructor-model";
import type {TopicCard} from "./topics-v15/party-topic-engine";

const meta:Record<TrendingGame,{title:string;sub:string;rules:string}>={
 imposter:{title:"Самозванец",sub:"У одного совсем другое слово. Не спалитесь!",rules:"Каждый тайно смотрит слово. Один получает похожее, но другое. По кругу скажите по одной ассоциации, не называя слова. Затем тайно голосуйте; если поймали единственного лидера голосования — компания победила."},
 phone:{title:"Испорченный телефон",sub:"Передай фразу по памяти и посмотри, что от неё осталось.",rules:"Каждый игрок смотрит предыдущую фразу, скрывает её и записывает по памяти. Никто не видит остальные записи. В конце сравниваем оригинал и всю цепочку."},
 wrong:{title:"Ответь неправильно",sub:"Самая простая ошибка — ответить правильно.",rules:"Игрок отвечает вслух на простые вопросы, но каждый ответ должен быть заведомо неверным, не бессмысленной отговоркой. Остальные судят: неправильный ответ — один балл, правильный или пас — ноль."}
};
function Btn({children,onClick,disabled=false,secondary=false}:{children:ReactNode;onClick:()=>void;disabled?:boolean;secondary?:boolean}){
 return <button type="button" className={secondary?"tg-secondary":"tg-primary"} disabled={disabled} onClick={onClick}>{children}</button>;
}
function Stage({label,title,detail,children,scene="plain",sceneKey="",promptKey=""}:{label?:string;title:string;detail?:string;children:ReactNode;scene?:string;sceneKey?:string;promptKey?:string}){
 // Key changes remove the outgoing private scene immediately; only the new one animates.
 return <section key={scene+":"+sceneKey} className="tg-stage" data-scene={scene}><div className="tg-stage-copy">{label&&<div className="tg-kicker">{label}</div>}<h2 key={promptKey} className={promptKey?"tg-question-snap":undefined}>{title}</h2>{detail&&<p>{detail}</p>}</div>{children}</section>;
}
const playerColor=(n:number)=>["#ffbe81","#f28d9d","#7fd8c7","#a9b5ff","#efd486","#d4a9ea","#7dc7f8","#ffa990","#bedd8b","#f9b9d1"][n%10];
function PlayerToken({name,index,status,active=false}:{name:string;index:number;status?:string;active?:boolean}){return <div className="tg-player-token" data-active={active} style={{"--tg-player":playerColor(index)} as React.CSSProperties}><span aria-hidden="true">{Array.from(name.trim())[0]?.toLocaleUpperCase("ru")||String(index+1)}</span><div className="tg-person-copy"><strong>{name}</strong>{status&&<small>{status}</small>}</div></div>}
function SeatRail({names,seat,label}:{names:string[];seat:number;label:string}){
 return <div className="tg-seat-rail" aria-label={`${label}: ${seat+1}/${names.length}`}>{names.map((n,i)=><span key={i} style={{"--tg-player":playerColor(i)} as React.CSSProperties} data-state={i===seat?"now":i<seat?"done":"wait"} title={n} aria-hidden="true">{i<seat?<Check size={14}/>:Array.from(n)[0]?.toLocaleUpperCase("ru")}</span>)}</div>;
}
function SummaryHero({icon,title,detail}:{icon:string;title:string;detail:string}){return <div className="tg-summary-hero"><span aria-hidden="true">{icon}</span><div><strong>{title}</strong><small>{detail}</small></div></div>}
const countWord=(n:number,singular:string,few:string,many:string)=>n%100>=11&&n%100<=14?many:n%10===1?singular:n%10>=2&&n%10<=4?few:many;
function TimerTrack({left,duration}:{left:number;duration:number}){
 return <div className="tg-blitz-clock" data-hot={left<=5}><div className="tg-timer" data-hot={left<=5} aria-label={`Осталось ${left} секунд`}><Timer size={20}/>{left} с</div><div className="tg-clock-track" aria-hidden="true"><i style={{width:Math.max(0,Math.min(100,left/duration*100))+"%"}}/></div></div>;
}
function Handoff({name,index,total,onNext,detail="Остальные, отвернитесь! Только этот игрок видит карточку."}:{name:string;index:number;total:number;onNext:()=>void;detail?:string}){
 return <Stage scene="handoff" sceneKey={String(index)} label={`ИГРОК ${index+1} ИЗ ${total}`} title={`Телефон к ${name}`} detail={detail}><PlayerToken name={name} index={index} status="Твой ход" active/><div className="tg-private tg-card-back" aria-hidden="true"><div className="tg-card-glyph"><EyeOff size={36}/><small>СЕКРЕТНО</small></div></div><Btn onClick={onNext}><Eye size={18}/> Мне можно смотреть</Btn></Stage>;
}
function Players({names,setNames}:{names:string[];setNames:(s:string[])=>void}){
 const locked=useEveningRoster();
 const valid=(normalizeTrendingPlayers(names)?normalizeCompany(names):null);
 return <section className="tg-panel"><div className="tg-label"><Users size={17}/> Игроки <span>{names.length}/10</span></div>
  {names.map((n,i)=><div className="tg-name" key={i}><span className="tg-roster-avatar" style={{"--tg-player":playerColor(i)} as React.CSSProperties} aria-hidden="true">{Array.from(n.trim())[0]?.toLocaleUpperCase("ru")||String(i+1)}</span><input aria-label={`Имя игрока ${i+1}`} maxLength={24} value={n} readOnly={!!locked} onChange={e=>{if(!locked)setNames(names.map((x,j)=>j===i?e.target.value:x));}}/>{!locked&&names.length>3&&<button type="button" aria-label={`Удалить игрока ${i+1}`} onClick={()=>setNames(names.filter((_,j)=>j!==i))}><X size={18}/></button>}</div>)}
  {!locked&&names.length<10&&<Btn secondary onClick={()=>{setNames([...names,nextPlayerName(names)])}}>＋ Добавить игрока</Btn>}
  {!valid&&<p className="tg-error">Укажи уникальные непустые имена.</p>}
 </section>;
}
function ScoreList({names,scores,mode="points"}:{names:string[];scores:number[];mode?:"points"|"votes"}){
 const max=Math.max(0,...scores);return <div className="tg-score-list tg-rank-list" aria-label={mode==="votes"?"Подозрения: голоса":"Табло очков"}>{names.map((name,i)=>({name,points:scores[i]??0,index:i})).sort((a,b)=>b.points-a.points).map((p,_i,list)=><div key={p.name} data-leading={mode==="points"&&max>0&&p.points===max}><span className="tg-rank">{list.findIndex(x=>x.points===p.points)+1}</span><PlayerToken name={p.name} index={p.index} status={mode==="points"&&max>0&&p.points===max?"Лидер":undefined}/><strong className="tg-score-amount">{p.points}<small>{mode==="votes"?countWord(p.points,"голос","голоса","голосов"):countWord(p.points,"балл","балла","баллов")}</small></strong></div>)}</div>;
}
function useQueue<T>(game:TrendingGame,bank:Record<Exclude<TrendingMood,"mix"|"holiday">,readonly T[]>,mood:TrendingMood,key:(item:T)=>string){
 const queue=useRef<T[]>([]),last=useRef<T|undefined>(undefined),previousMood=useRef(mood);
 return ()=>{
  if(previousMood.current!==mood){queue.current=[];last.current=undefined;previousMood.current=mood;}
  if(!queue.current.length){queue.current=quickDeck(game,trendingDeck(bank,mood),key);if(queue.current.length>1&&last.current!==undefined&&key(queue.current[0])===key(last.current))[queue.current[0],queue.current[1]]=[queue.current[1],queue.current[0]];}
  return last.current=queue.current.shift()!;
 }
}
type GameProps={names:string[];mood:TrendingMood;start:()=>void;end:()=>void;returnSetup:()=>void;topics?:readonly TopicCard[]};
function Imposter({names,mood,start,end,returnSetup,topics}:GameProps){
 type Phase="handoff"|"secret"|"talk"|"vote-handoff"|"vote"|"result";
 const nextPair=useQueue<ImposterPair>("imposter",imposterGroups,mood,quickPairKey);
 const [deal,setDeal]=useState(()=>dealImposter(topics?.[0]?.pair??nextPair(),names.length)),[seat,setSeat]=useState(0),[phase,setPhase]=useState<Phase>("handoff"),[votes,setVotes]=useState<number[]>([]);
 const [speakers,setSpeakers]=useState(0);
 useEffect(()=>{if(phase==="secret"&&topics?.[0])recordTopicSeen("imposter",topics[0].id);if(phase==="talk")recordQuickSeen("imposter",quickPairKey([deal.word,deal.other]));},[phase,topics,deal]);
 function replay(){if(topics){returnSetup();return;}setDeal(dealImposter(nextPair(),names.length));setSeat(0);setVotes([]);setSpeakers(0);setPhase("handoff");start();}
 function record(v:number){const next=[...votes,v];setVotes(next);if(seat+1===names.length){setPhase("result");end();}else{setSeat(seat+1);setPhase("vote-handoff");}}
 const result=imposterResult(votes,deal.spy,names.length);
 if(phase==="handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>setPhase("secret")}/>;
 if(phase==="secret")return <Stage scene="secret" sceneKey={String(seat)} label="ТВОЁ СЕКРЕТНОЕ СЛОВО" title={deal.cards[seat]} detail="Не говори вслух. Запомни и передай телефон."><div className="tg-secret-mark" aria-hidden="true"><Eye size={24}/><span>ТОЛЬКО ТЕБЕ</span></div><Btn onClick={()=>{if(seat+1===names.length){setSeat(0);setPhase("talk");}else{setSeat(seat+1);setPhase("handoff");}}}>Запомнил — скрыть <ArrowRight size={19}/></Btn></Stage>;
 if(phase==="talk")return <Stage scene="talk" sceneKey={String(speakers)} label={`АССОЦИАЦИИ · ${speakers+1}/${names.length}`} title={`Говорит ${names[speakers]}`} detail="Назови одну подсказку к своему слову, не произнося его. Остальные слушают."><SeatRail names={names} seat={speakers} label="Ассоциации"/><PlayerToken name={names[speakers]} index={speakers} status="Делится ассоциацией" active/><div className="tg-meter" role="progressbar" aria-label="Ассоциации" aria-valuenow={speakers+1} aria-valuemax={names.length}><i style={{width:`${(speakers+1)/names.length*100}%`}}/></div><Btn onClick={()=>{if(speakers+1===names.length){setSeat(0);setPhase("vote-handoff");}else setSpeakers(speakers+1);}}>{speakers+1===names.length?"К тайному голосованию":"Следующий игрок"} <ArrowRight size={19}/></Btn></Stage>;
 if(phase==="vote-handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>setPhase("vote")} detail="Тайное голосование. Никто, кроме тебя, не смотрит." />;
 if(phase==="vote")return <Stage scene="vote" sceneKey={String(seat)} label={`ГОЛОС ${seat+1}/${names.length}`} title="Кто самозванец?" detail="Выбери того, чья ассоциация не вписывается."><SeatRail names={names} seat={seat} label="Голосование"/><div className="tg-vote">{names.map((n,i)=>i!==seat&&<button type="button" className="tg-secondary tg-vote-person" key={i} onClick={()=>record(i)}><PlayerToken name={n} index={i}/><ArrowRight size={18}/></button>)}</div><Btn secondary onClick={()=>record(-1)}>Пропустить голос</Btn></Stage>;
 return <Stage scene={result.caught?"imposter-caught":"imposter-escape"} label="ИТОГ" title={result.caught?"Компания вычислила самозванца!":"Самозванец не спалился!"} detail={`Самозванец — ${names[deal.spy]}. ${result.leaders.length>1?"Ничья в голосовании.":""}`}><SummaryHero icon={result.caught?"✓":"◈"} title={result.caught?"Дело раскрыто":"Ушёл незамеченным"} detail={result.leaders.length>1?"Голоса разделились":"Результат тайного голосования"}/><div className="tg-caught-token"><PlayerToken name={names[deal.spy]} index={deal.spy}/><span>САМОЗВАНЕЦ</span></div><div className="tg-pair"><div><small>У большинства</small><strong>{deal.word}</strong></div><div><small>У самозванца</small><strong>{deal.other}</strong></div></div><div className="tg-label">Голоса подозрения</div><ScoreList names={names} scores={result.scores} mode="votes"/><Btn onClick={replay}><RotateCcw size={19}/> Ещё раунд</Btn><Btn secondary onClick={returnSetup}>Изменить игроков</Btn></Stage>;
}
function Phone({names,mood,start,end,returnSetup,topics}:GameProps){
 const [mode,setMode]=useState<"choose"|"text"|"draw">(topics?"text":"choose");
 type Phase="handoff"|"read"|"write"|"result";
 const nextPhrase=useQueue("phone",phoneGroups,mood,x=>x);
 const [chain,setChain]=useState(()=>[topics?.[0]?.prompt??nextPhrase()]),[seat,setSeat]=useState(0),[phase,setPhase]=useState<Phase>("handoff"),[text,setText]=useState("");
 const takePhoneTransition=useCommittedActionGuard(mode+":"+phase+":"+seat);
 useEffect(()=>{if(mode==="text"&&phase==="read"&&seat===0){if(topics?.[0])recordTopicSeen("phone",topics[0].id);if(chain[0])recordQuickSeen("phone",chain[0]);}},[mode,phase,seat,topics,chain]);
 if(mode==="choose")return <Stage label="ФОРМАТ ЦЕПОЧКИ" title="Как будем передавать?" detail="Классика — фразы по памяти. Рисованная — каждый следующий видит только предыдущий шаг."><Btn onClick={()=>setMode("text")}>По памяти</Btn><Btn secondary onClick={()=>setMode("draw")}>Рисунок и догадка</Btn></Stage>;
 if(mode==="draw")return <DrawTelephone names={names} nextPhrase={nextPhrase} onReplay={start} onFinish={end} onReturn={()=>{setMode("choose");start();}}/>;
 const replay=()=>{if(!takePhoneTransition())return;if(topics){returnSetup();return;}setChain([nextPhrase()]);setSeat(0);setText("");setPhase("handoff");start();};
 const submit=()=>{const phrase=text.trim();if(phase!=="write"||!phrase||!takePhoneTransition())return;setChain(c=>[...c,phrase]);setText("");if(seat+1===names.length){setPhase("result");end();}else{setSeat(seat+1);setPhase("handoff");}};
 if(phase==="handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>{if(takePhoneTransition())setPhase("read");}} detail="Никому не показывай фразу. Прочитай, а затем напиши её по памяти."/>;
 if(phase==="read")return <Stage scene="secret" sceneKey={String(seat)} label={`ЗАПОМНИ · ${seat+1}/${names.length}`} title={chain[seat]} detail="Можно смотреть сколько угодно, но после скрытия — только по памяти."><Btn onClick={()=>{if(!takePhoneTransition())return;setText("");setPhase("write");}}>Запомнил — скрыть <EyeOff size={20}/></Btn></Stage>;
 if(phase==="write")return <section key={"write:"+seat} className="tg-stage" data-scene="write"><div><SeatRail names={names} seat={seat} label="Цепочка"/><div className="tg-kicker">ПАМЯТЬ · {seat+1}/{names.length}</div><h2>Напиши, как запомнил</h2><p>Даже если помнишь только кусочек — так веселее!</p></div><PlayerToken name={names[seat]} index={seat} status="Пишет по памяти" active/><form className="tg-form" onSubmit={e=>{e.preventDefault();submit();}}><label>Твоя версия<textarea aria-label="Твоя версия" autoComplete="off" autoCorrect="off" spellCheck={false} rows={4} maxLength={240} value={text} onChange={e=>setText(e.target.value)} placeholder="Ну там было что-то про…"/></label><button className="tg-primary" type="submit" disabled={!text.trim()}>Скрыть и передать <ArrowRight size={19}/></button></form></section>;
 return <Stage scene="chain-reveal" label="ВОТ ЭТО ПОВОРОТ" title="Что осталось от оригинала?" detail="Прочитайте всю цепочку вслух."><div className="tg-chain-compare"><div><small>ОРИГИНАЛ</small><p>{chain[0]}</p></div><div><small>ФИНАЛ</small><p>{chain[chain.length-1]}</p></div></div><div className="tg-label">Путь фразы · {names.length} {countWord(names.length,"игрок","игрока","игроков")}</div><ol className="tg-chain">{chain.map((phrase,i)=><li key={i} data-first={!i} data-last={i===chain.length-1} style={{"--tg-delay":Math.min(350,i*38)+"ms"} as React.CSSProperties}><div className="tg-chain-head">{i===0?<small>ОРИГИНАЛ</small>:<PlayerToken name={names[i-1]} index={i-1}/>}<span>{i===0?"00":String(i).padStart(2,"0")}</span></div><p>{phrase}</p></li>)}</ol><Btn onClick={replay}><RotateCcw size={19}/> Ещё фраза</Btn>{!topics&&<Btn secondary onClick={()=>{setMode("choose");replay();}}>Сменить режим</Btn>}<Btn secondary onClick={returnSetup}>Изменить игроков</Btn></Stage>;
}
function Wrong({names,mood,start,end,returnSetup,topics}:GameProps){
 type Phase="rules"|"handoff"|"play"|"round-result"|"result";
 useQuickFeedbackRevision();const prompts=trendingDeck(wrongGroups,mood).map(c=>c[0]),available=quickDeckStats("wrong",prompts).available;
 const queue=useRef<WrongCard[]>([]),[review,setReview]=useState<string[]>([]),[shortDeck,setShortDeck]=useState(false);
 const [duration,setDuration]=useState(20),[rounds,setRounds]=useState(1),[turn,setTurn]=useState(0),[phase,setPhase]=useState<Phase>("rules");
 const [card,setCard]=useState<WrongCard|null>(null),[scores,setScores]=useState(()=>names.map(()=>0)),[turnScore,setTurnScore]=useState(0);
 const [deadline,setDeadline]=useState<number|null>(null),[left,setLeft]=useState(0),[feedback,setFeedback]=useState<{kind:"hit"|"miss"|"skip";number:number}|null>(null),[questionSerial,setQuestionSerial]=useState(0);
 const seat=turn%names.length, total=topics?names.length:rounds*names.length, perSeat=topics?topics.length/names.length:0;
 const [topicIndex,setTopicIndex]=useState(0);
 const asWrong=(c:TopicCard):WrongCard=>[c.prompt,c.answer!];
 useEffect(()=>{if(phase==="play"){if(topics?.[topicIndex])recordTopicSeen("wrong",topics[topicIndex].id);if(card){recordQuickSeen("wrong",card[0]);if(!topics)setReview(old=>old.includes(card[0])?old:[...old,card[0]]);}}},[phase,topics,topicIndex,card]);
 const lastJudge=useRef(0);const roundRef=useRef(0);
 const takeTransition=useCommittedActionGuard(phase+":"+turn);
 const finishRound=()=>{if(phase!=="play"||!takeTransition())return;setDeadline(null);setPhase("round-result");};
 useEffect(()=>{if(deadline===null)return;const tick=()=>{const leftMs=deadline-Date.now();setLeft(Math.max(0,Math.ceil(leftMs/1000)));if(leftMs<=0)finishRound();};tick();const id=window.setInterval(tick,100);document.addEventListener("visibilitychange",tick);return()=>{window.clearInterval(id);document.removeEventListener("visibilitychange",tick);};},[deadline]);
 const reset=()=>{if(topics){returnSetup();return;}setScores(names.map(()=>0));setTurn(0);setTurnScore(0);setDeadline(null);setCard(null);setReview([]);queue.current=[];setFeedback(null);setQuestionSerial(0);setPhase("rules");start();};
 const openTurn=()=>{if(phase!=="handoff"||!takeTransition())return;setReview([]);setShortDeck(false);setTurnScore(0);roundRef.current=0;lastJudge.current=0;setFeedback(null);setQuestionSerial(s=>s+1);if(topics){const i=seat*perSeat;setTopicIndex(i);setCard(asWrong(topics[i]));}else{const next=queue.current.shift();if(!next){returnSetup();return;}setCard(next);}setLeft(duration);setDeadline(Date.now()+duration*1000);setPhase("play");};
 const judge=(wrong:boolean|undefined)=>{
  const t=Date.now();if(deadline===null||t>=deadline||t-lastJudge.current<300)return;lastJudge.current=t;
  if(wrong===true){roundRef.current++;setTurnScore(roundRef.current);setScores(s=>nextWrongScore(s,seat,true));}
  setFeedback({kind:wrong===true?"hit":wrong===false?"miss":"skip",number:t});setQuestionSerial(s=>s+1);if(topics){const next=topicIndex+1;if(next>=(seat+1)*perSeat){finishRound();}else{setTopicIndex(next);setCard(asWrong(topics[next]));}}else if(queue.current.length<=total-turn-1){setShortDeck(true);finishRound();}else setCard(queue.current.shift()!);
 };
 if(phase==="rules")return <Stage label="НАСТРОЙКА БЛИЦА" title="Сколько секунд на игрока?" detail="На каждый ход — целый поток коротких вопросов."><div className="tg-options">{[10,20,30].map(n=><button type="button" key={n} aria-pressed={duration===n} onClick={()=>setDuration(n)}>{n} с</button>)}</div>{topics?<p>По {perSeat} выбранных карточек каждому, без повторов и подмешивания.</p>:<><div className="tg-label">Кругов по компании</div><div className="tg-options">{[1,2,3].map(n=><button type="button" key={n} aria-pressed={rounds===n} onClick={()=>setRounds(n)}>{n}</button>)}</div></>}<> {!topics&&<QuickDeckNotice game="wrong" prompts={prompts} minimum={total} requested={total}/>}<Btn disabled={!topics&&available<total} onClick={()=>{if(!topics){const prepared=quickDeck("wrong",trendingDeck(wrongGroups,mood),c=>c[0]);if(prepared.length<total||!takeTransition())return;queue.current=prepared;}else if(!takeTransition())return;setPhase("handoff");}}>Начать блиц <ArrowRight size={19}/></Btn></></Stage>;
 if(phase==="handoff")return <Stage scene="ready" sceneKey={String(turn)} label={`ХОД ${turn+1}/${total}`} title={`Отвечает ${names[seat]}`} detail="Игрок отвечает вслух, остальные нажимают кнопки судьи. Отвечать правильно нельзя!"><PlayerToken name={names[seat]} index={seat} status="На очереди" active/><Btn onClick={openTurn}>Старт <Timer size={20}/></Btn></Stage>;
 if(phase==="play"&&card)return <Stage scene="blitz" sceneKey={String(turn)} promptKey={String(questionSerial)} label={`ХОД ${turn+1}/${total}`} title={card[0]} detail="Назови любой заведомо НЕверный ответ!"><PlayerToken name={names[seat]} index={seat} status="Отвечает" active/><TimerTrack left={left} duration={duration}/><div className="tg-blitz-status"><strong>+{turnScore}</strong><div role="status" key={feedback?.number??"ready"} className="tg-judge-flash" data-feedback={feedback?.kind}>{feedback?.kind==="hit"?"Отлично, не так! +1":feedback?.kind==="miss"?"Верный… не засчитан":feedback?.kind==="skip"?"Пропуск":"Очки за ход"}</div></div><div className="tg-judge"><Btn onClick={()=>judge(true)}><Check size={20}/> Неправильно! +1</Btn><div className="tg-judge-pair"><Btn secondary onClick={()=>judge(false)}><X size={18}/> Правильно — 0</Btn><Btn secondary onClick={()=>judge(undefined)}>Пропустить вопрос</Btn></div><details key={card[0]}><summary>Верный ответ для судьи</summary><p>{card[1]}</p></details></div></Stage>;
 if(phase==="round-result")return <Stage scene="blitz-recap" sceneKey={String(turn)} label={topics||shortDeck?"ХОД ЗАВЕРШЁН":"ВРЕМЯ ВЫШЛО"} title={`+${turnScore} за ход`} detail={names[seat]}><SummaryHero icon="⚡" title={`+${turnScore} ${countWord(turnScore,"балл","балла","баллов")}`} detail="За этот ход"/><ScoreList names={names} scores={scores}/>{shortDeck&&<p>Оставшиеся карточки зарезервированы для следующих игроков.</p>}<Btn onClick={()=>{if(phase!=="round-result"||!takeTransition())return;if(turn+1>=total){setPhase("result");end();}else{setTurn(n=>n+1);setPhase("handoff");}}}>{turn+1>=total?"Финальные результаты":"Передать ход"} <ArrowRight size={19}/></Btn>{!topics&&<QuickTurnReview key={turn} game="wrong" prompts={review}/>}</Stage>;
 return <Stage scene="recap" label="БЛИЦ ЗАКОНЧЕН" title="Кто мастер неправильных ответов?"><SummaryHero icon="🏆" title="Финальное табло" detail="Баллы за заведомо неверные ответы"/><ScoreList names={names} scores={scores}/><Btn onClick={reset}><RotateCcw size={19}/> Реванш</Btn><Btn secondary onClick={returnSetup}>Изменить игроков</Btn></Stage>;
}
export default function TrendingGames({game,onBack,mood="holiday",allowConstructor=true}:{game:TrendingGame;onBack:()=>void;mood?:TrendingMood;allowConstructor?:boolean}){
 const [names,setNames]=useRosterState(()=>rosterForGame(3,4)),[gameNames,setGameNames]=useState<string[]|null>(null),[running,setRunning]=useState(false),[exit,setExit]=useState(false);
 const [constructorMode,setConstructorMode]=useState(false),[selected,setSelected]=useState<readonly TopicCard[]|undefined>();
 const custom=allowConstructor&&constructorMode;useQuickFeedbackRevision();
 const title=meta[game];const fixedMood=trendingMoodLabels[mood]?mood:"holiday";const valid=(normalizeTrendingPlayers(names)?normalizeCompany(names):null);
 const wrongPrompts=game==="wrong"?trendingDeck(wrongGroups,fixedMood).map(c=>c[0]):[],wrongAvailable=game==="wrong"?quickDeckStats("wrong",wrongPrompts).available:Infinity;
 const backButton=useRef<HTMLButtonElement>(null),keepButton=useRef<HTMLButtonElement>(null);
 const start=()=>{markGameLaunched(game,custom?"constructor":mood);setRunning(true)},end=()=>setRunning(false),returnSetup=()=>{setRunning(false);setGameNames(null);setSelected(undefined);};
 const cancelExit=()=>{setExit(false);requestAnimationFrame(()=>backButton.current?.focus());};
 useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"});},[gameNames]);
 useEffect(()=>{if(!exit)return;keepButton.current?.focus();const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();cancelExit();}};window.addEventListener("keydown",esc);return ()=>window.removeEventListener("keydown",esc);},[exit]);
 const props=gameNames?{names:gameNames,mood:fixedMood,start,end,returnSetup,topics:selected}:null;
 return <section className="tg-root" data-game={game} aria-label={title.title}><div className="tg-content" inert={exit}><header className="tg-header"><button type="button" ref={backButton} onClick={()=>running?setExit(true):onBack()} aria-label="Назад"><ArrowLeft size={22}/></button><span>ТУСНЯ / {title.title}</span><span className="tg-mood">{custom?"Свои темы":trendingMoodLabels[fixedMood]}</span></header>
  {!props&&<div className="tg-intro"><div className="tg-kicker"><Flame size={15}/> 3–10 ИГРОКОВ · НА ОДНОМ ТЕЛЕФОНЕ</div><div className="tg-title"><h1>{title.title}</h1><img src={tusnyaGameArt(game)} width={76} height={76} alt="" onError={e=>{e.currentTarget.style.display="none"}}/></div><p>{title.sub}</p></div>}
  {!props?<><details className="tg-panel tg-rules"><summary>Как играть</summary><p>{title.rules}</p></details><Players names={names} setNames={setNames}/>{allowConstructor&&<button type="button" className="tg-secondary" aria-pressed={custom} onClick={()=>setConstructorMode(v=>!v)}>{custom?"Вернуться к обычной колоде":"Конструктор тем · пилот"}</button>}{custom?<><p>{game==="phone"?"Одна цепочка с выбранной фразой, текстовый формат.":game==="imposter"?"Одна выбранная пара слов за раунд.":"Каждому игроку одинаковое количество вопросов."}</p><TopicConstructor key={game} game={game} rosterKey={JSON.stringify(names)} countOptions={game==="wrong"?Array.from({length:Math.floor(10/names.length)},(_,i)=>(i+1)*names.length):[1]} disabled={!valid} onStart={cards=>{if(!valid||!cards.length)return;saveCompany(valid);setSelected(cards);setGameNames(valid);start();}}/></>:<>{game==="wrong"&&<QuickDeckNotice game="wrong" prompts={wrongPrompts} minimum={names.length}/>}<Btn onClick={()=>{if(!valid||wrongAvailable<names.length)return;saveCompany(valid);setSelected(undefined);setGameNames(valid);start();}} disabled={!valid||wrongAvailable<names.length}>Играть <ArrowRight size={20}/></Btn></>}</>:game==="imposter"?<Imposter key={game} {...props}/>:game==="phone"?<Phone key={game} {...props}/>:<Wrong key={game} {...props}/>}
 </div>{exit&&<div className="tg-shade"><div className="tg-dialog" role="dialog" aria-modal="true" aria-label="Закончить игру"><h2>Выйти из партии?</h2><p>Текущий результат не сохранится.</p><button type="button" ref={keepButton} className="tg-primary" onClick={cancelExit}>Продолжить игру</button><Btn secondary onClick={onBack}>Выйти из партии</Btn></div></div>}
 </section>;
}
