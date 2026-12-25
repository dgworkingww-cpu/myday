import {bankV26} from "./bank-v26.ts";
// Independently approved P58 only. Exact smart slot6 and corresponding Mix32.
const prior=structuredClone(bankV26),approved=()=>["Отключить уведомления","Убрать чат в архив"] as const;
if(JSON.stringify(prior.imposter.smart[6])!==JSON.stringify(["Чёрный список","Блокировка"])||JSON.stringify(prior.imposter.mix[32])!==JSON.stringify(["Чёрный список","Блокировка"]))throw Error("Party27 preimage");
export const bankV27={...prior,imposter:{...prior.imposter,smart:prior.imposter.smart.map((card,i)=>i===6?approved():card),mix:prior.imposter.mix.map((card,i)=>i===32?approved():card)}} as const;
