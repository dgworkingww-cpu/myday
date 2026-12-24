// Second quality overlay: previous catalog31 and all earlier seeded boards stay exact.
import {pool31,contextByTheme31,archiveThemes31,recencyThemes31} from "./editorial-31.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes32,revisedQuality32,revisedQualityContexts32} from "./quality-32.ts";
export const pool32={...Object.fromEntries(Object.entries(pool31).filter(([n])=>!reservedQualityThemes32.includes(n))),...revisedQuality32};
export const contextByTheme32:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme31).filter(([n])=>!reservedQualityThemes32.includes(n))),...revisedQualityContexts32};
export const archiveThemes32=archiveThemes31.filter(n=>Object.hasOwn(pool32,n));
export const recencyThemes32=recencyThemes31;
export function availableThemeNames32(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme32).filter(n=>archiveThemes32.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme32[n]!=="adult"&&contextByTheme32[n]!=="holiday":contextByTheme32[n]===context);}
