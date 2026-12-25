import {bankV25} from "./bank-v25.ts";
// Exact Party26 snapshot, encoded as a compact delta. The full deep copy keeps
// older rooms and their nested cards isolated. Only the two approved slots differ.
const prior=structuredClone(bankV25);
const approved=()=>({prompt:"Пришли на чужой юбилей. Что делаем?",choices:["Ищем выход","Садимся за стол","Притворяемся персоналом"]} as const);
export const bankV26={...prior,sync:{...prior.sync,party:prior.sync.party.map((card,i)=>i===13?approved():card),mix:prior.sync.mix.map((card,i)=>i===13?approved():card)}} as const;
