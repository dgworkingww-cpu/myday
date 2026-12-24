// Seventh quality overlay; old seeded boards remain unchanged.
import {pool38,contextByTheme38,archiveThemes38,recencyThemes38} from "./editorial-38.ts";
import type {Context24} from "./editorial-24.ts";
import {revisedQuality39,qualityContexts39} from "./quality-39.ts";
export const pool39={...pool38,...revisedQuality39};
export const contextByTheme39:Record<string,Context24>={...contextByTheme38,...qualityContexts39};
export const archiveThemes39=archiveThemes38;
// Mixed-period cohort has no single strict freshness bucket; do not inflate any count.
export const recencyThemes39:Record<string,string>={...recencyThemes38};
export function availableThemeNames39(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme39).filter(n=>archiveThemes39.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme39[n]!=="adult"&&contextByTheme39[n]!=="holiday":contextByTheme39[n]===context);}
