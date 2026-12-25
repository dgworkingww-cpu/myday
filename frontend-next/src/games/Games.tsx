import MediaCredit from "./MediaCredit";
import QuestionRevealMedia from "./QuestionRevealMedia";
import {predictionReveal} from "../../../supabase/functions/myday-svoyak/reveal-media.ts";
import {manualLocal44} from "./local-editorial-44";
import {manualLocal42} from "./local-editorial-42";
import {manualLocal41} from "./local-editorial-41";
import {manualLocal40} from "./local-editorial-40";
import {manualLocal39} from "./local-editorial-39";
import {useRosterState,useEveningRoster} from "./EveningRosterContext";
import SvoyakLocalPreferences from "./SvoyakLocalPreferences";
import QuickCardFeedback from "./QuickCardFeedback";
import {readQuickFeedback, readQuickHistory, recordQuickSeen} from "./quick-deck-history";
import {preferLocalBoardSeed, localSeenId} from "./svoyak-local-feedback";
import {typedLocalCorrect} from "./svoyak";
import {manualLocal33} from "./local-editorial-33";
import {manualLocal35} from "./local-editorial-35";
import {MultimediaClueV16} from "./MultimediaClueV16";
import {pilotMedia} from "./multimedia-v16-model";
import {markGameLaunched,defaultTusnyaMood} from "./catalog-preferences";
import {Themes24,moodContext24,validThemes24} from "./Themes24";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, CircleHelp, Clock3, Flag, Gamepad2, RotateCcw, Sparkles, Trophy, Users, X, Radio } from "lucide-react";
import Online from "./Online";
import PlayerBoard from "./PlayerBoard";
import { SceneFormat } from "./SvoyakScene";
import PrivateMedia from "./PrivateMedia";
import CompanySvoyak from "./CompanySvoyak";
import VisualRound from "./VisualRound";
import {gameKey,isTusnya} from "./game-brand";
import {companyTeamNames,nextPlayerName,normalizeCompany,readCompany,rosterForGame,saveCompany} from "./sessionRoster";
import {TeamCompany} from "./CompanyPanel";
import "./tusnya-svoyak-show.css";
import { ClueArt } from "./ClueArt";
import { localDeck } from "./local-youth";
import { auctionMax, BEST_KEY, cellValue, CLUE_COUNT, eventAt, FINAL_SECONDS, finalMax, newGame, optionsOrder, play, restore, STORAGE_KEY, TIMER_SECONDS, type Action, type Clue, type Game, type Mode } from "./svoyak";
import "./games.css";
import { useQuestionVoice, VoiceControls } from "./QuestionVoice";
import { ClueMedia } from "./ClueMedia";
import CluePhoto from "./CluePhoto";
import {legacyVisualPhoto,legacyPromptPhoto,tusnyaCluePrompt} from "./legacy-visual";
import MoodCards,{type Mood} from "./MoodCards";

const signed = (n:number)=>n>0?"+"+n:n<0?"−"+Math.abs(n):"0";
const store = (k:string,v:string)=>{try {localStorage.setItem(gameKey(k),v);} catch { /* Still playable without storage. */ }};
const read = (k:string)=>{try{return localStorage.getItem(gameKey(k));}catch{return null;}};
const initial = ()=>{try {return restore(JSON.parse(read(STORAGE_KEY)??"null"));} catch {return null;}};
const record = ()=>Math.max(0,Number(read(BEST_KEY))||0);
const namesDefault=["Команда 1","Команда 2","Команда 3","Команда 4"];

const keyHint=["А","Б","В","Г"];
const specialMeta={
 double:{tag:"ДВОЙНОЙ ХОД",title:"Удваиваем очки",detail:"Правильный ответ принесёт вдвое больше. Ошибка столько же отнимет."},
 auction:{tag:"АУКЦИОН",title:"Сколько ставишь?",detail:"Сначала ставка, потом вопрос. На кону только игровые очки."},
 mystery:{tag:"КОТ В МЕШКЕ",title:"Вопрос с подвохом",detail:"Тема откроется только после выбора отвечающего."},
};

export default function Games({inviteCode,nightMood,onCatalog}:{inviteCode?:string;nightMood?:Mood;onCatalog?:()=>void}={}){
 const locked=useEveningRoster();
 const allowCompanyPacks=isTusnya()&&!nightMood&&!locked;
 const [incomingCode,setIncomingCode]=useState(inviteCode);
 const [game,setGame]=useState<Game|null>(()=>nightMood?null:initial());
 const [chosenView,setView]=useState<"lobby"|"setup"|"game"|"online"|"private"|"visual"|"company">(()=>isTusnya()&&incomingCode?"online":"lobby");
 const view=chosenView==="company"&&!allowCompanyPacks?"lobby":chosenView;
 useEffect(()=>{if(chosenView==="company"&&!allowCompanyPacks)setView("lobby");},[chosenView,allowCompanyPacks]);
 const [mode,setMode]=useState<Mode>(()=>isTusnya()&&readCompany()?"party":"solo");
 const [mood,setMood]=useState<Mood>(nightMood??(isTusnya()?defaultTusnyaMood():"party"));
 const [themes24,setThemes24]=useState<string[]>([]); const [consent24,setConsent24]=useState(nightMood==="spicy");
 const [company,setCompany]=useRosterState(()=>rosterForGame(2,2));
 const [size,setSize]=useState(()=>isTusnya()?Math.min(4,locked?.length??readCompany()?.length??2):2);
 const [teamNames,setTeamNames]=useState(()=>isTusnya()?companyTeamNames(locked??rosterForGame(2,2),Math.min(4,locked?.length??readCompany()?.length??2)):namesDefault);
 const [timer,setTimer]=useState(true);
 const [answerSeconds,setAnswerSeconds]=useState(30);
 const [now,setNow]=useState(Date.now);
 const [stake,setStake]=useState("");
 const [chosen,setChosen]=useState(0);
 const [written,setWritten]=useState("");
 const [confirmReset,setConfirmReset]=useState(false);
 const [best,setBest]=useState(record);
 const heading=useRef<HTMLHeadingElement>(null);
 const dispatch=(a:Action)=>{setNow(Date.now());setGame(g=>g?play(g,a):g);};
 const {groups:board,final:finalQuestion}=localDeck(game);
 const clueAt=(id:number):Clue=>id===CLUE_COUNT?finalQuestion:board[Math.floor(id/5)].clues[id%5];
 const mediaRef=useRef<HTMLMediaElement|null>(null);
 const phase=game?.phase;
 const turn=game?.turn;
 useEffect(()=>setWritten(""),[game?.seed,turn?.id,turn?.player]);
 const audible=view==="game"&&!!turn&&(phase==="clue"||phase==="finalClue");
 const voiceId=audible&&turn?game?.seed+":"+turn.id+":"+turn.player:null;
 const pilot=audible&&turn?pilotMedia(clueAt(turn.id)):undefined;
 const [pilotReady,setPilotReady]=useState<string|null>(null);
 const pilotOpened=!!turn?.deadline&&!turn.reading;
 const pilotGate=!pilot||pilotReady===voiceId||pilotOpened;
 const currentClue=turn?clueAt(turn.id):null;
 const plainPhoto=currentClue&&!pilot?(currentClue.photo??(isTusnya()?(legacyVisualPhoto(currentClue.visual)??legacyPromptPhoto(currentClue.prompt)):undefined)):undefined;
 const photoKey=turn&&plainPhoto?game?.seed+":"+turn.id+":"+turn.player+":"+plainPhoto:null;
 const [photoReady,setPhotoReady]=useState<string|null>(null);
 // A saved, already-started timer keeps its original deadline. A new photo clue
 // cannot start the timer or accept an answer while the required image is missing.
 const photoGate=!isTusnya()||!photoKey||photoReady===photoKey||pilotOpened;
 const answerGate=pilotGate&&photoGate;
 const photoLoaded=(ready:boolean)=>setPhotoReady(ready?photoKey:null);
 const voice=useQuestionVoice(voiceId,audible&&turn?(isTusnya()?tusnyaCluePrompt(clueAt(turn.id).prompt):clueAt(turn.id).prompt):null);
 useEffect(()=>{
  if(!turn?.reading||!voiceId||voice.completed!==voiceId||clueAt(turn.id).djUrl||clueAt(turn.id).media||pilot||!photoGate)return;
  dispatch({type:"read",id:turn.id,player:turn.player,now:Date.now()});
 },[turn?.reading,voiceId,voice.completed,photoGate]);
 useEffect(()=>{
  if(!isTusnya()||view!=="game"||!game)return;
  if(phase==="end")recordQuickSeen("svoyak",localSeenId(finalQuestion.prompt));
  else if(turn&&(phase==="clue"||phase==="result"))recordQuickSeen("svoyak",localSeenId(clueAt(turn.id).prompt));
 },[view,phase,game?.seed,game?.edition,turn?.id]);
 const activeClock = !!turn?.deadline && view==="game" && (phase==="clue" || phase==="finalClue");
 const remaining=activeClock&&turn?Math.max(0,Math.ceil((turn.deadline-now)/1000)):0;
 const newBest=game?.phase==="end"&&game.mode==="solo"?Math.max(0,game.teams[0].score):0;

 useEffect(()=>{if(game&&!nightMood)store(STORAGE_KEY,JSON.stringify(game));},[game]);
 useEffect(()=>{if(newBest>best&&!nightMood){store(BEST_KEY,String(newBest));setBest(newBest);}},[newBest,best]);
 useEffect(()=>{
  if(!activeClock||!turn)return;
  const tick=()=>{
   const ts=Date.now();
   setNow(ts);
   if(ts>=turn.deadline)setGame(g=>g?play(g,{type:"answer",correct:(()=>{const deck=localDeck(g);return turn.id===CLUE_COUNT?deck.final.answer:deck.groups[Math.floor(turn.id/5)].clues[turn.id%5].answer;})(),selection:null,now:ts,id:turn.id,player:turn.player}):g);
  };
  tick();
  const interval=window.setInterval(tick,150);
  document.addEventListener("visibilitychange",tick);
  return ()=>{window.clearInterval(interval);document.removeEventListener("visibilitychange",tick);};
 },[activeClock,turn]);
 useEffect(()=>{
  heading.current?.focus({preventScroll:true});
  if(view==="game")window.scrollTo({top:0,left:0,behavior:"instant"});
 },[view,phase,turn?.id]);
 useEffect(()=>{
  setStake("");
  if(phase==="special"&&game)setChosen((game.active+1)%game.teams.length);
 },[phase,game?.active,turn?.id,game?.finalIndex]);

 const validCompany=!isTusnya()||mode!=="party"||!!normalizeCompany(company)&&teamNames.slice(0,size).every(n=>n.trim())&&new Set(teamNames.slice(0,size).map(n=>n.trim().slice(0,22).toLocaleLowerCase("ru"))).size===size;
 function updateCompany(names:readonly string[],teamCount=size){if(locked&&teamCount>locked.length)return;const next=[...(locked??names)];while(next.length<teamCount)next.push(nextPlayerName(next));setCompany(next);setTeamNames(companyTeamNames(next,teamCount));}
 function changeSize(n:number){if(locked&&n>locked.length)return;setSize(n);if(isTusnya())updateCompany(company,n);}
 function start(){
  if(!validCompany||(isTusnya()&&(!validThemes24(moodContext24(mood),themes24,6)||mood==="spicy"&&!consent24)))return;
  if(isTusnya()&&mode==="party")saveCompany(company);
  const seed=Math.floor(Math.random()*0x100000000);
  const localMood=mood==="holiday"?"holiday":mood==="memes"?"stream":mood==="spicy"?"hot":mood==="smart"?"smart":mood==="mix"?"mix":"party";
  const base=newGame(mode,isTusnya()&&mode==="solo"?namesDefault:teamNames.slice(0,size),timer,seed,answerSeconds,isTusnya()?"party-inline-v42":"party-inline-2026",isTusnya()?localMood:undefined,isTusnya()?themes24:undefined);
  setGame(isTusnya()?preferLocalBoardSeed(base,localDeck,readQuickFeedback("svoyak"),readQuickHistory("svoyak")):base);
  if(isTusnya())markGameLaunched("svoyak",mood);
  setNow(Date.now());
  setConfirmReset(false);
  setView("game");
 }
 function openSetup(){setConfirmReset(false);if(isTusnya()){setMood(nightMood??defaultTusnyaMood());setThemes24([]);setConsent24(nightMood==="spicy");const saved=locked??readCompany();if(saved){const count=Math.min(4,saved.length);setSize(count);setMode("party");updateCompany(saved,count);}}setView("setup");}
 const back=<button type="button" className="game-back" onClick={()=>{setView("lobby");setConfirmReset(false);}}><ArrowLeft size={17} aria-hidden="true"/>{isTusnya()?"К «Свояку»":"К играм"}</button>;
 const title=(s:string,key?:string)=> <h2 key={key} tabIndex={-1} ref={heading}>{s}</h2>;
 const rules=<details className="game-rules"><summary><CircleHelp size={18} aria-hidden="true"/> Правила</summary>
  <p>Выбери тему и цену. Верно — плюс очки, неверно — минус. Пропуск и тайм-аут в обычном раунде не штрафуются.</p>
  <p>В компании играете по очереди на одном устройстве. После всех 30 клеток каждый делает ставку на финал. Ошибка или тайм-аут в финале отнимают ставку. Ставить можно и 0.</p>
 </details>;
 if(view==="company"&&allowCompanyPacks)return <CompanySvoyak onBack={()=>setView("lobby")}/>;
 if(view==="visual")return <VisualRound onBack={()=>setView("lobby")}/>;
 if(view==="private")return <PrivateMedia onBack={()=>setView("lobby")}/>;
 if(view==="online")return <Online inviteCode={incomingCode} onBack={()=>{setIncomingCode(undefined);setView("lobby");}}/>;
 if(view==="lobby")return <div className="games-zone sv-studio">{onCatalog&&<button type="button" className="game-back" data-sv-catalog onClick={onCatalog}><ArrowLeft size={17} aria-hidden="true"/>Все игры</button>}
  <article className="game-card studio-cover">
   <div className="studio-banner"><span><Radio size={14}/> ИГРОВАЯ СТУДИЯ</span><strong>03<span> / СЕЗОН</span></strong></div>
   {title("Свояк")}
   <p>{isTusnya()?"Мемы, неожиданные вопросы, видео и музыка. Играйте по коду или передавайте телефон по кругу.":"Три раунда, Шлакоблокунь и кнопка, которую друзья нажмут раньше тебя. Или нет."}</p>
   {!nightMood&&<div className="studio-cover-controls"><button type="button" className="game-primary" onClick={()=>setView("online")}><Users size={18} aria-hidden="true"/> Онлайн с друзьями <ChevronRight size={17} aria-hidden="true"/></button><small>2–4 человека · каждый со своего телефона</small></div>}
  </article>
  <article className="game-card studio-offline">
   <div className="studio-eyebrow"><Gamepad2 size={16}/> На одном телефоне</div>
   <p>Соло или по очереди. Без комнаты и кода.</p>
   <div className="game-cover-actions">
    {game&&game.phase!=="end"?<><button type="button" className="game-ghost" onClick={()=>{setNow(Date.now());setView("game");}}>Продолжить <ArrowRight size={17} aria-hidden="true"/></button><button type="button" className="game-ghost" onClick={openSetup}>Новая партия</button></>:<button type="button" className="game-ghost" onClick={openSetup}>Играть <ArrowRight size={17} aria-hidden="true"/></button>}
   </div>
  </article>
  {allowCompanyPacks&&<article className="game-card studio-offline"><div className="studio-eyebrow"><Users size={16}/> Свояк про своих</div><p>Создай свой мини-Свояк с вопросами и фото вашей компании. Хранение только на этом устройстве.</p><button type="button" className="game-ghost" onClick={()=>setView("company")}>Свои наборы <ArrowRight size={17}/></button></article>}
  {isTusnya()&&!nightMood&&<article className="game-card studio-offline"><div className="studio-eyebrow"><Sparkles size={16}/> Визуальный раунд</div><p>Соединяй фото, расставляй кадры, найди лишнее и проверяй память. Пять заданий, один общий счёт.</p><button type="button" className="game-ghost" onClick={()=>setView("visual")}>Визуальный раунд <ArrowRight size={17}/></button></article>}
  {!nightMood&&<details className="game-card studio-offline"><summary className="studio-eyebrow"><Radio size={16}/> Свои файлы · локальная игра</summary><p>Опциональный раунд из выбранных файлов: оригинал, реверс, 8-битный эффект, ускорение и замедление. Без загрузки в сеть.</p><button type="button" className="game-ghost" onClick={()=>setView("private")}>Свой медиараунд <ArrowRight size={17}/></button></details>}
  {best>0&&<div className="game-record"><Trophy size={18} aria-hidden="true"/> Твой рекорд соло <strong>{best}</strong></div>}
  {rules}
 </div>;
 if(view==="setup")return <form className="games-zone" onSubmit={e=>{e.preventDefault();if(game&&game.phase!=="end"&&!confirmReset)setConfirmReset(true);else start();}}>
  {back}
  <section className="game-card">
   <div className="game-kicker">НАСТРОЙКА ПАРТИИ</div>{title("Как играем?")}
   <div className="game-modes" role="group" aria-label="Режим">
    <button type="button" disabled={!!nightMood} aria-pressed={mode==="solo"} onClick={()=>{if(!locked)setMode("solo");}}><Gamepad2 size={20} aria-hidden="true"/><strong>Соло</strong><small>Побей свой рекорд</small></button>
    <button type="button" aria-pressed={mode==="party"} onClick={()=>setMode("party")}><Users size={20} aria-hidden="true"/><strong>Компания</strong><small>На одном телефоне</small></button>
   </div>
   {mode==="party"&&<div className="game-teams">
    <fieldset><legend>Сколько команд?</legend><div className="game-segments">{[2,3,4].map(n=><button type="button" key={n} aria-pressed={size===n} disabled={!!locked&&n>locked.length} onClick={()=>changeSize(n)}>{n}</button>)}</div></fieldset>
    {isTusnya()&&<TeamCompany names={company} count={size} min={size} onChange={n=>updateCompany(n)}/>}
    {teamNames.slice(0,size).map((name,i)=><label key={i}>Команда {i+1}<input value={name} readOnly={!!locked&&company.length===size} onChange={e=>{if(locked&&company.length===size)return;const value=e.target.value;setTeamNames(ns=>ns.map((s,j)=>j===i?value:s));if(!locked&&isTusnya()&&company.length===size)setCompany(ns=>ns.map((n,j)=>j===i?value:n));}} maxLength={22} placeholder={namesDefault[i]}/></label>)}{!validCompany&&<p role="status">Введите разные непустые имена и названия команд.</p>}
   </div>}
   {isTusnya()&&!nightMood&&<MoodCards confirmAdult={false} value={mood} onChange={m=>{setMood(m);setThemes24([]);setConsent24(false);}} choices={["holiday","party","memes","smart","spicy","mix"]} label="Какие вопросы хочется?"/>}
   {isTusnya()&&<Themes24 context={moodContext24(mood)} selected={themes24} set={setThemes24} required={6}/>}
   {isTusnya()&&<SvoyakLocalPreferences/>}
   {isTusnya()&&!nightMood&&mood==="spicy"&&<label className="game-stake"><input type="checkbox" checked={consent24} onChange={e=>setConsent24(e.target.checked)}/> Все игроки 18+ и согласны. Можно пропускать.</label>}
   <label className="game-toggle"><span><Clock3 size={18} aria-hidden="true"/> Вопросы на время</span><input type="checkbox" checked={timer} onChange={e=>setTimer(e.target.checked)}/></label>
   <VoiceControls voice={voice}/>
   {timer&&<label className="game-stake">Секунд на ответ<select className="local-answer-time" value={answerSeconds} onChange={e=>setAnswerSeconds(Number(e.target.value))}>{[10,15,20,25,30,45,60].map(n=><option key={n} value={n}>{n} с</option>)}</select></label>}
   {confirmReset&&<><p role="alert" className="game-caution">Новая партия заменит текущую. Уверен?</p>{isTusnya()&&<button type="button" className="game-ghost" onClick={()=>{setConfirmReset(false);setNow(Date.now());setView("game");}}>Нет, продолжить старую</button>}</>}
   <button className="game-primary" type="submit" disabled={!validCompany||(isTusnya()&&(!validThemes24(moodContext24(mood),themes24,6)||mood==="spicy"&&!consent24))}>{confirmReset?"Да, начать заново":"Открыть табло"}<ChevronRight size={19} aria-hidden="true"/></button>
  </section>
  {rules}
 </form>;
 if(!game)return <div className="games-zone">{back}<p>Сначала начни партию.</p></div>;
 const player=game.teams[turn?.player??(phase==="finalStake"?game.finalIndex:game.active)]??game.teams[0];
 const clue=turn?clueAt(turn.id):null;
 const event=turn?eventAt(turn.id,game.seed):undefined;
 const eventText=event?specialMeta[event]:null;
 const answer=(i:number|null,skip=false)=>{
  if(!turn||!clue)return;
  dispatch({type:"answer",selection:i,correct:clue.answer,now:Date.now(),id:turn.id,player:turn.player,skip});
 };
 const max=phase==="finalStake"?finalMax(game):turn?auctionMax(game,turn.id):100;
 const scoreStrip=isTusnya()?<PlayerBoard label="Счёт команд" compact={phase!=="end"} ended={phase==="end"} context={String(turn?.id??phase)}
  players={game.teams.map((team,i)=>({...team,
   status:team!==player?undefined:phase==="clue"||phase==="finalClue"?"Отвечает":phase==="board"||phase==="special"||phase==="finalStake"?"Ход":turn?.outcome==="correct"?"Верно":undefined,
   delta:phase==="end"?game.finalLog[i]?.delta:team!==player?undefined:turn?.outcome==="correct"?turn.stake:turn?.outcome==="wrong"?-turn.stake:undefined,
  }))}/>:<div className="game-score-strip" aria-label="Счёт команд">{game.teams.map((team,i)=><div className="game-score" data-current={player===team&&phase!=="end"} key={i}>
  <span>{team.name}</span><strong>{team.score<0?"−"+Math.abs(team.score):team.score}</strong></div>)}</div>;
 const answered=phase==="result";
 const typed=(game.edition==="party-inline-v21"||game.edition==="party-inline-v22"||game.edition==="party-inline-v23"||game.edition==="party-inline-v24"||game.edition==="party-inline-v25"||game.edition==="party-inline-v26"||game.edition==="party-inline-v27"||game.edition==="party-inline-v28"||game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&!!clue&&(((game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&manualLocal44(clue))||((game.edition==="party-inline-v27"||game.edition==="party-inline-v28"||game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&manualLocal39(clue))||((game.edition==="party-inline-v28"||game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&manualLocal40(clue))||((game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&manualLocal41(clue))||((game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&manualLocal42(clue))||manualLocal33(clue)||((game.edition==="party-inline-v23"||game.edition==="party-inline-v24"||game.edition==="party-inline-v25"||game.edition==="party-inline-v26"||game.edition==="party-inline-v27"||game.edition==="party-inline-v28"||game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&manualLocal35(clue)));
 if(phase==="end"){
  const highest=Math.max(...game.teams.map(t=>t.score));
  const winners=game.teams.filter(t=>t.score===highest);
  return <div className="games-zone">{back}<section className="game-card game-end" data-tusnya-stage={isTusnya()?"end":undefined}>
   <div className={"game-medal"+(isTusnya()?" tusnya-winner-mark":"")}><Trophy size={26} aria-hidden="true"/></div><div className="game-kicker">ПАРТИЯ ОКОНЧЕНА</div>
   {title(game.mode==="solo"?"Твой результат":winners.length>1?"Ничья":winners[0].name+" побеждает")}
   {scoreStrip}
   {game.mode==="solo"&&<p>Верных ответов: {game.found} из {CLUE_COUNT} до финала.</p>}
   <div className="game-explanation"><strong>Финал: {finalQuestion.choices[finalQuestion.answer]}</strong><p>{finalQuestion.explanation}</p></div>{predictionReveal(finalQuestion)&&<QuestionRevealMedia source={finalQuestion.revealMedia} onPlay={voice.hush} credit={finalQuestion.credit} sourceUrl={finalQuestion.source} license={finalQuestion.license}/>}
   <ul className="game-final-log">{game.finalLog.map((x,i)=><li key={i}><span>{game.teams[i].name} · {x.selection===null?"без ответа":finalQuestion.choices[x.selection]}</span><b>{signed(x.delta)}</b></li>)}</ul>
   <button type="button" className="game-primary" onClick={openSetup}><RotateCcw size={17} aria-hidden="true"/> Новая партия</button>
   {isTusnya()&&<QuickCardFeedback game="svoyak" prompt={finalQuestion.prompt} policy="board"/>}
  </section></div>;
 }
 if((phase==="special"&&turn&&eventText)||phase==="finalStake")return <div className="games-zone">{back}{scoreStrip}
  <form className={"game-card game-special"+(phase==="finalStake"?" game-finale":"")} onSubmit={e=>{
   e.preventDefault();
   const val=stake===""?(phase==="finalStake"?0:100):Number(stake);
   if(phase==="finalStake")dispatch({type:"final",stake:val,now:Date.now()});
   else dispatch({type:"startClue",stake:val,player:chosen,now:Date.now()});
  }}>
   <div className="game-kicker" data-tusnya-seal={isTusnya()&&phase==="special"?"open":undefined}><Sparkles size={16} aria-hidden="true"/> {phase==="finalStake"?"ФИНАЛ":eventText?.tag}</div>
   {title(phase==="finalStake"?(game.mode==="party"?"Передай телефон":"Твоя финальная ставка"):eventText!.title)}
   <p>{phase==="finalStake"?`Отвечает ${player.name}. Открой вопрос после ставки.`:eventText?.detail}</p>
   {(event==="auction"||phase==="finalStake")&&<label className="game-stake">Ставка: от {phase==="finalStake"?0:100} до {max}
    <input type="number" step={1} min={phase==="finalStake"?0:100} max={max} inputMode="numeric" placeholder={phase==="finalStake"?"0":"100"} value={stake} onChange={e=>setStake(e.target.value)}/>
   </label>}
   {event==="mystery"&&game.mode==="party"&&<fieldset><legend>Кому отдаёшь вопрос?</legend><div className="game-choices compact">
    {game.teams.map((t,i)=>i===game.active?null:<button type="button" aria-pressed={chosen===i} key={i} onClick={()=>setChosen(i)}>{t.name}</button>)}
   </div></fieldset>}
   <button type="submit" className="game-primary">Показать вопрос <ArrowRight size={17} aria-hidden="true"/></button>
  </form></div>;
 if(clue&&turn&&phase!=="board"){
  const final=phase==="finalClue";
  const legacyPhoto=isTusnya()&&!clue.photo?(legacyVisualPhoto(clue.visual)??legacyPromptPhoto(clue.prompt)):undefined;
  const type=final?"ФИНАЛ":board[Math.floor(turn.id/5)].title;
  return <div className="games-zone">{back}{scoreStrip}<section className="game-card game-question" data-final={final} data-tusnya-stage={isTusnya()?"question":undefined}>
   <div className="game-question-top">
    <div><div className="game-kicker">{type}</div>{isTusnya()&&<SceneFormat kind={clue.media?.kind??(clue.djUrl?"audio":(clue.photo||legacyPhoto)?"photo":clue.visual?"visual":"choice")}/>}<b className={isTusnya()?"tusnya-price-stamp":undefined} key={turn.id}>{turn.stake} очков{game.mode==="party"?` · ${player.name}`:""}</b></div>
    {isTusnya()&&!activeClock&&phase!=="result"&&<span className="sv-clock-space" aria-hidden="true"/>}{activeClock&&<div className="game-clock" data-low={remaining<=5} aria-label={`Осталось ${remaining} секунд`}><Clock3 size={16} aria-hidden="true"/>{remaining} с</div>}
   </div>
   {activeClock&&<div className="game-time-track" aria-hidden="true"><i style={{transform:`scaleX(${Math.min(1,remaining/(final?FINAL_SECONDS:(game.answerSeconds??TIMER_SECONDS)))})`}}/></div>}
   {clue.photo&&!pilot&&<CluePhoto key={photoKey??clue.photo} file={clue.photo} onReady={isTusnya()&&audible?photoLoaded:undefined} alt={isTusnya()&&(game.edition==="party-inline-v21"||game.edition==="party-inline-v22"||game.edition==="party-inline-v23"||game.edition==="party-inline-v24"||game.edition==="party-inline-v25"||game.edition==="party-inline-v26"||game.edition==="party-inline-v27"||game.edition==="party-inline-v28"||game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42"||clue.visual||legacyPromptPhoto(clue.prompt))&&!answered?undefined:clue.alt}/>}
   {!clue.photo&&(clue.visual||legacyPhoto)&&(isTusnya()?legacyPhoto?<CluePhoto key={photoKey??legacyPhoto} file={legacyPhoto} onReady={isTusnya()&&audible?photoLoaded:undefined}/>:<p className="game-note clue-photo-error" role="status">Картинка недоступна. Можно пропустить вопрос.</p>:turn.id>=5&&turn.id<10?<div className="game-picture"><ClueArt id={turn.id} label={clue.label??"Визуальная подсказка"}/></div>:<div className="game-picture" role="img" aria-label={clue.label??"Визуальная подсказка"}>{clue.visual}</div>)}
   {title(isTusnya()?tusnyaCluePrompt(clue.prompt):clue.prompt,isTusnya()?String(turn.id):undefined)}
   {clue.djUrl&&audible&&<div className="game-clue-media"><p className="game-note">Передай телефон диджею, чтобы он включил оригинал.</p><a className="game-ghost" href={clue.djUrl} target="_blank" rel="noreferrer" onClick={voice.hush}>Включить трек</a></div>}
   {clue.media&&audible&&!pilot&&<ClueMedia key={clue.media.file} source={clue.media} mediaRef={mediaRef} onPlay={voice.hush}/>}
   {pilot&&audible&&<MultimediaClueV16 media={pilot} mediaRef={mediaRef} opened={pilotOpened} onAnswerReady={ready=>setPilotReady(ready?voiceId:null)} onPlaybackStart={voice.hush} onSkip={()=>{if(turn.reading)dispatch({type:"read",id:turn.id,player:turn.player,now:Date.now()});answer(null,true);}}/>}
   {turn.reading&&<div className="game-clue-media"><p className="game-note">{pilot?"Открой подсказку или дослушай фрагмент, затем запусти отсчёт.":clue.djUrl||clue.media?"Запусти отсчёт, когда все услышат фрагмент.":plainPhoto&&!photoGate?"Дождись загрузки иллюстрации.":"Отсчёт начнётся, когда ведущий дочитает."}</p>{(clue.djUrl||!(voice.enabled&&(voice.status==="speaking"||voice.status==="starting")))&&<button type="button" className="game-ghost" disabled={!answerGate} onClick={()=>dispatch({type:"read",id:turn.id,player:turn.player,now:Date.now()})}>Начать отсчёт</button>}</div>}
   {audible&&<VoiceControls voice={{...voice,replay:()=>{mediaRef.current?.pause();voice.replay();},toggle:()=>{if(!voice.enabled)mediaRef.current?.pause();voice.toggle();}}} question/>}
   {typed?answered?<p className="game-note">Ответ: <strong>{clue.choices[clue.answer]}</strong></p>:<form className="arena-written" onSubmit={e=>{e.preventDefault();if(!written.trim()||turn.reading||!answerGate)return;answer(typedLocalCorrect(clue,written)?clue.answer:((clue.answer+1)%clue.choices.length));}}><label className="game-stake">Напиши ответ<input maxLength={120} autoComplete="off" autoCorrect="off" spellCheck={false} value={written} onChange={e=>setWritten(e.target.value)} placeholder="Ответ без подсказок" disabled={turn.reading||!answerGate}/></label><button type="submit" className="game-primary" disabled={turn.reading||!answerGate||!written.trim()}>Отправить ответ</button></form>:<div className="game-choices" data-compact-options={clue.choices.every(c=>c.length<=32)||undefined} role="group" aria-label="Варианты ответа">
    {optionsOrder(game,turn.id).map((i,index)=><button type="button" key={i} disabled={answered||turn.reading||!answerGate}
      data-answer={answered?(i===clue.answer?"right":i===turn.selection?"wrong":undefined):undefined}
      aria-label={clue.choices[i]+(answered?i===clue.answer?", верный ответ":i===turn.selection?", неверный ответ":"":"")}
      onClick={()=>answer(i)}><span className="game-letter" aria-hidden="true">{keyHint[index]}</span><strong>{clue.choices[i]}</strong>
      {answered&&i===clue.answer?<Check size={18} aria-hidden="true"/>:answered&&i===turn.selection?<X size={18} aria-hidden="true"/>:null}</button>)}
   </div>}
   {answered?<><div className={"game-explanation"+(isTusnya()?" tusnya-feedback":"")} role="status" data-tusnya-result={isTusnya()?turn.outcome==="correct"?"right":turn.outcome==="wrong"?"miss":undefined:undefined}>
    <strong className={isTusnya()?"tusnya-feedback-label":undefined}>{isTusnya()&&(turn.outcome==="correct"?<Check size={17} aria-hidden="true"/>:turn.outcome==="wrong"?<X size={17} aria-hidden="true"/>:turn.outcome==="timeout"?<Clock3 size={17} aria-hidden="true"/>:null)}{turn.outcome==="correct"?`Верно · +${turn.stake}`:turn.outcome==="wrong"?`Мимо · −${turn.stake}`:turn.outcome==="timeout"?"Время вышло":"Вопрос пропущен"}</strong><p>{clue.explanation}</p>{clue.credit&&<MediaCredit credit={clue.credit} source={clue.source} license={clue.license}/>}{(game.edition==="party-inline-v14"||game.edition==="party-inline-v15"||game.edition==="party-inline-v16"||game.edition==="party-inline-v17"||game.edition==="party-inline-v18"||game.edition==="party-inline-v19"||game.edition==="party-inline-v20"||game.edition==="party-inline-v21"||game.edition==="party-inline-v22"||game.edition==="party-inline-v23"||game.edition==="party-inline-v24"||game.edition==="party-inline-v25"||game.edition==="party-inline-v26"||game.edition==="party-inline-v27"||game.edition==="party-inline-v28"||game.edition==="party-inline-v29"||game.edition==="party-inline-v30"||game.edition==="party-inline-v31"||game.edition==="party-inline-v32"||game.edition==="party-inline-v33"||game.edition==="party-inline-v34"||game.edition==="party-inline-v35"||game.edition==="party-inline-v36"||game.edition==="party-inline-v37"||game.edition==="party-inline-v38"||game.edition==="party-inline-v39"||game.edition==="party-inline-v40"||game.edition==="party-inline-v41"||game.edition==="party-inline-v42")&&clue.reference&&(!clue.credit||clue.reference!==clue.source)&&<p className="game-note"><a href={clue.reference} target="_blank" rel="noreferrer">Проверка факта</a></p>}</div>
    {predictionReveal(clue)&&<QuestionRevealMedia source={clue.revealMedia} onPlay={voice.hush}/>}<button type="button" className="game-primary" onClick={()=>dispatch({type:"continue"})}>{game.seen.length===CLUE_COUNT?"К финалу":"К табло"}<ArrowRight size={17} aria-hidden="true"/></button>{isTusnya()&&<QuickCardFeedback key={turn.id} game="svoyak" prompt={clue.prompt} policy="board"/>}</>:
    final?<p className="game-note">Правильный ответ откроется после всех ставок.</p>:
    <button type="button" className="game-plain" disabled={turn.reading&&!plainPhoto} onClick={()=>{if(turn.reading)dispatch({type:"read",id:turn.id,player:turn.player,now:Date.now()});answer(null,true)}}>Пропустить</button>}
  </section></div>;
 }
 return <div className="games-zone">{back}{scoreStrip}
  <section className="game-card game-board" data-tusnya-stage={isTusnya()?"board":undefined}><VoiceControls voice={voice}/>
   <div className="game-board-top"><div>{title("Табло")}<span>{game.mode==="party"?`Ходит: ${player.name}`:"Выбирай любую клетку"}</span></div><b>{game.seen.length}<span> / {CLUE_COUNT}</span></b></div>
   <div className="game-board-progress" aria-hidden="true"><i style={{width:`${(game.seen.length/CLUE_COUNT)*100}%`}}/></div>
   {board.map((category,c)=><div className="game-category" data-color={c%3} key={category.title}>
    <h3><span aria-hidden="true">{String(c+1).padStart(2,"0")}</span>{category.title}</h3>
    <div role="group" aria-label={category.title} className="game-values">{category.clues.map((_q,i)=>{
     const id=c*5+i,used=game.seen.includes(id);
     return <button type="button" key={id} disabled={used} aria-label={category.title+", "+cellValue(id)+" очков"+(used?", сыграно":"")}
      onClick={()=>dispatch({type:"pick",id,now:Date.now()})}>{used?<Check size={16} aria-hidden="true"/>:cellValue(id)}</button>;
    })}</div>
   </div>)}
   <p className="game-note"><Flag size={14} aria-hidden="true"/> После всех клеток открывается финал.</p>
  </section>{rules}
 </div>;
}
