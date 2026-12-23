import type {GameId,Vibe,NightState,Intensity} from "./evening-plan.ts";
import {adjustEvening,finishStep,lowerCeiling,NIGHT_CATALOG} from "./evening-plan.ts";
export type EveningEvent={kind:"played"|"skipped";game:GameId;minutes:number}|{kind:"nomination";game:GameId;player:string;category:"winner"|"improv"|"teamwork";explicit:true}|{kind:"mission";player:string;mission:string;completed:true};
export function recordNomination(events:readonly EveningEvent[],candidate:Extract<EveningEvent,{kind:"nomination"}>,roster:readonly string[]):EveningEvent[]{
 if(candidate.explicit!==true||!roster.includes(candidate.player)||!events.some(e=>e.kind==="played"&&e.game===candidate.game))return [...events];
 if(events.some(e=>e.kind==="nomination"&&e.game===candidate.game&&e.player===candidate.player&&e.category===candidate.category))return [...events];
 return [...events,candidate];
}
export function eventSummary(events:readonly EveningEvent[],roster:readonly string[]){
 const tally=roster.map(player=>({player,wins:events.filter(e=>e.kind==="nomination"&&e.player===player&&e.category==="winner").length,improv:events.filter(e=>e.kind==="nomination"&&e.player===player&&e.category==="improv").length,teamwork:events.filter(e=>e.kind==="nomination"&&e.player===player&&e.category==="teamwork").length,missions:events.filter(e=>e.kind==="mission"&&e.player===player).length}));
 return {played:events.filter(e=>e.kind==="played").length,skipped:events.filter(e=>e.kind==="skipped").length,minutes:events.reduce((a,e)=>a+(e.kind==="played"||e.kind==="skipped"?e.minutes:0),0),tally};
}
const missionDeck:Record<Vibe,readonly string[]>={
 holiday:["Придумай тост из трёх слов","Назови самый странный подарок из детства","Выбери смешную новогоднюю привычку компании","Придумай название праздничной команды"],
 party:["Придумай командный девиз","Выдай голос ведущего на 10 секунд","Похвали смешной игровой ход друга","Придумай общее название команды"],
 memes:["Придумай мемную подпись к текущей игре","Покажи знакомую мемную реакцию","Назови мем, который описывает вечер","Придумай короткую цитату для компании"],
 smart:["Придумай загадку из одного предложения","Назови неожиданный факт и поясни его","Объясни простую вещь необычным способом","Придумай командный ребус словами"],
 spicy:["Придумай максимально неловкий вымышленный подкат","Назови смешную ошибку выдуманного героя на свидании","Придумай двусмысленную безобидную фразу","Придумай нелепое название ромкома"],
 mix:["Придумай командный девиз","Назови смешный факт","Придумай мемную подпись","Похвали удачный игровой ход"]
};
export function pickMission(vibe:Vibe,adultConsent:boolean,players:readonly string[],seen:readonly string[],seed:number){
 if(!players.length)return undefined;
 const safe=vibe==="spicy"&&!adultConsent?"party":vibe;
 const choices=missionDeck[safe].filter(m=>!seen.includes(m));if(!choices.length)return undefined;
 const n=Math.abs(seed|0);return {player:players[n%players.length],mission:choices[n%choices.length]};
}
export type ModifierId="pass"|"switch"|"calm"|"short"|"reroute"|"nospeed"|"nocreative"|"nomissions";
export type Modifier={id:string;title:string;description:string;games:readonly GameId[]|"all";when:"between"|"lobby"|"question"|"reveal";implemented:boolean};
const live=(id:ModifierId,title:string,description:string):Modifier=>({id,title,description,games:"all",when:"between",implemented:true});
const future=(id:string,title:string,description:string,games:Modifier["games"],when:Modifier["when"]):Modifier=>({id,title,description,games,when,implemented:false});
export const NIGHT_MODIFIERS:readonly Modifier[]=[
 live("pass","Пауза от игры","Пропустить текущую рекомендацию без штрафа."),live("switch","Не зашло","Убрать текущую игру из вечера и перестроить маршрут."),live("calm","Тише","Снизить потолок темпа на ступень."),live("short","Короче вечер","Сократить оставшийся бюджет на 5 минут, не затрагивая сыгранное."),live("reroute","Другой маршрут","Перемешать будущие игры, сохранив ограничения."),live("nospeed","Без гонки","Убрать оставшиеся игры на скорость."),live("nocreative","Без импровизации","Убрать оставшиеся творческие игры."),live("nomissions","Без миссий","Отключить предложения мини-миссий."),
 future("double-vote","Два голоса","Каждый отдаёт два разных голоса.",["caption","story","who"],"question"),
 future("silent-vote","Тихий выбор","Скрыть обсуждение до завершения голосов.",["flag","who","court"],"question"),
 future("sealed","Запечатанная карточка","Показать задание только после передачи телефона.",["identity","spy","imposter"],"question"),
 future("mirror","Зеркальный ответ","Угадывать оценку друга наоборот, затем раскрыть.",["ranking"],"question"),
 future("range","В диапазоне","За близкую оценку начислять очко по заранее видимому правилу.",["ranking"],"question"),
 future("pair","Два игрока","Одна пара совместно отвечает, остальные проверяют.",["five","auction","alias"],"question"),
 future("wildcard","Свободный выбор","Игрок сам выбирает одну из двух тем.",["truth","never","five"],"question"),
 future("reveal-order","Сначала итог","Показать итог голосования перед именами.",["caption","story","who"],"reveal"),
 future("one-word","Одно слово","Подпись ограничена одним словом.",["caption"],"question"),
 future("three-words","Три слова","Продолжение истории не длиннее трёх слов.",["story"],"question"),
 future("reverse-chain","Смена направления","Следующая передача идёт против часовой стрелки.",["phone","story"],"question"),
 future("fresh-role","Новая роль","Перераспределить роли до начала раунда.",["spy","imposter"],"lobby"),
 future("spy-time","Ещё 20 секунд","Продлить таймер обсуждения по согласию хоста.",["spy","imposter"],"question"),
 future("secret-topic","Сюрприз темы","Скрыть выбранную тему до начала.",["svoyak","auction"],"lobby"),
 future("court-defender","Адвокат","Разрешить второму игроку короткую защиту.",["court"],"question"),
 future("court-summary","Последнее слово","Подсудимый произносит одну финальную фразу.",["court"],"question"),
 future("bid-cap","Потолок ставки","Ограничить игровой счёт ставки заранее.",["auction"],"lobby"),
 future("double-check","Проверка вариантов","Перед зачётом компания видит список без дублей.",["auction"],"reveal"),
 future("new-word","Новое слово","Заменить слово до начала таймера.",["alias","charades","identity"],"question"),
 future("hint","Подсказка формата","Показать категорию слова, не ответ.",["identity","charades"],"question"),
 future("no-repeat","Новая карточка","Не повторять ранее показанное в этой игре.","all","question"),
 future("skip-all","Пропуск по согласию","Любая компания может отказаться от карточки.","all","question"),
 future("no-timer","Без секунд","Отключить таймер по согласию.",["five","alias","charades","court"],"lobby"),
 future("extra-timer","Медленный темп","Добавить заранее выбранные 10 секунд.",["five","alias","court"],"lobby"),
 future("duel","Дуэль команд","Две команды получают одинаковый формат.",["alias","charades"],"lobby"),
 future("no-name","Без личных примеров","Ответы только про вымышленного героя.",["truth","never","court"],"question"),
 future("fiction","Вымышленная сцена","Ответить в роли придуманного персонажа.",["story","caption","court"],"question"),
 future("quiet","Без выступления","Вместо устного ответа написать фразу.",["court","caption","story"],"question"),
 future("swap","Поменяться местами","Передать ход другому добровольцу.",["charades","identity","court"],"question"),
 future("practice","Тестовый ход","Один пробный раунд без зачёта.",["auction","ranking","five"],"lobby"),
 future("team-choice","Командное решение","Команда сама выбирает отвечающего.",["svoyak","auction","alias"],"lobby"),
 future("slow-reveal","Раскрыть по шагам","Показывать один ответ за раз.",["phone","story","caption"],"reveal"),
 future("last-turn","Последний круг","Закончить после текущего полного круга.",["truth","never","who"],"between"),
 future("focus","Одна тема","На следующий раунд только выбранная тема.","all","lobby"),
 future("new-theme","Другая тема","Попросить выбрать новый контекст до раунда.","all","between"),
 future("no-score","Без соревнования","Не начислять очки за следующий раунд.","all","lobby"),
 future("surprise-prompt","Случайная карточка","Выбрать непоказанную карточку случайно.","all","question"),
 future("replay","Повтор правил","Открыть короткое пояснение без изменения таймера.","all","question"),
 future("last-word","Финальная карточка","Перед концом показать одну новую карточку.",["five","wrong","truth"],"between"),
 future("short-answer","Короткие ответы","В следующем задании максимум пять слов.",["caption","phone","story"],"question"),
 future("same-prompt","Одинаковый вопрос","Все игроки получают одну и ту же карточку.",["caption","ranking"],"question"),
 future("tie-break","Разрешить ничью","Дополнительная нейтральная задача только для лидеров.",["ranking","auction","five"],"reveal"),
] as const;
export type EveningModifiersState={night:NightState;missionsEnabled:boolean};
export function applyEveningModifier(s:EveningModifiersState,id:ModifierId):EveningModifiersState{
 let night=s.night;
 switch(id){
 case "pass":night=finishStep(night,"skip");break;
 case "switch":night=finishStep(night,"boring");break;
 case "calm":night=lowerCeiling(night,Math.max(1,night.options.ceiling-1) as Intensity);break;
 case "short":night=adjustEvening(night,{duration:Math.max(5,Math.ceil(night.consumedMinutes),night.options.minutes-5)});break;
 case "reroute":night=adjustEvening(night,{seed:night.options.seed+1});break;
 case "nospeed":night=adjustEvening(night,{exclude:NIGHT_CATALOG.filter(g=>g.family==="speed").map(g=>g.id)});break;
 case "nocreative":night=adjustEvening(night,{exclude:NIGHT_CATALOG.filter(g=>g.family==="creative").map(g=>g.id)});break;
 case "nomissions":return {...s,missionsEnabled:false};
 default: throw new Error("Modifier not implemented");
 }
 return {...s,night};
}
