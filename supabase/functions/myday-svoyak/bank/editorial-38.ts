// Sixth quality overlay; old seeded boards remain unchanged.
import {pool37,contextByTheme37,archiveThemes37,recencyThemes37} from "./editorial-37.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes38,revisedQuality38,qualityContexts38} from "./quality-38.ts";
export const pool38={...Object.fromEntries(Object.entries(pool37).filter(([n])=>!reservedQualityThemes38.includes(n))),...revisedQuality38};
export const contextByTheme38:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme37).filter(([n])=>!reservedQualityThemes38.includes(n))),...qualityContexts38};
export const archiveThemes38=archiveThemes37.filter(n=>Object.hasOwn(pool38,n));
// Mixed-period replacement cohorts have no single strict time bucket. Partial same-bucket edits retain verified scope.
export const recencyThemes38:Record<string,string>={...Object.fromEntries(Object.entries(recencyThemes37).filter(([n])=>Object.hasOwn(pool38,n))),"Свежее без фильтров: 11–24 декабря":"fresh14"};
export function availableThemeNames38(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme38).filter(n=>archiveThemes38.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme38[n]!=="adult"&&contextByTheme38[n]!=="holiday":contextByTheme38[n]===context);}
