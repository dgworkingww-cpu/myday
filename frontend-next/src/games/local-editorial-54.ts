import {catalog53,contexts53,archiveThemes53,recencyThemes53,choices53,manualLocal53,quota53For20} from "./local-editorial-53.ts";
// Independently accepted exact O/P quiz replacements; previous decks frozen.
const repairRows={"Геймерская тусовка: Roblox и Mario":catalog53["Геймерская тусовка: Roblox и Mario"].map(r=>r.tier===3&&r.q.prompt==="Какой предмет помогает оседлать свинью в Minecraft?"?{tier:3,q:{"prompt":"Что нужно закрепить на свинье в Minecraft, чтобы сесть на неё?","choices":["Поводок","Ковёр","Ножницы","Седло"],"correct":3,"explanation":"Свинью можно использовать как ездовое животное с седлом.","reference":"https://www.minecraft.net/en-us/article/minecraft-mobs","source":"https://www.minecraft.net/en-us/article/minecraft-mobs","aliases":["Седло"],"typed":false,"answer":3}}:r),"Гиннесс, вы серьёзно?":catalog53["Гиннесс, вы серьёзно?"].map(r=>r.tier===2&&r.q.prompt==="Комик Блейн поднялся на заснеженную вершину, чтобы 30 минут рассказывать шутки. На какую гору?"?{tier:2,q:{"prompt":"В 2026 комик дал получасовой стендап на высочайшей горе Африки. На какой?","choices":["Эльбрус","Килиманджаро","Фудзи","Монблан"],"correct":1,"explanation":"Его стендап на вершине Килиманджаро официально получил рекорд высоты в 2026 году.","reference":"https://www.guinnessworldrecords.com/news/2026/12/american-comedian-climbs-kilimanjaro-to-break-record-with-comedy-in-the-clouds-set","answer":1}}:r)};
export const catalog54:typeof catalog53={...catalog53,...repairRows};
export const contexts54=contexts53;
export const archiveThemes54=archiveThemes53;
export const recencyThemes54=recencyThemes53;
export const choices54=choices53;
export const themeCounts54=Object.fromEntries(Object.entries(catalog54).map(([n,rows])=>[n,rows.length]));
export const mediaTheme54=(name:string)=>catalog54[name]?.some(({q})=>!!q.photo||!!q.media)??false;
const bucket=(b:string)=>choices54("memes").filter(n=>recencyThemes54[n]===b).reduce((s,n)=>s+themeCounts54[n],0);
export const registryCounts54={fresh14:bucket("fresh14"),recent30:bucket("recent30"),quarter26:bucket("quarter26"),year26:bucket("year26"),year25:archiveThemes54.filter(n=>recencyThemes54[n]==="year25").reduce((s,n)=>s+themeCounts54[n],0),legend:archiveThemes54.filter(n=>recencyThemes54[n]==="legend").reduce((s,n)=>s+themeCounts54[n],0)};
const quotas=quota53For20.quotas,available={fresh14:registryCounts54.fresh14,recent30:registryCounts54.recent30,quarter26:registryCounts54.quarter26,year26:registryCounts54.year26};
const missing={fresh14:Math.max(0,quotas.fresh14-available.fresh14),recent30:Math.max(0,quotas.recent30-available.recent30),quarter26:Math.max(0,quotas.quarter26-available.quarter26),year26:Math.max(0,quotas.year26-available.year26)};
export const quota54For20={quotas,available,missing,ok:Object.values(missing).every(n=>n===0)};
export const manualLocal54=manualLocal53;
