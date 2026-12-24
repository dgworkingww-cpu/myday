import {useEffect,useRef,useState} from "react";
import {ArrowLeft,Plus,Trash2,ImagePlus,LockKeyhole,Play,Check,ChevronRight,RotateCcw} from "lucide-react";
import {getTelegramWebApp} from "../platform/telegram.ts";
import {readCompany} from "./sessionRoster.ts";
import {markGameLaunched} from "./catalog-preferences";
import {blankPack,blankTopic,blankQuestion,createMini,deletePack,key,MAX_PACKS,MAX_PHOTO_CHARS,MAX_QUESTIONS,MAX_TOPICS,miniPlay,normalizePack,packErrors,packStorageKey,questionAt,questionCount,readLibrary,resetInvalidLibrary,validPhoto,writePack,type CompanyPack,type MiniGame,type PackQuestion,type PackRead,type PackWrite} from "./company-svoyak-pack.ts";
import "./company-svoyak.css";

const read=(k:string):PackRead=>{try{return readLibrary(localStorage,k);}catch{return {status:"unavailable"};}};
const errorText:Record<Exclude<PackWrite,{ok:true}>["reason"],string>={
 invalid:"Проверь поля: сохранить можно только корректный набор.",unavailable:"Не удалось сохранить на этом устройстве. Проверь доступ к хранилищу и свободное место.",stale:"Наборы изменились в другом окне. Обнови список; текущий черновик не перезаписан.",limit:"Не хватает места. Удали лишние фото или наборы (максимум 8 наборов).",duplicate:"Набор с таким названием уже есть."
};
async function preparePhoto(file:File):Promise<string>{
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size<=0||file.size>8*1024*1024)throw new Error("Выбери JPEG, PNG или WebP до 8 МБ.");
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>36e6)throw new Error("Слишком большое изображение.");
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");if(!ctx)throw new Error("Не удалось обработать фото.");
  for(const size of [720,540,400,300]){
   const factor=Math.min(1,size/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*factor));canvas.height=Math.max(1,Math.round(img.naturalHeight*factor));
   ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   for(const quality of [.8,.65,.48]){const data=canvas.toDataURL("image/jpeg",quality);if(data.length<=MAX_PHOTO_CHARS&&validPhoto(data))return data;}
  }
  throw new Error("Фото не удалось сжать. Попробуй другое.");
 }finally{URL.revokeObjectURL(url);}
}
type View="list"|"edit"|"setup"|"game";
export default function CompanySvoyak({onBack}:{onBack:()=>void}){
 const storageKey=packStorageKey(getTelegramWebApp()?.initDataUnsafe?.user?.id);
 return <ScopedCompanySvoyak key={storageKey} storageKey={storageKey} onBack={onBack}/>;
}
function ScopedCompanySvoyak({onBack,storageKey}:{onBack:()=>void;storageKey:string}){
 const [loaded,setLoaded]=useState<PackRead>(()=>read(storageKey));
 const [view,setView]=useState<View>("list"),[draft,setDraft]=useState<CompanyPack|null>(null),[baseline,setBaseline]=useState(""),[editRevision,setEditRevision]=useState(0);
 const [selected,setSelected]=useState<CompanyPack|null>(null),[game,setGame]=useState<MiniGame|null>(null),[typed,setTyped]=useState("");
 const [names,setNames]=useState<string[]>(()=>{const n=readCompany();return n?.slice(0,4).map(n=>n.slice(0,22))??["Игрок 1","Игрок 2"];});
 const [message,setMessage]=useState(""),[errors,setErrors]=useState<string[]>([]),[confirmation,setConfirmation]=useState<"discard"|"exit"|"delete"|"reset"|null>(null);
 const [toDelete,setToDelete]=useState<CompanyPack|null>(null),[busyPhoto,setBusyPhoto]=useState<string|null>(null);
 const heading=useRef<HTMLHeadingElement>(null),epoch=useRef(0);
 const library=loaded.status==="ok"?loaded.library:null;
 useEffect(()=>{const onStorage=(e:StorageEvent)=>{if(e.key===storageKey||e.key===null){setLoaded(read(storageKey));setMessage("Локальная библиотека изменилась в другом окне.");}};window.addEventListener("storage",onStorage);return ()=>{epoch.current++;window.removeEventListener("storage",onStorage);}},[storageKey]);
 useEffect(()=>{heading.current?.focus();window.scrollTo({top:0,left:0,behavior:"instant"});},[view,game?.phase]);
 const dirty=!!draft&&JSON.stringify(draft)!==baseline;
 function refresh(){setLoaded(read(storageKey));}
 function begin(p?:CompanyPack){
  const current=read(storageKey);setLoaded(current);setMessage("");setErrors([]);if(current.status!=="ok")return;
  const item=p?current.library.packs.find(x=>x.id===p.id&&x.revision===p.revision):blankPack();
  if(!item){setMessage("Набор изменён или удалён. Выбери его заново.");return;}
  if(!p&&current.library.packs.length>=MAX_PACKS){setMessage("Можно хранить не больше 8 наборов.");return;}
  const copy=normalizePack(item);epoch.current++;setDraft(copy);setEditRevision(current.library.revision);setBaseline(JSON.stringify(copy));setView("edit");
 }
 function updateQuestion(tid:string,qid:string,fields:Partial<PackQuestion>){
  setDraft(p=>p?{...p,topics:p.topics.map(t=>t.id===tid?{...t,questions:t.questions.map(q=>q.id===qid?{...q,...fields}:q)}:t)}:p);
 }
 function backToList(){epoch.current++;setBusyPhoto(null);setView("list");setDraft(null);setSelected(null);setGame(null);setErrors([]);setConfirmation(null);setMessage("");refresh();}
 function goBack(){if(view==="list"){onBack();return;}if(view==="edit"&&(dirty||busyPhoto)){setConfirmation("discard");return;}if(view==="game"&&game?.phase!=="end"){setConfirmation("exit");return;}backToList();}
 async function addPhoto(tid:string,qid:string,file:File){
  const token=++epoch.current;setBusyPhoto(qid);setMessage("");
  try{const photo=await preparePhoto(file);if(token===epoch.current)updateQuestion(tid,qid,{photo});}
  catch(e){if(token===epoch.current)setMessage(e instanceof Error?e.message:"Не удалось открыть фото.");}
  finally{if(token===epoch.current)setBusyPhoto(null);}
 }
 function save(){if(!draft||busyPhoto)return;const normalized=normalizePack(draft),found=packErrors(normalized);setErrors(found);if(found.length)return;
  let result:PackWrite;try{result=writePack(localStorage,storageKey,editRevision,normalized);}catch{result={ok:false,reason:"unavailable"};}
  if(!result.ok){setMessage(errorText[result.reason]);if(result.reason==="stale")refresh();return;}
  epoch.current++;setDraft(null);setLoaded({status:"ok",library:result.library});setView("list");setMessage("Набор сохранён только на этом устройстве.");setErrors([]);
 }
 function requestPlay(p:CompanyPack){const r=read(storageKey);setLoaded(r);const current=r.status==="ok"?r.library.packs.find(x=>x.id===p.id&&x.revision===p.revision):undefined;
  if(!current){setMessage("Набор изменён или удалён. Выбери его заново.");return;}setSelected(current);setView("setup");setMessage("");}
 function start(){
  if(!selected)return;const r=read(storageKey);setLoaded(r);
  const pack=r.status==="ok"?r.library.packs.find(x=>x.id===selected.id&&x.revision===selected.revision):undefined;
  if(!pack){backToList();setMessage("Набор изменён или удалён до начала игры.");return;}
  const next=createMini(pack,names);if(!next){setMessage("Введите разные непустые имена до 22 символов.");return;}
  setTyped("");setGame(next);setView("game");setMessage("");markGameLaunched("svoyak");
 }
 function confirm(){
  if(confirmation==="discard"||confirmation==="exit"){backToList();return;}
  if(confirmation==="delete"&&library&&toDelete){
   let result:PackWrite;try{result=deletePack(localStorage,storageKey,library.revision,toDelete.id,toDelete.revision);}catch{result={ok:false,reason:"unavailable"};}
   if(result.ok){setLoaded({status:"ok",library:result.library});setMessage("Набор удалён с этого устройства.");}else{setMessage(errorText[result.reason]);refresh();}
  }
  if(confirmation==="reset"){
   let result:PackWrite;try{result=resetInvalidLibrary(localStorage,storageKey);}catch{result={ok:false,reason:"unavailable"};}
   if(result.ok){setLoaded({status:"ok",library:result.library});setMessage("Повреждённые локальные данные очищены.");}
   else{refresh();setMessage(result.reason==="stale"?"Библиотека уже изменилась. Ничего не удалено.":errorText[result.reason]);}
  }
  setConfirmation(null);setToDelete(null);
 }
 const score=(n:number)=>n>0?"+"+n:String(n);
 const current=game?.turn?questionAt(game,game.turn.topicId,game.turn.questionId)?.question:undefined;
 const title=view==="list"?"Свояк про своих":view==="edit"?"Редактор набора":view==="setup"?"Кто играет?":game?.phase==="end"?"Итоги партии":game?.pack.name??"Мини-Свояк";
 return <section className="games-zone company-svoyak" data-testid="company-svoyak"><div className="cp-content" inert={!!confirmation}>
  <button type="button" className="cp-back" onClick={goBack}><ArrowLeft size={18}/> {view==="list"?"Назад в Свояк":"К наборам"}</button>
  <div className="cp-header"><span className="cp-kicker"><LockKeyhole size={15}/> ТОЛЬКО НА ЭТОМ УСТРОЙСТВЕ</span><h1 ref={heading} tabIndex={-1}>{title}</h1>{view==="list"&&<p>Мини-Свояк для вашей компании: свои вопросы, свои ответы и фото. Без комнаты, сервера и отправки файлов.</p>}</div>
  {message&&<p className="cp-notice" role="status">{message}</p>}
  {view==="list"&&<>
   {loaded.status==="invalid"?<article className="cp-panel"><h2>Библиотека повреждена</h2><p>Ничего не перезаписано. Можно явно очистить повреждённые локальные данные и создать новый набор.</p><button className="cp-danger" type="button" onClick={()=>setConfirmation("reset")}>Очистить локальные данные</button></article>:loaded.status==="unavailable"?<article className="cp-panel"><h2>Хранилище недоступно</h2><p>Наборы не записываются без доступного хранилища браузера.</p><button type="button" className="cp-secondary" onClick={refresh}>Проверить снова</button></article>:<>
    <button className="cp-primary" type="button" onClick={()=>begin()} disabled={(library?.packs.length??0)>=MAX_PACKS}><Plus size={19}/> Создать набор</button>
    <p className="cp-muted">1–6 тем, по 1–5 вопросов. Максимум 8 наборов. Данные не синхронизируются; очистка браузера их удалит. На общем устройстве не храните секретные материалы.</p>
    {!library?.packs.length?<div className="cp-panel"><h2>Пока пусто</h2><p>Кто опять опоздал? Как назывался ваш первый общий чат? Придумайте свой вопрос вместо готового банка.</p></div>:library.packs.map(p=><article className="cp-panel cp-pack" key={p.id}><div><h2>{p.name}</h2><p>{p.topics.length} тем · {questionCount(p)} вопросов</p></div><div className="cp-actions"><button type="button" className="cp-primary" onClick={()=>requestPlay(p)}><Play size={16}/> Играть</button><button type="button" className="cp-secondary" onClick={()=>begin(p)}>Изменить</button><button type="button" className="cp-danger" aria-label={"Удалить "+p.name} onClick={()=>{setToDelete(p);setConfirmation("delete");}}><Trash2 size={18}/></button></div></article>)}
   </>}
  </>}
  {view==="edit"&&draft&&<div className="cp-editor">
   <label>Название набора<input value={draft.name} maxLength={50} placeholder="Например, наша общага" onChange={e=>{const name=e.target.value;setDraft(p=>p?{...p,name}:p);}}/></label>
   {draft.topics.map((t,ti)=><article className="cp-panel" key={t.id}>
    <div className="cp-line"><h2>Тема {ti+1}</h2>{draft.topics.length>1&&<button type="button" className="cp-danger" aria-label={"Удалить тему "+(ti+1)} disabled={!!busyPhoto} onClick={()=>setDraft(p=>p?{...p,topics:p.topics.filter(x=>x.id!==t.id)}:p)}><Trash2 size={18}/></button>}</div>
    <label>Название темы<input maxLength={40} value={t.title} placeholder="Мемы компании" onChange={e=>{const title=e.target.value;setDraft(p=>p?{...p,topics:p.topics.map(x=>x.id===t.id?{...x,title}:x)}:p);}}/></label>
    {t.questions.map((q,qi)=><div className="cp-question-editor" key={q.id}>
     <div className="cp-line"><strong>{(qi+1)*100} очков</strong>{t.questions.length>1&&<button type="button" className="cp-danger" disabled={!!busyPhoto} aria-label={"Удалить вопрос "+(qi+1)+" темы "+(ti+1)} onClick={()=>setDraft(p=>p?{...p,topics:p.topics.map(x=>x.id===t.id?{...x,questions:x.questions.filter(y=>y.id!==q.id)}:x)}:p)}><Trash2 size={18}/></button>}</div>
     <label>Вопрос {qi+1}<textarea maxLength={180} rows={2} placeholder="Что произошло на той вечеринке?" value={q.prompt} onChange={e=>updateQuestion(t.id,q.id,{prompt:e.target.value})}/></label>
     <label>Правильный ответ<input maxLength={80} placeholder="Ответ" value={q.answer} onChange={e=>updateQuestion(t.id,q.id,{answer:e.target.value})}/></label>
     <details><summary>Другие допустимые ответы</summary><label>До 4 вариантов, каждый с новой строки<textarea rows={2} maxLength={324} value={q.aliases.join("\n")} onChange={e=>updateQuestion(t.id,q.id,{aliases:e.target.value.split("\n")})}/></label></details>
     {q.photo&&<div className="cp-photo-edit"><img src={q.photo} alt="Загруженное вами фото" onError={()=>{setMessage("Фото не открывается. Удали его или выбери другое.");}}/><button type="button" className="cp-secondary" onClick={()=>updateQuestion(t.id,q.id,{photo:undefined})} disabled={!!busyPhoto}>Убрать фото</button></div>}
     <label className="cp-upload"><ImagePlus size={18}/> {busyPhoto===q.id?"Обрабатываю фото…":q.photo?"Заменить фото":"Фото (необязательно)"}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={!!busyPhoto} onChange={e=>{const file=e.target.files?.[0];e.target.value="";if(file)void addPhoto(t.id,q.id,file);}}/></label>
    </div>)}
    <button type="button" className="cp-secondary" disabled={t.questions.length>=MAX_QUESTIONS||!!busyPhoto} onClick={()=>setDraft(p=>p?{...p,topics:p.topics.map(x=>x.id===t.id?{...x,questions:[...x.questions,blankQuestion()]}:x)}:p)}><Plus size={17}/> Добавить вопрос</button>
   </article>)}
   <button type="button" className="cp-secondary" disabled={draft.topics.length>=MAX_TOPICS||!!busyPhoto} onClick={()=>setDraft(p=>p?{...p,topics:[...p.topics,blankTopic()]}:p)}><Plus size={17}/> Добавить тему</button>
   {errors.length>0&&<div className="cp-notice" role="alert"><strong>Проверь набор</strong><ul>{errors.map((e,i)=><li key={i}>{e}</li>)}</ul></div>}
   <button type="button" className="cp-primary" disabled={!!busyPhoto} onClick={save}><Check size={19}/> Сохранить набор</button>
  </div>}
  {view==="setup"&&selected&&<article className="cp-panel">
   <h2>{selected.name}</h2><p>Мини-игра: {selected.topics.length} тем · {questionCount(selected)} вопросов · 1–4 игрока. По очереди на одном телефоне. Без таймера и финальной ставки.</p>
   <div className="cp-segments" role="group" aria-label="Количество игроков">{[1,2,3,4].map(n=><button type="button" key={n} aria-pressed={names.length===n} onClick={()=>setNames(prev=>Array.from({length:n},(_,i)=>prev[i]??"Игрок "+(i+1)))}>{n}</button>)}</div>
   {names.map((n,i)=><label key={i}>Игрок {i+1}<input maxLength={22} value={n} onChange={e=>setNames(p=>p.map((x,j)=>i===j?e.target.value:x))}/></label>)}
   <p className="cp-muted">Плюс очки за верный ответ, минус за неверный, пропуск без штрафа. Другие игроки не должны смотреть в редактор с ответами.</p>
   <button type="button" className="cp-primary" onClick={start}>Начать мини-Свояк <ChevronRight size={18}/></button>
  </article>}
  {view==="game"&&game&&<>
   <div className="cp-scoreboard" aria-label="Очки игроков">{game.players.map((p,i)=><div key={i} data-active={i===game.active&&game.phase!=="end"}><span>{p.name}</span><b>{score(p.score)}</b></div>)}</div>
   {game.phase==="board"&&<><p className="cp-muted">Ход: <strong>{game.players[game.active].name}</strong> · {game.seen.length} из {questionCount(game.pack)}</p>{game.pack.topics.map(t=><article className="cp-topic" key={t.id}><h2>{t.title}</h2><div className="cp-board">{t.questions.map((q,i)=><button type="button" key={q.id} disabled={game.seen.includes(q.id)} aria-label={t.title+", "+(i+1)*100+" очков"} onClick={()=>{setTyped("");setGame(g=>g?miniPlay(g,{type:"pick",topicId:t.id,questionId:q.id}):g);}}>{game.seen.includes(q.id)?"✓":(i+1)*100}</button>)}</div></article>)}</>}
   {(game.phase==="clue"||game.phase==="result")&&current&&game.turn&&<article className="cp-panel cp-clue">
    <span className="cp-kicker">{game.players[game.turn.player].name} · {game.turn.stake} очков</span><h2>{current.prompt}</h2>
    {current.photo&&<img className="cp-clue-photo" src={current.photo} alt="Фото для вопроса" onError={()=>setMessage("Фото недоступно. Можно пропустить вопрос без штрафа.")}/>}
    {game.phase==="clue"?<form onSubmit={e=>{e.preventDefault();const questionId=game.turn!.questionId;setGame(g=>g?miniPlay(g,{type:"answer",questionId,typed}):g);}}>
     <label>Твой ответ<input maxLength={100} value={typed} onChange={e=>setTyped(e.target.value)} autoComplete="off" placeholder="Напиши ответ"/></label>
     <button type="submit" className="cp-primary" disabled={!key(typed)}>Ответить</button><button type="button" className="cp-secondary" onClick={()=>{const questionId=game.turn!.questionId;setGame(g=>g?miniPlay(g,{type:"answer",questionId,typed:"",skip:true}):g);}}>Пропустить</button>
    </form>:<div className="cp-result" data-result={game.turn.result}><strong>{game.turn.result==="correct"?"Верно! +"+game.turn.stake:game.turn.result==="wrong"?"Не угадал. −"+game.turn.stake:"Пропуск · 0"}</strong><p>Правильный ответ: <b>{current.answer}</b></p>{game.turn.typed&&<p>Твой ответ: {game.turn.typed}</p>}<button type="button" className="cp-primary" onClick={()=>{setTyped("");setGame(g=>g?miniPlay(g,{type:"continue"}):g);}}>Дальше <ChevronRight size={18}/></button></div>}
   </article>}
   {game.phase==="end"&&<article className="cp-panel"><h2>{game.players.length===1?"Партия завершена":(()=>{const max=Math.max(...game.players.map(p=>p.score)),w=game.players.filter(p=>p.score===max);return w.length===1?"Победитель: "+w[0].name:"Ничья: "+w.map(p=>p.name).join(", ");})()}</h2><p>Сыграно {game.seen.length} вопросов. Набор остался в локальной библиотеке.</p><button type="button" className="cp-primary" onClick={()=>{const p=game.pack;setGame(null);requestPlay(p);}}><RotateCcw size={18}/> Реванш</button><button type="button" className="cp-secondary" onClick={backToList}>К наборам</button></article>}
  </>}
  </div>{confirmation&&<div className="cp-confirm" role="alertdialog" aria-modal="true" aria-label="Подтверждение" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();setConfirmation(null);}if(e.key==="Tab"){const buttons=[...e.currentTarget.querySelectorAll<HTMLButtonElement>("button")];if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons.at(-1)?.focus();}else if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0]?.focus();}}}}><div><h2>{confirmation==="delete"?"Удалить набор?":confirmation==="reset"?"Очистить повреждённые данные?":confirmation==="exit"?"Выйти из партии?":"Закрыть черновик?"}</h2><p>{confirmation==="delete"?toDelete?.name:confirmation==="exit"?"Текущие игровые очки будут потеряны. Набор сохранится.":confirmation==="reset"?"Все данные этой локальной библиотеки будут удалены.":"Несохранённые изменения пропадут."}</p><button type="button" className="cp-secondary" autoFocus onClick={()=>setConfirmation(null)}>Отмена</button><button type="button" className="cp-danger" onClick={confirm}>Подтвердить</button></div></div>}
 </section>;
}
