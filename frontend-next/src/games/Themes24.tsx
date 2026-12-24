import type {Context24} from "./local-editorial-24";
import {choices25 as choices24,themeCounts25 as themeCounts24,mediaTheme25} from "./local-editorial-25";
import type {Mood} from "./MoodCards";
export const moodContext24=(m:Mood):Context24=>m==="spicy"?"adult":m;
export const contextMood24=(c:Context24):Mood=>c==="adult"?"spicy":c;
export const validThemes24=(c:Context24,selected:string[],required:number)=>{const all=choices24(c);return !selected.length?all.length>=required:selected.length>=required&&selected.every(n=>all.includes(n));};
export function Themes24({context,selected,set,required}:{context:Context24;selected:string[];set:(s:string[])=>void;required:number}){
 const all=choices24(context);
 const shown=selected.length||all.length;
 return <details className="studio-details arena-topics"><summary>Темы · {shown} из {all.length}</summary><div>
  <div className="arena-topic-list" role="group" aria-label="Выбери конкретные темы">{all.map(n=><button type="button" key={n} disabled={selected.length===1&&selected.includes(n)} aria-pressed={!selected.length||selected.includes(n)} onClick={()=>set(selected.length?selected.includes(n)?selected.filter(v=>v!==n):[...selected,n]:all.filter(v=>v!==n))}>{n} · {themeCounts24[n]}{mediaTheme25(n)?" · медиа":""}</button>)}</div>
  <small role="status">{shown>=required?shown+" тем · минимум "+required:"Мало тем: выбери хотя бы "+required+". Другие категории не подмешиваются."}</small><div className="arena-topic-actions"><button type="button" onClick={()=>set([])}>Все темы</button>{all.some(mediaTheme25)&&<button type="button" onClick={()=>set(all.filter(mediaTheme25))}>Только темы с медиа</button>}</div>
 </div></details>;
}
