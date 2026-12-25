import {catalog51,contexts51,archiveThemes51,recencyThemes51,choices51,manualLocal51,quota51For20} from "./local-editorial-51.ts";
// Independently accepted exact L1 replacements; previous decks frozen.
const repairRows={"Шлакоблокунь: фотоэкспертиза":catalog51["Шлакоблокунь: фотоэкспертиза"].map(r=>r.tier===3&&r.q.prompt==="Кто вышел на маршрут без водительских прав?"?{tier:3,q:{"prompt":"Что за пассажирский гибрид? Склей слова, не повторяя общий стык.","choices":["Котрамвай","Трамвайкот","Котобус","Котовагон"],"correct":0,"explanation":"Ко[т] + [т]рамвай: общий «т» пишется один раз.","photo":"hybrid/qa17-06.webp","alt":"Сюрреалистический гибрид: визуальная загадка.","credit":"Оригинальная вымышленная иллюстрация, создана для ТУСНИ.","answer":0}}:r)};
export const catalog52:typeof catalog51={...catalog51,...repairRows};
export const contexts52=contexts51;
export const archiveThemes52=archiveThemes51;
export const recencyThemes52=recencyThemes51;
export const choices52=choices51;
export const themeCounts52=Object.fromEntries(Object.entries(catalog52).map(([n,rows])=>[n,rows.length]));
export const mediaTheme52=(name:string)=>catalog52[name]?.some(({q})=>!!q.photo||!!q.media)??false;
const bucket=(b:string)=>choices52("memes").filter(n=>recencyThemes52[n]===b).reduce((s,n)=>s+themeCounts52[n],0);
export const registryCounts52={fresh14:bucket("fresh14"),recent30:bucket("recent30"),quarter26:bucket("quarter26"),year26:bucket("year26"),year25:archiveThemes52.filter(n=>recencyThemes52[n]==="year25").reduce((s,n)=>s+themeCounts52[n],0),legend:archiveThemes52.filter(n=>recencyThemes52[n]==="legend").reduce((s,n)=>s+themeCounts52[n],0)};
const quotas=quota51For20.quotas,available={fresh14:registryCounts52.fresh14,recent30:registryCounts52.recent30,quarter26:registryCounts52.quarter26,year26:registryCounts52.year26};
const missing={fresh14:Math.max(0,quotas.fresh14-available.fresh14),recent30:Math.max(0,quotas.recent30-available.recent30),quarter26:Math.max(0,quotas.quarter26-available.quarter26),year26:Math.max(0,quotas.year26-available.year26)};
export const quota52For20={quotas,available,missing,ok:Object.values(missing).every(n=>n===0)};
export const manualLocal52=manualLocal51;
