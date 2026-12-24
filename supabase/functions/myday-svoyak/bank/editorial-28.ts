// Add-only standalone catalog28; every older pool remains untouched.
import {pool27,contextByTheme27,archiveThemes27,recencyThemes27} from "./editorial-27.ts";
import type {Context24} from "./editorial-24.ts";
import {media30Batch5,media30Batch5Contexts} from "./media-30-batch5.ts";
import {factualCohorts28,factualCohortContexts28} from "./factual-cohorts-28.ts";
import {fusionRebus28} from "./fusion-rebus-28.ts";
// Exact accepted-answer/semantic collision with media batch5: Creeper. Reserve whole cohort rather than break five tiers.
export const reservedFactualThemes28=["Геймерская лента: от криперов до Pokémon"] as const;
const factual=Object.fromEntries(Object.entries(factualCohorts28).filter(([n])=>!reservedFactualThemes28.some(x=>x===n)));
const factualContexts=Object.fromEntries(Object.entries(factualCohortContexts28).filter(([n])=>Object.hasOwn(factual,n)));
export const pool28={...pool27,...media30Batch5,...factual,...fusionRebus28};
export const contextByTheme28:Record<string,Context24>={...contextByTheme27,...media30Batch5Contexts,...factualContexts,...Object.fromEntries(Object.keys(fusionRebus28).map(n=>[n,"party"]))};
export const archiveThemes28=archiveThemes27;
// Factual cards have per-card source evidence; don't inflate verified current meme registry buckets.
export const recencyThemes28=recencyThemes27;
export function availableThemeNames28(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme28).filter(n=>archiveThemes28.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme28[n]!=="adult"&&contextByTheme28[n]!=="holiday":contextByTheme28[n]===context);}
