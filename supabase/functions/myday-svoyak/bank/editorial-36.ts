// Sixth quality overlay; old seeded boards remain unchanged.
import {pool35,contextByTheme35,archiveThemes35,recencyThemes35} from "./editorial-35.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes36,revisedQuality36,qualityContexts36} from "./quality-36.ts";
export const pool36={...Object.fromEntries(Object.entries(pool35).filter(([n])=>!reservedQualityThemes36.includes(n))),...revisedQuality36};
export const contextByTheme36:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme35).filter(([n])=>!reservedQualityThemes36.includes(n))),...qualityContexts36};
export const archiveThemes36=archiveThemes35.filter(n=>Object.hasOwn(pool36,n));
// Mixed-period replacement cohorts have no single strict time bucket. Partial same-bucket edits retain verified scope.
export const recencyThemes36=Object.fromEntries(Object.entries(recencyThemes35).filter(([n])=>Object.hasOwn(pool36,n)));
export function availableThemeNames36(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme36).filter(n=>archiveThemes36.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme36[n]!=="adult"&&contextByTheme36[n]!=="holiday":contextByTheme36[n]===context);}
