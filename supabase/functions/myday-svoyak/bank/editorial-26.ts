// Add-only V17 catalog. Catalog25/24 object identities and selection rules are untouched.
import {pool25,contextByTheme25} from "./editorial-25.ts";
import type {Context24} from "./editorial-24.ts";
import {media27Batch2,media27Batch2Contexts} from "./media-27-batch2.ts";
import {memeBoardThemes,memeArchiveBoardThemes,memeThemeRecency} from "./meme-registry-bank.ts";
export const pool26={...pool25,...media27Batch2,...memeBoardThemes};
export const contextByTheme26:Record<string,Context24>={...contextByTheme25,...media27Batch2Contexts,...Object.fromEntries(Object.keys(memeBoardThemes).map(n=>[n,"memes"]))};
export const archiveThemes26=Object.keys(memeArchiveBoardThemes);
export const recencyThemes26=memeThemeRecency;
/** Archives may only be explicitly selected in memes, never default or mix. */
export function availableThemeNames26(context:Context24,selected:readonly string[]=[]){
 return Object.keys(contextByTheme26).filter(n=>{
  if(archiveThemes26.includes(n))return context==="memes"&&selected.includes(n);
  return context==="mix"?contextByTheme26[n]!=="adult"&&contextByTheme26[n]!=="holiday":contextByTheme26[n]===context;
 });
}
