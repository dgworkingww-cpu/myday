import {catalog26,contexts26,archiveThemes26,recencyThemes26} from "./local-editorial-26.ts";
import type {Context24} from "./local-editorial-24.ts";
import {localMedia28Batch3} from "./local-media-28-batch3.ts";
import {localMedia29Batch4} from "./local-media-29-batch4.ts";
import {localMemeExtension02,memeExtension02Recency} from "./local-meme-extension02.ts";
import {localRebus27} from "./local-rebus-27.ts";
export type {Context24};
export const catalog27={...catalog26,...localMedia28Batch3,...localMedia29Batch4,...localMemeExtension02,...localRebus27};
export const contexts27:Record<string,Context24>={...contexts26,...{
  "Лица, разлетевшиеся в 2026": "memes",
  "Их обсуждали на экране и стадионе": "party",
  "Где мем встречается с реальностью": "memes",
  "Чем кормили ленту 2026": "party",
  "Игровая железка и её люди": "party",
  "Спорт, который не придумал ИИ": "party",
  "Кино за 10 секунд: снято вживую": "party",
  "Узнай звук города": "party",
  "Зум ломает мозг": "party",
  "Машины из рекомендаций 2026": "party"
},...{
  "Новый год без фотошопа": "holiday",
  "Коты без режиссёра": "party",
  "Шеф, ты уверен?": "party",
  "Автомат продаёт ЧТО?": "party",
  "Глаза врут": "smart",
  "Улица, ты серьёзно?": "party",
  "Животные: настоящий скин": "party",
  "Гаджет из 2026": "party",
  "Реальный кадр, интернет-контекст": "party"
},...Object.fromEntries(Object.keys(localMemeExtension02).map(n=>[n,"memes"])),...Object.fromEntries(Object.keys(localRebus27).map(n=>[n,"party"]))};
export const archiveThemes27=archiveThemes26;
export const recencyThemes27:Record<string,string>={...recencyThemes26,...memeExtension02Recency};
export const registryCounts27={
  "fresh14": 3,
  "recent30": 7,
  "quarter26": 29,
  "year26": 64,
  "year25": 8,
  "legend": 5
} as const;
export const quota27For20={
  "quotas": {
    "fresh14": 8,
    "recent30": 7,
    "quarter26": 3,
    "year26": 2
  },
  "available": {
    "fresh14": 3,
    "recent30": 7,
    "quarter26": 29,
    "year26": 64
  },
  "missing": {
    "fresh14": 5,
    "recent30": 0,
    "quarter26": 0,
    "year26": 0
  },
  "ok": false
} as const;
export const choices27=(context:Context24,selected:readonly string[]=[])=>Object.keys(contexts27).filter(n=>archiveThemes27.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contexts27[n]!=="adult"&&contexts27[n]!=="holiday":contexts27[n]===context);
export const themeCounts27=Object.fromEntries(Object.entries(catalog27).map(([n,rows])=>[n,rows.length]));
export const mediaTheme27=(name:string)=>catalog27[name]?.some(({q})=>!!q.photo||!!q.media)??false;
