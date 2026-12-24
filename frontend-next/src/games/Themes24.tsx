import type {Context24} from "./local-editorial-24";
import {choices27,themeCounts27,mediaTheme27,archiveThemes27,recencyThemes27,registryCounts27,quota27For20} from "./local-editorial-27";
import type {Mood} from "./MoodCards";
export const moodContext24=(m:Mood):Context24=>m==="spicy"?"adult":m;
export const contextMood24=(c:Context24):Mood=>c==="adult"?"spicy":c;
export const validThemes24=(c:Context24,selected:string[],required:number)=>{const all=choices27(c,selected);return !selected.length?all.length>=required:selected.length>=required&&selected.every(n=>all.includes(n));};
const recencyLabels:Record<string,string>={fresh14:"Последние 14 дней",recent30:"15–30 дней",quarter26:"31–90 дней",year26:"Старше 90 дней в 2026",year25:"Архив 2025",legend:"Легенды Рунета"};
export function Themes24({context,selected,set,required}:{context:Context24;selected:string[];set:(s:string[])=>void;required:number}){
 const all=choices27(context,selected);const ordinary=choices27(context);
 const shown=selected.length||ordinary.length;const allowed=validThemes24(context,selected,required);
 const change=(n:string)=>set(selected.length?selected.includes(n)?selected.filter(v=>v!==n):[...selected,n]:archiveThemes27.includes(n)?[n]:ordinary.filter(v=>v!==n));
 const selectedText=(n:string)=>selected.includes(n)||!selected.length&&ordinary.includes(n);
 return <details className="studio-details arena-topics"><summary>Темы · {shown} из {all.length}</summary><div>
  {context==="memes"&&<details className="studio-details"><summary>Проверенная свежесть мемов</summary><p className="game-note">Срез источников на 24.12.2026, не счётчик TikTok в реальном времени. Только полные темы с пятью уровнями сложности. Старые мемы не подменяют новые.</p>
   <div className="arena-topic-list" role="group" aria-label="Строгий период">{(["fresh14","recent30","quarter26","year26"] as const).map(bucket=>{const themes=ordinary.filter(n=>recencyThemes27[n]===bucket);return <button key={bucket} type="button" disabled={themes.length<required} onClick={()=>set(themes)}>{recencyLabels[bucket]} · {registryCounts27[bucket]} вопросов · {themes.length}/{required} тем{themes.length<required?" · недостаточно":""}</button>;})}</div>
   {!quota27For20.ok&&<p className="game-note" role="status">Пропорция 40/35/15/10 для 20 новых вопросов пока недоступна: подтверждены {quota27For20.available.fresh14}/{quota27For20.quotas.fresh14} за 14 дней, {quota27For20.available.recent30}/{quota27For20.quotas.recent30} за 15–30 дней. Выбери другой период вручную.</p>}
  </details>}
  <div className="arena-topic-list" role="group" aria-label="Выбери конкретные темы">{ordinary.map(n=><button type="button" key={n} disabled={selected.length===1&&selected.includes(n)} aria-pressed={selectedText(n)} onClick={()=>change(n)}>{n} · {themeCounts27[n]}{mediaTheme27(n)?" · медиа":""}{recencyThemes27[n]?" · "+recencyLabels[recencyThemes27[n]]:""}</button>)}</div>
  {context==="memes"&&<details className="studio-details"><summary>Архив · только вручную</summary><p className="game-note">Не входит в «Все темы» и «Микс». Выбери архив и добавь ещё темы вручную.</p><div className="arena-topic-list" role="group" aria-label="Архивные темы">{archiveThemes27.map(n=><button key={n} type="button" disabled={selected.length===1&&selected.includes(n)} aria-pressed={selected.includes(n)} onClick={()=>change(n)}>{n} · {themeCounts27[n]}</button>)}</div></details>}
  <p className="game-note">Темы задают вопросы основного табло. Финал — отдельная подборка по выбранному настроению.</p><small role="status">{allowed?shown+" тем · минимум "+required:"Мало тем: выбери хотя бы "+required+". Другие категории не подмешиваются."}</small><div className="arena-topic-actions"><button type="button" onClick={()=>set([])}>Все темы</button>{ordinary.some(mediaTheme27)&&<button type="button" onClick={()=>set(ordinary.filter(mediaTheme27))}>Только темы с медиа</button>}</div>
 </div></details>;
}
