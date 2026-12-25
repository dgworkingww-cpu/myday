import {catalog44,contexts44,archiveThemes44,recencyThemes44,choices44,manualLocal44,quota44For20} from "./local-editorial-44.ts";
import type {Context24} from "./local-editorial-24.ts";
// Catalog45 exact independently approved edits only; held legacy slots are not served in new rooms.
export const catalog45={...catalog44};
export const contexts45:Record<string,Context24>={...contexts44};
catalog45["Числа, слова и звуки"]=catalog45["Числа, слова и звуки"].map(row=>row.tier===1&&row.q.prompt==="Без звука: какую пару цифр обычно сопровождает этот жест руками?"?{...row,q:{...row.q,prompt:"Какой мем показывают руками?"}}:row);
catalog45["Мемы года: не просто слова"]=catalog45["Мемы года: не просто слова"].map(row=>row.tier===1&&row.q.prompt==="Лунная трансляция NASA, апрель 2026: что внезапно влетело в кадр и стало мемом?"?{...row,q:{...row.q,prompt:"Что влетело в кадр лунной трансляции NASA?"}}:row);
catalog45["Десертная лента 2026"]=catalog45["Десертная лента 2026"].map(row=>row.tier===3&&row.q.prompt==="Что прячется внутри корейского Dubai Chewy Cookie, кроме фисташки?"?{...row,q:{...row.q,prompt:"Что хрустит в корейском дубайском печенье?"}}:row);
catalog45["Видео: реальные кадры и иллюстрации"]=catalog45["Видео: реальные кадры и иллюстрации"].filter(row=>!(row.tier===2&&row.q.prompt==="В каком мемном жанре у людей и предметов срастаются головы и тела?"));
delete catalog45["Гаджеты из параллельной жизни"]; delete contexts45["Гаджеты из параллельной жизни"]; // sole tier4 failed visual gate; archive in frozen44, not incomplete new board
export const archiveThemes45=archiveThemes44.filter(n=>Object.hasOwn(catalog45,n));
export const recencyThemes45=Object.fromEntries(Object.entries(recencyThemes44).filter(([n])=>Object.hasOwn(catalog45,n)));
export const choices45=(context:Context24,selected:readonly string[]=[])=>choices44(context,selected).filter(n=>Object.hasOwn(catalog45,n));
export const themeCounts45=Object.fromEntries(Object.entries(catalog45).map(([n,rows])=>[n,rows.length]));
export const mediaTheme45=(name:string)=>catalog45[name]?.some(({q})=>!!q.photo||!!q.media)??false;
const bucket=(b:string)=>choices45("memes").filter(n=>recencyThemes45[n]===b).reduce((s,n)=>s+themeCounts45[n],0);
export const registryCounts45={fresh14:bucket("fresh14"),recent30:bucket("recent30"),quarter26:bucket("quarter26"),year26:bucket("year26"),year25:archiveThemes45.filter(n=>recencyThemes45[n]==="year25").reduce((s,n)=>s+themeCounts45[n],0),legend:archiveThemes45.filter(n=>recencyThemes45[n]==="legend").reduce((s,n)=>s+themeCounts45[n],0)};
const quotas=quota44For20.quotas,available={fresh14:registryCounts45.fresh14,recent30:registryCounts45.recent30,quarter26:registryCounts45.quarter26,year26:registryCounts45.year26};
const missing={fresh14:Math.max(0,quotas.fresh14-available.fresh14),recent30:Math.max(0,quotas.recent30-available.recent30),quarter26:Math.max(0,quotas.quarter26-available.quarter26),year26:Math.max(0,quotas.year26-available.year26)};
export const quota45For20={quotas,available,missing,ok:Object.values(missing).every(n=>n===0)};
export const manualLocal45=manualLocal44;
