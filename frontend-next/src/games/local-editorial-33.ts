import {catalog32,contexts32,archiveThemes32,recencyThemes32,registryCounts32,quota32For20} from "./local-editorial-32.ts";
import type {Context24} from "./local-editorial-24.ts";
import {reservedQualityThemes33,revisedQuality33} from "./local-quality-33.ts";
export type {Context24};
export const catalog33={...Object.fromEntries(Object.entries(catalog32).filter(([n])=>!reservedQualityThemes33.includes(n))),...revisedQuality33};
export const contexts33:Record<string,Context24>={...Object.fromEntries(Object.entries(contexts32).filter(([n])=>!reservedQualityThemes33.includes(n)))};
export const archiveThemes33=archiveThemes32.filter(n=>Object.hasOwn(catalog33,n));
export const recencyThemes33=recencyThemes32;
export const registryCounts33=registryCounts32;
export const quota33For20=quota32For20;
export const choices33=(context:Context24,selected:readonly string[]=[])=>Object.keys(contexts33).filter(n=>archiveThemes33.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contexts33[n]!=="adult"&&contexts33[n]!=="holiday":contexts33[n]===context);
export const themeCounts33=Object.fromEntries(Object.entries(catalog33).map(([n,rows])=>[n,rows.length]));
export const mediaTheme33=(name:string)=>catalog33[name]?.some(({q})=>!!q.photo||!!q.media)??false;

const typedNew33=new Set(Object.values(revisedQuality33).flat().filter(({q})=>q.typed).map(({q})=>q.prompt));
export const manualLocal33=(q:{prompt:string;typed?:boolean})=>q.typed===true&&typedNew33.has(q.prompt);
