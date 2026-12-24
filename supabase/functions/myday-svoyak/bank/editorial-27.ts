// Add-only standalone catalog27; historical pools 24/25/26 untouched.
import {pool26,contextByTheme26,archiveThemes26,recencyThemes26} from "./editorial-26.ts";
import type {Context24} from "./editorial-24.ts";
import {media28Batch3,media28Batch3Contexts} from "./media-28-batch3.ts";
import {media29Batch4,media29Batch4Contexts} from "./media-29-batch4.ts";
import {memeExtension02Themes,memeExtension02Context,memeExtension02Recency} from "./meme-registry-extension02.ts";
import {fusionRebus27} from "./fusion-rebus-27.ts";
export const pool27={...pool26,...media28Batch3,...media29Batch4,...memeExtension02Themes,...fusionRebus27};
export const contextByTheme27:Record<string,Context24>={...contextByTheme26,...media28Batch3Contexts,...media29Batch4Contexts,...memeExtension02Context,...Object.fromEntries(Object.keys(fusionRebus27).map(n=>[n,"party"]))};
export const archiveThemes27=archiveThemes26;
export const recencyThemes27={...recencyThemes26,...memeExtension02Recency};
export function availableThemeNames27(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme27).filter(n=>archiveThemes27.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme27[n]!=="adult"&&contextByTheme27[n]!=="holiday":contextByTheme27[n]===context);}
