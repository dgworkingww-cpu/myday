import type {Context24} from "./local-editorial-24";
import {choices31,themeCounts31,mediaTheme31,archiveThemes31,recencyThemes31,registryCounts31,quota31For20} from "./local-editorial-31";
import type {Mood} from "./MoodCards";
export const moodContext24=(m:Mood):Context24=>m==="spicy"?"adult":m;
export const contextMood24=(c:Context24):Mood=>c==="adult"?"spicy":c;
export const validThemes24=(c:Context24,selected:string[],required:number)=>{const all=choices31(c,selected);return !selected.length?all.length>=required:selected.length>=required&&selected.every(n=>all.includes(n));};
const recencyLabels:Record<string,string>={fresh14:"Последние 14 дней",recent30:"15–30 дней",quarter26:"31–90 дней",year26:"Старше 90 дней в 2026",year25:"Архив 2025",legend:"Легенды Рунета"};
export function Themes24({context,selected,set,required}:{context:Context24;selected:string[];set:(s:string[])=>void;required:number}){
 const all=choices31(context,selected);const ordinary=choices31(context);
 const shown=selected.length||ordinary.length;const allowed=validThemes24(context,selected,required);
 const change=(n:string)=>set(selected.length?selected.includes(n)?selected.filter(v=>v!==n):[...selected,n]:archiveThemes31.includes(n)?[n]:ordinary.filter(v=>v!==n));
 const selectedText=(n:string)=>selected.includes(n)||!selected.length&&ordinary.includes(n);
 return <details className="studio-details arena-topics"><summary>Темы · {shown} из {all.length}</summary><div>
  {context==="memes"&&<details className="studio-details"><summary>Проверенная свежесть мемов</summary><p className="game-note">Срез источников на 24.12.2026, не счётчик TikTok в реальном времени. Только полные темы с пятью уровнями сложности. Старые мемы не подменяют новые.</p>
   <div className="arena-topic-list" role="group" aria-label="Строгий период">{(["fresh14","recent30","quarter26","year26"] as const).map(bucket=>{const themes=ordinary.filter(n=>recencyThemes31[n]===bucket);return <button key={bucket} type="button" disabled={themes.length<required} onClick={()=>set(themes)}>{recencyLabels[bucket]} · {registryCounts31[bucket]} вопросов · {themes.length}/{required} тем{themes.length<required?" · недостаточно":""}</button>;})}</div>
   {!quota31For20.ok&&<p className="game-note" role="status">Пропорция 40/35/15/10 для 20 новых вопросов пока недоступна: подтверждены {quota31For20.available.fresh14}/{quota31For20.quotas.fresh14} за 14 дней, {quota31For20.available.recent30}/{quota31For20.quotas.recent30} за 15–30 дней. Выбери другой период вручную.</p>}
  </details>}
  <div className="arena-topic-list" role="group" aria-label="Выбери конкретные темы">{ordinary.map(n=><button type="button" key={n} disabled={selected.length===1&&selected.includes(n)} aria-pressed={selectedText(n)} onClick={()=>change(n)}>{n} · {themeCounts31[n]}{mediaTheme31(n)?" · медиа":""}{recencyThemes31[n]?" · "+recencyLabels[recencyThemes31[n]]:""}</button>)}</div>
  {context==="memes"&&<details className="studio-details"><summary>Архив · только вручную</summary><p className="game-note">Не входит в «Все темы» и «Микс». Выбери архив и добавь ещё темы вручную.</p><div className="arena-topic-list" role="group" aria-label="Архивные темы">{archiveThemes31.map(n=><button key={n} type="button" disabled={selected.length===1&&selected.includes(n)} aria-pressed={selected.includes(n)} onClick={()=>change(n)}>{n} · {themeCounts31[n]}</button>)}</div></details>}
  <p className="game-note">Темы задают вопросы основного табло. Финал — отдельная подборка по выбранному настроению.</p><small role="status">{allowed?shown+" тем · минимум "+required:"Мало тем: выбери хотя бы "+required+". Другие категории не подмешиваются."}</small><div className="arena-topic-actions"><button type="button" onClick={()=>set([])}>Все темы</button>{ordinary.some(mediaTheme31)&&<button type="button" onClick={()=>set(ordinary.filter(mediaTheme31))}>Только темы с медиа</button>}</div>
 </div></details>;
}
