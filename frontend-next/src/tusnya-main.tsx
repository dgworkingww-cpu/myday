import React,{useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
import {ArrowLeft,ArrowRight,Gamepad2,Radio,Users,Zap} from "lucide-react";
import Games from "./games/Games";
import PartyGames from "./games/PartyGames";
import {initializeTelegramWebApp} from "./platform/telegram";
import "./tusnya.css";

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
type Section="home"|"svoyak"|PartySection;
const gameArt:Record<PartySection,{name:string;desc:string;tag:string}>={
 spy:{name:"Шпион",desc:"Одна локация. Один лишний. Найдите его.",tag:"Блеф и дедукция"},
 charades:{name:"Крокодил",desc:"Показывай без слов. Чем нелепее, тем веселее.",tag:"Пантомима"},
 who:{name:"Кто из нас?",desc:"Смешные ситуации, тайные голоса, неожиданные итоги.",tag:"Голосование"},
 truth:{name:"Правда или действие",desc:"Честный ответ или дерзкое задание. Выбор за тобой.",tag:"Дилеммы"},
 five:{name:"Пять секунд",desc:"Назови три вещи, пока не закончился отсчёт.",tag:"На скорость"},
 alias:{name:"Скажи иначе",desc:"Объясни слово, не называя его. Команда угадывает.",tag:"Командная"},
 never:{name:"Я никогда не",desc:"Узнайте, что ваши друзья скрывают за улыбкой.",tag:"Секреты компании"},
 lie:{name:"Две правды, одна ложь",desc:"Три истории. Две настоящие. Раскусите обман.",tag:"Блеф"},
};
const gameImage=(game:PartySection|"svoyak")=>import.meta.env.BASE_URL+"tusnya/games/"+game+".webp";

const brandArt=import.meta.env.BASE_URL+"tusnya/brand.webp";

class GameGuard extends React.Component<{children:React.ReactNode;onBack:()=>void},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<article className="game-card"><h2>Не удалось открыть игру</h2><p>Попробуй ещё раз.</p><button className="tusnya-play" onClick={this.props.onBack}>Все игры</button></article>:this.props.children;}
}
function Tusnya(){
 const [section,setSection]=useState<Section>("home");
 useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"});},[section]);
 return <main className="tusnya-shell app-shell" data-prism-motion="on" data-section={section}>
  <header className="tusnya-top">
   <button type="button" className="tusnya-brand" onClick={()=>setSection("home")} aria-label="ТУСНЯ — все игры"><span className="tusnya-mark"><Zap size={23} strokeWidth={2.9} fill="currentColor"/></span><strong>ТУСНЯ<span>.</span></strong></button>
   {section==="home"?<span className="tusnya-version"><i/> PARTY MODE</span>:<button type="button" className="tusnya-return" onClick={()=>setSection("home")}><ArrowLeft size={17}/> Все игры</button>}
  </header>
  {section==="home"?<div className="tusnya-home" key="home">
   <section className="tusnya-hero">
    <div className="tusnya-hero-copy">
     <div className="tusnya-overline"><Radio size={14}/> ТВОЯ КОМПАНИЯ. ТВОИ ПРАВИЛА.</div>
     <h1>Вечер<br/>будет<br/>громким<span>.</span></h1>
     <p>Зови своих. Выбирай игру и начинай.</p>
    </div>
    <div className="tusnya-hero-art"><img src={brandArt} alt="ТУСНЯ в оранжево-бордовых тонах" width={640} height={640} fetchPriority="high"/></div>
   </section>
   <div className="tusnya-section-heading"><h2>Выбирай игру</h2><span>09 ИГР</span></div>
   <article className="tusnya-feature">
    <div className="tusnya-feature-art" aria-hidden="true"><img src={gameImage("svoyak")} alt="" width={320} height={320}/></div>
    <div className="tusnya-feature-meta"><strong><Gamepad2 size={16}/> ГЛАВНАЯ ИГРА</strong><span>2–4 человека</span></div>
    <h3>Свояк</h3><p>Мемы, треки, видео, три раунда и ставки только на игровые очки.</p>
    <button type="button" className="tusnya-play" onClick={()=>setSection("svoyak")}>Начать игру<ArrowRight size={22}/></button>
    <div className="tusnya-tags"><span><Users size={15}/> Онлайн</span><span>На одном телефоне</span></div>
   </article>
   <div className="tusnya-party-grid">
    {(Object.keys(gameArt) as Array<keyof typeof gameArt>).map(game=>{
     const x=gameArt[game];
     return <button type="button" className="tusnya-game-tile" data-game={game} key={game} onClick={()=>setSection(game)}>
      <div className="tusnya-tile-cover"><img src={gameImage(game)} loading="lazy" decoding="async" width={320} height={320} alt=""/><span className="tusnya-tile-arrow" aria-hidden="true"><ArrowRight size={19}/></span></div>
      <div className="tusnya-tile-content"><small>{x.tag}</small><h3>{x.name}</h3><p>{x.desc}</p><span className="tusnya-local"><Users size={13}/> Один телефон</span></div>
     </button>
    })}

   </div>
  </div>:<div className="tusnya-game-screen" key={section}><GameGuard onBack={()=>setSection("home")}>{section==="svoyak"?<Games/>:<PartyGames game={section} onBack={()=>setSection("home")}/>}</GameGuard></div>}
  <footer className="tusnya-footer"><span>ТУСНЯ.</span> Играй ради веселья</footer>
 </main>;
}
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><Tusnya/></React.StrictMode>);
