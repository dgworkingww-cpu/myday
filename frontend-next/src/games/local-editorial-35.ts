import {localRebus35V28} from "./local-rebus-35-v28.ts";
import {catalog34,contexts34,archiveThemes34,recencyThemes34,registryCounts34,quota34For20} from "./local-editorial-34.ts";
import type {Context24} from "./local-editorial-24.ts";
import {reservedQualityThemes35,revisedQuality35,qualityContexts35} from "./local-quality-35.ts";
export type {Context24};
export const catalog35={...Object.fromEntries(Object.entries(catalog34).filter(([n])=>!reservedQualityThemes35.includes(n))),...revisedQuality35,...localRebus35V28};
export const contexts35:Record<string,Context24>={...Object.fromEntries(Object.entries(contexts34).filter(([n])=>!reservedQualityThemes35.includes(n))),...qualityContexts35,"Шлакоблокунь: Звериная бытовуха":"party"};
export const archiveThemes35=archiveThemes34.filter(n=>Object.hasOwn(catalog35,n));
export const recencyThemes35=recencyThemes34;
export const registryCounts35=registryCounts34;
export const quota35For20=quota34For20;
export const choices35=(context:Context24,selected:readonly string[]=[])=>Object.keys(contexts35).filter(n=>archiveThemes35.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contexts35[n]!=="adult"&&contexts35[n]!=="holiday":contexts35[n]===context);
export const themeCounts35=Object.fromEntries(Object.entries(catalog35).map(([n,rows])=>[n,rows.length]));
export const mediaTheme35=(name:string)=>catalog35[name]?.some(({q})=>!!q.photo||!!q.media)??false;

const typedNew35=new Set(Object.values(localRebus35V28).flat().filter(({q})=>q.typed).map(({q})=>q.prompt));
export const manualLocal35=(q:{prompt:string;typed?:boolean})=>q.typed===true&&typedNew35.has(q.prompt);
