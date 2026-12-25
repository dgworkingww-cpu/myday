import {useCommittedActionGuard} from "./committed-action-guard";
import {useGameSceneScroll} from "./useGameSceneScroll";
import SetupJump,{SetupStart} from "./SetupJump";
import FiveAudioBlitz from "./FiveAudioBlitz";
import {SPY_PHOTOS,drawSpyPhoto,remainingSpyPhotos,makeSpyPhotoDeal,visibleSpyPhoto,type SpyPhotoScene} from "./spy-photo-deck";
import "./spy-photo-location.css";
import {consumeExposedCard} from "./timed-card-consume";
import {useRosterState,useEveningRoster} from "./EveningRosterContext";
import TopicConstructor from "./LazyTopicConstructor";
import {quickDeck,recordQuickSeen,neverPromptBody,quickDeckStats} from "./quick-deck-history";
import QuickCardFeedback,{QuickDeckNotice,QuickTurnReview,useQuickFeedbackRevision} from "./QuickCardFeedback";
import {recordTopicSeen} from "./topic-constructor-model";
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
import {isTusnya} from "./game-brand";
import {markGameLaunched,defaultTusnyaMood,tusnyaGameArt} from "./catalog-preferences";
import {rosterForGame,saveCompany,nextPlayerName,normalizeCompany,companyTeamNames} from "./sessionRoster";
import {TeamCompany} from "./CompanyPanel";
import {createContext,useContext,useLayoutEffect,useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,Check,Eye,EyeOff,Flame,RotateCcw,SkipForward,Timer,Users} from "lucide-react";
import {normalizePlayers,shuffleParty,spyDeal,moodSpyPlaces,voteLeaders,moodPrompts,validStatements,scoreLie,type PartyGame} from "./party-data";
import MoodCards,{type Mood} from "./MoodCards";
import TruthWheel from "./TruthWheel";
import { SceneAvatar, SceneStandings, SceneVotes, SceneTimer, AnonymousResult, Dossier, SpySeal } from "./PartyScene";
import "./party-games.css";

const meta={
 truth:{title:"Правда или действие",sub:"Выбирай: рассказать или сыграть.",tag:"КАРТОЧКИ · 3–10 ИГРОКОВ",icon:"🎭",rules:"Передавайте телефон по кругу. Игрок выбирает правду или безопасное шуточное действие. Можно пропустить любой вопрос или действие без штрафа."},
 five:{title:"Пять секунд",sub:"Три ответа, пока не прозвенело.",tag:"БЛИЦ · 3–10 ИГРОКОВ",icon:"⚡",rules:"Игрок получает задание назвать три примера за 5 секунд (таймер можно изменить). Остальные решают, успел ли игрок. За успех — один балл, затем ход следующего."},
 alias:{title:"Скажи иначе",sub:"Объясни слово. Команда угадывает.",tag:"2 КОМАНДЫ · 4+ ИГРОКА",icon:"💬",rules:"Объясни слово, не называя его, однокоренные и три запретных слова. Угадали — +1."},
 never:{title:"Я никогда не",sub:"Узнайте, что было у вашей компании.",tag:"АНОНИМНО · 3–10 ИГРОКОВ",icon:"🙈",rules:"Прочитайте карточку. Каждый тайно отмечает, бывало ли такое с ним. После всех голосов покажется только количество ответов, без имён. Любой вопрос можно пропустить — никаких штрафов."},
 lie:{title:"Две правды, одна ложь",sub:"Раскрой блеф друзей.",tag:"БЛЕФ · 3–10 ИГРОКОВ",icon:"🃏",rules:"По очереди каждый игрок пишет два правдивых утверждения о себе и одно ложное, отмечает ложь и передаёт телефон. Остальные тайно угадывают. Угадавшие получают по баллу, автор — по баллу за каждого обманутого."},
 spy:{title:"Шпион",sub:"Кто не знает, где вы?",tag:"ДЕТЕКТИВ · 3–10 ИГРОКОВ",icon:"🕶️",rules:"Все, кроме шпиона, знают место встречи и свои роли. Задавайте друг другу вопросы. Шпион пытается не спалиться, а другие вычисляют его голосованием."},
 charades:{title:"Крокодил",sub:"Покажи слово. Команда угадывает.",tag:"2 КОМАНДЫ · 4+ ИГРОКА",icon:"🐊",rules:"Покажи карточку жестами, без слов и звуков. Угадали — +1. Сложно — пропусти."},
 who:{title:"Кто из нас?",sub:"Устройте дружеское голосование.",tag:"ГОЛОСОВАНИЕ · 3–10 ИГРОКОВ",icon:"👀",rules:"Прочитайте вопрос вслух. Каждый выбирает, кому из компании подходит описание. Можно голосовать за себя или воздержаться. За максимум голосов — по баллу каждому лидеру, даже при ничьей. Итоги после всех голосов."},
};
type StageInfo={phase:string;step?:number;total?:number;label?:string};
const StageContext=createContext<(info:StageInfo)=>void>(()=>{});
const MoodContext=createContext<Mood>("party");
const moodLabel:Record<Mood,string>={party:"Тусовка",memes:"Мемы",smart:"Умное",spicy:"Горячее · 18+",mix:"Микс",holiday:"Новый год"};
function usePartyStage(phase:string,step?:number,total?:number,label?:string){
 const update=useContext(StageContext);
 useLayoutEffect(()=>update({phase,step,total,label}),[update,phase,step,total,label]);
}
function stageLabel(phase:string){return ({setup:"Настройка",ready:"Подготовка хода",handoff:"Передайте телефон",role:"Секретная роль",discussion:"Обсуждение", "vote-handoff":"Передайте телефон",vote:"Голосование",result:"Результат",question:"Вопрос",play:"Игра",summary:"Итоги хода",done:"Итоги партии",choose:"Выбор карточки",card:"Твой ход",judge:"Оценка ответа",audioBlitz:"Общая аудиоразминка","photo-loading":"Подготовка фото","photo-error":"Фото недоступно","author-handoff":"Передайте телефон",write:"Личная карточка"} as Record<string,string>)[phase]??"Игра";}
function ConfirmEnd({children,confirmLabel="Закончить",onConfirm}:{children:React.ReactNode;confirmLabel?:string;onConfirm:()=>void}){
 const [asking,setAsking]=useState(false);
 if(!asking)return <button type="button" className="pg-ghost pg-end-action" onClick={()=>setAsking(true)}>{children}</button>;
 return <div className="pg-confirm-end" role="group" aria-label="Подтверждение завершения"><p>Точно закончить сейчас?</p><div className="pg-actions"><button type="button" className="pg-secondary" onClick={()=>setAsking(false)}>Нет, играем</button><button type="button" className="pg-primary" onClick={onConfirm}>{confirmLabel}</button></div></div>;
}
function Primary({children,onClick,disabled=false,setupStart=false}:{children:React.ReactNode;onClick:()=>void;disabled?:boolean;setupStart?:boolean}){
 const control=<button type="button" className="pg-primary" onClick={onClick} disabled={disabled}>{children}</button>;return setupStart?<SetupStart>{control}</SetupStart>:control;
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
 const locked=useEveningRoster();
 return <div className="pg-panel"><div className="pg-label"><Users size={17}/> ИГРОКИ <small>{players.length}/10</small></div>
 <p className="pg-field-hint">{locked?"Состав вечера зафиксирован.":"Оставьте имена по умолчанию или введите свои. Можно играть от 3 до 10 человек."}</p>
 <div className="pg-names">{players.map((n,i)=><div className="pg-name" key={i}><span>{String(i+1).padStart(2,"0")}</span><input aria-label={"Имя игрока "+(i+1)} autoComplete="off" enterKeyHint="next" value={n} placeholder={"Игрок "+(i+1)} maxLength={24} readOnly={!!locked} onChange={e=>{if(!locked)setPlayers(players.map((v,j)=>j===i?e.target.value:v));}}/>{!locked&&players.length>3&&<button aria-label={"Удалить "+(n||"игрока")} onClick={()=>setPlayers(players.filter((_,j)=>i!==j))}>×</button>}</div>)}</div>
 {!locked&&players.length<10&&<button className="pg-ghost" onClick={()=>setPlayers([...players,nextPlayerName(players)])}>＋ Добавить игрока</button>}
 </div>
}
function Durations({values,current,onChange}:{values:number[];current:number;onChange:(n:number)=>void}){
 return <div className="pg-options">{values.map(n=><button type="button" className={n===current?"pg-selected":""} key={n} aria-pressed={n===current} onClick={()=>onChange(n)}>{n<60?`${n} сек`:`${n/60} мин`}</button>)}</div>;
}
const spyPhotoUrl=(scene:SpyPhotoScene,attempt=0)=>import.meta.env.BASE_URL+"tusnya/spy-locations/"+scene.file+(attempt?"?retry="+attempt:"");
function SpyLocationFigure({scene,onReady}:{scene:SpyPhotoScene;onReady?:(ready:boolean)=>void}){
 const [status,setStatus]=useState<"loading"|"ready"|"error">("loading"),[attempt,setAttempt]=useState(0);
 useEffect(()=>{if(status!=="loading")return;const t=window.setTimeout(()=>{setStatus("error");onReady?.(false)},12000);return()=>window.clearTimeout(t)},[status,attempt]);
 return <figure className="spy-photo-location">{status==="error"?<div className="spy-photo-wait" role="alert"><p>Фото не открылось. Повторите загрузку или отмените раунд.</p><button className="pg-secondary" onClick={()=>{onReady?.(false);setStatus("loading");setAttempt(v=>v+1)}}>Повторить загрузку</button></div>:<><img key={attempt} src={spyPhotoUrl(scene,attempt)} alt={scene.alt} width={scene.width} height={scene.height} draggable={false} style={{visibility:status==="ready"?"visible":"hidden"}} onLoad={e=>{if(e.currentTarget.naturalWidth>0){setStatus("ready");onReady?.(true)}else{setStatus("error");onReady?.(false)}}} onError={()=>{setStatus("error");onReady?.(false)}}/>{status==="loading"&&<p className="spy-photo-wait" role="status">Загружаем реальное место…</p>}</>}
 <figcaption>{scene.author} / Wikimedia Commons · {scene.date} · уменьшено, конвертировано в WebP. <a href={scene.source} target="_blank" rel="noreferrer">Источник</a> · <a href={scene.license} target="_blank" rel="noreferrer">{scene.license.includes("/zero/")?"CC0 1.0":scene.license.includes("/by-sa/")?"CC BY-SA 4.0":"CC BY 2.0"}</a>. Фото не означает спонсорство.</figcaption></figure>;
}
function Spy({constructorMode=false,photoMode=false}:{constructorMode?:boolean;photoMode?:boolean}){
 const mood=useContext(MoodContext);
 type Phase="setup"|"photo-loading"|"photo-error"|"handoff"|"role"|"discussion"|"vote-handoff"|"vote"|"result";
 const [phase,setPhase]=useState<Phase>("setup");
 const [players,setPlayers]=useRosterState(()=>rosterForGame(3,4));
 const [discussion,setDiscussion]=useState(180);
 const [deal,setDeal]=useState<ReturnType<typeof spyDeal>|null>(null);
 const [topicId,setTopicId]=useState("");
 const [photoScene,setPhotoScene]=useState<SpyPhotoScene|null>(null),[photoSeen,setPhotoSeen]=useState<string[]>([]),[photoReadySeat,setPhotoReadySeat]=useState<number|null>(null),[photoRetry,setPhotoRetry]=useState(0);
 const photoRemaining=remainingSpyPhotos(photoSeen).length;
 const [seat,setSeat]=useState(0),[votes,setVotes]=useState<number[]>([]);
 const [deadline,setDeadline]=useState<number|null>(null);
 const left=useCountdown(deadline,()=>{setDeadline(null);setSeat(0);setVotes([]);setPhase("vote-handoff")});
 const names=(normalizePlayers(players)?normalizeCompany(players):null);
 useEffect(()=>{if(phase==="role"&&deal&&!photoScene&&seat!==deal.spy){if(topicId)recordTopicSeen("spy",topicId);recordQuickSeen("spy",deal.place);}},[phase,topicId,deal,seat,photoScene]);
 useEffect(()=>{
  if(phase!=="photo-loading"||!photoScene)return;
  let alive=true,finished=false;const img=new Image();
  const finish=(ok:boolean)=>{if(!alive||finished)return;finished=true;window.clearTimeout(timeout);setPhase(ok?"handoff":"photo-error")};
  const timeout=window.setTimeout(()=>finish(false),12000);
  img.onload=()=>{if(!img.naturalWidth){finish(false);return;}if(typeof img.decode==="function"){void img.decode().then(()=>finish(true),()=>finish(false));}else finish(true);};
  img.onerror=()=>finish(false);img.src=spyPhotoUrl(photoScene,photoRetry);
  return()=>{alive=false;window.clearTimeout(timeout);img.onload=null;img.onerror=null;};
 },[phase,photoScene,photoRetry]);
 const cancelPhoto=()=>{setPhotoScene(null);setDeal(null);setPhotoReadySeat(null);setDeadline(null);setPhase("setup")};
 const startPhoto=(repeat=false)=>{if(!names||!photoMode||constructorMode)return;const seen=repeat?[]:photoSeen,scene=drawSpyPhoto(seen);if(!scene)return;const next=makeSpyPhotoDeal(scene,names.length);if(!next)return;
  if(repeat)setPhotoSeen([]);saveCompany(names);setPlayers(names);setDeal(next);setPhotoScene(scene);setPhotoRetry(0);setPhotoReadySeat(null);setTopicId("");setSeat(0);setVotes([]);setDeadline(null);setPhase("photo-loading");
 };
 const start=(selected?:readonly TopicCard[])=>{if(!names)return;if(photoMode){startPhoto();return;}setPhotoScene(null);if(constructorMode&&!selected){setPhase("setup");setDeadline(null);return;}saveCompany(names);setPlayers(names);if(selected){const item=selected[0],spy=Math.floor(Math.random()*names.length),roles=shuffleParty([...(item.roles??[])]);setDeal({place:item.prompt,spy,roles:names.map((_,i)=>i===spy?"Шпион":roles[i%roles.length])});setTopicId(item.id);}else{const row=quickDeck("spy",moodSpyPlaces(mood),c=>c[0])[0],spy=Math.floor(Math.random()*names.length),roles=shuffleParty(row.slice(1));setDeal({place:row[0],spy,roles:names.map((_,i)=>i===spy?"Шпион":roles[i%roles.length])});setTopicId("");}setSeat(0);setVotes([]);setDeadline(null);setPhase("handoff")};
 const voteStart=()=>{setDeadline(null);setSeat(0);setVotes([]);setPhase("vote-handoff")};
 usePartyStage(phase,["handoff","role","vote-handoff","vote"].includes(phase)?seat+1:undefined,players.length,phase.startsWith("vote")?"Голос":undefined);
 const voted=(index:number)=>{const updated=[...votes,index];setVotes(updated);if(seat===players.length-1)setPhase("result");else{setSeat(seat+1);setPhase("vote-handoff")}};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/><div className="pg-panel"><div className="pg-label">Время обсуждения</div><Durations values={[120,180,300,480]} current={discussion} onChange={setDiscussion}/></div>{!names&&<p className="pg-alert">Имена должны быть непустыми и разными.</p>}{photoMode?<><p className="pg-field-hint">Осталось новых фотолокаций: {photoRemaining} из {SPY_PHOTOS.length}. Все, кроме шпиона, увидят один реальный кадр и разные роли.</p><Primary setupStart onClick={()=>startPhoto(photoRemaining===0)} disabled={!names}>{photoRemaining?"Раздать фотороли":"Повторить колоду фото"} <ArrowRight size={20}/></Primary></>:constructorMode?<TopicConstructor game="spy" rosterKey={JSON.stringify(players)} countOptions={[1]} disabled={!names} onStart={cards=>start(cards)}/>:<Primary setupStart onClick={()=>start()} disabled={!names}>Раздать роли <ArrowRight size={20}/></Primary>}</>;
 if(phase==="photo-loading"||phase==="photo-error")return <div className="pg-stage"><div className="pg-big-icon"><EyeOff/></div><h2>{phase==="photo-loading"?"Подготовка секретного кадра":"Не удалось открыть фото"}</h2><p role={phase==="photo-loading"?"status":"alert"}>{phase==="photo-loading"?"Проверяем изображение перед раздачей. Никто пока не увидит место.":"Попробуйте ещё раз или вернитесь к настройкам. Текстовой карточкой фото не заменяем."}</p>{phase==="photo-error"&&<Primary onClick={()=>{setPhotoRetry(v=>v+1);setPhase("photo-loading")}}>Повторить загрузку</Primary>}<button className="pg-ghost" onClick={cancelPhoto}>Отменить раунд</button></div>;
 if(!deal)return null;
 const shownPhoto=visibleSpyPhoto(photoScene,phase,seat,deal.spy);
 const finishRole=()=>{if(shownPhoto&&photoReadySeat!==seat)return;setPhotoReadySeat(null);if(seat===players.length-1){setSeat(0);setDeadline(Date.now()+discussion*1000);setPhase("discussion")}else{setSeat(seat+1);setPhase("handoff")}};
 if(phase==="handoff"||phase==="vote-handoff")return <div className="pg-stage"><div className="pg-step">{seat+1} / {players.length}</div><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[seat]}</h2><p>{phase==="handoff"?"Остальные, отвернитесь! Сейчас только этот игрок увидит свою карточку.":"Этот голос увидишь только ты. Не подсказывайте друг другу!"}</p><Primary onClick={()=>setPhase(phase==="handoff"?"role":"vote")}><Eye size={20}/> {phase==="handoff"?"Показать мою роль":"Голосовать"}</Primary></div>;
 if(phase==="role")return <div className={"pg-stage pg-secret"+(seat===deal.spy?" pg-spy":"")}><SpySeal name={players[seat]} seat={seat}/><div className="pg-big-icon">{seat===deal.spy?"🕶️":"📍"}</div><h2>{seat===deal.spy?"Ты шпион":shownPhoto?"Запомни место":deal.place}</h2><p>{seat===deal.spy?"Место неизвестно. Внимательно слушай остальных и делай вид, что всё понимаешь.":`Твоя роль: ${deal.roles[seat]}. Не называй место напрямую.`}</p>{shownPhoto&&<><SpyLocationFigure key={seat+":"+shownPhoto.id} scene={shownPhoto} onReady={ready=>{setPhotoReadySeat(ready?seat:null);if(ready)setPhotoSeen(old=>old.includes(shownPhoto.id)?old:[...old,shownPhoto.id]);}}/>{photoReadySeat===seat&&<p className="spy-photo-cue"><strong>ИДЕЯ ВОПРОСА ОТ ТВОЕЙ РОЛИ</strong>{shownPhoto.cues[seat%shownPhoto.cues.length]}</p>}</>}<Primary disabled={!!shownPhoto&&photoReadySeat!==seat} onClick={finishRole}><EyeOff size={20}/> Скрыть карточку {seat===players.length-1?"и начать":"и передать"}</Primary>{shownPhoto&&<button className="pg-ghost" onClick={cancelPhoto}>Отменить раунд</button>}</div>;
 if(phase==="discussion")return <div className="pg-stage"><TimerBadge seconds={left}/><div className="pg-big-icon">🕵️</div><h2>Кто здесь шпион?</h2><p>{photoScene?"Спрашивайте от лица своих ролей про детали кадра. Не называйте место и очевидные предметы напрямую. Шпион слушает и блефует.":"Задавайте друг другу вопросы о месте. Например: «Тут бывает много людей?» — без прямых подсказок."}</p><div className="pg-list">{players.map(n=><span key={n}>{n}</span>)}</div><Primary onClick={voteStart}>Переходим к голосованию <ArrowRight size={20}/></Primary></div>;
 if(phase==="vote")return <div className="pg-stage"><div className="pg-step">ГОЛОС · {players[seat]}</div><h2>Кого подозреваешь?</h2><SceneVotes players={players} seat={seat} onVote={voted} selfExcluded/><button className="pg-ghost" onClick={()=>voted(-1)}>Воздержаться</button></div>;
 const summary=voteLeaders(votes,players.length);
 const caught=summary.winners.length===1&&summary.winners[0]===deal.spy;
 return <div className="pg-stage pg-spy-unsealed"><div className="pg-big-icon">{caught?"🎯":"🕶️"}</div><h2>{caught?"Шпион раскрыт!":"Шпион ушёл от погони!"}</h2><p>{summary.winners.length>1?"Голоса разделились поровну.":summary.winners.length===0?"Никто не проголосовал.":""} Место: <strong>{deal.place}</strong>. Шпион — <strong>{players[deal.spy]}</strong>.</p>{shownPhoto&&<SpyLocationFigure key={"reveal:"+shownPhoto.id} scene={shownPhoto}/>}<SceneStandings names={players.map((n,i)=>i===deal.spy?n+" · шпион":n)} scores={summary.scores} final unit="Голоса"/><Primary onClick={()=>photoMode?startPhoto(photoRemaining===0):start()}><RotateCcw size={20}/> {photoMode?(photoRemaining?"Новый фотораунд":"Повторить колоду фото"):"Новый раунд"}</Primary><button className="pg-ghost" onClick={()=>{setPhase("setup");setDeadline(null);setPhotoScene(null)}}>Изменить игроков</button></div>;
}
function Charades({constructorMode=false}:{constructorMode?:boolean}){
 const mood=useContext(MoodContext);useQuickFeedbackRevision();const prompts=moodPrompts("charades",mood),available=quickDeckStats("charades",prompts).available;
 type Phase="setup"|"ready"|"play"|"summary"|"done";
 const [phase,setPhase]=useState<Phase>("setup"),[company,setCompany]=useRosterState(()=>rosterForGame(2,4)),[teams,setTeams]=useState(()=>companyTeamNames(rosterForGame(2,4),2,24));
 const [duration,setDuration]=useState(60),[rounds,setRounds]=useState(3),[team,setTeam]=useState(0),[turn,setTurn]=useState(0);
 const [score,setScore]=useState([0,0]),[turnScore,setTurnScore]=useState(0);
 const [deck,setDeck]=useState(()=>quickDeck("charades",moodPrompts("charades",mood),s=>s)),[pos,setPos]=useState(0);
 const [topicIds,setTopicIds]=useState<string[]>([]),[review,setReview]=useState<string[]>([]);
 useEffect(()=>{if(phase==="play"){if(topicIds[pos])recordTopicSeen("charades",topicIds[pos]);if(deck[pos]){recordQuickSeen("charades",deck[pos]);if(!topicIds.length)setReview(old=>old.includes(deck[pos])?old:[...old,deck[pos]]);}}},[phase,pos,topicIds,deck]);
 const [deadline,setDeadline]=useState<number|null>(null);
 const shown=useRef<number|null>(null);
 const takeTransition=useCommittedActionGuard(phase+":"+turn);
 useLayoutEffect(()=>{shown.current=phase==="play"&&deck[pos]?pos:null;},[phase,pos,deck]);
 const finishTurn=()=>{if(phase!=="play"||!takeTransition())return;const exposed=shown.current;shown.current=null;setPos(p=>consumeExposedCard(p,exposed,deck.length));setDeadline(null);setPhase("summary")};
 const left=useCountdown(deadline,finishTurn);
 const valid=!!normalizeCompany(company)&&teams.every(n=>n.trim())&&teams[0].trim().toLowerCase()!==teams[1].trim().toLowerCase();
 const reset=(selected?:readonly TopicCard[])=>{if(!valid)return;if(constructorMode&&!selected){setPhase("setup");return;}if(!selected&&!available){setPhase("setup");return;}setReview([]);saveCompany(company);setTeams(teams.map(n=>n.trim()));setScore([0,0]);setTurnScore(0);setDeck(selected?selected.map(c=>c.prompt):quickDeck("charades",moodPrompts("charades",mood),s=>s));setTopicIds(selected?selected.map(c=>c.id):[]);setPos(0);setTeam(0);setTurn(0);setDeadline(null);setPhase("ready")};
 const advance=(right:boolean)=>{if(phase!=="play"||deadline===null||Date.now()>=deadline||pos>=deck.length||shown.current!==pos)return;
  shown.current=null;
  if(right){setScore(s=>s.map((n,i)=>i===team?n+1:n));setTurnScore(n=>n+1)}
  setPos(p=>consumeExposedCard(p,pos,deck.length));
  if(pos+1>=deck.length){setDeadline(null);setPhase("summary")}
 };
 const continueGame=()=>{if(phase!=="summary"||!takeTransition())return;if(turn+1>=rounds*2||pos>=deck.length){setPhase("done");return}setTurn(t=>t+1);setTeam(t=>1-t);setPhase("ready");setTurnScore(0)};
 usePartyStage(phase,turn+1,rounds*2,"Ход");
 const scoreboard=<SceneStandings compact names={teams} scores={score} active={phase==="done"?undefined:team} final={phase==="done"}/>;
 if(phase==="setup")return <><TeamCompany names={company} count={2} onChange={n=>{setCompany(n);setTeams(companyTeamNames(n,2,24));}}/><div className="pg-panel"><div className="pg-label">Названия команд</div>{teams.map((n,i)=><div className="pg-name" key={i}><span>{i+1}</span><input aria-label={"Название команды "+(i+1)} maxLength={24} value={n} onChange={e=>setTeams(teams.map((x,j)=>i===j?e.target.value:x))}/></div>)}</div><div className="pg-panel"><div className="pg-label">На один ход</div><Durations values={[30,60,90]} current={duration} onChange={setDuration}/><div className="pg-label pg-space">Ходов на команду</div><div className="pg-options">{[2,3,5].map(n=><button key={n} className={rounds===n?"pg-selected":""} aria-pressed={rounds===n} onClick={()=>setRounds(n)}>{n}</button>)}</div></div>{constructorMode?<TopicConstructor game="charades" rosterKey={JSON.stringify(company)} disabled={!valid} onStart={cards=>reset(cards)}/>:<><QuickDeckNotice game="charades" prompts={prompts}/><Primary setupStart onClick={()=>reset()} disabled={!valid||!available}>Играть <ArrowRight size={20}/></Primary></>}</>;
 if(phase==="ready")return <>{scoreboard}<div className="pg-stage"><div className="pg-step">ХОД {turn+1} / {rounds*2}</div><div className="pg-big-icon">🤫</div><h2>{teams[team]}</h2><p>Телефон только у того, кто будет показывать. Остальные смотрят на актёра, а не на экран.</p><Primary onClick={()=>{if(!takeTransition())return;setReview([]);setTurnScore(0);setDeadline(Date.now()+duration*1000);setPhase("play")}}>Начать показ <Timer size={20}/></Primary></div></>;
 if(phase==="play")return <>{scoreboard}<div className="pg-stage pg-charade"><TimerBadge seconds={left}/><div className="pg-step">{teams[team]} · +{turnScore}</div><div className="pg-charade-prompt"><small>ПОКАЖИ БЕЗ СЛОВ</small><h2 key={pos} className="pg-charade-motion">{deck[pos]}</h2></div><div className="pg-actions pg-play-actions"><button onClick={()=>advance(false)} className="pg-secondary"><SkipForward size={20}/> Пропустить</button><Primary onClick={()=>advance(true)}><Check size={22}/> Угадали</Primary></div><ConfirmEnd confirmLabel="Закончить ход" onConfirm={finishTurn}>Закончить ход</ConfirmEnd></div></>;
 if(phase==="summary")return <>{scoreboard}<div className="pg-stage"><div className="pg-big-icon">⏱️</div><h2>+{turnScore} за ход!</h2><p>{teams[team]} закончили показ.{pos>=deck.length?" Все карточки сыграны.":""}</p><Primary onClick={continueGame}>Продолжить <ArrowRight size={20}/></Primary>{!topicIds.length&&<QuickTurnReview key={turn} game="charades" prompts={review}/>}</div></>;
 return <>{scoreboard}<div className="pg-stage"><div className="pg-big-icon">🏆</div><h2>{score[0]===score[1]?"Ничья!":teams[score[0]>score[1]?0:1]+" побеждает!"}</h2><p>Вот и выяснили, кто актёр века.</p><Primary onClick={()=>reset()}><RotateCcw size={20}/> Реванш</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить настройки</button></div></>;
}
function Who({constructorMode=false}:{constructorMode?:boolean}){
 const mood=useContext(MoodContext);useQuickFeedbackRevision();const prompts=moodPrompts("who",mood),available=quickDeckStats("who",prompts).available;
 type Phase="setup"|"question"|"handoff"|"vote"|"result"|"done";
 const [phase,setPhase]=useState<Phase>("setup"),[players,setPlayers]=useRosterState(()=>rosterForGame(3,3));
 const [deck,setDeck]=useState(()=>quickDeck("who",prompts,s=>s)),[pos,setPos]=useState(0),[seat,setSeat]=useState(0);
 const [topicIds,setTopicIds]=useState<string[]>([]);
 useEffect(()=>{if(phase==="question"){if(topicIds[pos])recordTopicSeen("who",topicIds[pos]);if(deck[pos])recordQuickSeen("who",deck[pos]);}},[phase,pos,topicIds,deck]);
 const [votes,setVotes]=useState<number[]>([]),[won,setWon]=useState<number[]>([]);
 const takeAction=useCommittedActionGuard(phase+":"+pos+":"+seat);
 const [voting,setVoting]=useState<"secret"|"fast">("secret"),[voteCooling,setVoteCooling]=useState(false);
 const voteLock=useRef(false);const voteRoot=useRef<HTMLDivElement>(null);useGameSceneScroll(voteRoot,voting==="fast"&&phase==="vote"?"vote:"+seat:"");
 useEffect(()=>{if(!voteCooling)return;const id=window.setTimeout(()=>{voteLock.current=false;setVoteCooling(false);},380);return ()=>window.clearTimeout(id);},[voteCooling]);
 const names=(normalizePlayers(players)?normalizeCompany(players):null);
 const start=(selected?:readonly TopicCard[])=>{if(!names)return;if(constructorMode&&!selected){setPhase("setup");return;}const nextDeck=selected?selected.map(c=>c.prompt):quickDeck("who",prompts,s=>s);if(!nextDeck.length){setPhase("setup");return;}saveCompany(names);setPlayers(names);setDeck(nextDeck);setTopicIds(selected?selected.map(c=>c.id):[]);setPos(0);setSeat(0);setVotes([]);setWon(names.map(()=>0));voteLock.current=false;setVoteCooling(false);setPhase("question")};
 const next=()=>{if((phase!=="question"&&phase!=="result")||!takeAction())return;if(pos+1>=deck.length){setPhase("done");return};setPos(p=>p+1);setSeat(0);setVotes([]);setPhase("question")};
 usePartyStage(phase,["handoff","vote"].includes(phase)?seat+1:pos+1,["handoff","vote"].includes(phase)?players.length:undefined,["handoff","vote"].includes(phase)?"Голос":"Вопрос");
 const vote=(choice:number)=>{if(voteLock.current||phase!=="vote"||!takeAction())return;if(voting==="fast"){voteLock.current=true;setVoteCooling(true);}const v=[...votes,choice];setVotes(v);if(seat+1>=players.length){
  const winners=voteLeaders(v,players.length).winners;setWon(old=>old.map((n,i)=>n+(winners.includes(i)?1:0)));setPhase("result");
 }else{setSeat(s=>s+1);setPhase(voting==="fast"?"vote":"handoff")}};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/><div className="pg-panel"><div className="pg-label">Как голосуем?</div><div className="pg-vote-modes" role="group" aria-label="Режим голосования"><button type="button" className={voting==="secret"?"pg-selected":""} aria-pressed={voting==="secret"} onClick={()=>setVoting("secret")}><EyeOff size={20}/><strong>Тайно</strong><small>Передача телефона перед каждым голосом</small></button><button type="button" className={voting==="fast"?"pg-selected":""} aria-pressed={voting==="fast"} onClick={()=>setVoting("fast")}><Eye size={20}/><strong>Быстро</strong><small>Выбор по очереди на общем экране</small></button></div><p className="pg-field-hint">{voting==="secret"?"Голоса скрыты до общего результата.":"Все могут увидеть выбор игрока на экране. Итоги подсчитываются после всех голосов."}</p></div>{!names&&<p className="pg-alert">Имена должны быть непустыми и разными.</p>}{constructorMode?<TopicConstructor game="who" rosterKey={JSON.stringify(players)} disabled={!names} onStart={cards=>start(cards)}/>:<><QuickDeckNotice game="who" prompts={prompts}/><Primary setupStart onClick={()=>start()} disabled={!names||!available}>Первый вопрос <ArrowRight size={20}/></Primary></>}</>;
 if(phase==="done")return <div className="pg-stage"><div className="pg-big-icon">👑</div><h2>Финальное табло</h2><p>Сколько раз человек получил максимум голосов. При ничьей — балл каждому лидеру.</p><SceneStandings names={players} scores={won} sort final/><Primary onClick={()=>start()}>Ещё партия</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить игроков</button></div>;
 if(phase==="question")return <div className="pg-stage"><div className="pg-step">ВОПРОС {pos+1} / {deck.length}</div><div className="pg-big-icon">👀</div><h2>{deck[pos]}</h2><p>{voting==="secret"?"Прочитайте вслух, не выкрикивайте ответ. Дальше каждый проголосует тайно.":"Прочитайте вслух. Каждый выбирает на общем экране по очереди."}</p><Primary onClick={()=>{if(!takeAction())return;setSeat(0);setVotes([]);voteLock.current=false;setVoteCooling(false);setPhase(voting==="fast"?"vote":"handoff")}}>Голосование <ArrowRight size={20}/></Primary><button className="pg-ghost" onClick={next}>Пропустить вопрос</button><button className="pg-ghost" onClick={()=>{if(takeAction())setPhase("done")}}>Посмотреть итоги</button>{!topicIds.length&&<QuickCardFeedback key={pos} game="who" prompt={deck[pos]}/>}</div>;
 if(phase==="handoff")return <div className="pg-stage"><div className="pg-step">ГОЛОС {seat+1} / {players.length}</div><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[seat]}</h2><p>Другие не подсматривают. Голос тайный.</p><Primary onClick={()=>{if(takeAction())setPhase("vote")}}>Мне можно смотреть <Eye size={20}/></Primary></div>;
 if(phase==="vote")return <div ref={voteRoot} className="pg-stage"><div className="pg-step">{voting==="fast"?"ОТКРЫТЫЙ ГОЛОС":"ТАЙНЫЙ ГОЛОС"} · {seat+1}/{players.length}</div><div className="pg-voter-label" aria-live="polite"><Users size={17}/> {players[seat]}, твой выбор</div><h2>{deck[pos]}</h2><SceneVotes players={players} seat={seat} disabled={voteCooling} onVote={vote}/><button className="pg-ghost" disabled={voteCooling} onClick={()=>vote(-1)}>Воздержаться</button></div>;
 const result=voteLeaders(votes,players.length);
 return <div className="pg-stage"><div className="pg-big-icon">✨</div><h2>{result.winners.length?result.winners.map(i=>players[i]).join(" и "):"Без победителя"}</h2><p>{deck[pos]}</p><SceneStandings names={players} scores={result.scores} final unit="Голоса"/><Primary onClick={next}>Следующий вопрос <ArrowRight size={20}/></Primary><button className="pg-ghost" onClick={()=>{if(takeAction())setPhase("done")}}>Посмотреть итоги</button>{!topicIds.length&&<QuickCardFeedback key={pos} game="who" prompt={deck[pos]}/>}</div>;
}
function ScoreList({players,points}:{players:string[],points:number[]}){
 return <SceneStandings names={players} scores={points} sort final/>;
}
function TruthDare({constructorMode=false}:{constructorMode?:boolean}){
 const mood=useContext(MoodContext);useQuickFeedbackRevision();const truthPrompts=moodPrompts("truth",mood),darePrompts=moodPrompts("dare",mood),available=quickDeckStats("truth",truthPrompts).available+quickDeckStats("dare",darePrompts).available;
 const [players,setPlayers]=useRosterState(()=>rosterForGame(3,3));
 const [phase,setPhase]=useState<"setup"|"choose"|"card"|"done">("setup"),[seat,setSeat]=useState(0);
 const [truths,setTruths]=useState(()=>quickDeck("truth",truthPrompts,s=>s)),[dares,setDares]=useState(()=>quickDeck("dare",darePrompts,s=>s));
 const [ti,setTi]=useState(0),[di,setDi]=useState(0),[kind,setKind]=useState<"truth"|"dare">("truth");
 const [card,setCard]=useState(""),[count,setCount]=useState(0),[done,setDone]=useState(0);
 const [topicKind,setTopicKind]=useState<"truth"|"dare">("truth"),[topicIds,setTopicIds]=useState<string[]>([]),[cardId,setCardId]=useState("");
 useEffect(()=>{if(phase==="card"){if(cardId)recordTopicSeen(kind,cardId);if(card)recordQuickSeen(kind,card);}},[phase,cardId,kind,card]);
 const names=(normalizePlayers(players)?normalizeCompany(players):null);
 const transitionLock=useRef(false);
 const activeTurn=useRef({phase,count});
 const cardHeading=useRef<HTMLHeadingElement>(null);
 useLayoutEffect(()=>{
  activeTurn.current={phase,count};
  transitionLock.current=false;
  if(phase==="card")cardHeading.current?.focus({preventScroll:true});
 },[phase,count]);
 const start=(selected?:readonly TopicCard[])=>{if(!names)return;if(constructorMode&&!selected){setPhase("setup");return;}const nextTruth=selected?selected.filter(c=>c.game==="truth").map(c=>c.prompt):quickDeck("truth",truthPrompts,s=>s),nextDare=selected?selected.filter(c=>c.game==="dare").map(c=>c.prompt):quickDeck("dare",darePrompts,s=>s);if(!nextTruth.length&&!nextDare.length){setPhase("setup");return;}saveCompany(names);setPlayers(names);setSeat(0);setTruths(nextTruth);setDares(nextDare);setTopicIds(selected?selected.map(c=>c.id):[]);setCardId("");setTi(0);setDi(0);setCount(0);setDone(0);setPhase("choose")};
 const draw=(which:"truth"|"dare")=>{if(phase!=="choose"||activeTurn.current.phase!==phase||activeTurn.current.count!==count||transitionLock.current)return;const bank=which==="truth"?truths:dares,pos=which==="truth"?ti:di;if(pos>=bank.length)return;transitionLock.current=true;setCard(bank[pos]);setKind(which);setCardId(topicIds[pos]??"");which==="truth"?setTi(p=>p+1):setDi(p=>p+1);setPhase("card")};
 usePartyStage(phase,count+1,undefined,"Ход");
 const next=(completed:boolean)=>{if(transitionLock.current||activeTurn.current.phase!==phase||activeTurn.current.count!==count||phase!=="choose"&&phase!=="card")return;transitionLock.current=true;if(completed)setDone(n=>n+1);setCount(n=>n+1);setSeat(s=>(s+1)%players.length);setPhase(ti>=truths.length&&di>=dares.length?"done":"choose")};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/>{constructorMode?<><div className="pg-panel"><div className="pg-label">Тип карточек</div><div className="pg-options"><button aria-pressed={topicKind==="truth"} onClick={()=>setTopicKind("truth")}>Правда</button><button aria-pressed={topicKind==="dare"} onClick={()=>setTopicKind("dare")}>Действие</button></div><p>Колода строго выбранного типа; второй тип в партии недоступен.</p></div><TopicConstructor key={topicKind} game={topicKind} rosterKey={JSON.stringify(players)} disabled={!names} onStart={cards=>start(cards)}/></>:<><QuickDeckNotice game="truth" prompts={truthPrompts} label="Правда"/><QuickDeckNotice game="dare" prompts={darePrompts} label="Действие"/><Primary setupStart onClick={()=>start()} disabled={!names||!available}>Начать <ArrowRight size={20}/></Primary></>}</>;
 if(phase==="done")return <div className="pg-stage"><div className="pg-big-icon">🎭</div><h2>Партия завершена</h2><p>Карточек сыграно: {count}. Выполнено: {done}. Главное — никто никому ничего не должен.</p><Primary onClick={()=>start()}><RotateCcw size={20}/> Новая партия</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить игроков</button></div>;
 if(phase==="choose")return <div className="pg-stage"><div className="pg-truth-player"><SceneAvatar name={players[seat]} seat={seat}/><span>Ход {count+1} · {players[seat]}</span></div><h2>Правда или действие?</h2><p>Пусть решит случай или выбирай сам. Пропускать можно всегда.</p><TruthWheel key={count} truthAvailable={ti<truths.length} dareAvailable={di<dares.length} onDraw={draw}/><div className="pg-actions"><button className="pg-secondary" disabled={ti>=truths.length} onClick={()=>draw("truth")}>Правда</button><Primary disabled={di>=dares.length} onClick={()=>draw("dare")}>Действие</Primary></div><button className="pg-ghost" onClick={()=>next(false)}>Передать ход</button><ConfirmEnd confirmLabel="Завершить партию" onConfirm={()=>{transitionLock.current=true;setPhase("done")}}>Завершить партию</ConfirmEnd></div>;
 return <div className="pg-stage pg-truth-card" data-kind={kind} key={kind+":"+count}><div id="pg-truth-kind" className="pg-step">{players[seat]} · {kind==="truth"?"ПРАВДА":"ДЕЙСТВИЕ"}</div><div className="pg-big-icon">{kind==="truth"?"💭":"🎬"}</div><h2 tabIndex={-1} aria-describedby="pg-truth-kind" ref={cardHeading}>{card}</h2><Primary onClick={()=>next(true)}><Check size={20}/> {kind==="truth"?"Ответил":"Выполнил"}</Primary><button className="pg-ghost" onClick={()=>next(false)}>Пропустить без штрафа</button>{!topicIds.length&&<QuickCardFeedback game={kind} prompt={card}/>}</div>;
}
function FiveSeconds({constructorMode=false,paused=false}:{constructorMode?:boolean;paused?:boolean}){
 const mood=useContext(MoodContext);useQuickFeedbackRevision();const prompts=moodPrompts("five",mood),available=quickDeckStats("five",prompts).available;
 const [players,setPlayers]=useRosterState(()=>rosterForGame(3,3)),[duration,setDuration]=useState(5),[rounds,setRounds]=useState(3),[audioBlitz,setAudioBlitz]=useState(false);
 const [phase,setPhase]=useState<"setup"|"audioBlitz"|"ready"|"play"|"judge"|"done">("setup"),[turn,setTurn]=useState(0),[score,setScore]=useState<number[]>([]);
 const [deck,setDeck]=useState(()=>quickDeck("five",moodPrompts("five",mood),s=>s)),[deadline,setDeadline]=useState<number|null>(null);
 const [topicIds,setTopicIds]=useState<string[]>([]),[lastShown,setLastShown]=useState("");
 useEffect(()=>{if(phase==="play"){if(topicIds[turn])recordTopicSeen("five",topicIds[turn]);if(deck[turn]){recordQuickSeen("five",deck[turn]);if(!topicIds.length)setLastShown(deck[turn]);}}},[phase,turn,topicIds,deck]);
 const takeTransition=useCommittedActionGuard(phase+":"+turn);
 const expire=()=>{if(phase!=="play"||!takeTransition())return;setDeadline(null);setPhase("judge");};
 const left=useCountdown(deadline,expire);
 const names=(normalizePlayers(players)?normalizeCompany(players):null);
 const start=(selected?:readonly TopicCard[])=>{if(!names)return;if(constructorMode&&!selected){setPhase("setup");return;}if(selected&&selected.length%names.length!==0)return;if(!selected&&available<names.length){setPhase("setup");return;}setLastShown("");saveCompany(names);setPlayers(names);setScore(names.map(()=>0));setTurn(0);setDeck(selected?selected.map(c=>c.prompt):quickDeck("five",moodPrompts("five",mood),s=>s));setTopicIds(selected?selected.map(c=>c.id):[]);setDeadline(null);const warmup=!selected&&!constructorMode&&isTusnya()&&mood==="memes"&&audioBlitz;if(warmup)setAudioBlitz(false);setPhase(warmup?"audioBlitz":"ready")};
 const seat=turn%players.length,total=topicIds.length?deck.length:Math.min(Math.floor(deck.length/players.length),rounds)*players.length;
 usePartyStage(phase,phase==="audioBlitz"?undefined:turn+1,phase==="audioBlitz"?undefined:total,"Ход");
 const next=(right:boolean)=>{if(phase!=="ready"&&phase!=="play"&&phase!=="judge")return;
  if(phase==="play"&&(deadline===null||Date.now()>=deadline)){expire();return;}
  if(!takeTransition())return;if(right)setScore(s=>s.map((n,i)=>i===seat?n+1:n));setDeadline(null);if(turn+1>=total)setPhase("done");else{setTurn(n=>n+1);setPhase("ready")}};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/><div className="pg-panel"><div className="pg-label">Время на ответ</div><Durations values={[5,10,15]} current={duration} onChange={setDuration}/>{!constructorMode&&<><div className="pg-label pg-space">Ходов на игрока</div><p className="pg-field-hint">Для выбранного настроения доступны {Math.min(Math.floor(available/players.length),rounds)} равных ходов на каждого.</p><div className="pg-options">{[2,3,4].map(n=><button key={n} className={rounds===n?"pg-selected":""} aria-pressed={rounds===n} onClick={()=>setRounds(n)}>{n}</button>)}</div></>}{!constructorMode&&isTusnya()&&mood==="memes"&&<label className="five-audio-opt-in"><input type="checkbox" checked={audioBlitz} onChange={e=>setAudioBlitz(e.target.checked)}/><span><strong>Общий аудиоблиц</strong><small>Одна реплика из авторского повторения мема. Не оригинал, без баллов.</small></span></label>}</div>{constructorMode?<><p>Равное число заданий каждому. Выбери количество, кратное числу игроков.</p><TopicConstructor game="five" rosterKey={JSON.stringify(players)} countOptions={Array.from({length:Math.floor(10/players.length)},(_,i)=>(i+1)*players.length)} disabled={!names} onStart={cards=>start(cards)}/></>:<><QuickDeckNotice game="five" prompts={prompts} minimum={players.length} requested={players.length*rounds}/><Primary setupStart disabled={!names||available<players.length} onClick={()=>start()}>Играть</Primary></>}</>;
 if(phase==="audioBlitz")return <FiveAudioBlitz seconds={duration} paused={paused} onFinish={()=>setPhase("ready")}/>;
 if(phase==="done")return <div className="pg-stage"><div className="pg-big-icon">🏆</div><h2>Финальное табло</h2><ScoreList players={players} points={score}/><Primary onClick={()=>start()}><RotateCcw size={20}/> Реванш</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Настройки</button>{!topicIds.length&&lastShown&&<QuickTurnReview key={lastShown} game="five" prompts={[lastShown]}/>}</div>;
 if(phase==="ready")return <div className="pg-stage"><div className="pg-truth-player"><SceneAvatar name={players[seat]} seat={seat}/><span>Ход {turn+1} / {total}</span></div><div className="pg-big-icon">⚡</div><h2>{players[seat]}, приготовься</h2><p>После запуска появится задание и начнётся отсчёт.</p><Primary onClick={()=>{if(!takeTransition())return;setDeadline(Date.now()+duration*1000);setPhase("play")}}>Старт <Timer size={20}/></Primary><button className="pg-ghost" onClick={()=>next(false)}>Пропустить ход</button>{!topicIds.length&&lastShown&&<QuickTurnReview key={lastShown} game="five" prompts={[lastShown]}/>}</div>;
 return <div className="pg-stage"><div className="pg-step">{players[seat]} · ХОД {turn+1}</div><SceneTimer seconds={phase==="play"?left:0} deadline={phase==="play"?deadline:null} total={duration}/><h2>{deck[turn]}</h2>{phase==="play"?<><p>Отвечайте вслух. Судья оценивает ответы.</p><Primary onClick={()=>next(true)}><Check size={20}/> Все три названы</Primary><button className="pg-ghost" onClick={()=>next(false)}>Не получилось</button></>:<><p>Время вышло. Три подходящих ответа прозвучали до сигнала?</p><div className="pg-actions"><button className="pg-secondary" onClick={()=>next(false)}>Не успел</button><Primary onClick={()=>next(true)}>Успел</Primary></div></>}</div>;
}
function Alias({constructorMode=false}:{constructorMode?:boolean}){
 const mood=useContext(MoodContext);useQuickFeedbackRevision();const prompts=moodPrompts("alias",mood).map(c=>c.word),available=quickDeckStats("alias",prompts).available;
 const [company,setCompany]=useRosterState(()=>rosterForGame(2,4)),[teams,setTeams]=useState(()=>companyTeamNames(rosterForGame(2,4),2,24)),[duration,setDuration]=useState(60),[rounds,setRounds]=useState(2);
 const [phase,setPhase]=useState<"setup"|"ready"|"play"|"summary"|"done">("setup");
 const [score,setScore]=useState([0,0]),[turn,setTurn]=useState(0),[earned,setEarned]=useState(0),[pos,setPos]=useState(0),[deck,setDeck]=useState(()=>quickDeck("alias",moodPrompts("alias",mood),c=>c.word));
 const [deadline,setDeadline]=useState<number|null>(null),shown=useRef<number|null>(null);
 const takeTransition=useCommittedActionGuard(phase+":"+turn);
 useLayoutEffect(()=>{shown.current=phase==="play"&&deck[pos]?pos:null;},[phase,pos,deck]);
 const finishTurn=()=>{if(phase!=="play"||!takeTransition())return;const exposed=shown.current;shown.current=null;setPos(p=>consumeExposedCard(p,exposed,deck.length));setDeadline(null);setPhase("summary")};
 const left=useCountdown(deadline,finishTurn);
 usePartyStage(phase,turn+1,rounds*2,"Ход");
 const [topicIds,setTopicIds]=useState<string[]>([]),[review,setReview]=useState<string[]>([]);
 useEffect(()=>{if(phase==="play"){if(topicIds[pos])recordTopicSeen("alias",topicIds[pos]);if(deck[pos]?.word){recordQuickSeen("alias",deck[pos]?.word);if(!topicIds.length)setReview(old=>old.includes(deck[pos]?.word)?old:[...old,deck[pos]?.word]);}}},[phase,pos,topicIds,deck]);
 const team=turn%2,valid=!!normalizeCompany(company)&&teams.every(n=>n.trim())&&teams[0].trim().toLowerCase()!==teams[1].trim().toLowerCase();
 const reset=(selected?:readonly TopicCard[])=>{if(!valid)return;if(constructorMode&&!selected){setPhase("setup");return;}if(!selected&&!available){setPhase("setup");return;}setReview([]);saveCompany(company);setTeams(teams.map(n=>n.trim()));setScore([0,0]);setTurn(0);setEarned(0);setPos(0);setDeck(selected?selected.map(c=>({word:c.prompt,forbidden:[...(c.forbidden??[])]})):quickDeck("alias",moodPrompts("alias",mood),c=>c.word));setTopicIds(selected?selected.map(c=>c.id):[]);setDeadline(null);setPhase("ready")};
 const advance=(right:boolean)=>{if(phase!=="play"||deadline===null||Date.now()>=deadline||pos>=deck.length||shown.current!==pos)return;shown.current=null;if(right){setScore(s=>s.map((n,i)=>i===team?n+1:n));setEarned(n=>n+1)};setPos(p=>consumeExposedCard(p,pos,deck.length));if(pos+1>=deck.length){setDeadline(null);setPhase("summary")}};
 const scoreboard=<SceneStandings compact names={teams} scores={score} active={phase==="done"?undefined:team} final={phase==="done"}/>;
 if(phase==="setup")return <><TeamCompany names={company} count={2} onChange={n=>{setCompany(n);setTeams(companyTeamNames(n,2,24));}}/><div className="pg-panel"><div className="pg-label">Названия команд</div>{teams.map((n,i)=><div className="pg-name" key={i}><span>{i+1}</span><input aria-label={"Название команды "+(i+1)} maxLength={24} value={n} onChange={e=>setTeams(teams.map((x,j)=>i===j?e.target.value:x))}/></div>)}</div><div className="pg-panel"><div className="pg-label">Время на ход</div><Durations values={[30,60,90]} current={duration} onChange={setDuration}/><div className="pg-label pg-space">Ходов на команду</div><div className="pg-options">{[2,3,4].map(n=><button key={n} className={n===rounds?"pg-selected":""} aria-pressed={n===rounds} onClick={()=>setRounds(n)}>{n}</button>)}</div></div>{constructorMode?<TopicConstructor game="alias" rosterKey={JSON.stringify(company)} disabled={!valid} onStart={cards=>reset(cards)}/>:<><QuickDeckNotice game="alias" prompts={prompts}/><Primary setupStart disabled={!valid||!available} onClick={()=>reset()}>Играть</Primary></>}</>;
 if(phase==="ready")return <>{scoreboard}<div className="pg-stage"><div className="pg-step">ХОД {turn+1} / {rounds*2}</div><h2>{teams[team]}</h2><p>Передайте телефон объясняющему. Он видит слово и три запретных подсказки, остальные слушают.</p><Primary onClick={()=>{if(!takeTransition())return;setReview([]);setEarned(0);setDeadline(Date.now()+duration*1000);setPhase("play")}}>Начать <Timer size={20}/></Primary></div></>;
 if(phase==="play"&&deck[pos])return <>{scoreboard}<div className="pg-stage"><TimerBadge seconds={left}/><div className="pg-step">{teams[team]} · +{earned}</div><div className="pg-alias-card" key={pos}><small>КАРТОЧКА {pos+1}</small><h2>{deck[pos].word}</h2><div className="pg-label" style={{justifyContent:"center"}}>ЗАПРЕЩЁННЫЕ СЛОВА</div><div className="pg-list">{deck[pos].forbidden.map(x=><span key={x} style={{textDecoration:"line-through",color:"#ffb6ac"}}>{x}</span>)}</div></div><div className="pg-actions pg-play-actions"><button className="pg-secondary" onClick={()=>advance(false)}><SkipForward size={20}/> Пропустить</button><Primary onClick={()=>advance(true)}><Check size={20}/> Угадали</Primary></div><ConfirmEnd confirmLabel="Закончить ход" onConfirm={finishTurn}>Закончить ход</ConfirmEnd></div></>;
 if(phase==="summary")return <>{scoreboard}<div className="pg-stage"><h2>+{earned} за ход</h2><p>{pos>=deck.length?"Все карточки сыграны.":teams[team]+" закончили объяснять."}</p><Primary onClick={()=>{if(phase!=="summary"||!takeTransition())return;if(turn+1>=rounds*2||pos>=deck.length)setPhase("done");else{setTurn(n=>n+1);setPhase("ready")}}}>Продолжить <ArrowRight size={20}/></Primary>{!topicIds.length&&<QuickTurnReview key={turn} game="alias" prompts={review}/>}</div></>;
 return <>{scoreboard}<div className="pg-stage"><div className="pg-big-icon">🏆</div><h2>{score[0]===score[1]?"Ничья!":teams[score[0]>score[1]?0:1]+" побеждает!"}</h2><Primary onClick={()=>reset()}><RotateCcw size={20}/> Реванш</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Настройки</button></div></>;
}
function Never({constructorMode=false}:{constructorMode?:boolean}){
 const mood=useContext(MoodContext);useQuickFeedbackRevision();const prompts=moodPrompts("never",mood),available=quickDeckStats("never",prompts).available;
 const [players,setPlayers]=useRosterState(()=>rosterForGame(3,3));
 const [phase,setPhase]=useState<"setup"|"question"|"handoff"|"vote"|"result"|"done">("setup");
 const [deck,setDeck]=useState(()=>quickDeck("never",prompts,s=>s)),[pos,setPos]=useState(0),[seat,setSeat]=useState(0);
 const [topicIds,setTopicIds]=useState<string[]>([]);
 const [votes,setVotes]=useState<number[]>([]),[played,setPlayed]=useState(0),[positive,setPositive]=useState(0);
 const takeAction=useCommittedActionGuard(phase+":"+pos+":"+seat);
 const names=(normalizePlayers(players)?normalizeCompany(players):null);
 const reset=(selected?:readonly TopicCard[])=>{if(!names)return;if(constructorMode&&!selected){setPhase("setup");return;}const nextDeck=selected?selected.map(c=>c.prompt):quickDeck("never",prompts,s=>s);if(!nextDeck.length){setPhase("setup");return;}saveCompany(names);setPlayers(names);setDeck(nextDeck);setTopicIds(selected?selected.map(c=>c.id):[]);setPos(0);setSeat(0);setVotes([]);setPlayed(0);setPositive(0);setPhase("question")};
 useEffect(()=>{if(phase==="question"){if(topicIds[pos])recordTopicSeen("never",topicIds[pos]);if(deck[pos])recordQuickSeen("never",deck[pos]);}},[phase,pos,topicIds,deck]);
 const next=()=>{if((phase!=="question"&&phase!=="result")||!takeAction())return;if(pos+1>=deck.length)setPhase("done");else{setPos(n=>n+1);setVotes([]);setSeat(0);setPhase("question")}};
 usePartyStage(phase,["handoff","vote"].includes(phase)?seat+1:pos+1,["handoff","vote"].includes(phase)?players.length:undefined,["handoff","vote"].includes(phase)?"Голос":"Карточка");
 const vote=(v:number)=>{if(phase!=="vote"||!takeAction())return;const a=[...votes,v];setVotes(a);if(seat+1===players.length){setPlayed(n=>n+1);setPositive(n=>n+a.filter(x=>x===1).length);setPhase("result")}else{setSeat(n=>n+1);setPhase("handoff")}};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/>{constructorMode?<TopicConstructor game="never" rosterKey={JSON.stringify(players)} disabled={!names} onStart={cards=>reset(cards)}/>:<><QuickDeckNotice game="never" prompts={prompts}/><Primary setupStart disabled={!names||!available} onClick={()=>reset()}>Начать</Primary></>}</>;
 if(phase==="done")return <div className="pg-stage"><div className="pg-big-icon">🙈</div><h2>Вот это история!</h2><p>Обсудили {played} карточек. Всего ответов «Было»: {positive}. Все голоса остались анонимными.</p><Primary onClick={()=>reset()}><RotateCcw size={20}/> Ещё партия</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить игроков</button></div>;
 if(phase==="question")return <div className="pg-stage"><div className="pg-step">КАРТОЧКА {pos+1} / {deck.length}</div><h2>Я никогда не…<br/>{neverPromptBody(deck[pos])}</h2><Primary onClick={()=>{if(!takeAction())return;setVotes([]);setSeat(0);setPhase("handoff")}}>Тайное голосование</Primary><button className="pg-ghost" onClick={next}>Пропустить вопрос</button><button className="pg-ghost" onClick={()=>{if(takeAction())setPhase("done")}}>Итоги партии</button>{!topicIds.length&&<QuickCardFeedback key={pos} game="never" prompt={deck[pos]}/>}</div>;
 if(phase==="handoff")return <div className="pg-stage"><div className="pg-step">ГОЛОС {seat+1}/{players.length}</div><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[seat]}</h2><p>Только игрок видит свой выбор. Имена в результатах не показываются.</p><Primary onClick={()=>{if(takeAction())setPhase("vote")}}>Мне можно смотреть</Primary></div>;
 if(phase==="vote")return <div className="pg-stage"><h2>Бывало такое?</h2><p>{neverPromptBody(deck[pos])}</p><Primary onClick={()=>vote(1)}>Да, бывало</Primary><button className="pg-secondary" onClick={()=>vote(0)}>Нет, никогда</button><button className="pg-ghost" onClick={()=>vote(-1)}>Не хочу отвечать</button></div>;
 const yes=votes.filter(x=>x===1).length,no=votes.filter(x=>x===0).length;
 return <div className="pg-stage"><div className="pg-big-icon">😎</div><h2>{yes} из {yes+no} ответивших</h2><p>Признались, что такое было. {votes.length-yes-no?("Воздержались: "+(votes.length-yes-no)+"."):""}</p><AnonymousResult yes={yes} no={no} pass={votes.length-yes-no}/><Primary onClick={next}>Следующая карточка <ArrowRight size={20}/></Primary><button className="pg-ghost" onClick={()=>{if(takeAction())setPhase("done")}}>Итоги партии</button>{!topicIds.length&&<QuickCardFeedback key={pos} game="never" prompt={deck[pos]}/>}</div>;
}
function TwoTruths({constructorMode=false}:{constructorMode?:boolean}){
 const mood=useContext(MoodContext);
 type Phase="setup"|"author-handoff"|"write"|"question"|"vote-handoff"|"vote"|"result"|"done";
 const [players,setPlayers]=useRosterState(()=>rosterForGame(3,3)),[phase,setPhase]=useState<Phase>("setup");
 const [author,setAuthor]=useState(0),[seat,setSeat]=useState(0),[statements,setStatements]=useState(["","",""]),[lie,setLie]=useState(-1);
 const [votes,setVotes]=useState<number[]>([]),[score,setScore]=useState<number[]>([]),[delta,setDelta]=useState<number[]>([]);
 const [customIdeas,setCustomIdeas]=useState<readonly TopicCard[]>([]);
 useEffect(()=>{if(phase==="write"&&customIdeas[author])recordTopicSeen("lie",customIdeas[author].id);},[phase,author,customIdeas]);
 const [idea,setIdea]=useState(""),ideaQueue=useRef<string[]>([]),liePrompts=moodPrompts("lie",mood);
 const nextIdea=()=>{if(!ideaQueue.current.length)ideaQueue.current=quickDeck("lie",liePrompts,s=>s);const prompt=ideaQueue.current.shift();if(prompt)setIdea(prompt);};
 useEffect(()=>{if(phase==="write"&&idea)recordQuickSeen("lie",idea);if(phase==="write"&&customIdeas[author]?.prompt)recordQuickSeen("lie",customIdeas[author].prompt);},[phase,idea,author,customIdeas]);
 usePartyStage(phase,author+1,players.length,"Раунд");
 useEffect(()=>{setIdea("");},[author,phase]);
 const names=(normalizePlayers(players)?normalizeCompany(players):null);
 const reset=(selected?:readonly TopicCard[])=>{if(!names)return;if(constructorMode&&!selected){setPhase("setup");return;}if(selected&&selected.length!==names.length)return;setCustomIdeas(selected??[]);ideaQueue.current=[];saveCompany(names);setPlayers(names);setAuthor(0);setSeat(0);setStatements(["","",""]);setLie(-1);setVotes([]);setScore(names.map(()=>0));setDelta([]);setPhase("author-handoff")};
 const beginVotes=()=>{if(!validStatements(statements,lie))return;const order=shuffleParty([0,1,2]);setStatements(order.map(i=>statements[i].trim()));setLie(order.indexOf(lie));setVotes(players.map(()=>-1));setSeat(author===0?1:0);setPhase("question")};
 const vote=(choice:number)=>{const a=votes.map((v,i)=>i===seat?choice:v);setVotes(a);let next=seat+1;if(next===author)next++;if(next>=players.length){const d=scoreLie(a,lie,author);setDelta(d);setScore(s=>s.map((n,i)=>n+d[i]));setPhase("result")}else{setSeat(next);setPhase("vote-handoff")}};
 const next=()=>{if(author+1>=players.length){setStatements(["","",""]);setLie(-1);setPhase("done");return}setStatements(["","",""]);setLie(-1);setVotes([]);setAuthor(i=>i+1);setPhase("author-handoff")};
 if(phase==="setup")return <><NameSetup players={players} setPlayers={setPlayers}/>{constructorMode?<><p>Одна тематическая идея каждому игроку. Сами утверждения пишет игрок.</p><TopicConstructor game="lie" rosterKey={JSON.stringify(players)} countOptions={[players.length]} disabled={!names} onStart={cards=>reset(cards)}/></>:<Primary setupStart onClick={()=>reset()} disabled={!names}>Играть</Primary>}</>;
 if(phase==="done")return <div className="pg-stage"><div className="pg-big-icon">🏆</div><h2>Мастера блефа</h2><ScoreList players={players} points={score}/><Primary onClick={()=>reset()}><RotateCcw size={20}/> Новая партия</Primary><button className="pg-ghost" onClick={()=>setPhase("setup")}>Изменить игроков</button></div>;
 if(phase==="author-handoff")return <div className="pg-stage"><div className="pg-step">РАУНД {author+1}/{players.length}</div><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[author]}</h2><p>Напиши два факта о себе и одну выдумку. Остальные отвернитесь.</p><Primary onClick={()=>setPhase("write")}>Готов писать</Primary><button className="pg-ghost" onClick={next}>Пропустить мой раунд</button></div>;
 if(phase==="write")return <div className="pg-stage"><div className="pg-step">ЛИЧНАЯ КАРТОЧКА · {players[author]}</div><h2>Две правды и ложь</h2><p>Напиши три разных утверждения. Отметь ровно одно как ложь; порядок перемешается автоматически.</p><div className="pg-idea">{customIdeas.length?<p role="status"><strong>Твоя тема:</strong> {customIdeas[author]?.prompt}</p>:<><button type="button" className="pg-secondary" disabled={!liePrompts.length} onClick={nextIdea}>💡 Подкинь идею</button>{idea&&<p role="status">{idea}</p>}</>}</div><div className="pg-lie-inputs">{statements.map((s,i)=><div className="pg-lie-row" key={i}><textarea rows={2} maxLength={100} aria-label={"Утверждение "+(i+1)} placeholder={"Утверждение "+(i+1)} value={s} onChange={e=>setStatements(old=>old.map((x,j)=>i===j?e.target.value:x))}/><button type="button" className={lie===i?"pg-secondary pg-lie-active":"pg-secondary"} aria-pressed={lie===i} onClick={()=>setLie(i)}>{lie===i?"✓ Ложь":"Отметить ложью"}</button></div>)}</div><Primary disabled={!validStatements(statements,lie)} onClick={beginVotes}><EyeOff size={20}/> Скрыть ответ</Primary><button className="pg-ghost" onClick={next}>Пропустить раунд</button></div>;
 if(phase==="question")return <div className="pg-stage"><div className="pg-step">АВТОР · {players[author]}</div><h2>Что здесь ложь?</h2><Dossier statements={statements}/><p>Прочитайте карточки вслух, обсудите и проголосуйте по очереди.</p><Primary onClick={()=>setPhase("vote-handoff")}>К голосованию</Primary></div>;
 if(phase==="vote-handoff")return <div className="pg-stage"><div className="pg-big-icon"><EyeOff/></div><h2>Телефон к {players[seat]}</h2><p>Покажи телефон только этому игроку. Не подсматривайте.</p><Primary onClick={()=>setPhase("vote")}>Мне можно смотреть</Primary></div>;
 if(phase==="vote")return <div className="pg-stage"><div className="pg-step">{players[seat]} · ТВОЙ ГОЛОС</div><h2>Где блеф?</h2><div className="pg-votes">{statements.map((s,i)=><button onClick={()=>vote(i)} key={i}>{i+1}. {s}</button>)}</div><button className="pg-ghost" onClick={()=>vote(-1)}>Воздержаться</button></div>;
 return <div className="pg-stage"><div className="pg-big-icon">🃏</div><h2>Ложь раскрыта!</h2><Dossier statements={statements} lie={lie}/><SceneStandings names={players.map((p,i)=>i===author?p+" · автор":p)} scores={score} delta={delta}/><Primary onClick={next}>Следующий раунд <ArrowRight size={20}/></Primary></div>;
}
export default function PartyGames({game,onBack,nightMood}:{game:PartyGame;onBack:()=>void;nightMood?:Mood}){
 const m=meta[game];const [showRules,setShowRules]=useState(false),[stage,setStage]=useState<StageInfo>({phase:"setup"}),[mood,setMood]=useState<Mood>(nightMood??defaultTusnyaMood());
 const [constructorMode,setConstructorMode]=useState(false),[spyPhotoMode,setSpyPhotoMode]=useState(false);
 const photoMode=game==="spy"&&!nightMood&&isTusnya()&&spyPhotoMode&&!constructorMode;
 const [askExit,setAskExit]=useState(false),cancelExit=useRef<HTMLButtonElement>(null),backRef=useRef<HTMLButtonElement>(null);
 const active=stage.phase!=="setup"&&stage.phase!=="done",setup=stage.phase==="setup";
 const launchRecorded=useRef(false);useEffect(()=>{if(setup)launchRecorded.current=false;else if(active&&!launchRecorded.current&&(!photoMode||stage.phase!=="photo-loading"&&stage.phase!=="photo-error")){launchRecorded.current=true;markGameLaunched(game,photoMode?undefined:constructorMode?"constructor":mood);}},[active,setup,game,mood,constructorMode,photoMode,stage.phase]);
 const requestExit=()=>{if(active)setAskExit(true);else onBack();};
 const closeExit=()=>{setAskExit(false);requestAnimationFrame(()=>backRef.current?.focus());};
 useEffect(()=>{setShowRules(false);if(stage.phase!=="setup")window.scrollTo({top:0,left:0,behavior:"instant"});},[stage.phase]);
 useEffect(()=>{if(!askExit)return;cancelExit.current?.focus();const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();closeExit();}};window.addEventListener("keydown",esc);return ()=>window.removeEventListener("keydown",esc);},[askExit]);
 const body=game==="spy"?<Spy key="spy" constructorMode={constructorMode} photoMode={photoMode}/>:game==="charades"?<Charades key="charades" constructorMode={constructorMode}/>:game==="who"?<Who key="who" constructorMode={constructorMode}/>:game==="truth"?<TruthDare key="truth" constructorMode={constructorMode}/>:game==="five"?<FiveSeconds key="five" constructorMode={constructorMode} paused={askExit}/>:game==="alias"?<Alias key="alias" constructorMode={constructorMode}/>:game==="never"?<Never key="never" constructorMode={constructorMode}/>:<TwoTruths key="lie" constructorMode={constructorMode}/>;
 const art=tusnyaGameArt(game);
 const progress=stage.total&&stage.step?Math.min(1,stage.step/stage.total):0;
 return <section className="pg-root" data-game={game} data-phase={stage.phase} aria-label={m.title}>
  <div inert={askExit}>
   <header className="pg-header"><button type="button" ref={backRef} className="pg-round-icon" onClick={requestExit} aria-label="Назад"><ArrowLeft size={22}/></button><span>{setup?"ТУСНЯ / НОВАЯ ПАРТИЯ":m.title}</span><button type="button" className="pg-round-icon" onClick={()=>setShowRules(s=>!s)} aria-label="Правила" aria-expanded={showRules}>?</button></header>
   {setup?<div className="pg-intro"><span className="pg-kicker"><Flame size={14}/>{m.tag}</span><div className="pg-headline"><h1>{m.title}</h1><span className="pg-cover"><img src={art} alt="" width={76} height={76}/></span></div><p>{m.sub}</p><details className="pg-quick-rules"><summary>Как играть <ArrowRight size={17}/></summary><p>{m.rules}</p></details>{!nightMood&&!constructorMode&&<SetupJump scope=".pg-root"/>}</div>:
    <div className="pg-status" aria-live="polite"><div className="pg-status-icon"><img src={art} alt="" width={44} height={44}/></div><div className="pg-status-main"><strong>{stageLabel(stage.phase)}</strong>{stage.step!==undefined&&<small>{stage.label??"Этап"} {stage.step}{stage.total?"/"+stage.total:""}</small>}{progress>0&&<div className="pg-progress" aria-hidden="true"><i style={{transform:`scaleX(${progress})`}}/></div>}</div><span className="pg-status-local"><Flame size={15}/> {photoMode?"Фотолокации":constructorMode?"Свои темы":moodLabel[mood]}</span></div>}
   {showRules&&<div className="pg-panel pg-rules"><strong>Как играть</strong><p>{m.rules}</p><button type="button" className="pg-ghost" onClick={()=>setShowRules(false)}>Понятно</button></div>}
   <div className="pg-body">{setup&&game==="spy"&&!nightMood&&isTusnya()&&<div className="pg-panel spy-photo-selector"><div className="pg-label">Формат локаций</div><button className={!photoMode?"pg-primary":"pg-secondary"} aria-pressed={!photoMode} onClick={()=>setSpyPhotoMode(false)}>Обычные локации</button><button className={photoMode?"pg-primary":"pg-secondary"} aria-pressed={photoMode} onClick={()=>{setConstructorMode(false);setSpyPhotoMode(true)}}>Фотолокации · 5 реальных фото</button>{photoMode&&<p className="pg-field-hint">Отдельная колода без мемов и тематической подмешки. Честные игроки видят фото, шпион — нет.</p>}</div>}{setup&&!photoMode&&!nightMood&&["never","truth","who","charades","five","alias","spy","lie"].includes(game)&&isTusnya()&&<button type="button" className="pg-ghost" aria-pressed={constructorMode} onClick={()=>setConstructorMode(v=>!v)}>{constructorMode?"Вернуться к обычной колоде":"Конструктор тем · пилот"}</button>}{setup&&!photoMode&&!constructorMode&&!nightMood&&<MoodCards value={mood} onChange={setMood}/>}<MoodContext.Provider value={mood}><StageContext.Provider value={setStage}>{body}</StageContext.Provider></MoodContext.Provider></div>
  </div>
  {askExit&&<div className="pg-dialog-shade"><div className="pg-dialog" role="dialog" aria-modal="true" aria-label="Закончить игру"><h2>Выйти из игры?</h2><p>Текущая партия не сохранится.</p><button type="button" ref={cancelExit} className="pg-primary" onClick={closeExit}>Продолжить игру</button><button type="button" className="pg-secondary" onClick={onBack}>Выйти из партии</button></div></div>}
 </section>;
}
