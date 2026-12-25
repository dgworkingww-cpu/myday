import {Games,PartyGames,TrendingGames,FreshGames,PartyOnline,NewPartyGames,EveningHub} from "./games/lazy-game-routes";
import CompanyPanel from "./games/CompanyPanel";
import React,{useEffect,useLayoutEffect,useRef,useState,Suspense} from "react";
import ReactDOM from "react-dom/client";
import {ArrowLeft,ArrowRight,Gamepad2,MessageCircle,Puzzle,Radio,Smartphone,Snowflake,Sparkles,Timer,Wifi,Zap,Heart,History,Search,X,SlidersHorizontal,ChevronDown} from "lucide-react";
import {newPartyMeta,type NewPartySection} from "./games/new-party-meta";
import {catalogOpen,catalogFavorite,catalogSort,catalogSearch,readCatalogPreferences,writeCatalogPreferences,GAME_LAUNCHED_EVENT,tusnyaGameArt,defaultTusnyaMood,recommendGames,type RecommendationMood} from "./games/catalog-preferences";
import {parseLobbyInvite} from "../../supabase/functions/myday-svoyak/invite";
import type {FreshGame} from "./games/fresh-data";
import MoodCards,{type Mood} from "./games/MoodCards";
import {initializeTelegramWebApp} from "./platform/telegram";
import {animateArtwork,captureArtwork,catalogArtwork,screenArtwork,tusnyaHaptic,type ArtworkSnapshot} from "./games/tusnya-navigation-motion";
import "./tusnya.css";
import "./tusnya-holiday.css";
import "./tusnya-compact-v18.css";
import "./tusnya-ux-repair.css";
import "./tusnya-premium-motion.css";

window.TUSNYA_APP=true;
document.documentElement.dataset.theme="dark";
document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#1d0d15");
const telegram=initializeTelegramWebApp();
document.documentElement.dataset.tusnyaSeason=readCatalogPreferences(telegram?.initDataUnsafe?.user?.id).seasonal===false?"off":"on";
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
type LocalSection=PartySection|TrendingSection|FreshGame|NewPartySection;
type Section="home"|"svoyak"|"evening"|LocalSection;
type GameId=Exclude<Section,"home"|"evening">;
const isNewGame=(game:Section):game is NewPartySection=>Object.prototype.hasOwnProperty.call(newPartyMeta,game);
type OnlineSection="flag"|"sync"|"who"|"spy"|"imposter";
const onlineSections:readonly OnlineSection[]=["flag","sync","who","spy","imposter"];
const isOnline=(game:Section):game is OnlineSection=>onlineSections.includes(game as OnlineSection);
type GameMode="choose"|"online"|"local";
const isTrending=(game:Section):game is TrendingSection=>game==="imposter"||game==="phone"||game==="wrong";
const isFresh=(game:Section):game is FreshGame=>game==="flag"||game==="sync"||game==="identity";
type GameInfo={name:string;desc:string;tag:string;people?:string};
const gameArt:Record<GameId,GameInfo>={
 ...newPartyMeta,
 svoyak:{name:"Свояк",desc:"Выбирай тему, отвечай и забирай баллы.",tag:"Викторина",people:"2–4"},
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
type GameCategory="all"|"online"|"new"|"talk"|"speed"|"guess"|"favorites";
const categories:ReadonlyArray<{id:Exclude<GameCategory,"all"|"favorites">;label:string;hint:string;icon:typeof Sparkles;games:readonly GameId[]}>= [
 {id:"new",label:"Новинки",hint:"Пять новых игр",icon:Sparkles,games:["auction","court","caption","ranking","story"]},
 {id:"talk",label:"Общение и блеф",hint:"Открой друзей с другой стороны",icon:MessageCircle,games:["truth","never","who","lie","spy","imposter","flag","sync"]},
 {id:"speed",label:"Быстрые раунды",hint:"Думать некогда — отвечай",icon:Timer,games:["five","wrong","svoyak"]},
 {id:"guess",label:"Слова и пантомима",hint:"Объясняй, показывай, угадывай",icon:Puzzle,games:["alias","charades","phone","identity"]},
];
const onlineCategory={id:"online" as const,label:"Онлайн по коду",hint:"Каждый играет со своего телефона",icon:Wifi,games:["svoyak",...onlineSections,"caption","phone","lie"] as const};
const gameImage=(game:GameId,seasonal?:boolean)=>tusnyaGameArt(game,seasonal);

const brandArt=import.meta.env.BASE_URL+"tusnya/news/ny2027-20.jpg";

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
 render(){return this.state.failed?<article className="game-card"><h2>Не удалось открыть игру</h2><p>Проверь соединение. Если не помогло, перезагрузи приложение.</p><button className="tusnya-play" onClick={()=>location.reload()}>Перезагрузить приложение</button><button type="button" className="tusnya-return" onClick={this.props.onBack}>Все игры</button></article>:this.props.children;}
}
function Tusnya(){
 const [invite,setInvite]=useState(()=>parseLobbyInvite(new URLSearchParams(location.search).get("invite")));
 const [section,setSection]=useState<Section>(()=>invite?.game??"home"),[askExit,setAskExit]=useState(false),[trendMood,setTrendMood]=useState<Mood>("holiday"),[trendReady,setTrendReady]=useState(false),[catalogFilter,setCatalogFilter]=useState<GameCategory>("all"),[mode,setMode]=useState<GameMode>(()=>invite?"online":"local");
 const [filtersOpen,setFiltersOpen]=useState(false),filterButton=useRef<HTMLButtonElement>(null),searchInput=useRef<HTMLInputElement>(null),emptyCatalogAction=useRef<HTMLButtonElement>(null),pendingFavoriteFocus=useRef<GameId|"empty"|null>(null),searchFocusedBeforePointer=useRef(false);
 const keepPlaying=useRef<HTMLButtonElement>(null),allGames=useRef<HTMLButtonElement>(null),catalog=useRef<HTMLDivElement>(null),returnToCatalog=useRef(false);
 const shell=useRef<HTMLElement>(null),flight=useRef<()=>void>(()=>{}),pendingArtwork=useRef<ArtworkSnapshot|undefined>(undefined),returnAnchor=useRef<{game:GameId;top:number}|undefined>(undefined);
 const account=telegram?.initDataUnsafe?.user?.id;
 const [prefs,setPrefs]=useState(()=>readCatalogPreferences(account)),[query,setQuery]=useState("");
 const seasonal=prefs.seasonal!==false;
 const moreCategory=categories.find(c=>c.id===catalogFilter);
 const chooseFilter=(id:GameCategory,fromMore=false)=>{if(catalogFilter!==id)tusnyaHaptic("selection");setCatalogFilter(id);setFiltersOpen(false);if(fromMore)requestAnimationFrame(()=>filterButton.current?.focus({preventScroll:true}));};
 const closeFilters=()=>{setFiltersOpen(false);requestAnimationFrame(()=>filterButton.current?.focus({preventScroll:true}));};
 const [recommendPeople,setRecommendPeople]=useState(4),[recommendTime,setRecommendTime]=useState<"short"|"long"|"any">("any"),[recommendMood,setRecommendMood]=useState<RecommendationMood>("any");
 const recommendations=recommendGames(recommendPeople,recommendTime,recommendMood).filter((id):id is GameId=>Object.prototype.hasOwnProperty.call(gameArt,id));
 useEffect(()=>{document.documentElement.dataset.tusnyaSeason=seasonal?"on":"off";},[seasonal]);
 useEffect(()=>{const receive=(event:Event)=>{const detail=(event as CustomEvent<{id:string;mood?:string}>).detail;if(!detail)return;setPrefs(previous=>{const next=catalogOpen(previous,detail.id,detail.mood);writeCatalogPreferences(next,account);return next;});};window.addEventListener(GAME_LAUNCHED_EVENT,receive);return()=>window.removeEventListener(GAME_LAUNCHED_EVENT,receive);},[account]);
 const allIds=Object.keys(gameArt) as GameId[];
 const fixedOrder:GameId[]=["svoyak",...categories.flatMap(c=>c.games).filter(id=>id!=="svoyak")];
 const scoped=catalogFilter==="favorites"?fixedOrder.filter(id=>prefs.favorites.includes(id)):catalogFilter==="all"?fixedOrder:catalogFilter==="online"?onlineCategory.games:categories.find(c=>c.id===catalogFilter)?.games??[];
 const visibleIds=catalogSort(scoped.filter(id=>{const x=gameArt[id];return catalogSearch([x.name,x.desc,x.tag,x.people,isOnline(id)||id==="svoyak"||id==="caption"||id==="phone"||id==="lie"?"онлайн по коду":"",categories.find(c=>c.games.includes(id))?.label??""].join(" "),query);}),prefs.recent,prefs.favorites,prefs.autoSort!==false);
 const lastGame=allIds.find(id=>id===prefs.recent[0]);
 const hasHubLink=(id:GameId)=>id==="caption"||id==="phone"||id==="lie";
 const rowHasHub=(index:number,columns:number)=>visibleIds.slice(Math.floor(index/columns)*columns,Math.floor(index/columns)*columns+columns).some(hasHubLink);
 const jumpToGames=()=>{const title=catalog.current?.querySelector<HTMLElement>(".tusnya-catalog-title");if(!title)return;title.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});title.focus({preventScroll:true});};
 const updatePrefs=(next:typeof prefs)=>{setPrefs(next);writeCatalogPreferences(next,account);};
 const favorite=(id:GameId)=>{
  // Removing the focused button from a filtered favorites list must not
  // return keyboard focus to the page body. The next visible card is stable.
  if(catalogFilter==="favorites"&&prefs.favorites.includes(id)){
   const index=visibleIds.indexOf(id);
   pendingFavoriteFocus.current=visibleIds[index+1]??visibleIds[index-1]??"empty";
  }
  tusnyaHaptic("selection");updatePrefs(catalogFavorite(prefs,id));
 };
 useLayoutEffect(()=>{
  const target=pendingFavoriteFocus.current;
  if(target===null)return;
  pendingFavoriteFocus.current=null;
  if(target==="empty"){emptyCatalogAction.current?.focus();return;}
  const tile=catalog.current?.querySelector(`.tusnya-game-tile[data-game="${target}"]`);
  tile?.closest(".tusnya-game-wrap")?.querySelector<HTMLButtonElement>(".tusnya-tile-favorite")?.focus();
 },[prefs.favorites]);
 const clearSearch=(event:React.MouseEvent<HTMLButtonElement>)=>{
  // Keyboard/assistive activation needs a new focus target; a touch after
  // dismissing the keyboard must not reopen it merely to clear the filter.
  const restore=event.detail===0||searchFocusedBeforePointer.current;
  searchFocusedBeforePointer.current=false;
  event.preventDefault();setQuery("");if(restore)searchInput.current?.focus();
 };
 const localGame=section!=="home";
 const stopFlight=()=>{flight.current();flight.current=()=>{};pendingArtwork.current=undefined;};
 const captureScreen=()=>{stopFlight();pendingArtwork.current=captureArtwork(screenArtwork(shell.current));};
 const chooseGame=(game:GameId,tile?:HTMLButtonElement)=>{stopFlight();tusnyaHaptic("impact");returnAnchor.current=tile?{game,top:tile.getBoundingClientRect().top}:undefined;pendingArtwork.current=captureArtwork(catalogArtwork(tile??null));setMode(isOnline(game)?"choose":"local");setTrendReady(false);setTrendMood(defaultTusnyaMood());setSection(game);};
 const goHome=()=>{captureScreen();returnToCatalog.current=true;setInvite(undefined);setSection("home");};
 const goBackFromGame=()=>{setInvite(undefined);if(isOnline(section)){captureScreen();setTrendReady(false);setTrendMood(defaultTusnyaMood());setMode("choose");}else goHome();};
 const chooseMode=(next:"local"|"online")=>{captureScreen();tusnyaHaptic("impact");setMode(next);};
 const enterTrending=()=>{captureScreen();setTrendReady(true);};
 const requestHome=()=>{if(section==="svoyak")setAskExit(true);};
 const cancelExit=()=>{setAskExit(false);requestAnimationFrame(()=>(allGames.current??document.querySelector<HTMLButtonElement>("[data-sv-catalog]"))?.focus());};
 useLayoutEffect(()=>{
  let target:HTMLImageElement|null=null;
  if(section==="home"&&returnToCatalog.current){
   returnToCatalog.current=false;const anchor=returnAnchor.current;returnAnchor.current=undefined;
   const tile=anchor?catalog.current?.querySelector<HTMLButtonElement>(`.tusnya-game-tile[data-game="${anchor.game}"]`):null;
   if(tile&&anchor){tile.dataset.tusnyaReturned="true";tile.dataset.revealed="true";const top=Math.max(12,Math.min(innerHeight-100,anchor.top));window.scrollTo({top:Math.max(0,scrollY+tile.getBoundingClientRect().top-top),left:0,behavior:"instant"});tile.focus({preventScroll:true});target=catalogArtwork(tile);}
   else catalog.current?.querySelector(".tusnya-catalog-title")?.scrollIntoView({block:"start",behavior:"instant"});
  }else{window.scrollTo({top:0,left:0,behavior:"instant"});target=screenArtwork(shell.current);}
  const source=pendingArtwork.current;pendingArtwork.current=undefined;flight.current=animateArtwork(source,target);setAskExit(false);
  return ()=>{flight.current();flight.current=()=>{};};
 },[section,trendReady,mode]);
 // Only cards that enter the viewport receive a short, one-shot reveal.
 // They stay visible without JS/IntersectionObserver and under reduced motion.
 useEffect(()=>{
  if(section!=="home"||!catalog.current||typeof IntersectionObserver!=="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.setAttribute("data-revealed","true");observer.unobserve(entry.target);}}},{threshold:0.14});
  catalog.current.querySelectorAll(".tusnya-game-tile:not([data-revealed])").forEach(tile=>observer.observe(tile));
  return ()=>observer.disconnect();
 },[section,catalogFilter,query,prefs.recent]);
 useEffect(()=>{if(!askExit)return;keepPlaying.current?.focus();const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();cancelExit();}};window.addEventListener("keydown",esc);return ()=>window.removeEventListener("keydown",esc);},[askExit]);
 return <main ref={shell} className="tusnya-shell app-shell" data-prism-motion="on" data-section={section} data-holiday={seasonal?"true":"false"}>
  {seasonal&&<div className="tusnya-snow" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i} style={{"--snow-x":(i*37%100)+"%","--snow-size":(2+i%4)+"px","--snow-duration":(11+i%8)+"s","--snow-delay":(-i*1.91)+"s","--snow-drift":(i%2===0?18:-20)+"px"} as React.CSSProperties}/>)}</div>}
  <div inert={askExit}>
  {!localGame&&<header className="tusnya-top">
   <button type="button" className="tusnya-brand" onClick={requestHome} aria-label="ТУСНЯ — все игры"><span className="tusnya-mark"><Zap size={23} strokeWidth={2.9} fill="currentColor"/></span><strong>ТУСНЯ<span>.</span></strong></button>
   {section==="home"?<span className="tusnya-version">{seasonal?<Snowflake size={13}/>:<Gamepad2 size={13}/>} {seasonal?"НОВОГОДНЯЯ ВЕРСИЯ":"20 ИГР"}</span>:<button type="button" ref={allGames} className="tusnya-return" onClick={requestHome}><ArrowLeft size={17}/> Все игры</button>}
  </header>}
  {section==="home"?<div className="tusnya-home" key="home" ref={catalog}>
   <section className="tusnya-hero">
    <div className="tusnya-hero-copy">
     <div className="tusnya-overline"><Radio size={14}/> {seasonal?"31 ДЕКАБРЯ · НОВЫЙ СЕЗОН":"20 ИГР · ТВОЯ КОМПАНИЯ"}</div>
     <h1>{seasonal?"Новый год на максимум":"Вечер на максимум"}<span>.</span></h1>
     <p>{seasonal?"20 игр, новогодние приколы и мемы 2026. Зови своих!":"20 игр для любой компании. Выбирай настроение и начинай!"}</p><button type="button" className="tusnya-hero-jump" onClick={jumpToGames}>Выбрать игру <ArrowRight size={17} aria-hidden="true"/></button>
    </div>
    <div className="tusnya-hero-art">{seasonal&&<span className="tusnya-season-star" aria-hidden="true"><Snowflake size={23}/></span>}<img src={seasonal?brandArt:import.meta.env.BASE_URL+"tusnya/brand.webp"} alt={seasonal?"ТУСНЯ — новогодний дроп":"ТУСНЯ"} width={seasonal?1279:320} height={seasonal?720:320} fetchPriority="high"/></div>
   </section>
   <CompanyPanel/>
   <article className="tusnya-feature tusnya-feature-simple"><div className="tusnya-feature-copy"><h3>Общая комната</h3><p>Один код на весь вечер: девять онлайн-игр, голосование, общий счёт и отдельный экран ТВ.</p></div><button type="button" className="tusnya-play" onClick={()=>location.assign(import.meta.env.BASE_URL+"hub.html")}><Wifi size={20}/> Собрать компанию <ArrowRight size={20}/></button></article>
   <article className="tusnya-feature tusnya-feature-simple"><div className="tusnya-feature-copy"><h3>Весь вечер</h3><p>Несколько игр по времени и настроению, разгон и возможность сменить скучную.</p></div><button type="button" className="tusnya-play" onClick={()=>setSection("evening")}>Собрать вечер<ArrowRight size={22}/></button></article>
   <details className="tusnya-catalog-preferences"><summary>Вид и порядок игр <span>{seasonal?"Новый год":"Обычный"} · {prefs.autoSort!==false?"Авто":"По списку"}</span></summary>
    <label><span><strong>Новогоднее оформление</strong><small>Снег, праздничные обложки и тема по умолчанию</small></span><input type="checkbox" checked={seasonal} onChange={e=>updatePrefs({...prefs,seasonal:e.target.checked})}/></label>
    <label><span><strong>Автосортировка</strong><small>После избранного — недавно сыгранные</small></span><input type="checkbox" checked={prefs.autoSort!==false} onChange={e=>updatePrefs({...prefs,autoSort:e.target.checked})}/></label>
   </details>
   <details className="tusnya-catalog-preferences tusnya-recommend"><summary>Подобрать игру <span>По компании и настроению</span></summary>
    <div className="tusnya-recommend-options"><label>Игроков <select value={recommendPeople} onChange={e=>setRecommendPeople(Number(e.target.value))}>{[2,3,4,5,6,7,8,9,10].map(n=><option key={n}>{n}</option>)}</select></label><label>Время <select value={recommendTime} onChange={e=>setRecommendTime(e.target.value as typeof recommendTime)}><option value="any">Любое</option><option value="short">Короткие раунды</option><option value="long">Подольше</option></select></label><label>Настроение <select value={recommendMood} onChange={e=>setRecommendMood(e.target.value as RecommendationMood)}><option value="any">Любое</option><option value="party">Тусовка</option><option value="memes">Мемы</option><option value="smart">Умное</option><option value="spicy">18+</option><option value="holiday">Новый год</option></select></label></div>
    <div className="tusnya-recommend-choices">{recommendations.length?recommendations.map(game=><button type="button" key={game} onClick={()=>chooseGame(game)}>{gameArt[game].name}<ArrowRight size={16}/></button>):<small>Выбери другое настроение или число игроков.</small>}</div><small>Время ориентировочное. Режим вопросов выбирается в настройках игры.</small>
   </details>
   <div className="tusnya-section-heading tusnya-catalog-title" tabIndex={-1}><h2>Выбирай игру</h2><span>20 ИГР</span></div>
   <div className="tusnya-catalog-tools" onKeyDown={e=>{if(filtersOpen&&e.key==="Escape"){e.preventDefault();closeFilters();}}}>
    <div className="tusnya-catalog-search-row"><label className="tusnya-search"><Search size={20} aria-hidden="true"/><input ref={searchInput} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Найти игру" aria-label="Найти игру"/>{query&&<button type="button" onPointerDown={()=>{searchFocusedBeforePointer.current=document.activeElement===searchInput.current;}} onPointerCancel={()=>{searchFocusedBeforePointer.current=false;}} onClick={clearSearch} aria-label="Очистить поиск"><X size={18}/></button>}</label>
     <button type="button" ref={filterButton} className="tusnya-filter-disclosure" aria-expanded={filtersOpen} aria-controls="tusnya-more-filters" data-active={!!moreCategory} onClick={()=>setFiltersOpen(v=>!v)}><SlidersHorizontal size={17} aria-hidden="true"/><span>Подборки</span><ChevronDown size={14} aria-hidden="true"/></button></div>
    <div className="tusnya-filter-list tusnya-filter-quick" role="group" aria-label="Быстрые подборки">{([{id:"all",label:"Все игры",icon:Gamepad2},{id:"favorites",label:"Избранное",icon:Heart},onlineCategory] as const).map(c=><button type="button" key={c.id} aria-pressed={catalogFilter===c.id} onClick={()=>chooseFilter(c.id)}><c.icon size={14} aria-hidden="true"/>{c.label}</button>)}</div>
    <div id="tusnya-more-filters" hidden={!filtersOpen}>{filtersOpen&&<div className="tusnya-filter-list tusnya-filter-more" role="group" aria-label="Другие подборки">{categories.map(c=><button type="button" key={c.id} aria-pressed={catalogFilter===c.id} onClick={()=>chooseFilter(c.id,true)}><c.icon size={14} aria-hidden="true"/>{c.label}</button>)}</div>}</div>
   </div>
   <div className="tusnya-catalog-summary"><p className="tusnya-catalog-status" role="status">{moreCategory&&<><strong>{moreCategory.label}</strong> · </>}Найдено: <b>{visibleIds.length}</b> из 20</p>{(prefs.favorites.length>0||(prefs.autoSort!==false&&prefs.recent.length>0))&&<span><History size={13}/> {prefs.favorites.length>0?"Избранное сверху":"Недавние сверху"}</span>}</div>
   {visibleIds.length===0?<section className="tusnya-empty"><Heart size={30} aria-hidden="true"/><h3>{query?"Ничего не нашлось":"Здесь пока пусто"}</h3><p>{query?"Попробуй другое название.":"Сохраняй любимые игры сердечком на карточке."}</p><button type="button" ref={emptyCatalogAction} onClick={()=>{setCatalogFilter("all");setFiltersOpen(false);setQuery("");catalog.current?.querySelector<HTMLElement>(".tusnya-catalog-title")?.focus();}}>Все игры</button></section>:<section data-category={catalogFilter} className="tusnya-catalog-group tusnya-unified" aria-label="Каталог игр"><div className="tusnya-party-grid">
    {visibleIds.map((game,index)=>{
     const x=gameArt[game],liked=prefs.favorites.includes(game),online=isOnline(game)||game==="svoyak"||game==="caption"||game==="phone"||game==="lie";
     return <article className="tusnya-game-wrap" key={game} data-aux-pair={rowHasHub(index,2)} data-aux-triple={rowHasHub(index,3)}><button type="button" className="tusnya-game-tile" aria-label={game==="svoyak"?"Открыть Свояк":"Играть в "+x.name+((game==="caption"||game==="phone"||game==="lie")?". На одном телефоне":online?". Онлайн по коду или на одном телефоне":". На одном телефоне")} data-game={game} onClick={e=>chooseGame(game,e.currentTarget)}>
      <div className="tusnya-tile-cover"><img src={gameImage(game,seasonal)} loading="lazy" decoding="async" width={320} height={320} alt=""/>{prefs.autoSort!==false&&lastGame===game?<span className="tusnya-tile-new tusnya-holiday-stamp"><History size={12}/> НЕДАВНЯЯ</span>:isNewGame(game)?<span className="tusnya-tile-new tusnya-holiday-stamp"><Sparkles size={12}/> НОВИНКА</span>:null}<span className="tusnya-tile-arrow" aria-hidden="true"><ArrowRight size={19}/></span></div>
      <div className="tusnya-tile-content"><small>{x.tag.replace(/^Новое · /,"")}</small><h4>{x.name}</h4><p>{x.desc}</p><span className="tusnya-tile-modes"><span className="tusnya-local"><Smartphone size={13}/>{x.people??"3–10"} игроков</span>{online&&<span className="tusnya-online-label"><Wifi size={13}/> Онлайн</span>}</span></div>
     </button><button type="button" className="tusnya-tile-favorite" aria-label={(liked?"Убрать из избранного: ":"В избранное: ")+x.name} aria-pressed={liked} onClick={()=>favorite(game)}><Heart size={19} fill={liked?"currentColor":"none"} aria-hidden="true"/></button>{game==="caption"&&<button type="button" className="tusnya-mode-hub-link" onClick={()=>location.assign(import.meta.env.BASE_URL+"hub.html?game=caption")}><Wifi size={16}/> Мем-баттл онлайн</button>}{game==="lie"&&<button type="button" className="tusnya-mode-hub-link" onClick={()=>location.assign(import.meta.env.BASE_URL+"hub.html?game=lie")}><Wifi size={16}/> Две правды онлайн</button>}{game==="phone"&&<button type="button" className="tusnya-mode-hub-link" onClick={()=>location.assign(import.meta.env.BASE_URL+"hub.html?game=phone")}><Wifi size={16}/> Телефон онлайн</button>}</article>
    })}
   </div></section>}
  </div>:<div className="tusnya-game-screen" key={section+":"+mode}><GameGuard onBack={goHome}><Suspense fallback={<section className="tusnya-pregame tusnya-route-loading" role="status" aria-live="polite"><button type="button" className="tusnya-return" onClick={goHome}><ArrowLeft size={17}/> Все игры</button>{section!=="evening"&&<div className="tusnya-pregame-title"><img src={gameImage(section)} alt="" width={78} height={78}/><div><h1>{gameArt[section].name}</h1></div></div>}<h2>Открываем игру…</h2><p>Загружаем нужные карточки. Можно вернуться в каталог.</p></section>}>{section==="evening"?<EveningHub onBack={goHome}/>:section==="svoyak"?<Games inviteCode={invite?.game==="svoyak"?invite.code:undefined} onCatalog={requestHome}/>:isOnline(section)&&mode==="choose"?<ModePicker game={section} onBack={goHome} onChoose={chooseMode}/>:isOnline(section)&&mode==="online"?<PartyOnline game={section} onBack={goBackFromGame} inviteCode={invite?.game===section?invite.code:undefined}/>:isNewGame(section)?<NewPartyGames game={section} onBack={goHome}/>:isFresh(section)?<FreshGames game={section} onBack={goBackFromGame}/>:isTrending(section)?(trendReady?<TrendingGames game={section} mood={trendMood} onBack={goBackFromGame}/>:<section className="tusnya-pregame"><button type="button" className="tusnya-return" onClick={goBackFromGame}><ArrowLeft size={17}/> {isOnline(section)?"Режим игры":"Все игры"}</button><div className="tusnya-pregame-title"><img src={gameImage(section)} alt="" width={78} height={78}/><div><h1>{gameArt[section].name}</h1><p>{gameArt[section].desc}</p></div></div><MoodCards value={trendMood} onChange={setTrendMood}/><button type="button" className="tusnya-play" onClick={enterTrending}>Продолжить <ArrowRight size={20}/></button></section>):<PartyGames game={section} onBack={goBackFromGame}/>}</Suspense></GameGuard></div>}
  {section==="home"&&<footer className="tusnya-footer"><span>ТУСНЯ.</span> {seasonal?"С наступающим 2027!":"Хорошей игры!"}</footer>}
  </div>
  {askExit&&<div className="tusnya-exit-shade"><section className="tusnya-exit-dialog" role="dialog" aria-modal="true" aria-label="Все игры"><h2>Вернуться к играм?</h2><p>Свояк закроется на этом экране. Можно будет вернуться позже.</p><button type="button" ref={keepPlaying} className="tusnya-play" onClick={cancelExit}>Остаться в игре</button><button type="button" className="tusnya-exit-secondary" onClick={goHome}>В каталог игр</button></section></div>}
 </main>;
}
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><Tusnya/></React.StrictMode>);
