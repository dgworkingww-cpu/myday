import {pool52,contextByTheme52,archiveThemes52,recencyThemes52,availableThemeNames52} from "./editorial-52.ts";
// Independently accepted exact M1 replacements; previous decks frozen.
const repairRows={"Автотусовка: цвет, мощность, спорт":pool52["Автотусовка: цвет, мощность, спорт"].map(r=>r.tier===1&&r.q.prompt==="На какой серийной модели впервые появился фирменный логотип BMW M?"?{tier:1,q:{"prompt":"У первой BMW с трёхцветной буквой M были выдвижные фары. Какая это модель?","choices":["BMW M5 E28","BMW M1","BMW 2002 Turbo","BMW M3 E30"],"correct":1,"explanation":"BMW M указывает M1 1978 года.","reference":"https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html","source":"https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html","aliases":["BMW M1","M1"],"typed":false}}:r)};
export const pool53:typeof pool52={...pool52,...repairRows};
export const contextByTheme53=contextByTheme52;
export const archiveThemes53=archiveThemes52;
export const recencyThemes53=recencyThemes52;
export const availableThemeNames53=availableThemeNames52;
