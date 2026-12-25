// Exact historical preimage for independently approved Party27 shared P58.
export const beforeParty27Imposter=(cards,m)=>m==="smart"||m==="mix"?cards.map(c=>JSON.stringify(c)===JSON.stringify(["Отключить уведомления","Убрать чат в архив"])?["Чёрный список","Блокировка"]:c):cards;
