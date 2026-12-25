import MediaCredit from "./MediaCredit";
import QuestionRevealMedia from "./QuestionRevealMedia";
import HubLie from "./HubLie";
import HubPhone from "./HubPhone";
import HubCaption from "./HubCaption";
import {useEffect,useRef,useState} from "react";
import {Monitor} from "lucide-react";
import {gameNames,requestHub,type HubView,type HubTransport,type TvPair} from "./hub-client";
import {ClueMedia} from "./ClueMedia";
import "./hub-lobby.css";
const key="tusnya:tv:capability";
export const parseTvPair=(input:string):TvPair|undefined=>{const m=input.match(/^(?:#?tv=)?([A-HJ-NP-Z2-9]{6})\.([0-9a-f]{64})$/);return m?{code:m[1],token:m[2]}:undefined;};
// Consume fragment synchronously before any external URL can receive it. Store
// only in tab-scoped sessionStorage so refresh is possible; never in localStorage.
export function readTvPair():TvPair|undefined{try{const raw=location.hash;if(raw.startsWith("#tv=")){const pair=parseTvPair(raw);history.replaceState(null,"",location.pathname+location.search);if(pair)sessionStorage.setItem(key,pair.code+"."+pair.token);else sessionStorage.removeItem(key);return pair;}return parseTvPair(sessionStorage.getItem(key)??"");}catch{return undefined;}}
function clearTvPair(){try{sessionStorage.removeItem(key);}catch{}}
export default function HubTv({initial,transport=requestHub,onExit}:{initial?:TvPair;transport?:HubTransport;onExit:()=>void}){
 const [pair,setPair]=useState<TvPair|undefined>(initial),[input,setInput]=useState(""),[room,setRoom]=useState<HubView|null>(null),[notice,setNotice]=useState(""),[now,setNow]=useState(Date.now),media=useRef<HTMLMediaElement|null>(null),offset=useRef(0),generation=useRef(0);
 const replacePair=(next:TvPair|undefined,message="")=>{generation.current++;setRoom(null);setInput("");setNotice(message);setPair(next);};
 // Opening another TV invitation in the same document changes only the
 // fragment. Consume it just as at initial entry, without a reload. Bump the
 // generation synchronously so obsolete requests can't clear the new key.
 useEffect(()=>{const onHash=()=>{if(!location.hash.startsWith("#tv="))return;const next=readTvPair();replacePair(next,next?"":"Нужна действительная секретная ссылка от ведущего.");};window.addEventListener("hashchange",onHash);onHash();return()=>window.removeEventListener("hashchange",onHash);},[]);
 useEffect(()=>{if(!pair)return;let off=false,timer=0,controller:AbortController|undefined;const scope=generation.current,active=()=>!off&&scope===generation.current;
  const tick=async()=>{if(!active())return;controller=new AbortController();const timeout=window.setTimeout(()=>controller?.abort(),8000);
   try{const r=await transport("tvState",{code:pair.code,token:pair.token,captionProtocol:1,captionVisualProtocol:1,captionRevision:8,phoneProtocol:1,lieProtocol:1,svoyakCatalog:54},controller.signal);if(!active())return;
    if(r.room){setRoom(old=>!old||r.room!.rev>=old.rev?r.room!:old);offset.current=r.room.now-Date.now();setNow(Date.now()+offset.current);setNotice("");}
    else if(r.code==="NOT_FOUND"){clearTvPair();replacePair(undefined,"Ссылка истекла или ведущий отключил ТВ.");off=true;}
    else setNotice("Связь прервалась. Повторяем подключение.");
   }catch{if(active())setNotice("Связь прервалась. Повторяем подключение.");}
   finally{clearTimeout(timeout);if(active())timer=window.setTimeout(tick,1800);}
  };void tick();return()=>{off=true;clearTimeout(timer);controller?.abort();};},[pair,transport]);
 useEffect(()=>{const t=window.setInterval(()=>setNow(Date.now()+offset.current),500);return()=>clearInterval(t);},[]);
 const s=room?.svoyak,p=room?.match,c=room?.caption,t=room?.phone,l=room?.lie,q=s?.question;
 const deadline=s?.deadline??p?.deadline??room?.poll?.deadline;
 const enter=()=>{const fragment=input.trim().split("#").at(-1)??"";const next=parseTvPair(fragment);if(!next){setNotice("Нужна секретная ссылка от ведущего.");return;}try{sessionStorage.setItem(key,next.code+"."+next.token);}catch{}replacePair(next);};
 const exit=()=>{clearTvPair();replacePair(undefined);onExit();};
 return <main className="hub-root hub-tv"><header className="hub-header"><div><small><Monitor size={15}/> ТОЛЬКО ПРОСМОТР</small><h1>ТУСНЯ · ТВ</h1></div><button onClick={exit}>Закрыть экран</button></header>{notice&&<p role="status" className="hub-notice">{notice}</p>}{!pair?<section className="hub-card"><h2>Подключение без Telegram</h2><label>Секретная ссылка<input value={input} onChange={e=>setInput(e.target.value)} autoComplete="off" spellCheck={false} type="password"/></label><button className="hub-primary" onClick={enter}>Подключить ТВ</button></section>:!room?<section className="hub-card"><h2>Подключаем ТВ…</h2></section>:<div className="hub-layout">{l?<HubLie key={l.match+":"+l.round} card={l} player={false} host={false} players={room.players} now={now} busy={false}/>:t?<HubPhone key={t.match+":"+t.step} card={t} player={false} host={false} totalPlayers={room.players.length} now={now} busy={false}/>:c?<HubCaption key={c.match+":"+c.round} card={c} player={false} host={false} totalPlayers={room.players.length} now={now} busy={false}/>:<section className="hub-card"><small>{s?"СВОЯК · РАУНД "+s.arena?.round:p?gameNames[p.game]+" · "+p.round+"/"+p.total:"КОМНАТА "+room.code}</small>{deadline&&deadline>0?<span className="hub-pill">{Math.max(0,Math.ceil((deadline-now)/1000))} с</span>:null}<h2>{room.adultHidden?"18+ · экран закрыт":room.svoyakHidden?"Обнови ТУСНЮ для Свояка":room.captionHidden?"Обнови ТУСНЮ для Мем-баттла":q?.prompt??p?.prompt??(s?.phase==="wager"?"Финал: секретные ставки":s?.phase==="end"?"Итоги":s?.phase==="board"?"Табло":room.phase==="vote"?"Выбираем игру":room.selected?gameNames[room.selected.game]:"Компания собирается")}</h2>
 {room.adultHidden&&<p>Взрослые вопросы видны только согласившимся игрокам. На ТВ остаётся общий зачёт.</p>}
 {s?.phase==="board"&&s.themes.map((name,i)=><div key={name}><b>{name}</b><p>{s.prices?.map((price,j)=>s.seen.includes(i*5+j)?"—":price).join(" · ")}</p></div>)}
 {s?.mediaGate&&<p role="status">Медиа готово у {s.mediaGate.ready}/{s.mediaGate.total} игроков</p>}{q?.photo&&<img src={import.meta.env.BASE_URL+"svoyak/"+q.photo} alt="Иллюстрация к вопросу" style={{width:"100%",maxHeight:"45vh",objectFit:"contain"}}/>}{q?.media&&!((s?.phase==="reveal"||s?.phase==="end")&&q.revealMedia)&&<ClueMedia key={q.media.file} source={q.media} mediaRef={media} onPlay={()=>{}}/>}
 {(q?.choices??p?.choices)?.map((choice,i)=><p key={i}>{choice}{p?.result?" · "+p.result.counts[i]:""}</p>)}{q?.correct!==undefined&&<p>Ответ: {q.choices?.[q.correct]}</p>}{q?.answer&&<p>Ответ: {q.answer}</p>}{(s?.phase==="reveal"||s?.phase==="end")&&q?.revealMedia&&<QuestionRevealMedia source={q.revealMedia} credit={q.credit} sourceUrl={q.source} license={q.license}/>}{(s?.phase==="reveal"||s?.phase==="end")&&!q?.revealMedia&&q?.credit&&<MediaCredit credit={q.credit} source={q.source} license={q.license}/>}{(s?.phase==="reveal"||s?.phase==="end")&&q?.reference&&q.reference!==q.source&&<p><a href={q.reference} target="_blank" rel="noreferrer">Проверка факта</a></p>}{p?.result?.secret&&<p>Секрет: {p.result.secret}</p>}{p?.result?.otherSecret&&<p>Другое слово: {p.result.otherSecret}</p>}{s?.players.map((x,i)=><p key={i}>{x.name}: {x.points}</p>)}{room.poll&&<p>Проголосовало {room.poll.voted}/{room.players.length}</p>}</section>}<aside className="hub-card hub-score"><h2>Общий зачёт</h2>{[...room.players].sort((a,b)=>b.score-a.score).map(p=><div className="hub-player" key={p.seat}><span className="hub-avatar">{p.name.slice(0,2).toUpperCase()}</span><div><b>{p.name}</b>{c?.scores&&<small>В матче: {c.scores.find(s=>s.seat===p.seat)?.points??0}</small>}</div><strong>{p.score}</strong></div>)}</aside></div>}</main>;
}
