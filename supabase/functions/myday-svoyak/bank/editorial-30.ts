// Add-only standalone catalog30; every older pool remains untouched.
import {pool29,contextByTheme29,archiveThemes29,recencyThemes29} from "./editorial-29.ts";
import type {Context24} from "./editorial-24.ts";
import {fusionRebus30} from "./fusion-rebus-30.ts";
import {media32Batch7,media32Batch7Contexts} from "./media-32-batch7.ts";
export const pool30={...pool29,...fusionRebus30,...media32Batch7};
export const contextByTheme30:Record<string,Context24>={...contextByTheme29,...media32Batch7Contexts,...Object.fromEntries(Object.keys(fusionRebus30).map(n=>[n,n.includes("Новый год пошёл не так")?"holiday":"party"]))};
export const archiveThemes30=archiveThemes29;
export const recencyThemes30=recencyThemes29;
export function availableThemeNames30(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme30).filter(n=>archiveThemes30.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme30[n]!=="adult"&&contextByTheme30[n]!=="holiday":contextByTheme30[n]===context);}
