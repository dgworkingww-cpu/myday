// Third quality overlay: previous catalog32 and all earlier seeded boards stay exact.
import {pool32,contextByTheme32,archiveThemes32,recencyThemes32} from "./editorial-32.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes33,revisedQuality33} from "./quality-33.ts";
export const pool33={...Object.fromEntries(Object.entries(pool32).filter(([n])=>!reservedQualityThemes33.includes(n))),...revisedQuality33};
export const contextByTheme33:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme32).filter(([n])=>!reservedQualityThemes33.includes(n)))};
export const archiveThemes33=archiveThemes32.filter(n=>Object.hasOwn(pool33,n));
export const recencyThemes33=recencyThemes32;
export function availableThemeNames33(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme33).filter(n=>archiveThemes33.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme33[n]!=="adult"&&contextByTheme33[n]!=="holiday":contextByTheme33[n]===context);}
