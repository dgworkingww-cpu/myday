import {pool51,contextByTheme51,archiveThemes51,recencyThemes51,availableThemeNames51} from "./editorial-51.ts";
// Independently accepted exact L1 replacements; previous decks frozen.
const repairRows={"Шлакоблокунь: фотоэкспертиза":pool51["Шлакоблокунь: фотоэкспертиза"].map(r=>r.tier===3&&r.q.prompt==="Кто вышел на маршрут без водительских прав?"?{tier:3,q:{"prompt":"Что за пассажирский гибрид? Склей слова, не повторяя общий стык.","choices":["Котрамвай","Трамвайкот","Котобус","Котовагон"],"correct":0,"explanation":"Ко[т] + [т]рамвай: общий «т» пишется один раз.","photo":"hybrid/qa17-06.webp","alt":"Сюрреалистический гибрид: визуальная загадка.","credit":"Оригинальная вымышленная иллюстрация, создана для ТУСНИ."}}:r)};
export const pool52:typeof pool51={...pool51,...repairRows};
export const contextByTheme52=contextByTheme51;
export const archiveThemes52=archiveThemes51;
export const recencyThemes52=recencyThemes51;
export const availableThemeNames52=availableThemeNames51;
