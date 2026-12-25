import {catalog52,contexts52,archiveThemes52,recencyThemes52,choices52,manualLocal52,quota52For20} from "./local-editorial-52.ts";
// Independently accepted exact M1 replacements; previous decks frozen.
const repairRows={"Автотусовка: цвет, мощность, спорт":catalog52["Автотусовка: цвет, мощность, спорт"].map(r=>r.tier===1&&r.q.prompt==="На какой серийной модели впервые появился фирменный логотип BMW M?"?{tier:1,q:{"prompt":"У первой BMW с трёхцветной буквой M были выдвижные фары. Какая это модель?","choices":["BMW M5 E28","BMW M1","BMW 2002 Turbo","BMW M3 E30"],"correct":1,"explanation":"BMW M указывает M1 1978 года.","reference":"https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html","source":"https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html","aliases":["BMW M1","M1"],"typed":false,"answer":1}}:r)};
export const catalog53:typeof catalog52={...catalog52,...repairRows};
export const contexts53=contexts52;
export const archiveThemes53=archiveThemes52;
export const recencyThemes53=recencyThemes52;
export const choices53=choices52;
export const themeCounts53=Object.fromEntries(Object.entries(catalog53).map(([n,rows])=>[n,rows.length]));
export const mediaTheme53=(name:string)=>catalog53[name]?.some(({q})=>!!q.photo||!!q.media)??false;
const bucket=(b:string)=>choices53("memes").filter(n=>recencyThemes53[n]===b).reduce((s,n)=>s+themeCounts53[n],0);
export const registryCounts53={fresh14:bucket("fresh14"),recent30:bucket("recent30"),quarter26:bucket("quarter26"),year26:bucket("year26"),year25:archiveThemes53.filter(n=>recencyThemes53[n]==="year25").reduce((s,n)=>s+themeCounts53[n],0),legend:archiveThemes53.filter(n=>recencyThemes53[n]==="legend").reduce((s,n)=>s+themeCounts53[n],0)};
const quotas=quota52For20.quotas,available={fresh14:registryCounts53.fresh14,recent30:registryCounts53.recent30,quarter26:registryCounts53.quarter26,year26:registryCounts53.year26};
const missing={fresh14:Math.max(0,quotas.fresh14-available.fresh14),recent30:Math.max(0,quotas.recent30-available.recent30),quarter26:Math.max(0,quotas.quarter26-available.quarter26),year26:Math.max(0,quotas.year26-available.year26)};
export const quota53For20={quotas,available,missing,ok:Object.values(missing).every(n=>n===0)};
export const manualLocal53=manualLocal52;
