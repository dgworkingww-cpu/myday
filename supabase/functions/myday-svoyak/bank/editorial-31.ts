// Quality overlay: keep legacy catalog30 and all earlier seeded boards exact.
import {pool30,contextByTheme30,archiveThemes30,recencyThemes30} from "./editorial-30.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes31,revisedQuality31,revisedQualityContexts31} from "./quality-31.ts";
export const pool31={...Object.fromEntries(Object.entries(pool30).filter(([n])=>!reservedQualityThemes31.includes(n))),...revisedQuality31};
export const contextByTheme31:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme30).filter(([n])=>!reservedQualityThemes31.includes(n))),...revisedQualityContexts31};
export const archiveThemes31=archiveThemes30.filter(n=>Object.hasOwn(pool31,n));
export const recencyThemes31=recencyThemes30;
export function availableThemeNames31(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme31).filter(n=>archiveThemes31.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme31[n]!=="adult"&&contextByTheme31[n]!=="holiday":contextByTheme31[n]===context);}
