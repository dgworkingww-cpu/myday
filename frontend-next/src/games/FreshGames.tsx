import {useCommittedActionGuard} from "./committed-action-guard";
import SetupJump from "./SetupJump";
import {useRosterState,useEveningRoster} from "./EveningRosterContext";
import {markGameLaunched,defaultTusnyaMood,tusnyaGameArt} from "./catalog-preferences";
import {useEffect,useRef,useState,type ReactNode} from "react";
import {ArrowLeft,ArrowRight,Check,Eye,EyeOff,Flame,RotateCcw,Timer,Users,X} from "lucide-react";
import MoodCards,{type Mood} from "./MoodCards";
import {flagGroups,syncGroups,identityGroups,freshDeck,flagVotes,syncRound,identityScore,validFreshNames,type FreshGame,type SyncCard,type IdentityCard} from "./fresh-data";
import {trendingMoodLabels} from "./trending-data";
import CardFeedback from "./CardFeedback";
import TopicConstructor from "./LazyTopicConstructor";
import {TOPICS,type TopicCard} from "./topics-v15/party-topic-engine";
import {quickDeck,recordQuickSeen,quickDeckStats} from "./quick-deck-history";
import QuickCardFeedback,{QuickDeckNotice,useQuickFeedbackRevision} from "./QuickCardFeedback";
import {recordTopicSeen} from "./topic-constructor-model";
import "./trending-games.css";
import "./fresh-games.css";
import {rosterForGame,saveCompany,nextPlayerName,normalizeCompany} from "./sessionRoster";

const meta:Record<FreshGame,{title:string;sub:string;rules:string}>={
 flag:{title:"Красный флаг",sub:"Красный, зелёный или вообще без разницы?",rules:"Прочитайте ситуацию. Каждый тайно голосует. Потом увидите общие итоги — правильного ответа нет. Кто хочет, объясняет свою позицию. Любой вопрос можно пропустить."},
 sync:{title:"На одной волне",sub:"Сможете выбрать одно и то же без подсказок?",rules:"Каждый тайно выбирает ответ на один вопрос. После голосования все ответы открываются. За каждого с таким же ответом — один балл. Можно пропустить любой вопрос."},
 identity:{title:"Кто я?",sub:"Вся компания знает, кто ты. Кроме тебя.",rules:"Угадывающий смотрит в сторону, пока остальные читают карточку. Затем задаёт вопросы, на которые отвечают «да» или «нет». Успел назвать себя — балл. Пропуск без штрафа."},
};
const namesFromStorage=()=>rosterForGame(2,3);

function Btn({children,onClick,disabled=false,secondary=false}:{children:ReactNode;onClick:()=>void;disabled?:boolean;secondary?:boolean}){
 return <button type="button" className={secondary?"tg-secondary":"tg-primary"} disabled={disabled} onClick={onClick}>{children}</button>;
}
function Stage({label,title,detail,children,scene="plain",sceneKey=""}:{label?:string;title:string;detail?:string;children:ReactNode;scene?:string;sceneKey?:string}){
 // Only the incoming scene animates. Secret content is never retained during exit.
 return <section key={scene+":"+sceneKey} className="tg-stage fg-stage" data-scene={scene}><div className="tg-stage-copy">{label&&<div className="tg-kicker">{label}</div>}<h2>{title}</h2>{detail&&<p>{detail}</p>}</div>{children}</section>;
}
const pointsLabel=(n:number)=>{const a=Math.abs(n),last=a%10,teens=a%100>=11&&a%100<=14;return !teens&&last===1?"балл":!teens&&last>=2&&last<=4?"балла":"баллов";};
function TimerDial({left,duration}:{left:number;duration:number}){
 return <div className="fg-time-dial" data-hot={left<=5} aria-label={`Осталось ${left} секунд`}><svg aria-hidden="true" viewBox="0 0 96 96"><circle cx="48" cy="48" r="41" className="fg-time-track"/><circle cx="48" cy="48" r="41" pathLength="100" strokeDasharray={Math.max(0,Math.min(100,left/duration*100))+" 100"} className="fg-time-fill"/></svg><div><Timer size={17} aria-hidden="true"/><strong>{left}</strong><small>СЕК</small></div></div>;
}
const playerColor=(n:number)=>["#ffbe81","#f28d9d","#7fd8c7","#a9b5ff","#efd486","#d4a9ea","#7dc7f8","#ffa990","#bedd8b","#f9b9d1"][n%10];
function PlayerBadge({name,index,status,active=false}:{name:string;index:number;status?:string;active?:boolean}){
 return <div className="tg-player-token fg-player" data-active={active} style={{"--tg-player":playerColor(index)} as React.CSSProperties}><span aria-hidden="true">{Array.from(name.trim())[0]?.toLocaleUpperCase("ru")||String(index+1)}</span><div className="tg-person-copy"><strong>{name}</strong>{status&&<small>{status}</small>}</div></div>;
}
function SeatRail({names,seat}:{names:string[];seat:number}){
 return <div className="tg-seat-rail" aria-label={`Сейчас голосует ${names[seat]}. Готово ${seat} из ${names.length}`}>{names.map((name,i)=><span key={i} style={{"--tg-player":playerColor(i)} as React.CSSProperties} data-state={i===seat?"now":i<seat?"done":"wait"} title={name} aria-hidden="true">{i<seat?<Check size={14}/>:Array.from(name)[0]?.toLocaleUpperCase("ru")}</span>)}</div>;
}
function Totals({red,green,beige,skip=0}:{red:number;green:number;beige:number;skip?:number}){
 const total=red+green+beige;return <div className="fg-anon-summary">
  <div className="fg-anon-label"><EyeOff size={16}/> <span>Голоса без имён</span><strong>{total} {total%100>=11&&total%100<=14?"голосов":total%10===1?"голос":total%10>=2&&total%10<=4?"голоса":"голосов"}</strong></div>
  <div className="fg-split-meter" aria-label={`Красный ${red}, зелёный ${green}, нейтральный ${beige}`}>{[red,green,beige].map((n,i)=>n>0&&<span key={i} data-flag={i} style={{flex:n}}/>)}</div>
  <div className="fg-poll-totals">{[[red,"Красный"],[green,"Зелёный"],[beige,"Нейтрально"]].map(([n,label],i)=><span key={i} data-flag={i}><small>{label}</small><b>{n}</b></span>)}</div>
  {skip>0&&<small className="fg-skip-count">Пропущено: {skip}</small>}
 </div>;
}
function SummaryHero({icon,title,detail}:{icon:string;title:string;detail:string}){return <div className="tg-summary-hero"><span aria-hidden="true">{icon}</span><div><strong>{title}</strong><small>{detail}</small></div></div>}
function Handoff({name,index,total,onNext,detail="Остальные, отвернитесь! Только этот игрок видит карточку."}:{name:string;index:number;total:number;onNext:()=>void;detail?:string}){
 return <Stage scene="handoff" sceneKey={String(index)} label={`ИГРОК ${index+1} ИЗ ${total}`} title="Передай телефон" detail={detail}><PlayerBadge name={name} index={index} status="Твой ход" active/><div className="tg-private tg-card-back" aria-hidden="true"><div className="tg-card-glyph"><EyeOff size={36}/><small>СЕКРЕТНО</small></div></div><Btn onClick={onNext}><Eye size={18}/> Мне можно смотреть</Btn></Stage>;
}
function Players({names,setNames}:{names:string[];setNames:(s:string[])=>void}){
 const locked=useEveningRoster();
 return <section className="tg-panel"><div className="tg-label"><Users size={17}/> Игроки <span>{names.length}/10</span></div>
  {names.map((n,i)=><div className="tg-name" key={i}><span className="tg-roster-avatar" style={{"--tg-player":playerColor(i)} as React.CSSProperties} aria-hidden="true">{Array.from(n.trim())[0]?.toLocaleUpperCase("ru")||String(i+1)}</span><input aria-label={`Имя игрока ${i+1}`} maxLength={24} value={n} readOnly={!!locked} onChange={e=>{if(!locked)setNames(names.map((x,j)=>j===i?e.target.value:x));}}/>{!locked&&names.length>2&&<button type="button" aria-label={`Удалить игрока ${i+1}`} onClick={()=>setNames(names.filter((_,j)=>j!==i))}><X size={18}/></button>}</div>)}
  {!locked&&names.length<10&&<Btn secondary onClick={()=>{setNames([...names,nextPlayerName(names)])}}>＋ Добавить игрока</Btn>}
  {!(validFreshNames(names)?normalizeCompany(names):null)&&<p className="tg-error">Укажи уникальные непустые имена.</p>}
 </section>;
}
function ScoreList({names,scores}:{names:string[];scores:number[]}){
 const max=Math.max(0,...scores);return <div className="tg-score-list tg-rank-list" aria-label="Табло очков">{names.map((name,i)=>({name,points:scores[i]??0,index:i})).sort((a,b)=>b.points-a.points).map((p,_i,list)=><div key={p.name} data-leading={max>0&&p.points===max}><span className="tg-rank">{list.findIndex(x=>x.points===p.points)+1}</span><PlayerBadge name={p.name} index={p.index} status={max>0&&p.points===max?"Лидер":undefined}/><strong className="tg-score-amount">{p.points}<small>{pointsLabel(p.points)}</small></strong></div>)}</div>;
}
type SharedProps={names:string[];mood:Mood;rounds:number;duration:number;start:()=>void;stop:()=>void;returnSetup:()=>void;topics?:readonly TopicCard[]};
type PollProps=SharedProps&{kind:"flag"|"sync"};
type PollPhase="question"|"handoff"|"vote"|"result"|"recap";
function PollGame({kind,names,mood,rounds,start,stop,returnSetup,topics}:PollProps){
 const make=():SyncCard[]=>topics?topics.map(c=>({prompt:c.prompt,choices:kind==="flag"?["🚩 Красный","💚 Зелёный","⬜ Без разницы"]:c.choices as SyncCard["choices"]})):kind==="flag"?quickDeck("flag",freshDeck(flagGroups,mood),p=>p).map(prompt=>({prompt,choices:["🚩 Красный","💚 Зелёный","⬜ Без разницы"] as const})):quickDeck("sync",freshDeck(syncGroups,mood),c=>c.prompt);
 const [deck,setDeck]=useState<SyncCard[]>(make),[card,setCard]=useState(0),[seat,setSeat]=useState(0),[votes,setVotes]=useState<number[]>([]),[phase,setPhase]=useState<PollPhase>("question");
 const [scores,setScores]=useState(()=>names.map(()=>0)),[recap,setRecap]=useState({red:0,green:0,beige:0,skip:0,unanimous:0,total:0});
 const [stories,setStories]=useState<{prompt:string;text:string}[]>([]);
 const current=deck[card],size=Math.min(deck.length,rounds);
 const takeTransition=useCommittedActionGuard(phase+":"+card+":"+seat);
 useEffect(()=>{if(phase==="question"){if(topics?.[card])recordTopicSeen(kind,topics[card].id);if(current?.prompt)recordQuickSeen(kind,current.prompt);}},[phase,card,topics,kind,current]);
 const replay=()=>{if(phase!=="recap"||!takeTransition())return;if(topics){returnSetup();return;}const next=make();if(next.length<rounds){returnSetup();return;}setDeck(next);setCard(0);setSeat(0);setVotes([]);setScores(names.map(()=>0));setRecap({red:0,green:0,beige:0,skip:0,unanimous:0,total:0});setStories([]);setPhase("question");start();};
 const nextCard=()=>{if((phase!=="question"&&phase!=="result")||!takeTransition())return;if(card+1>=size){setPhase("recap");stop();}else{setCard(c=>c+1);setSeat(0);setVotes([]);setPhase("question");}};
 const finishVotes=(v:number[])=>{
  const result=flagVotes(v),sync=syncRound(v);
  if(kind==="flag"){setRecap(r=>({...r,red:r.red+result.red,green:r.green+result.green,beige:r.beige+result.beige,skip:r.skip+result.skip,total:r.total+1,unanimous:r.unanimous+Number(Math.max(result.red,result.green,result.beige)===names.length)}));setStories(s=>[...s,{prompt:current.prompt,text:`🚩 ${result.red} · 💚 ${result.green} · ⬜ ${result.beige}`}]);}
  else {setScores(s=>s.map((n,i)=>n+sync.points[i]));setRecap(r=>({...r,total:r.total+1,unanimous:r.unanimous+Number(sync.max===names.length)}));setStories(s=>[...s,{prompt:current.prompt,text:sync.total?current.choices.map((choice,i)=>`${choice}: ${sync.counts[i]}`).join(" · "):"Все пропустили"}]);}
  setPhase("result");
 };
 const vote=(index:number)=>{if(phase!=="vote"||!takeTransition())return;const v=[...votes,index];setVotes(v);if(seat+1===names.length)finishVotes(v);else{setSeat(s=>s+1);setPhase("handoff");}};
 if(!current&&phase!=="recap")return <Stage title="Карточки закончились" detail="Верни отмеченные карточки или выбери другое настроение."><Btn onClick={returnSetup}>Настройки</Btn></Stage>;
 if(phase==="question")return <Stage scene="question" sceneKey={String(card)} label={`ВОПРОС ${card+1}/${size}`} title={current.prompt} detail={kind==="flag"?"Сначала прочитайте вслух. Голосуем тайно.":"Не обсуждайте варианты, пока не открылись все ответы."}><Btn onClick={()=>{if(!takeTransition())return;setSeat(0);setVotes([]);setPhase("handoff");}}>Голосовать <EyeOff size={19}/></Btn><Btn secondary onClick={nextCard}>Пропустить вопрос</Btn>{!topics&&<QuickCardFeedback key={card} game={kind} prompt={current.prompt}/>}</Stage>;
 if(phase==="handoff")return <Handoff name={names[seat]} index={seat} total={names.length} onNext={()=>{if(takeTransition())setPhase("vote");}}/>;
 if(phase==="vote")return <Stage scene="vote" sceneKey={String(card)+":"+seat} label={`ГОЛОС ${seat+1}/${names.length}`} title={current.prompt}><SeatRail names={names} seat={seat}/><PlayerBadge name={names[seat]} index={seat} status="Твой тайный выбор" active/><div className="tg-vote">{current.choices.map((choice,i)=><button type="button" className="tg-secondary fg-choice" data-flag={kind==="flag"?i:undefined} key={i} onClick={()=>vote(i)}><span className="tg-choice-index">{String(i+1).padStart(2,"0")}</span><span>{choice}</span></button>)}</div><Btn secondary onClick={()=>vote(-1)}>Пропустить голос</Btn></Stage>;
 if(phase==="result"){
  const tally=flagVotes(votes),sync=syncRound(votes);
  const title=kind==="flag"?(tally.skip===names.length?"Все пропустили":Math.max(tally.red,tally.green,tally.beige)===names.length?"Единогласно!":"Мнения разделились!"):(sync.max===names.length?"Все на одной волне!":sync.max>1?`Совпало у ${sync.max} игроков!`:"Без совпадений, но это нормально.");
  return <Stage scene={kind==="flag"?"flag-reveal":"wave-reveal"} sceneKey={String(card)} label={`РАЗБОР · ${card+1}/${size}`} title={title} detail={current.prompt}>
   {kind==="sync"&&sync.max>1&&<div className="fg-wave-mark" aria-hidden="true"><span>〰</span><strong>{sync.max}</strong><span>〰</span></div>}
   {kind==="flag"?<Totals red={tally.red} green={tally.green} beige={tally.beige} skip={tally.skip}/>:<div className="fg-tally">{current.choices.map((choice,i)=>{const n=sync.counts[i];return <div className="fg-tally-row" key={i} style={{"--fg-delay":i*55+"ms"} as React.CSSProperties}><span>{choice}</span><strong>{n}</strong><div><i style={{width:`${(n/names.length)*100}%`}}/></div></div>})}</div>}
   {kind==="flag"&&<p>Имена не раскрываются. Обсуждать выбор можно по желанию.</p>}
   <Btn onClick={nextCard}>{card+1===size?"Итоги партии":"Следующий вопрос"} <ArrowRight size={19}/></Btn>
   {kind==="sync"&&<div className="fg-sync-board"><div className="tg-label">Совпадения · очки за вопрос</div>{names.map((name,i)=><div key={name} data-awarded={sync.points[i]>0} className="fg-sync-card"><PlayerBadge name={name} index={i}/><strong>{votes[i]<0?"Пропуск":current.choices[votes[i]]}</strong><span className="fg-points" data-awarded={sync.points[i]>0}>+{sync.points[i]}</span></div>)}</div>}
   {topics?.[card]?<CardFeedback key={topics[card].id} game={kind} cardId={topics[card].id}/>:<QuickCardFeedback key={card} game={kind} prompt={current.prompt}/>}
  </Stage>;
 }
 return <Stage scene="recap" label="ПАРТИЯ ЗАКОНЧЕНА" title={kind==="flag"?"Вот что думает компания":"Волна поймана!"} detail={`Сыграно вопросов: ${recap.total}. Единогласных ответов: ${recap.unanimous}.`}>
  <SummaryHero icon={kind==="flag"?"🚩":"≈"} title={kind==="flag"?"Общее настроение":"Совпадения компании"} detail={`${recap.unanimous} / ${recap.total} единогласных вопросов`}/>
  <Btn onClick={replay}><RotateCcw size={19}/> {topics?"Новая подборка":"Реванш"}</Btn><Btn secondary onClick={returnSetup}>Изменить игроков и режим</Btn>
  {kind==="flag"?<Totals red={recap.red} green={recap.green} beige={recap.beige} skip={recap.skip}/>:<ScoreList names={names} scores={scores}/>}
  {stories.length>0&&<details className="tg-panel tg-rules"><summary>Вспомнить ответы</summary>{stories.map((s,i)=><div key={i} className="fg-story"><b>{s.prompt}</b><p>{s.text}</p></div>)}</details>}
 </Stage>;
}
function Identity({names,mood,rounds,duration,start,stop,returnSetup,topics}:SharedProps){
 type Phase="handoff"|"secret"|"play"|"judge"|"result"|"recap";
 const [deck,setDeck]=useState<IdentityCard[]>(()=>topics?topics.map(c=>[c.prompt,TOPICS[c.topics[0]].label] as const):quickDeck("identity",freshDeck(identityGroups,mood),c=>c[0])),[turn,setTurn]=useState(0),[phase,setPhase]=useState<Phase>("handoff"),[scores,setScores]=useState(()=>names.map(()=>0)),[deadline,setDeadline]=useState<number|null>(null),[left,setLeft]=useState(0),[lastWin,setLastWin]=useState(false),[history,setHistory]=useState<{seat:number;word:string;win:boolean}[]>([]);
 const seat=turn%names.length,total=Math.floor(Math.min(deck.length,names.length*rounds)/names.length)*names.length,word=deck[turn];const commitRef=useRef(false);
 const takeTransition=useCommittedActionGuard(phase+":"+turn);
 useEffect(()=>{if(deadline===null)return;const tick=()=>{const remaining=deadline-Date.now();setLeft(Math.max(0,Math.ceil(remaining/1000)));if(remaining<=0&&takeTransition()){setDeadline(null);setPhase("judge");}};tick();const id=window.setInterval(tick,100);document.addEventListener("visibilitychange",tick);return()=>{window.clearInterval(id);document.removeEventListener("visibilitychange",tick);}},[deadline]);
 useEffect(()=>{if(phase==="secret"||phase==="result"){if(topics?.[turn])recordTopicSeen("identity",topics[turn].id);if(word?.[0])recordQuickSeen("identity",word[0]);}},[phase,turn,topics,word]);
 const reset=()=>{if(phase!=="recap"||!takeTransition())return;if(topics){returnSetup();return;}const next=quickDeck("identity",freshDeck(identityGroups,mood),c=>c[0]);if(next.length<names.length*rounds){returnSetup();return;}setDeck(next);setTurn(0);setScores(names.map(()=>0));setHistory([]);setDeadline(null);commitRef.current=false;setPhase("handoff");start();};
 const score=(guessed:boolean)=>{if(commitRef.current||!(["handoff","play","judge"] as Phase[]).includes(phase)||!takeTransition())return;commitRef.current=true;const win=guessed&&deadline!==null&&Date.now()<deadline;setDeadline(null);setLastWin(win);setScores(s=>identityScore(s,seat,win));setHistory(h=>[...h,{seat,word:word[0],win}]);setPhase("result");};
 if((!word||!total)&&phase!=="recap")return <Stage title="Карточки закончились" detail="Для полного круга нужно по карточке на игрока."><Btn onClick={returnSetup}>Настройки</Btn></Stage>;
 if(phase==="handoff")return <Stage scene="handoff" sceneKey={String(turn)} label={`ХОД ${turn+1}/${total}`} title="Угадывающий, отвернись!" detail="Телефон берёт любой другой игрок. Не подсказывайте ответ."><PlayerBadge name={names[seat]} index={seat} status="Отвернись от экрана" active/><div className="tg-private tg-card-back" aria-hidden="true"><div className="tg-card-glyph"><EyeOff size={36}/><small>КТО Я?</small></div></div><Btn onClick={()=>{if(takeTransition())setPhase("secret");}}><Eye size={19}/> Остальные готовы посмотреть</Btn><Btn secondary onClick={()=>{setDeadline(null);score(false);}}>Пропустить ход</Btn></Stage>;
 if(phase==="secret")return <Stage scene="secret" sceneKey={String(turn)} label="КАРТОЧКА · НЕ ПОКАЗЫВАЙ УГАДЫВАЮЩЕМУ" title={word[0]} detail={`Категория: ${word[1]}. Остальные запомните ответ.`}><div className="tg-secret-mark"><EyeOff size={20}/> ТОЛЬКО ДЛЯ ОСТАЛЬНЫХ</div><Btn onClick={()=>{if(!takeTransition())return;setLeft(duration);setDeadline(Date.now()+duration*1000);setPhase("play");}}><EyeOff size={19}/> Скрыть слово и начать</Btn></Stage>;
 if(phase==="play")return <Stage scene="timed" sceneKey={String(turn)} label={`ХОД ${turn+1}/${total}`} title="Задавай вопросы «да» или «нет»" detail="Угадай свою карточку, пока не вышло время."><PlayerBadge name={names[seat]} index={seat} status="Угадывает" active/><TimerDial left={left} duration={duration}/><Btn onClick={()=>score(true)}><Check size={19}/> Угадал!</Btn><Btn secondary onClick={()=>score(false)}>Сдаюсь / пропустить</Btn></Stage>;
 if(phase==="judge")return <Stage scene="timeout" label="ВРЕМЯ ВЫШЛО" title="Открываем ответ"><Btn onClick={()=>score(false)}>Показать карточку</Btn></Stage>;
 if(phase==="result")return <Stage scene={lastWin?"identity-hit":"identity-reveal"} sceneKey={String(turn)} label={lastWin?"УГАДАНО · +1":"ОТВЕТ"} title={word[0]} detail={lastWin?`${names[seat]} получает балл!`:"Ничего страшного, следующий ход."}><SummaryHero icon={lastWin?"✦":"↪"} title={lastWin?"+1 балл":"Следующий шанс"} detail={names[seat]}/><Btn onClick={()=>{if(phase!=="result"||!takeTransition())return;if(turn+1>=total){setPhase("recap");stop();}else{commitRef.current=false;setTurn(t=>t+1);setPhase("handoff");}}}>{turn+1>=total?"Финальные итоги":"Следующий игрок"} <ArrowRight size={19}/></Btn><ScoreList names={names} scores={scores}/>{topics?.[turn]?<CardFeedback key={topics[turn].id} game="identity" cardId={topics[turn].id}/>:<QuickCardFeedback key={turn} game="identity" prompt={word[0]}/>}</Stage>;
 return <Stage scene="recap" label="ПАРТИЯ ЗАКОНЧЕНА" title="Кто лучший детектив?" detail={`Угадано ${history.filter(x=>x.win).length} из ${history.length} карточек.`}><SummaryHero icon="🏆" title="Финальное табло" detail="Итоговые очки за угаданные карточки"/><Btn onClick={reset}><RotateCcw size={19}/> {topics?"Новая подборка":"Реванш"}</Btn><Btn secondary onClick={returnSetup}>Изменить игроков и режим</Btn><ScoreList names={names} scores={scores}/><details className="tg-panel tg-rules"><summary>Вспомнить карточки</summary>{history.map((h,i)=><div key={i} className="fg-story"><b>{names[h.seat]}</b><p>{h.word} · {h.win?"Угадал":"Не угадал"}</p></div>)}</details></Stage>;
}
export default function FreshGames({game,onBack,nightMood}:{game:FreshGame;onBack:()=>void;nightMood?:Mood}){
 const [names,setNames]=useRosterState(namesFromStorage),[roster,setRoster]=useState<string[]|null>(null),[mood,setMood]=useState<Mood>(nightMood??defaultTusnyaMood()),[count,setCount]=useState(5),[rounds,setRounds]=useState(1),[duration,setDuration]=useState(45),[running,setRunning]=useState(false);
 const [constructorMode,setConstructorMode]=useState(false);const [topics,setTopics]=useState<readonly TopicCard[]|undefined>();const strict=constructorMode&&!nightMood;
 useQuickFeedbackRevision();const title=meta[game];const valid=(validFreshNames(names)?normalizeCompany(names):null);const prompts=game==="flag"?freshDeck(flagGroups,mood,()=>.5):game==="sync"?freshDeck(syncGroups,mood,()=>.5).map(c=>c.prompt):freshDeck(identityGroups,mood,()=>.5).map(c=>c[0]);const available=quickDeckStats(game,prompts).available,minimum=game==="identity"?names.length:1,maxRounds=Math.min(3,Math.floor(available/names.length));
 const dialog=useRef<HTMLDialogElement>(null);
 const start=()=>setRunning(true),stop=()=>setRunning(false),returnSetup=()=>{setRunning(false);setRoster(null);setTopics(undefined);};
 const begin=(cards?:readonly TopicCard[])=>{if(!valid||strict&&!cards||!cards&&available<minimum)return;if(cards&&(!cards.length||cards.some(c=>c.game!==game||game==="sync"&&c.choices?.length!==3)||game==="identity"&&cards.length%valid.length!==0))return;setTopics(cards);markGameLaunched(game,cards?"constructor":mood);saveCompany(valid);if(!cards&&game==="identity")setRounds(r=>Math.max(1,Math.min(r,maxRounds)));setRoster(valid);start()};
 const props=roster?{names:roster,mood,rounds:topics?(game==="identity"?topics.length/roster.length:topics.length):game==="identity"?rounds:count,duration,start,stop,returnSetup,topics}:null;
 return <section className="tg-root fg-root" data-game={game} aria-label={title.title}><header className="tg-header"><button type="button" onClick={()=>running?dialog.current?.showModal():onBack()} aria-label="Назад"><ArrowLeft size={22}/></button><span>ТУСНЯ / {title.title}</span><span className="tg-mood">{strict?"Свои темы":trendingMoodLabels[mood]}</span></header>
  <dialog ref={dialog} className="fg-exit" onCancel={e=>{e.preventDefault();dialog.current?.close();}} aria-label="Выйти из партии"><div className="tg-dialog"><h2>Выйти из партии?</h2><p>Текущий результат не сохранится.</p><Btn onClick={()=>dialog.current?.close()}>Продолжить игру</Btn><Btn secondary onClick={onBack}>Выйти в каталог</Btn></div></dialog>
  {!props&&<div className="tg-intro"><div className="tg-kicker"><Flame size={15}/> 2–10 ИГРОКОВ · НА ОДНОМ ТЕЛЕФОНЕ</div><div className="tg-title"><h1>{title.title}</h1><img src={tusnyaGameArt(game)} alt="" width={76} height={76}/></div><p>{title.sub}</p>{!nightMood&&!strict&&<SetupJump scope=".fg-root"/>}</div>}
  {!props?<><section className="tg-panel fg-rules"><p>{title.rules}</p></section><Players names={names} setNames={setNames}/>{!nightMood&&<div className="tg-panel"><div className="tg-label">Колода</div><div className="tg-options"><button type="button" aria-pressed={!constructorMode} onClick={()=>setConstructorMode(false)}>Готовые режимы</button><button type="button" aria-pressed={constructorMode} onClick={()=>setConstructorMode(true)}>Свои темы</button></div></div>}{!nightMood&&!strict&&<MoodCards value={mood} onChange={setMood}/>}{(game==="identity"||!strict)&&<details className="tg-panel tg-rules"><summary>Настройки игры</summary>{game==="identity"?<><div className="tg-label">Время на игрока</div><div className="tg-options">{[30,45,60].map(n=><button type="button" key={n} aria-pressed={duration===n} onClick={()=>setDuration(n)}>{n} с</button>)}</div>{!strict&&<><div className="tg-label">Кругов по компании</div><div className="tg-options">{[1,2,3].filter(n=>n<=maxRounds).map(n=><button type="button" key={n} aria-pressed={Math.min(rounds,maxRounds)===n} onClick={()=>setRounds(n)}>{n}</button>)}</div></>}</>:!strict?<><div className="tg-label">Вопросов за игру</div><div className="tg-options">{[3,5,10].map(n=><button type="button" key={n} aria-pressed={count===n} onClick={()=>setCount(n)}>{n}</button>)}</div></>:null}</details>}{strict?<TopicConstructor key={game} game={game} rosterKey={JSON.stringify(names)} disabled={!valid} countOptions={game==="identity"?Array.from({length:Math.floor(10/names.length)},(_,i)=>(i+1)*names.length):undefined} onStart={begin}/>:<><QuickDeckNotice game={game} prompts={prompts} minimum={minimum} requested={game==="identity"?names.length*rounds:count}/><div className="fg-start" data-setup-start tabIndex={-1} role="group" aria-label="Запуск партии"><Btn onClick={()=>begin()} disabled={!valid||available<minimum}>Играть <ArrowRight size={20}/></Btn></div></>}</>:game==="identity"?<Identity {...props}/>:<PollGame kind={game} {...props}/>}
 </section>;
}
