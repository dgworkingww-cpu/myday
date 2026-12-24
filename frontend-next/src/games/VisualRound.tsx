import {useEffect,useReducer,useRef} from "react";
import {ArrowLeft,ArrowRight,Image as ImageIcon,RotateCcw} from "lucide-react";
import {VISUAL_ASSETS,VISUAL_KIND_LABELS,VISUAL_THEMES,type VisualAssetId} from "./visual-round-data";
import {canSubmitVisual,visualImages,visualLabels,visualOrder,visualQuestion,visualReady,visualReducer,visualTheme,visualToken} from "./visual-round-model";
import {markGameLaunched} from "./catalog-preferences";
import "./visual-round.css";

/** A short, opt-in local cooperative round; leaves the existing Svoyak game, save and online protocol untouched. */
export default function VisualRound({onBack}:{onBack:()=>void}){
 const [state,dispatch]=useReducer(visualReducer,null);
 const heading=useRef<HTMLHeadingElement>(null),exit=useRef<HTMLDialogElement>(null),back=useRef<HTMLButtonElement>(null);
 const phase=state?.phase,q=state&&visualQuestion(state),theme=state&&visualTheme(state.theme),token=state?visualToken(state):"setup";
 useEffect(()=>{heading.current?.focus({preventScroll:true});window.scrollTo({top:0,left:0,behavior:"instant"});},[state?.index,phase]);
 const start=(id:string)=>{markGameLaunched("svoyak","visual");dispatch({type:"start",theme:id,seed:Math.floor(Math.random()*0x100000000)});};
 const navigation=<><button ref={back} type="button" className="game-back" onClick={()=>state&&phase!=="end"?exit.current?.showModal():onBack()}><ArrowLeft size={17} aria-hidden="true"/>К «Свояку»</button><dialog ref={exit} className="vr-exit" aria-label="Выйти из визуального раунда?" onClose={()=>back.current?.focus()}><h2>Выйти из визуального раунда?</h2><p>Этот короткий раунд не сохраняется. Обычная партия Свояка останется без изменений.</p><button autoFocus type="button" className="game-primary" onClick={()=>exit.current?.close()}>Продолжить</button><button type="button" className="game-ghost" onClick={onBack}>Выйти</button></dialog></>;
 const chooseTheme=<div className="vr-themes">{VISUAL_THEMES.map(t=><button type="button" className="game-ghost vr-theme" onClick={()=>start(t.id)} key={t.id}><span><strong>{t.title}</strong><small>{t.description}</small><small>5 заданий · 100–500 очков</small></span><ArrowRight size={17} aria-hidden="true"/></button>)}</div>;
 if(!state||!theme||!q)return <section className="games-zone visual-round" aria-label="Визуальный раунд">{navigation}<article className="game-card"><div className="game-kicker"><ImageIcon size={16}/>КАРТИНКИ · НА ОДНОМ ТЕЛЕФОНЕ</div><h2 ref={heading} tabIndex={-1}>Визуальный раунд</h2><p>Выбери набор из пяти разных заданий. Соединяй пары, ищи лишнее, расставляй кадры и тренируй память. Играйте вместе или в одиночку: у вас один общий счёт.</p><p>Верно — от 100 до 500 очков. Ошибка и пропуск — 0. Все кадры из опубликованной медиатеки; источники после ответа.</p>{chooseTheme}</article></section>;
 if(phase==="end")return <section className="games-zone visual-round" aria-label="Визуальный раунд">{navigation}<article className="game-card"><div className="game-kicker">ФИНАЛ · {theme.title}</div><h2 ref={heading} tabIndex={-1}>Раунд завершён!</h2><p className="vr-score-end">{state.score} / 1500</p><p>Верных: {state.won} из 5</p><button type="button" className="game-primary" onClick={()=>start(theme.id)}>Ещё раз <RotateCcw size={17}/></button>{chooseTheme}</article></section>;
 const ready=visualReady(q,state),images=visualOrder(q,state),labels=visualLabels(q,state),answerPhase=phase==="answer",study=phase==="study",result=phase==="result";
 const act=(type:"memorize"|"retry"|"submit"|"skip"|"next"|"reset")=>dispatch({type,token});
 const photoNumber=(id:VisualAssetId)=>images.indexOf(id)+1;
 function choiceSelected(id:VisualAssetId){return q!.kind==="match"?state!.active===id:state!.selected.includes(id);}
 const instruction=study?"Рассмотри все три кадра и нажми «Запомнил». Без таймера.":q.kind==="memory"?"Выбери новый кадр. Прежние три уже были на экране.":q.kind==="match"?"Сначала выбери фото, затем его подпись. Можно менять пары до ответа.":q.kind==="order"?"Нажимай фото в нужном порядке. Повторное нажатие убирает его из порядка.":q.kind==="multi"?`Выбери ${q.correct.length} фото, затем подтверди.`:"Выбери фото и подтверди ответ.";
 return <section className="games-zone visual-round" aria-label="Визуальный раунд">{navigation}<article className="game-card vr-card" data-kind={q.kind} data-phase={phase}>
  <div className="vr-progress"><span>{state.index+1} / 5 · {q.tier*100} очков</span><strong aria-live="polite">Счёт: {state.score}</strong></div>
  <div className="game-kicker">{VISUAL_KIND_LABELS[q.kind]}</div><h2 ref={heading} tabIndex={-1}>{q.prompt}</h2>
  {result?<><div className="vr-result" data-outcome={state.outcome} role="status"><strong>{state.outcome==="correct"?`Верно! +${q.tier*100}`:state.outcome==="skip"?"Пропуск · 0 очков":"Не угадали · 0 очков"}</strong><p>{q.explanation}</p>
   {q.kind==="match"?<ol aria-label="Правильные пары">{q.labels?.map(l=><li key={l.id}>{VISUAL_ASSETS[l.image].alt} — {l.text}</li>)}</ol>:<ol aria-label={q.kind==="order"?"Правильный порядок":"Правильные кадры"}>{q.correct.map(id=><li key={id}>{VISUAL_ASSETS[id].alt}</li>)}</ol>}
   </div><details className="vr-credits"><summary>Источники изображений ({q.images.length})</summary><ul>{q.images.map(id=>{const a=VISUAL_ASSETS[id];return <li key={id}><a href={a.source} target="_blank" rel="noreferrer">{a.alt}</a><small>{a.credit}</small><a href={a.license} target="_blank" rel="noreferrer">Лицензия</a></li>;})}</ul></details><button type="button" className="game-primary" onClick={()=>act("next")}>{state.index===4?"Итоги раунда":"Следующее задание"} <ArrowRight size={17}/></button></>:<>
   <p>{instruction}</p>
   {!ready&&!state.failed.length&&<p role="status" className="vr-loading">Загружаем кадры… {state.loaded.length}/{visualImages(q,state).length}</p>}
   {!!state.failed.length&&<div className="vr-load-error" role="alert"><p>Не все кадры загрузились. Повтори загрузку или пропусти без штрафа.</p><button type="button" className="game-ghost" onClick={()=>act("retry")}>Повторить загрузку</button></div>}
   <div className="vr-grid" key={token} role="group" aria-label={study?"Кадры для запоминания":"Фотографии"}>{images.map((id,i)=>{
    const a=VISUAL_ASSETS[id],img=<img src={import.meta.env.BASE_URL+"svoyak/"+a.file+(state.retry?`?retry=${state.retry}`:"")} alt={a.alt} draggable={false} onLoad={()=>dispatch({type:"load",image:id,token})} onError={()=>dispatch({type:"error",image:id,token})}/>;
    if(study)return <figure key={id} className="vr-photo">{img}<figcaption>Фото {i+1}</figcaption></figure>;
    const selected=choiceSelected(id),order=state.selected.indexOf(id),assigned=q.labels?.find(l=>l.id===state.pairs[id]);
    return <button type="button" key={id} className="vr-photo" disabled={!ready} aria-label={`Фото ${i+1}: ${a.alt}`} aria-pressed={selected} onClick={()=>dispatch({type:"choose",image:id,token})}>{img}<span className="vr-img-label">Фото {i+1}{q.kind==="order"&&order>=0?` · №${order+1}`:selected&&q.kind!=="match"?" · Выбрано":""}</span>{assigned&&<small>↔ {assigned.text}</small>}</button>;
   })}</div>
   {answerPhase&&q.kind==="match"&&<div className="vr-labels" role="group" aria-label="Подписи для сопоставления"><p aria-live="polite">{state.active?`Выбрано фото ${photoNumber(state.active)}. Выбери подпись.`:"Нажми фото для следующей пары."}</p>{labels.map(l=>{const assigned=q.images.find(id=>state.pairs[id]===l.id);return <button key={l.id} type="button" className="game-ghost" disabled={!ready||!state.active} onClick={()=>dispatch({type:"pair",label:l.id,token})}>{l.text}{assigned&&<small>Фото {photoNumber(assigned)}</small>}</button>;})}</div>}
   {answerPhase&&q.kind==="order"&&<p className="vr-order" role="status">Порядок: {state.selected.map(photoNumber).join(" → ")||"ещё не выбран"}</p>}
   {answerPhase&&q.kind==="multi"&&<p role="status">Выбрано {state.selected.length} из {q.correct.length}</p>}
   <div className="vr-controls">{study?<button type="button" className="game-primary" disabled={!ready} onClick={()=>act("memorize")}>Запомнил <ArrowRight size={17}/></button>:<button type="button" className="game-primary" disabled={!canSubmitVisual(q,state)} onClick={()=>act("submit")}>Подтвердить ответ</button>}
    {answerPhase&&<button type="button" className="game-ghost" disabled={!ready||!state.selected.length&&!Object.keys(state.pairs).length&&!state.active} onClick={()=>act("reset")}>Сбросить выбор</button>}<button type="button" className="game-ghost" onClick={()=>act("skip")}>Пропустить</button></div>
  </>}
 </article></section>;
}
