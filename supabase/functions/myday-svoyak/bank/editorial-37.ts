// Sixth quality overlay; old seeded boards remain unchanged.
import {pool36,contextByTheme36,archiveThemes36,recencyThemes36} from "./editorial-36.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes37,revisedQuality37,qualityContexts37} from "./quality-37.ts";
export const pool37={...Object.fromEntries(Object.entries(pool36).filter(([n])=>!reservedQualityThemes37.includes(n))),...revisedQuality37};
export const contextByTheme37:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme36).filter(([n])=>!reservedQualityThemes37.includes(n))),...qualityContexts37};
export const archiveThemes37=archiveThemes36.filter(n=>Object.hasOwn(pool37,n));
// Mixed-period replacement cohorts have no single strict time bucket. Partial same-bucket edits retain verified scope.
export const recencyThemes37:Record<string,string>={...Object.fromEntries(Object.entries(recencyThemes36).filter(([n])=>Object.hasOwn(pool37,n))),"Две недели до курантов: мемы 11–24 декабря":"fresh14"};
export function availableThemeNames37(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme37).filter(n=>archiveThemes37.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme37[n]!=="adult"&&contextByTheme37[n]!=="holiday":contextByTheme37[n]===context);}
