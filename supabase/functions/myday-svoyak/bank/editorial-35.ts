import {fusionRebus35V28,fusionRebus35V28Contexts} from "./fusion-rebus-35-v28.ts";
// Fifth quality overlay; old seeded boards remain unchanged.
import {pool34,contextByTheme34,archiveThemes34,recencyThemes34} from "./editorial-34.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes35,revisedQuality35,qualityContexts35} from "./quality-35.ts";
export const pool35={...Object.fromEntries(Object.entries(pool34).filter(([n])=>!reservedQualityThemes35.includes(n))),...revisedQuality35,...fusionRebus35V28};
export const contextByTheme35:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme34).filter(([n])=>!reservedQualityThemes35.includes(n))),...qualityContexts35,...fusionRebus35V28Contexts};
export const archiveThemes35=archiveThemes34.filter(n=>Object.hasOwn(pool35,n));
export const recencyThemes35=recencyThemes34;
export function availableThemeNames35(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme35).filter(n=>archiveThemes35.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme35[n]!=="adult"&&contextByTheme35[n]!=="holiday":contextByTheme35[n]===context);}
