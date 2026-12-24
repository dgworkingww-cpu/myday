// Add-only snapshot; v24 stays immutable for existing rooms.
import {pool24,contextByTheme24,type Context24} from './editorial-24.ts';
import {media26,media26Contexts} from './media-26.ts';
export const pool25={...pool24,...media26};
export const contextByTheme25:Record<string,Context24>={...contextByTheme24,...media26Contexts};
export const availableThemeNames25=(context:Context24)=>Object.keys(contextByTheme25).filter(n=>context==='mix'?contextByTheme25[n]!=='adult'&&contextByTheme25[n]!=='holiday':contextByTheme25[n]===context);
