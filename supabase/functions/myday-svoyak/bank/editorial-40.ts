// Seventh quality overlay; old seeded boards remain unchanged.
import {pool39,contextByTheme39,archiveThemes39,recencyThemes39} from "./editorial-39.ts";
import type {Context24} from "./editorial-24.ts";
import {revisedQuality40,qualityContexts40} from "./quality-40.ts";
export const pool40={...pool39,...revisedQuality40};
export const contextByTheme40:Record<string,Context24>={...contextByTheme39,...qualityContexts40};
export const archiveThemes40=archiveThemes39;
// Mixed-period cohort has no single strict freshness bucket; do not inflate any count.
export const recencyThemes40:Record<string,string>={...recencyThemes39};
export function availableThemeNames40(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme40).filter(n=>archiveThemes40.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme40[n]!=="adult"&&contextByTheme40[n]!=="holiday":contextByTheme40[n]===context);}
