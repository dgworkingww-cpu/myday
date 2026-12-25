// Exact approved P58: local parity with new Party27, older versions pinned.
const before=["Чёрный список","Блокировка"],after=["Отключить уведомления","Убрать чат в архив"];
export function reviewOrdinaryV55PShared<T>(game:string,mood:string,cards:readonly T[]):T[]{return game==="imposter"&&(mood==="smart"||mood==="mix")?cards.map(c=>JSON.stringify(c)===JSON.stringify(before)?[...after] as T:c):[...cards];}
