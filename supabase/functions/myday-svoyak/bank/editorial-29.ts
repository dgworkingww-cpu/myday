// Add-only standalone catalog29; every older pool remains untouched.
import {pool28,contextByTheme28,archiveThemes28,recencyThemes28} from "./editorial-28.ts";
import type {Context24} from "./editorial-24.ts";
import {fusionRebus29} from "./fusion-rebus-29.ts";
import {media31Batch6,media31Batch6Contexts} from "./media-31-batch6.ts";
export const pool29={...pool28,...fusionRebus29,...media31Batch6};
export const contextByTheme29:Record<string,Context24>={...contextByTheme28,...media31Batch6Contexts,...Object.fromEntries(Object.keys(fusionRebus29).map(n=>[n,"party"]))};
export const archiveThemes29=archiveThemes28;
export const recencyThemes29=recencyThemes28;
export function availableThemeNames29(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme29).filter(n=>archiveThemes29.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme29[n]!=="adult"&&contextByTheme29[n]!=="holiday":contextByTheme29[n]===context);}
