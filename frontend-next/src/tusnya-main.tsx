import CompanyPanel from "./games/CompanyPanel";
import React,{useEffect,useRef,useState} from "react";
import ReactDOM from "react-dom/client";
import {ArrowLeft,ArrowRight,Gamepad2,MessageCircle,Puzzle,Radio,Smartphone,Snowflake,Sparkles,Timer,Wifi,Zap} from "lucide-react";
import Games from "./games/Games";
import PartyGames from "./games/PartyGames";
import TrendingGames from "./games/TrendingGames";
import FreshGames from "./games/FreshGames";
import PartyOnline from "./games/PartyOnline";
import {parseLobbyInvite} from "../../supabase/functions/myday-svoyak/invite";
import type {FreshGame} from "./games/fresh-data";
import MoodCards,{type Mood} from "./games/MoodCards";
import {initializeTelegramWebApp} from "./platform/telegram";
import "./tusnya.css";
import "./tusnya-holiday.css";

window.TUSNYA_APP=true;
document.documentElement.dataset.theme="dark";
document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#1d0d15");
const telegram=initializeTelegramWebApp();
try{
 telegram?.setHeaderColor?.("#1d0d15");
 telegram?.setBackgroundColor?.("#1d0d15");
 telegram?.setBottomBarColor?.("#1d0d15");
 telegram?.disableVerticalSwipes?.();
}catch{/* older Telegram clients may ignore custom colors */}

// WebKit can ignore viewport maximum-scale, so suppress only multi-touch page
// gestures. Single-finger vertical scrolling and explicit image previews remain.
const suppressGesture=(event:Event)=>{if(event.cancelable)event.preventDefault();};
document.addEventListener("gesturestart",suppressGesture,{passive:false});
document.addEventListener("gesturechange",suppressGesture,{passive:false});
document.addEventListener("touchmove",event=>{if(event.touches.length>1)suppressGesture(event);},{passive:false});
document.addEventListener("dragstart",event=>{if(event.target instanceof HTMLImageElement)suppressGesture(event);});

type PartySection="spy"|"charades"|"who"|"truth"|"five"|"alias"|"never"|"lie";
type TrendingSection="imposter"|"phone"|"wrong";
type LocalSection=PartySection|TrendingSection|FreshGame;
type Section="home"|"svoyak"|LocalSection;
type OnlineSection="flag"|"sync"|"who"|"spy"|"imposter";
const onlineSections:readonly OnlineSection[]=["flag","sync","who","spy","imposter"];
const isOnline=(game:Section):game is OnlineSection=>onlineSections.includes(game as OnlineSection);
type GameMode="choose"|"online"|"local";
const isTrending=(game:Section):game is TrendingSection=>game==="imposter"||game==="phone"||game==="wrong";
const isFresh=(game:Section):game is FreshGame=>game==="flag"||game==="sync"||game==="identity";
type GameInfo={name:string;desc:string;tag:string;people?:string};
const gameArt:Record<LocalSection,GameInfo>={
 flag:{name:"Красный флаг",desc:"Красный, зелёный или всё равно? Узнайте мнения без подсказок.",tag:"Новое · Мнения",people:"2–10"},
 sync:{name:"На одной волне",desc:"Каждый выбирает ответ тайно. Совпадения — баллы!",tag:"Новое · Совпадения",people:"2–10"},
 identity:{name:"Кто я?",desc:"Остальные видят твою роль. Угадай её вопросами.",tag:"Новое · Угадайка",people:"2–10"},
 spy:{people:"3–10",name:"Шпион",desc:"Одна локация. Один лишний. Найдите его.",tag:"Блеф и дедукция"},
 charades:{people:"4+",name:"Крокодил",desc:"Показывай без слов. Чем нелепее, тем веселее.",tag:"Пантомима"},
 who:{people:"3–10",name:"Кто из нас?",desc:"Смешные ситуации, тайные голоса, неожиданные итоги.",tag:"Голосование"},
 truth:{people:"3–10",name:"Правда или действие",desc:"Честный ответ или дерзкое задание. Выбор за тобой.",tag:"Дилеммы"},
 five:{people:"3–10",name:"Пять секунд",desc:"Назови три вещи, пока не закончился отсчёт.",tag:"На скорость"},
 alias:{people:"4+",name:"Скажи иначе",desc:"Объясни слово, не называя его. Команда угадывает.",tag:"Командная"},
 never:{people:"3–10",name:"Я никогда не",desc:"Узнайте, что ваши друзья скрывают за улыбкой.",tag:"Секреты компании"},
 lie:{people:"3–10",name:"Две правды, одна ложь",desc:"Три истории. Две настоящие. Раскусите обман.",tag:"Блеф"},
 imposter:{people:"3–10",name:"Самозванец",desc:"Все знают слово. Кто из компании не в теме?",tag:"Блеф"},
 phone:{people:"3–10",name:"Испорченный телефон",desc:"Передавайте фразу по кругу и сравните, что получилось.",tag:"Абсурд"},
 wrong:{people:"3–10",name:"Ответь неправильно",desc:"Знакомый вопрос. Нельзя дать правильный ответ!",tag:"Блиц"},
};
type GameCategory="all"|"online"|"new"|"talk"|"speed"|"guess";
const categories:ReadonlyArray<{id:Exclude<GameCategory,"all">;label:string;hint:string;icon:typeof Sparkles;games:readonly LocalSection[]}>= [
 {id:"new",label:"Новинки",hint:"Свежие поводы для споров",icon:Sparkles,games:["flag","sync","identity"]},
 {id:"talk",label:"Общение и блеф",hint:"Открой друзей с другой стороны",icon:MessageCircle,games:["truth","never","who","lie","spy","imposter"]},
 {id:"speed",label:"Быстрые раунды",hint:"Думать некогда — отвечай",icon:Timer,games:["five","wrong"]},
 {id:"guess",label:"Слова и пантомима",hint:"Объясняй, показывай, угадывай",icon:Puzzle,games:["alias","charades","phone"]},
];
const onlineCategory={id:"online" as const,label:"Онлайн по коду",hint:"Каждый играет со своего телефона",icon:Wifi,games:onlineSections};
const gameImage=(game:LocalSection|"svoyak")=>import.meta.env.BASE_URL+"tusnya/games/"+game+".webp";

const brandArt=import.meta.env.BASE_URL+"tusnya/news/ny2027.jpg";

function ModePicker({game,onBack,onChoose}:{game:OnlineSection;onBack:()=>void;onChoose:(mode:"local"|"online")=>void}){
 const x=gameArt[game];
 return <section className="tusnya-mode-picker" aria-label="Выбор режима игры">
  <button type="button" className="tusnya-return" onClick={onBack}><ArrowLeft size={17}/> Все игры</button>
  <div className="tusnya-mode-hero">
   <div className="tusnya-mode-intro"><span className="tusnya-mode-eyebrow"><Gamepad2 size={15}/> ВЫБЕРИ РЕЖИМ</span><h1>{x.name}<span>.</span></h1><p>{x.desc}</p></div>
   <div className="tusnya-mode-art" aria-hidden="true"><img src={gameImage(game)} alt="" width={320} height={320}/></div>
  </div>
  <div className="tusnya-mode-options">
   <button type="button" className="tusnya-mode-button" data-mode="online" onClick={()=>onChoose("online")}>
    <span className="tusnya-mode-icon"><Wifi size={26} strokeWidth={2.2}/></span>
    <span className="tusnya-mode-button-copy"><small>СО СВОИХ ТЕЛЕФОНОВ</small><strong>Онлайн по коду</strong><span>Создай комнату, сканируй QR или введи код друзей.</span></span>
    <ArrowRight className="tusnya-mode-arrow" aria-hidden="true" size={22}/>
   </button>
   <button type="button" className="tusnya-mode-button" data-mode="local" onClick={()=>onChoose("local")}>
    <span className="tusnya-mode-icon"><Smartphone size={25} strokeWidth={2.2}/></span>
    <span className="tusnya-mode-button-copy"><small>БЕЗ КОМНАТЫ</small><strong>На одном телефоне</strong><span>Передавайте устройство друг другу.</span></span>
    <ArrowRight className="tusnya-mode-arrow" aria-hidden="true" size={22}/>
   </button>
  </div>
  <p className="tusnya-mode-note">Чтобы играть онлайн, откройте ТУСНЮ в Telegram.</p>
 </section>;
}

class GameGuard extends React.Component<{children:React.ReactNode;onBack:()=>void},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<article className="game-card"><h2>Не удалось открыть игру</h2><p>Попробуй ещё раз.</p><button className="tusnya-play" onClick={this.props.onBack}>Все игры</button></article>:this.props.children;}
}
function Tusnya(){
 const [invite,setInvite]=useState(()=>parseLobbyInvite(new URLSearchParams(location.search).get("invite")));
 const [section,setSection]=useState<Section>(()=>invite?.game??"home"),[askExit,setAskExit]=useState(false),[trendMood,setTrendMood]=useState<Mood>("holiday"),[trendReady,setTrendReady]=useState(false),[catalogFilter,setCatalogFilter]=useState<GameCategory>("all"),[mode,setMode]=useState<GameMode>(()=>invite?"online":"local");
 const keepPlaying=useRef<HTMLButtonElement>(null),allGames=useRef<HTMLButtonElement>(null),catalog=useRef<HTMLDivElement>(null);
 const visibleCategories=catalogFilter==="online"?[onlineCategory]:categories.filter(c=>catalogFilter==="all"||catalogFilter===c.id);
 const visibleGames=visibleCategories.reduce((count,c)=>count+c.games.length,0);
 const localGame=section!=="home"&&section!=="svoyak";
 const chooseGame=(game:LocalSection)=>{setMode(isOnline(game)?"choose":"local");setTrendReady(false);setTrendMood("holiday");setSection(game);};
 const goHome=()=>{setInvite(undefined);setSection("home");};
 const goBackFromGame=()=>{setInvite(undefined);if(isOnline(section)){setTrendReady(false);setTrendMood("holiday");setMode("choose");}else goHome();};
 const requestHome=()=>{if(section==="svoyak")setAskExit(true);};
 const cancelExit=()=>{setAskExit(false);requestAnimationFrame(()=>allGames.current?.focus());};
 useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"});setAskExit(false);},[section,trendReady,mode]);
 // Only cards that enter the viewport receive a short, one-shot reveal.
 // They stay visible without JS/IntersectionObserver and under reduced motion.
 useEffect(()=>{
  if(section!=="home"||!catalog.current||typeof IntersectionObserver!=="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.setAttribute("data-revealed","true");observer.unobserve(entry.target);}}},{threshold:0.14});
  catalog.current.querySelectorAll(".tusnya-game-tile:not([data-revealed])").forEach(tile=>observer.observe(tile));
  return ()=>observer.disconnect();
 },[section,catalogFilter]);
 useEffect(()=>{if(!askExit)return;keepPlaying.current?.focus();const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();cancelExit();}};window.addEventListener("keydown",esc);return ()=>window.removeEventListener("keydown",esc);},[askExit]);
 return <main className="tusnya-shell app-shell" data-prism-motion="on" data-section={section} data-holiday="true">
  <div className="tusnya-snow" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i} style={{"--snow-x":(i*37%100)+"%","--snow-size":(2+i%4)+"px","--snow-duration":(11+i%8)+"s","--snow-delay":(-i*1.91)+"s","--snow-drift":(i%2===0?18:-20)+"px"} as React.CSSProperties}/>)}</div>
  <div inert={askExit}>
  {!localGame&&<header className="tusnya-top">
   <button type="button" className="tusnya-brand" onClick={requestHome} aria-label="ТУСНЯ — все игры"><span className="tusnya-mark"><Zap size={23} strokeWidth={2.9} fill="currentColor"/></span><strong>ТУСНЯ<span>.</span></strong></button>
   {section==="home"?<span className="tusnya-version"><Snowflake size={13}/> НОВОГОДНЯЯ ВЕРСИЯ</span>:<button type="button" ref={allGames} className="tusnya-return" onClick={requestHome}><ArrowLeft size={17}/> Все игры</button>}
  </header>}
  {section==="home"?<div className="tusnya-home" key="home" ref={catalog}>
   <section className="tusnya-hero">
    <div className="tusnya-hero-copy">
     <div className="tusnya-overline"><Radio size={14}/> 31 ДЕКАБРЯ · НОВЫЙ СЕЗОН</div>
     <h1>Новый год на максимум<span>.</span></h1>
     <p>15 игр, новогодние приколы и мемы 2026. Зови своих!</p>
    </div>
    <div className="tusnya-hero-art"><span className="tusnya-season-star" aria-hidden="true"><Snowflake size={23}/></span><img src={brandArt} alt="ТУСНЯ — новогодний дроп" width={1279} height={720} fetchPriority="high"/></div>
   </section>
   <CompanyPanel/>
   <div className="tusnya-section-heading tusnya-catalog-title"><h2>Выбирай игру</h2><span>15 ИГР</span></div>
   <article className="tusnya-feature">
    <div className="tusnya-feature-art" aria-hidden="true"><span className="tusnya-ticket-edge"/><img src={gameImage("svoyak")} alt="" width={320} height={320}/></div>
    <div className="tusnya-feature-meta"><strong><Gamepad2 size={16}/> ГЛАВНАЯ ИГРА</strong><span>2–4 человека</span></div>
    <div className="tusnya-feature-copy"><h3>Свояк</h3><p>Праздничные темы, мемы, треки и видео. Три раунда и финал онлайн, или игра на одном телефоне.</p></div>
    <button type="button" className="tusnya-play" aria-label="Открыть Свояк" onClick={()=>setSection("svoyak")}>Играть в Свояк<ArrowRight size={22}/></button>
    <div className="tusnya-tags"><span><Wifi size={15}/> Онлайн по коду</span><span><Smartphone size={14}/> На одном телефоне</span></div>
   </article>
   <fieldset className="tusnya-filters"><legend>Что хочется сейчас?</legend><div className="tusnya-filter-list">{([{id:"all",label:"Все игры",icon:Gamepad2},onlineCategory,...categories] as const).map(c=><button type="button" key={c.id} aria-pressed={catalogFilter===c.id} onClick={()=>setCatalogFilter(c.id)}><c.icon size={14} aria-hidden="true"/>{c.label}</button>)}</div></fieldset>
   <p className="tusnya-catalog-status" role="status">{catalogFilter==="all"?"В подборках":catalogFilter==="online"?"Со Свояком —":"В подборке"} <b>{visibleGames+Number(catalogFilter==="online")}</b> {visibleGames===2||visibleGames===3?"игры":"игр"}</p>
   {visibleCategories.map(category=><section key={category.id} data-category={category.id} className="tusnya-catalog-group" aria-label={category.label}><div className="tusnya-section-heading"><span className="tusnya-category-icon" aria-hidden="true"><category.icon size={19}/></span><div className="tusnya-group-heading-copy"><h3>{category.label}</h3><p>{category.hint}</p></div><span className="tusnya-group-count">{category.games.length} {category.games.length>=5?"ИГР":"ИГРЫ"}</span></div><div className="tusnya-party-grid">
    {category.games.map(game=>{
     const x=gameArt[game];
     return <button type="button" className="tusnya-game-tile" aria-label={"Играть в "+x.name+(isOnline(game)?". Онлайн по коду или на одном телефоне":". На одном телефоне")} data-game={game} key={game} onClick={()=>chooseGame(game)}>
      <div className="tusnya-tile-cover"><img src={gameImage(game)} loading="lazy" decoding="async" width={320} height={320} alt=""/><span className="tusnya-tile-new tusnya-holiday-stamp"><Snowflake size={10}/> НОВЫЙ ГОД</span><span className="tusnya-tile-arrow" aria-hidden="true"><ArrowRight size={19}/></span></div>
      <div className="tusnya-tile-content"><small>{x.tag.replace(/^Новое · /,"")}</small><h4>{x.name}</h4><p>{x.desc}</p><span className="tusnya-tile-modes">{isOnline(game)&&<span className="tusnya-online-label"><Wifi size={13}/> Онлайн по коду</span>}<span className="tusnya-local"><Smartphone size={13}/> <span>На одном телефоне<br/><span className="tusnya-local-count">{x.people??"3–10"} игроков</span></span></span></span></div>
     </button>
    })}
   </div></section>)}
  </div>:<div className="tusnya-game-screen" key={section+":"+mode}><GameGuard onBack={goHome}>{section==="svoyak"?<Games inviteCode={invite?.game==="svoyak"?invite.code:undefined}/>:isOnline(section)&&mode==="choose"?<ModePicker game={section} onBack={goHome} onChoose={setMode}/>:isOnline(section)&&mode==="online"?<PartyOnline game={section} onBack={goBackFromGame} inviteCode={invite?.game===section?invite.code:undefined}/>:isFresh(section)?<FreshGames game={section} onBack={goHome}/>:isTrending(section)?(trendReady?<TrendingGames game={section} mood={trendMood} onBack={goHome}/>:<section className="tusnya-pregame"><button type="button" className="tusnya-return" onClick={goBackFromGame}><ArrowLeft size={17}/> {isOnline(section)?"Режим игры":"Все игры"}</button><div className="tusnya-pregame-title"><img src={gameImage(section)} alt="" width={78} height={78}/><div><h1>{gameArt[section].name}</h1><p>{gameArt[section].desc}</p></div></div><MoodCards value={trendMood} onChange={setTrendMood}/><button type="button" className="tusnya-play" onClick={()=>setTrendReady(true)}>Продолжить <ArrowRight size={20}/></button></section>):<PartyGames game={section} onBack={goHome}/>}</GameGuard></div>}
  {section==="home"&&<footer className="tusnya-footer"><span>ТУСНЯ.</span> С наступающим 2027!</footer>}
  </div>
  {askExit&&<div className="tusnya-exit-shade"><section className="tusnya-exit-dialog" role="dialog" aria-modal="true" aria-label="Все игры"><h2>Вернуться к играм?</h2><p>Свояк закроется на этом экране. Можно будет вернуться позже.</p><button type="button" ref={keepPlaying} className="tusnya-play" onClick={cancelExit}>Остаться в игре</button><button type="button" className="tusnya-exit-secondary" onClick={goHome}>В каталог игр</button></section></div>}
 </main>;
}
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><Tusnya/></React.StrictMode>);
