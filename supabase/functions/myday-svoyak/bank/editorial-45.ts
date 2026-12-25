import {pool44,contextByTheme44,archiveThemes44,recencyThemes44,availableThemeNames44} from "./editorial-44.ts";
import type {Context24} from "./editorial-24.ts";
// Catalog45 exact independently approved edits only; held legacy slots are not served in new rooms.
export const pool45={...pool44};
export const contextByTheme45:Record<string,Context24>={...contextByTheme44};
pool45["Числа, слова и звуки"]=pool45["Числа, слова и звуки"].map(row=>row.tier===1&&row.q.prompt==="Без звука: какую пару цифр обычно сопровождает этот жест руками?"?{...row,q:{...row.q,prompt:"Какой мем показывают руками?"}}:row);
pool45["Мемы года: не просто слова"]=pool45["Мемы года: не просто слова"].map(row=>row.tier===1&&row.q.prompt==="Лунная трансляция NASA, апрель 2026: что внезапно влетело в кадр и стало мемом?"?{...row,q:{...row.q,prompt:"Что влетело в кадр лунной трансляции NASA?"}}:row);
pool45["Десертная лента 2026"]=pool45["Десертная лента 2026"].map(row=>row.tier===3&&row.q.prompt==="Что прячется внутри корейского Dubai Chewy Cookie, кроме фисташки?"?{...row,q:{...row.q,prompt:"Что хрустит в корейском дубайском печенье?"}}:row);
pool45["Видео: реальные кадры и иллюстрации"]=pool45["Видео: реальные кадры и иллюстрации"].filter(row=>!(row.tier===2&&row.q.prompt==="В каком мемном жанре у людей и предметов срастаются головы и тела?"));
delete pool45["Гаджеты из параллельной жизни"]; delete contextByTheme45["Гаджеты из параллельной жизни"]; // sole tier4 failed visual gate; archive in frozen44, not incomplete new board
export const archiveThemes45=archiveThemes44.filter(n=>Object.hasOwn(pool45,n));
export const recencyThemes45=Object.fromEntries(Object.entries(recencyThemes44).filter(([n])=>Object.hasOwn(pool45,n)));
export const availableThemeNames45=(context:Context24,selected:readonly string[]=[])=>availableThemeNames44(context,selected).filter(n=>Object.hasOwn(pool45,n));
