import {media34V27,media34V27Contexts} from "./media-34-v27.ts";
// Fourth quality overlay: previous catalog33 and all earlier seeded boards stay exact.
import {pool33,contextByTheme33,archiveThemes33,recencyThemes33} from "./editorial-33.ts";
import type {Context24} from "./editorial-24.ts";
import {reservedQualityThemes34,revisedQuality34,qualityContexts34} from "./quality-34.ts";
export const pool34={...Object.fromEntries(Object.entries(pool33).filter(([n])=>!reservedQualityThemes34.includes(n))),...revisedQuality34,...media34V27};
export const contextByTheme34:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme33).filter(([n])=>!reservedQualityThemes34.includes(n))),...qualityContexts34,...media34V27Contexts};
export const archiveThemes34=archiveThemes33.filter(n=>Object.hasOwn(pool34,n));
export const recencyThemes34=recencyThemes33;
export function availableThemeNames34(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme34).filter(n=>archiveThemes34.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme34[n]!=="adult"&&contextByTheme34[n]!=="holiday":contextByTheme34[n]===context);}
