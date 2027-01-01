import {markGameLaunched,defaultTusnyaMood} from "./catalog-preferences";
import {useEffect,useRef,useState} from "react";
import {ArrowLeft,Check,Copy,Eye,EyeOff,Radio,Share2,ShieldCheck,Users,WifiOff,Clock3} from "lucide-react";
import {getTelegramInitData,getTelegramWebApp} from "../platform/telegram";
import MoodCards,{type Mood} from "./MoodCards";
import PlayerBoard from "./PlayerBoard";
import LobbyInvite from "./LobbyInvite";
import {acceptRoom,canReveal,ownChoiceVisible,partyCode,partyGameNames,partyMin,partyMoodCount,timeLeft,validPartyCode,type PartyOnlineGame,type PartyRoom,type PartyReply,type OnlineMood} from "./party-online-model";
import "./party-online.css";
import {isTusnya} from "./game-brand";
const modes:Record<PartyOnlineGame,string>={
 flag:"Тайное голосование: флаг или норм?",
 sync:"Выбирай, как выберут друзья. За совпадения — очки.",
 who:"Голосуй за другого игрока. Балл одному лидеру, при ничьей — без баллов.",
 spy:"Шпион не знает место. Обсудите, вычислите его, проголосуйте.",
 imposter:"У одного другое слово. Назовите ассоциации и вычислите его."
};
const roomMood:Record<OnlineMood,string>={party:"Тусовка",memes:"Мемы",smart:"Умное",spicy:"Горячее · 18+",mix:"Микс",holiday:"Новый год"};
const cacheKey=(game:PartyOnlineGame)=>"tusnya:party-online:"+game+":"+(getTelegramWebApp()?.initDataUnsafe?.user?.id??"preview");
const cached=(key:string)=>{try{return partyCode(localStorage.getItem(key)??"");}catch{return "";}};
function storedMood(key:string):OnlineMood|undefined{try{const value=localStorage.getItem(key+":mood");return value&&Object.hasOwn(roomMood,value)?value as OnlineMood:undefined;}catch{return undefined;}}
function store(key:string,value:string){try{if(value)localStorage.setItem(key,value);else localStorage.removeItem(key);}catch{}}
async function request(action:string,data:Record<string,unknown>,signal:AbortSignal){
 const p=window.MYDAY_CONFIG;
 if(!p?.supabaseUrl||!p.supabaseAnonKey)throw Error("Онлайн пока недоступен.");
 const res=await fetch(p.supabaseUrl.replace(/\/+$/,"")+"/functions/v1/tusnya-party",{method:"POST",headers:{apikey:p.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({action,...data,initData:getTelegramInitData(),partyBankRevision:27}),signal,cache:"no-store"});
 const reply=await res.json().catch(()=>({})) as PartyReply;
 if(reply.code==="AUTH_REQUIRED")reply.error="Открой ТУСНЮ через Telegram, чтобы играть онлайн.";
 if(!res.ok&&!reply.error)reply.error="Не удалось связаться с комнатой. Попробуй ещё раз.";
 if(!reply.room&&!reply.error)throw Error("Комната не ответила.");
 return reply;
}
export default function PartyOnline({game,onBack,mood,inviteCode}:{game:PartyOnlineGame;onBack:()=>void;mood?:Mood;inviteCode?:string}){
 const key=cacheKey(game), title=partyGameNames[game],min=partyMin(game);
 const [room,setRoom]=useState<PartyRoom|null>(null),[code,setCode]=useState(()=>inviteCode&&validPartyCode(inviteCode)?inviteCode:cached(key)),[name,setName]=useState(()=>getTelegramWebApp()?.initDataUnsafe?.user?.first_name?.slice(0,22)??"");
 const [tab,setTab]=useState<"create"|"join">(()=>inviteCode&&validPartyCode(inviteCode)||cached(key)?"join":"create"),[max,setMax]=useState(Math.max(4,min)),[total,setTotal]=useState(5),[theme,setTheme]=useState<OnlineMood>(()=>{const selected=mood??storedMood(key);return selected&&(selected!=="holiday"||isTusnya())?selected:isTusnya()?defaultTusnyaMood():"party";});
 const [adult,setAdult]=useState(false),[notice,setNotice]=useState(""),[pending,setPending]=useState(false),[retry,setRetry]=useState(false),[confirm,setConfirm]=useState(false),[now,setNow]=useState(Date.now),[roleShown,setRoleShown]=useState("");
 const current=useRef<PartyRoom|null>(null),active=useRef(""),busy=useRef(false),seq=useRef(0),offset=useRef(0),mounted=useRef(true);
 const mutation=useRef<AbortController|null>(null),poll=useRef<AbortController|null>(null);
 const reset=(keep=false)=>{seq.current++;active.current="";current.current=null;mutation.current?.abort();poll.current?.abort();busy.current=false;setPending(false);setRoom(null);setRoleShown("");if(!keep)store(key,"");};
 function accept(reply:PartyReply,t0:number,token:number,expected?:string){
  if(!mounted.current||token!==seq.current)return;
  if(reply.room){
   const next=acceptRoom(current.current,reply.room,game,expected||active.current);
   if(next&&next===reply.room){
    if(!next.finished&&next.phase!=="lobby"&&next.phase!=="closed"&&(!current.current||current.current.phase==="lobby"||current.current.code!==next.code))markGameLaunched(game,next.mood);
    current.current=next;active.current=next.code;setCode(next.code);store(key,next.phase==="closed"?"":next.code);setRoom(next);
    if(typeof next.now==="number")offset.current=next.now-(t0+Date.now())/2;
    setNow(Date.now()+offset.current);setRetry(false);
   }else if(!next)setNotice("Это код другой игры.");
  }
  if(reply.left){reset();return;}
  if(reply.error)setNotice(reply.error);
  if(["NOT_FOUND","NOT_JOINED","ROOM_NOT_FOUND","ROOM_CLOSED"].includes(reply.code??"")&&!reply.room)reset();
 }
 const act=async(action:string,data:Record<string,unknown>={})=>{
  if(busy.current)return;
  busy.current=true;setPending(true);setNotice("");poll.current?.abort();
  const controller=new AbortController();mutation.current=controller;const token=seq.current,t0=Date.now();
  const timeout=window.setTimeout(()=>controller.abort(),12000);
  try{const state=current.current;const reply=await request(action,{game,code:state?.code??code,...(state?{rev:state.rev,round:state.round}:{}),...data},controller.signal);accept(reply,t0,token);}
  catch(e){if(mounted.current&&token===seq.current){setNotice(e instanceof Error&&e.name!=="AbortError"?e.message:"Связь прервалась. Попробуй ещё раз.");setRetry(true);}}
  finally{clearTimeout(timeout);if(token===seq.current&&mounted.current){busy.current=false;setPending(false);}}
 };
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;seq.current++;mutation.current?.abort();poll.current?.abort();};},[]);
 useEffect(()=>{
  if(!room||room.phase==="closed")return;
  let stop=false,timer=0;
  const refresh=async()=>{
   if(stop)return;
   if(!busy.current&&active.current){
    const c=new AbortController(),token=seq.current,t0=Date.now();poll.current=c;
    const timeout=window.setTimeout(()=>c.abort(),9000);
    try{accept(await request("state",{game,code:active.current},c.signal),t0,token,active.current);}catch{if(!stop&&!busy.current&&mounted.current)setRetry(true);}finally{clearTimeout(timeout);}
   }
   if(!stop)timer=window.setTimeout(refresh,document.hidden?4000:1000);
  };
  timer=window.setTimeout(refresh,250);

  return()=>{stop=true;clearTimeout(timer);poll.current?.abort();};
 },[room?.code,room?.phase==="closed"]);
 useEffect(()=>{const t=window.setInterval(()=>setNow(Date.now()+offset.current),250);return()=>clearInterval(t);},[]);
 const host=room?.host===room?.me,closed=room?.phase==="closed",last=!!room&&room.round>=room.total,seconds=room?timeLeft(room,now):null;
 const roleKey=room?.code+":"+room?.round;
 const share=async()=>{if(!room)return;const value=title+" в ТУСНЕ: https://t.me/TYSNYABOT\nКод комнаты: "+room.code;try{if(navigator.share){await navigator.share({text:value});return;}}catch(e){if(e instanceof Error&&e.name==="AbortError")return;}try{await navigator.clipboard.writeText(value);setNotice("Приглашение скопировано");}catch{setNotice("Код комнаты: "+room.code);}};
 const leave=()=>{reset(true);onBack();};
 const available=partyMoodCount(game,theme),roundLimit=Math.min(10,available);
 const create=()=>act("create",{name:name.trim(),max,total:Math.min(total,roundLimit),mood:theme,acceptedSpicy:adult,ageConfirmed:adult});
 const join=()=>act("join",{name:name.trim(),acceptedSpicy:adult,ageConfirmed:adult,code:partyCode(code)});
 const result=room?.phase==="reveal"?room.result:undefined;
 const names=room?.players.map(p=>p.name)??[];
 const choices=room?.choices??(game==="who"||game==="spy"||game==="imposter"?names:[]);
 const revealedLabels=game==="who"||game==="spy"||game==="imposter"?names:choices;
 return <section className="po-root" data-holiday={(room?.mood??theme)==="holiday"?"true":undefined} aria-label={title+" онлайн"}>
  <header className="po-head"><button type="button" className="po-back" aria-label="Назад" onClick={()=>room&&!closed?setConfirm(true):onBack()}><ArrowLeft size={22}/></button><div><small><Radio size={13}/> ОНЛАЙН • КАЖДЫЙ СО СВОЕГО</small><h1>{title}</h1></div></header>
  {notice&&<p className="po-notice" role="status">{notice}</p>}
  {retry&&<p className="po-notice" role="status"><WifiOff size={17}/> {room?"Восстанавливаем связь…":"Проверь интернет и повтори."}</p>}
  {!getTelegramInitData()?<div className="po-stage"><h2>Открой через Telegram</h2><p>Чтобы создать или войти в комнату, открой мини-приложение @TYSNYABOT.</p><a className="po-primary" href="https://t.me/TYSNYABOT">Открыть ТУСНЮ</a></div>:!room?<div className="po-stage">
   <p>{modes[game]}</p><div className="po-tabs"><button type="button" aria-pressed={tab==="create"} onClick={()=>setTab("create")}>Создать</button><button type="button" aria-pressed={tab==="join"} onClick={()=>setTab("join")}>По коду</button></div>
   <label>Твоё имя<input maxLength={22} placeholder="Имя игрока" value={name} onChange={e=>setName(e.target.value)}/></label>
   {tab==="join"?<><label>Код комнаты<input className="po-code-input" maxLength={6} autoCapitalize="characters" autoComplete="off" value={code} placeholder="XXXXXX" onChange={e=>setCode(partyCode(e.target.value))}/></label>
    <label className="po-check"><input type="checkbox" checked={adult} onChange={e=>setAdult(e.target.checked)}/> Мне 18+, согласен на горячую тему, если она выбрана</label>
    <button className="po-primary" disabled={pending||!name.trim()||!validPartyCode(code)} onClick={join}>{pending?"Подключаем…":"Войти"}</button>
    {validPartyCode(code)&&code===cached(key)&&<button className="po-secondary" disabled={pending} onClick={()=>act("state")}>Вернуться в прошлую комнату</button>}</>:
    <><div className="po-fields"><label>Игроков до<select value={max} onChange={e=>setMax(Number(e.target.value))}>{Array.from({length:11-min},(_,i)=>min+i).map(n=><option key={n}>{n}</option>)}</select></label>
    <label>Раундов<select value={Math.min(total,roundLimit)} onChange={e=>setTotal(Number(e.target.value))}>{Array.from({length:Math.max(0,roundLimit-2)},(_,i)=>i+3).map(n=><option key={n}>{n}</option>)}</select></label></div>
    <MoodCards value={theme} confirmAdult={false} choices={["holiday","party","memes","smart","spicy","mix"]} onChange={v=>{setTheme(v);store(key+":mood",v);setAdult(false);setTotal(n=>Math.min(n,Math.min(10,partyMoodCount(game,v))));}}/>
    <div className="po-selection" role="status"><strong><ShieldCheck size={17}/> {roomMood[theme]} · {available} карточек</strong><span>{theme==="mix"?"Смешиваем тусовку, мемы и умное; без 18+ и Нового года.":"Только выбранная категория. Не подмешиваем другие темы."}</span></div>
    {theme==="spicy"&&<label className="po-check"><input type="checkbox" checked={adult} onChange={e=>setAdult(e.target.checked)}/> Мне 18+, я согласен на горячую тему. Каждый участник подтверждает сам.</label>}
    <button className="po-primary" disabled={pending||!name.trim()||roundLimit<3||theme==="spicy"&&!adult} onClick={create}>{pending?"Создаём…":"Создать комнату"}</button></>}
  </div>:closed?<div className="po-stage"><h2>Комната закрыта</h2><button className="po-primary" onClick={()=>reset()}>В меню комнаты</button></div>:<>
   <div className="po-room-bar"><span><Users size={15}/> {room.players.length}/{room.max}</span><button type="button" onClick={share} aria-label="Поделиться кодом комнаты"><Copy size={15}/><strong>{room.code}</strong></button><span>{roomMood[room.mood]}</span></div>
   {(room.bankRevision===15||room.bankRevision===16||room.bankRevision===17||room.bankRevision===18||room.bankRevision===19||room.bankRevision===20||room.bankRevision===21||room.bankRevision===22||room.bankRevision===23||room.bankRevision===24||room.bankRevision===25||room.bankRevision===26||room.bankRevision===27)&&room.mood==="spicy"&&<button type="button" className="po-secondary" disabled={pending} onClick={()=>{if(window.confirm("Отозвать согласие и остановить взрослую игру для всех?"))void act("adultRevoke");}}>Отозвать согласие 18+</button>}<div className="po-stage" key={room.phase+":"+room.round}>
    {room.phase==="lobby"?<>
     <h2>{room.mood==="holiday"?"Собираем новогоднюю тусу":"Собираем компанию"}</h2><p>Друзья открывают «{title}» → Онлайн → По коду. Начинаем, когда все готовы.</p>
     <LobbyInvite game={game} code={room.code}/>
     <button className="po-secondary" onClick={share}><Share2 size={18}/> Пригласить друзей</button>
     <PlayerBoard players={room.players.map(p=>({name:p.name,score:p.points,own:p.own,host:p.seat===room.host,ready:p.ready}))} lobby/>
     <button className="po-primary" disabled={pending} onClick={()=>act("ready",{ready:!room.players.find(p=>p.seat===room.me)?.ready})}>{room.players.find(p=>p.seat===room.me)?.ready?"Снять готовность":"Я готов"}</button>
     {!host&&<button className="po-secondary" disabled={pending} onClick={()=>act("leave")}>Покинуть комнату</button>}
     {host&&room.players.filter(p=>p.seat!==room.host).length>0&&<details className="po-roster"><summary>Управление составом</summary>{room.players.filter(p=>p.seat!==room.host).map(p=><button key={p.seat} className="po-secondary" disabled={pending} onClick={()=>{if(window.confirm("Удалить "+p.name+" из комнаты?"))void act("kick",{target:p.seat});}}>Удалить {p.name}</button>)}</details>}
     {host&&<button className="po-secondary" disabled={pending||room.players.length<min||!room.players.every(p=>p.ready)} onClick={()=>act("start")}>Начать игру</button>}
    </>:<>
     <div className="po-turn"><strong>РАУНД {room.round}/{room.total}</strong>{seconds!==null&&room.phase!=="reveal"&&<span className={seconds<=5?"is-low":""}><Clock3 size={15}/>{seconds} с</span>}</div>
     {room.phase==="discuss"&&<><h2>Твоя секретная карточка</h2><p>Не показывай её другим. Обсудите подсказки вслух, не называя секрет напрямую. Если вы далеко, созвонитесь отдельно в Telegram.</p>
      <button type="button" className="po-secret" onClick={()=>setRoleShown(roleShown===roleKey?"":roleKey)} aria-label={roleShown===roleKey?"Скрыть секрет":"Показать секрет"}>
       {roleShown===roleKey&&room.role?<span className="po-role"><small>{room.role.kind==="spy"?"Ты шпион":room.role.kind==="word"?"Твоё слово":"Твоя карточка"}</small><strong>{room.role.word??"Не знаешь место"}</strong>{room.role.detail&&<span>{room.role.detail}</span>}<EyeOff size={20}/></span>:<><Eye size={24}/><strong>Открыть только себе</strong></>}</button>
      {host?<button className="po-primary" disabled={pending} onClick={()=>act("reveal")}>Начать голосование</button>:<p className="po-wait">Ведущий откроет голосование.</p>}</>}
     {room.phase==="vote"&&<><h2>{room.prompt??(game==="spy"?"Кто шпион?":"Кто самозванец?")}</h2><p className="po-wait"><ShieldCheck size={16}/> Голоса скрыты до итогов</p>
      {ownChoiceVisible(room)?<div className="po-choices">{choices.map((choice,i)=><button key={i} disabled={pending||seconds===0||((game==="who"||game==="spy"||game==="imposter")&&room.players[i]?.seat===room.me)} type="button" onClick={()=>act("vote",{choice:i})}>{choice}</button>)}<button className="po-secondary" type="button" disabled={pending||seconds===0} onClick={()=>act("vote",{choice:-1})}>Пропустить</button></div>:<div className="po-submitted"><Check size={25}/> {room.ownVote===-1?"Пропуск принят":"Голос принят"}</div>}
      <p className="po-wait">Проголосовали {room.voted??0} из {room.players.length}</p>
      {host&&<button className="po-primary" disabled={pending||!canReveal(room,now)} onClick={()=>act("reveal")}>Открыть результаты</button>}</>}
     {room.phase==="reveal"&&<><h2>{last?"Финал!":"Результаты"}</h2>{room.prompt&&<p>{room.prompt}</p>}
      {result?.caught!=null&&<p className="po-reveal-secret">{result.caught?"Нашли!":"Ускользнул!"}</p>}{result?.secret&&<p className="po-reveal-secret">{result.secret}</p>}{result?.otherSecret&&<p className="po-reveal-secret">Другое слово: {result.otherSecret}</p>}
      {result?.roleSeat!=null&&<p className="po-reveal-secret">{game==="spy"?"Шпион":"Самозванец"}: {room.players.find(p=>p.seat===result.roleSeat)?.name??"—"}</p>}
      {result?.counts?.map((n,i)=><div className="po-tally" key={i}><div><strong>{revealedLabels[i]??"Вариант "+(i+1)}</strong><span>{n}</span></div><i style={{width:Math.min(100,n/Math.max(1,room.players.length)*100)+"%"}}/></div>)}
      {host&&!last?<button className="po-primary" disabled={pending} onClick={()=>act("next")}>Следующий раунд</button>:last?<button className="po-primary" disabled={pending} onClick={()=>host?act("close"):reset()}>Завершить</button>:<p className="po-wait">Ждём следующий раунд от ведущего.</p>}</>}
     <PlayerBoard players={room.players.map(p=>({name:p.name,score:p.points,own:p.own,host:p.seat===room.host,delta:result?.delta?.[p.seat]}))} observe context={room.code+":"+room.round} ended={game!=="flag"&&game!=="who"&&last&&room.phase==="reveal"}/>
    </>}
   </div>
  </>}
  {confirm&&<div className="po-overlay" role="presentation"><section className="po-dialog" role="alertdialog" aria-modal="true" aria-label="Выйти из комнаты"><h2>Выйти из комнаты?</h2><p>Можно вернуться по тому же коду. {host?"Если закроешь комнату, игра завершится для всех.":""}</p><button className="po-primary" onClick={()=>setConfirm(false)}>Продолжить игру</button><button className="po-secondary" onClick={leave}>Выйти в меню</button>{host&&<button className="po-secondary" disabled={pending} onClick={()=>{setConfirm(false);void act("close");}}>Закрыть для всех</button>}</section></div>}
 </section>;
}
