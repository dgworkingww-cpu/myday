import React,{useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
import {ArrowLeft,ArrowUpRight,AudioLines,Gamepad2,LockKeyhole,Radio,Users,Zap} from "lucide-react";
import Games from "./games/Games";
import PrivateMedia from "./games/PrivateMedia";
import {initializeTelegramWebApp} from "./platform/telegram";
import "./tusnya.css";

window.TUSNYA_APP=true;
document.documentElement.dataset.theme="dark";
const telegram=initializeTelegramWebApp();
try{
 telegram?.setHeaderColor?.("#101018");
 telegram?.setBackgroundColor?.("#101018");
 telegram?.setBottomBarColor?.("#101018");
}catch{/* older Telegram clients may ignore custom colors */}

function Tusnya(){
 const [section,setSection]=useState<"home"|"svoyak"|"media">("home");
 useEffect(()=>window.scrollTo({top:0,left:0,behavior:"instant"}),[section]);
 return <main className="tusnya-shell app-shell" data-prism-motion="on">
  <header className="tusnya-top">
   <button type="button" className="tusnya-brand" onClick={()=>setSection("home")} aria-label="ТУСНЯ — все игры"><span className="tusnya-mark"><Zap size={24} strokeWidth={2.7} fill="currentColor"/></span><strong>ТУСНЯ<span>.</span></strong></button>
   {section==="home"?<span className="tusnya-version"><i/> ИГРОВОЙ КЛУБ</span>:<button type="button" className="tusnya-return" onClick={()=>setSection("home")}><ArrowLeft size={17}/> Все игры</button>}
  </header>
  {section==="home"?<>
   <section className="tusnya-hero">
    <div className="tusnya-overline"><Radio size={15}/> ВЕЧЕР НАЧИНАЕТСЯ ЗДЕСЬ</div>
    <h1>Собирай<br/>компанию<span>.</span></h1>
    <p>Один телефон или каждый со своего. Выбирай игру и начинай.</p>
   </section>
   <div className="tusnya-section-heading"><h2>Игры</h2><span>01 / КАТАЛОГ</span></div>
   <article className="tusnya-feature">
    <div className="tusnya-feature-art" aria-hidden="true"><div className="tusnya-orbit"/><span>100</span><span>500</span><span><Zap fill="currentColor" size={40}/></span><span>1500</span></div>
    <div className="tusnya-feature-meta"><strong><Gamepad2 size={17}/> СВОЯК</strong><span>2–4 человека</span></div>
    <h3>Свояк</h3><p>Мемы, неожиданные вопросы, видео, треки и ставки только на игровые очки.</p>
    <button type="button" className="tusnya-play" onClick={()=>setSection("svoyak")}>Играть<ArrowUpRight size={22}/></button>
    <div className="tusnya-tags"><span><Users size={15}/> Онлайн</span><span>Одно устройство</span></div>
   </article>
   <article className="tusnya-card">
    <div className="tusnya-card-icon"><AudioLines size={28}/></div><div><h3>Свои треки и видео</h3><p>Медиараунд из собственных файлов. Реверс, 8-битный эффект, ускорение.</p><span className="tusnya-local"><LockKeyhole size={13}/> Только на этом устройстве</span></div>
    <button type="button" className="tusnya-arrow" aria-label="Открыть свой медиараунд" onClick={()=>setSection("media")}><ArrowUpRight size={20}/></button>
   </article>
  </>:section==="svoyak"?<Games/>:<PrivateMedia onBack={()=>setSection("home")}/>}
  <footer className="tusnya-footer">ТУСНЯ · Играй ради веселья</footer>
 </main>;
}
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><Tusnya/></React.StrictMode>);
