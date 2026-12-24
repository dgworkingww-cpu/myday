// Seventh quality overlay; old seeded boards remain unchanged.
import {pool40,contextByTheme40,archiveThemes40,recencyThemes40} from "./editorial-40.ts";
import type {Context24} from "./editorial-24.ts";
import {revisedQuality41,qualityContexts41} from "./quality-41.ts";
export const pool41={...pool40,...revisedQuality41};
export const contextByTheme41:Record<string,Context24>={...contextByTheme40,...qualityContexts41};
export const archiveThemes41=archiveThemes40;
// Mixed-period cohort has no single strict freshness bucket; do not inflate any count.
export const recencyThemes41:Record<string,string>={...recencyThemes40};
export function availableThemeNames41(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme41).filter(n=>archiveThemes41.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme41[n]!=="adult"&&contextByTheme41[n]!=="holiday":contextByTheme41[n]===context);}
