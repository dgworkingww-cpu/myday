import {useEffect,useState} from "react";
import type {Context24} from "./local-editorial-24";
import {choices47,themeCounts47,mediaTheme47,archiveThemes47,recencyThemes47,registryCounts47,quota47For20} from "./local-editorial-47";
import type {Mood} from "./MoodCards";
export const moodContext24=(m:Mood):Context24=>m==="spicy"?"adult":m;
export const contextMood24=(c:Context24):Mood=>c==="adult"?"spicy":c;
export const validThemes24=(c:Context24,selected:string[],required:number)=>{const all=choices47(c,selected);return !selected.length?all.length>=required:selected.length>=required&&selected.every(n=>all.includes(n));};
const recencyLabels:Record<string,string>={fresh14:"Последние 14 дней",recent30:"15–30 дней",quarter26:"31–90 дней",year26:"Старше 90 дней в 2026",mixed26:"Итоги 2026 · разные месяцы",year25:"Архив 2025",legend:"Легенды Рунета"};
export function Themes24({context,selected,set,required}:{context:Context24;selected:string[];set:(s:string[])=>void;required:number}){
 const all=choices47(context,selected);const ordinary=choices47(context);
 const [pickFirst,setPickFirst]=useState(false);useEffect(()=>setPickFirst(false),[context]);
 const choose=(names:string[])=>{setPickFirst(false);set(names);};
 const shown=selected.length||ordinary.length;const allowed=validThemes24(context,selected,required);
 const change=(n:string)=>choose(pickFirst?[n]:selected.length?selected.includes(n)?selected.filter(v=>v!==n):[...selected,n]:archiveThemes47.includes(n)?[n]:ordinary.filter(v=>v!==n));
 const selectedText=(n:string)=>selected.includes(n)||!selected.length&&ordinary.includes(n);
 return <details className="studio-details arena-topics"><summary>Темы · {shown} из {all.length}{!allowed&&` · нужно минимум ${required}`}</summary><div>
  <div className="arena-topic-actions arena-topic-quick"><button type="button" onClick={()=>choose([])}>Все темы</button>{ordinary.some(mediaTheme47)&&<button type="button" onClick={()=>choose(ordinary.filter(mediaTheme47))}>Только темы с медиа</button>}<button type="button" aria-pressed={pickFirst} onClick={()=>setPickFirst(v=>!v)}>{pickFirst?"Отменить новый набор":"Начать новый набор"}</button></div>{pickFirst?<p className="game-note" role="status">Нажми первую нужную тему: остальные снимутся. Потом добавь ещё темы. Пока набор не изменён.</p>:<p className="game-note">Выбирай отдельные темы или начни новый набор. В табло попадут только выбранные.</p>}
  {context==="memes"&&<details className="studio-details"><summary>Проверенная свежесть мемов</summary><p className="game-note">Срез источников на 25.12.2026, не счётчик TikTok в реальном времени. Только полные темы с пятью уровнями сложности. Старые мемы не подменяют новые.</p>
   <div className="arena-topic-list" role="group" aria-label="Строгий период">{(["fresh14","recent30","quarter26","year26"] as const).map(bucket=>{const themes=ordinary.filter(n=>recencyThemes47[n]===bucket);return <button key={bucket} type="button" disabled={themes.length<required} onClick={()=>choose(themes)}>{recencyLabels[bucket]} · {registryCounts47[bucket]} вопросов · {themes.length}/{required} тем{themes.length<required?" · недостаточно":""}</button>;})}</div>
   {!quota47For20.ok&&<p className="game-note" role="status">Пропорция 40/35/15/10 для 20 новых вопросов пока недоступна: подтверждены {quota47For20.available.fresh14}/{quota47For20.quotas.fresh14} за 14 дней, {quota47For20.available.recent30}/{quota47For20.quotas.recent30} за 15–30 дней. Выбери другой период вручную.</p>}
  </details>}
  <div className="arena-topic-list" role="group" aria-label="Выбери конкретные темы">{ordinary.map(n=><button type="button" key={n} disabled={!pickFirst&&selected.length===1&&selected.includes(n)} aria-pressed={selectedText(n)} onClick={()=>change(n)}>{n} · {themeCounts47[n]}{mediaTheme47(n)?" · медиа":""}{recencyThemes47[n]?" · "+recencyLabels[recencyThemes47[n]]:""}</button>)}</div>
  {context==="memes"&&<details className="studio-details"><summary>Архив · только вручную</summary><p className="game-note">Не входит в «Все темы» и «Микс». Выбери архив и добавь ещё темы вручную.</p><div className="arena-topic-list" role="group" aria-label="Архивные темы">{archiveThemes47.map(n=><button key={n} type="button" disabled={!pickFirst&&selected.length===1&&selected.includes(n)} aria-pressed={selected.includes(n)} onClick={()=>change(n)}>{n} · {themeCounts47[n]}</button>)}</div></details>}
  <p className="game-note">Темы задают вопросы основного табло. Финал — отдельная подборка по выбранному настроению.</p><small role="status">{allowed?shown+" тем · минимум "+required:"Мало тем: выбери хотя бы "+required+". Другие категории не подмешиваются."}</small>
 </div></details>;
}
