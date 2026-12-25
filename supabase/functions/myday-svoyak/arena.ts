import {pool54,contextByTheme54,availableThemeNames54} from "./bank/editorial-54.ts";
import {pool53,contextByTheme53,availableThemeNames53} from "./bank/editorial-53.ts";
import {pool52,contextByTheme52,availableThemeNames52} from "./bank/editorial-52.ts";
import {pool51,contextByTheme51,availableThemeNames51} from "./bank/editorial-51.ts";
import {pool50,contextByTheme50,availableThemeNames50} from "./bank/editorial-50.ts";
import {pool49,contextByTheme49,availableThemeNames49} from "./bank/editorial-49.ts";
import {pool48,contextByTheme48,availableThemeNames48} from "./bank/editorial-48.ts";
import {pool47,contextByTheme47,availableThemeNames47} from "./bank/editorial-47.ts";
import {pool46,contextByTheme46,availableThemeNames46} from "./bank/editorial-46.ts";
import {pool45,contextByTheme45,availableThemeNames45} from "./bank/editorial-45.ts";
import {pool44,contextByTheme44,availableThemeNames44} from "./bank/editorial-44.ts";
import {pool43,contextByTheme43,availableThemeNames43} from "./bank/editorial-43.ts";
import {pool42,contextByTheme42,availableThemeNames42} from "./bank/editorial-42.ts";
import {pool41,contextByTheme41,availableThemeNames41} from "./bank/editorial-41.ts";
import {pool40,contextByTheme40,availableThemeNames40} from "./bank/editorial-40.ts";
import {pool39,contextByTheme39,availableThemeNames39} from "./bank/editorial-39.ts";
import {pool38,contextByTheme38,availableThemeNames38} from "./bank/editorial-38.ts";
import {pool37,contextByTheme37,availableThemeNames37} from "./bank/editorial-37.ts";
import {pool36,contextByTheme36,availableThemeNames36} from "./bank/editorial-36.ts";
import {pool35,contextByTheme35,availableThemeNames35} from "./bank/editorial-35.ts";
import {pool34,contextByTheme34,availableThemeNames34} from "./bank/editorial-34.ts";
import {pool33,contextByTheme33,availableThemeNames33} from "./bank/editorial-33.ts";
import {pool32,contextByTheme32,availableThemeNames32} from "./bank/editorial-32.ts";
import {pool31,contextByTheme31,availableThemeNames31} from "./bank/editorial-31.ts";
import {pool30,contextByTheme30,availableThemeNames30} from "./bank/editorial-30.ts";
import {pool29,contextByTheme29,availableThemeNames29} from "./bank/editorial-29.ts";
import {pool28,contextByTheme28,availableThemeNames28} from "./bank/editorial-28.ts";
import {pool27,contextByTheme27,availableThemeNames27} from "./bank/editorial-27.ts";
import {pool26,contextByTheme26,availableThemeNames26} from "./bank/editorial-26.ts";
import {pool25,contextByTheme25,availableThemeNames25} from "./bank/editorial-25.ts";
import {pool24,contextByTheme24,availableThemeNames24} from "./bank/editorial-24.ts";
import {holiday23,holidayTopics23,holidayFinal23} from "./bank/holiday-23.ts";
import { DECK } from "./deck.ts";
import { deckFor } from "./packs.ts";
import type { Deck,Question } from "./engine.ts";
import type { ArenaRules,Topic } from "./rules.ts";
import { editorial,type Tuple } from "./bank/editorial.ts";
import { factualA } from "./bank/factual-a.ts";
import { factualB } from "./bank/factual-b.ts";
import { factualC } from "./bank/factual-c.ts";
import { fusionQuestions } from "./bank/hybrids.ts";
import { lateA } from "./bank/late-a.ts";
import { editorialB as lateB } from "./bank/late-b.ts";
import { partyPhotos } from "./bank/real-party.ts";

import { filmCredits } from "./bank/film-credits.ts";
import { afterHours } from "./bank/after-hours.ts";
import { chaos } from "./bank/chaos.ts";
import { media } from "./bank/media.ts";
import { december } from "./bank/december.ts";
import { youth } from "./bank/youth.ts";
import { chart2026 } from "./bank/chart-2026.ts";
import { youthMedia } from "./bank/youth-media.ts";
import { renew } from "./bank/renew.ts";
import { hooks } from "./bank/renew-hooks.ts";
import { renewPhotos } from "./bank/renew-photo.ts";
import { easy } from "./bank/easy.ts";
import { djCards,hitTheme } from "./bank/party-dj.ts";
import { studioMemes,secondHitTheme,secondHits,moreHits } from "./bank/late-december.ts";
import { studioPhotos } from "./bank/studio-photos.ts";
import { studioShorts } from "./bank/studio-shorts.ts";
import { visualVolume } from "./bank/visual-volume.ts";
import { additionalPhotos } from "./bank/additional-photos.ts";
import {partyEditorial17,partyEditorial17Topics} from "./bank/party-editorial-17.ts";
import {partyEditorial18,partyEditorial18Topics} from "./bank/party-editorial-18.ts";
import {partyEditorial19,partyEditorial19Topics} from "./bank/party-editorial-19.ts";
import {partyEditorial20,partyEditorial20Topics} from "./bank/party-editorial-20.ts";
import {partyEditorial21,partyEditorial21Topics} from "./bank/party-editorial-21.ts";
import {editorialFinals22} from "./bank/party-finals-22.ts";
import {partyEditorial22,partyEditorial22Topics} from "./bank/party-editorial-22.ts";
import { partyEditorial16,partyEditorial16Topics } from "./bank/party-editorial-16.ts";
import { inlineTrends15 } from "./bank/inline-trends-15.ts";
import { lateTrends15 } from "./bank/late-trends-15.ts";
import { inlineClips14 } from "./bank/inline-clips-14.ts";
import { partyEditorial14,partyEditorial14Topics } from "./bank/party-editorial-14.ts";
import { inlineClips } from "./bank/inline-clips.ts";
import { partyLoop02,partyFinals } from "./bank/party-loop-02.ts";
import { partyEditorial13,partyEditorial13Topics,retiredPartyThemes } from "./bank/party-editorial-13.ts";
import { partyLoop } from "./bank/party-loop-01.ts";
import { partyExtra,partyExtraTopics } from "./bank/party-extra-themes.ts";
import { partyFresh,partyFreshTopics } from "./bank/party-fresh.ts";
import { dec23Chart } from "./bank/dec23-chart.ts";
import { chartExtras } from "./bank/current-chart-extra.ts";
import { shortPrompts } from "./bank/short.ts";

type Item={key:string;tier:number;q:Question};
const names={fish:"Шлакоблокунь",photos:"Улики на барахолке"};
const categoryBank=new Map<string,Item[]>();
const unique=new Set<string>();
const normalize=(p:string)=>p.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
function add(category:string,tier:number,input:Question){
 const key=input.djUrl?"dj:"+input.djUrl:normalize(input.prompt);
 if(!key||unique.has(key)||input.choices.length!==4||new Set(input.choices.map(normalize)).size!==4||!input.choices[input.correct]||!input.explanation||!Number.isInteger(tier)||tier<1||tier>5)return;
 unique.add(key);const list=categoryBank.get(category)??[];list.push({key,tier,q:input});categoryBank.set(category,list);
}
function tuple(name:string,row:Tuple){const [prompt,choices,correct,explanation,tier,reference]=row;
 const emoji=name===names.fish?prompt.match(/^((?:\p{Extended_Pictographic}\uFE0F?\s*){2,})\s*(.+)$/u):null;
 add(name,tier,{prompt:emoji?emoji[2]:prompt,choices:[...choices],correct,explanation,reference:reference??(name===names.fish?"https://slovomut.ru/pravila":undefined),...(emoji?{visual:emoji[1].trim()}:{} )});
}
// Source data is retained server-side; never send this module or its answer keys to the browser.
for(const book of [editorial,factualA,factualB,factualC] as Record<string,readonly Tuple[]>[]){
 for(const [name,rows] of Object.entries(book))for(const row of rows)tuple(name,row);
}
for(const rule of ["mix","stream","dark","classic"] as const){
 for(const group of deckFor({pack:rule,length:6,answer:30,buzz:20,final:40,penalty:true,bonus:true,review:"host"}).rounds){
  if(group.cells.some(q=>q.photo))continue;
  group.cells.forEach((q,i)=>add(group.name,i+1,q));
 }
}
const photoRound=DECK.rounds[1].cells;
photoRound.forEach((q,i)=>add(names.photos,i+1,q));
add(names.photos,5,{prompt:"Для фотоархива остался единственный исходник. В какой из предложенных форматов можно сохранить его без потерь и с прозрачностью, если режим вывода позволяет RGB с альфа-каналом?",choices:["JPEG","PNG","MP3","BMP без альфа-канала"],correct:1,explanation:"PNG поддерживает сжатие без потерь и альфа-канал. JPEG в этом списке потеряет и детали, и прозрачность.",reference:"https://www.w3.org/TR/png-3/"});
const legacyBank=new Map(Array.from(categoryBank,([name,list])=>[name,[...list]]));
const lateNames=new Set<string>();
for(const book of [lateA,lateB])for(const [name,rows] of Object.entries(book)){
 lateNames.add(name);for(const q of rows)tuple(name,q);
}
for(const [name,rows] of Object.entries(partyPhotos)){
 lateNames.add(name);for(const {tier,q} of rows)add(name,tier,q);
}
// Rooms created before the catalog update reconstruct the exact same boards.
const partyBank=new Map(categoryBank);
for(const [name,rows] of Object.entries({...filmCredits,...afterHours})){
 for(const row of rows)tuple(name,row);
}
export const libraryBankCount=Array.from(categoryBank).reduce((n,[k,v])=>n+(partyBank.has(k)?0:v.length),0);
const firstCatalog=new Map(categoryBank);
for(const [name,rows] of Object.entries(chaos))for(const row of rows)tuple(name,row);
export const chaosBankCount=unique.size-Array.from(firstCatalog.values()).reduce((n,rows)=>n+rows.length,0);
const secondCatalog=new Map(categoryBank);
export const secondCatalogCount=unique.size;
for(const [name,rows] of Object.entries(december))for(const row of rows)tuple(name,row);
for(const [name,rows] of Object.entries(media))for(const {tier,q} of rows)add(name,tier,q);
const remixCatalog=new Map(categoryBank);
for(const [name,rows] of Object.entries({...youth,...chart2026}))for(const row of rows)tuple(name,row);
for(const [name,rows] of Object.entries(youthMedia))for(const {tier,q} of rows)add(name,tier,q);
const youthKeep=new Set([
 names.fish,"Лента и стримеры","Мемы декабря","YouTube и стримы",
 "Мемы после полуночи","Мем буквально","Из ленты в декабре",
 "Заведения, куда нас не пустили","Ночная вывеска","Управляйка из ада","Покойники против офиса",
 "Что я только что увидел?","Реальные места, странные кадры","Здания, которые не стесняются","Такое реально было",
 ...Object.keys(youth),...Object.keys(chart2026),...Object.keys(youthMedia),
]);
const youthBank=new Map(Array.from(categoryBank).filter(([name])=>youthKeep.has(name)));
export const youthBankCount=Array.from(youthBank.values()).reduce((n,rows)=>n+rows.length,0);
for(const [name,rows] of Object.entries({...renew,...hooks}))for(const row of rows)tuple(name,row);
for(const [name,rows] of Object.entries(renewPhotos))for(const {tier,q} of rows)add(name,tier,q);
// Catalog 5 serves only purpose-written youth cards, the recent hit lineup,
// original audio/shorts and the illustrated fusion round; no fallback to trivia.
const renewNames=new Set([...Object.keys(renew),...Object.keys(hooks),...Object.keys(youth),...Object.keys(chart2026),...Object.keys(youthMedia),...Object.keys(renewPhotos),names.fish]);
const renewedBank=new Map(Array.from(categoryBank).filter(([name])=>renewNames.has(name)));
export const renewedBankCount=Array.from(renewedBank).reduce((n,[k,rows])=>n+(k===names.fish?fusionQuestions.length:rows.length),0);
for(const [name,rows] of Object.entries(easy))for(const row of rows)tuple(name,row);
for(const {tier,q} of djCards)add(hitTheme,tier,q);
const easyNames=new Set([...Object.keys(easy),hitTheme,"Что было в шорте?",...Object.keys(renewPhotos)]);
const easyBank=new Map(Array.from(categoryBank).filter(([name])=>easyNames.has(name)));
export const easyBankCount=Array.from(easyBank.values()).reduce((n,rows)=>n+rows.length,0);
for(const [name,rows] of Object.entries(studioMemes))for(const row of rows)tuple(name,row);
for(const {tier,q} of secondHits)add(secondHitTheme,tier,q);
for(const [name,rows] of Object.entries({...moreHits,...chartExtras}))for(const {tier,q} of rows)add(name,tier,q);
for(const [name,rows] of Object.entries({...studioPhotos,...studioShorts,...visualVolume,...additionalPhotos}))for(const {tier,q} of rows)add(name,tier,q);
const studioNames=new Set([...easyNames,secondHitTheme,...Object.keys(moreHits),...Object.keys(chartExtras),...Object.keys(studioMemes),...Object.keys(studioPhotos),...Object.keys(studioShorts),...Object.keys(visualVolume),...Object.keys(additionalPhotos)]);
const studioBank=new Map(Array.from(categoryBank).filter(([name])=>studioNames.has(name)));
for(const [name,rows] of Object.entries(dec23Chart))for(const {tier,q} of rows)add(name,tier,q);
const currentStudioBank=new Map([...studioBank,...Array.from(categoryBank).filter(([name])=>Object.hasOwn(dec23Chart,name))]);
for(const [name,rows] of Object.entries(partyFresh))for(const row of rows)tuple(name,row);
const freshStudioBank=new Map([...currentStudioBank,...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyFresh,name))]);
for(const [name,rows] of Object.entries(partyExtra))for(const row of rows)tuple(name,row);
const wideStudioBank=new Map([...freshStudioBank,...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyExtra,name))]);
for(const [name,rows] of Object.entries(partyLoop))for(const row of rows)tuple(name,row);
const loopStudioBank=new Map([...wideStudioBank,...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyLoop,name))]);
for(const [name,rows] of Object.entries(partyLoop02))for(const row of rows)tuple(name,row);
const finalStudioBank=new Map([...loopStudioBank,...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyLoop02,name))]);
const phoneRows=finalStudioBank.get("Когда сел телефон")!;
finalStudioBank.set("Когда сел телефон",phoneRows.map(row=>row.q.prompt.startsWith("Телефон вибрирует")?{...row,key:normalize("Телефон вибрирует, а экран постоянно чёрный. Что стоит проверить?"),q:{...row.q,prompt:"Телефон вибрирует, а экран постоянно чёрный. Что стоит проверить?",choices:["Дисплей и его подключение","Качество камеры","Скорость Bluetooth","Громкость уведомлений"],correct:0,explanation:"Причину без проверки не установить. Дисплей и соединение — возможные источники проблемы."}}:row));
for(const [name,rows] of Object.entries(partyEditorial13))for(const row of rows)tuple(name,row);
for(const [name,rows] of Object.entries(inlineClips))for(const {tier,q} of rows)add(name,tier,q);
// Catalog 13 alone retires obvious/subjective and external-player cards. Earlier
// maps remain intact so already-open rooms reconstruct their original board.
const editorialStudioBank = new Map([...Array.from(finalStudioBank).filter(([name,rows])=>!retiredPartyThemes.has(name)&&!rows.some(({q})=>q.djUrl)),...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyEditorial13,name)||Object.hasOwn(inlineClips,name))]);
for(const [name,rows] of Object.entries(partyEditorial14))for(const row of rows)tuple(name,row);
for(const [name,rows] of Object.entries(inlineClips14))for(const {tier,q} of rows)add(name,tier,q);
const richerStudioBank = new Map([...editorialStudioBank,...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyEditorial14,name)||Object.hasOwn(inlineClips14,name))]);
// New TUSNYA rooms retire every old sound/video/DJ group. Keep pinned
// historical maps (and MyDay's catalog 14) completely unchanged.
for(const bank of [inlineTrends15,lateTrends15])for(const [name,rows] of Object.entries(bank))for(const {tier,q} of rows)add(name,tier,q);
const currentTusnyaBank=new Map([...Array.from(richerStudioBank).filter(([name,rows])=>!rows.some(({q})=>q.media||q.djUrl)&&!/старые мемы|ретро|мемы 20[01]/i.test(name)),...Array.from(categoryBank).filter(([name])=>Object.hasOwn(inlineTrends15,name)||Object.hasOwn(lateTrends15,name))]);
export const tusnyaRetiredMediaThemes=Array.from(richerStudioBank).filter(([,rows])=>rows.some(({q})=>q.media||q.djUrl)).map(([name])=>name);
const currentTusnyaQuestions=Array.from(currentTusnyaBank.values()).flat().map(row=>row.q);
export const tusnyaStudioBankCount=currentTusnyaQuestions.length;
export const tusnyaStudioCounts={tracks:currentTusnyaQuestions.filter(q=>q.media?.kind==="audio").length,video:currentTusnyaQuestions.filter(q=>q.media?.kind==="video").length,photo:currentTusnyaQuestions.filter(q=>q.photo).length,text:currentTusnyaQuestions.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
// New editorial-only TUSNYA pool: context-specific cards, today's source
// bank, and the 2026 licensed clips/photos. Never mutate a pinned older map.
for(const [name,rows] of Object.entries(partyEditorial16))for(const {tier,q} of rows)add(name,tier,q);
const soundName16="На слух: что изменилось?";
const editorialTusnya16=new Map([...Array.from(currentTusnyaBank).filter(([name,rows])=>Object.hasOwn(inlineTrends15,name)||Object.hasOwn(lateTrends15,name)||rows.every(({q})=>q.photo)).map(([name,rows]):[string,Item[]]=>[name==="Фонк 2026: угадай эффект"?soundName16:name,rows]),...Array.from(categoryBank).filter(([name])=>Object.hasOwn(partyEditorial16,name))]);
const editorialTusnyaCards=Array.from(editorialTusnya16.values()).flat().map(x=>x.q);
export const tusnyaEditorial16Count=editorialTusnyaCards.length;
export const tusnyaEditorial16Counts={tracks:editorialTusnyaCards.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards.filter(q=>q.photo).length,text:editorialTusnyaCards.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya17=new Map<string,Item[]>(Object.entries(partyEditorial17).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards17=Array.from(editorialTusnya17.values()).flat().map(x=>x.q);
export const tusnyaEditorial17Count=editorialTusnyaCards17.length;
export const tusnyaEditorial17Counts={tracks:editorialTusnyaCards17.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards17.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards17.filter(q=>q.photo).length,text:editorialTusnyaCards17.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya18=new Map<string,Item[]>(Object.entries(partyEditorial18).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards18=Array.from(editorialTusnya18.values()).flat().map(x=>x.q);
export const tusnyaEditorial18Count=editorialTusnyaCards18.length;
export const tusnyaEditorial18Counts={tracks:editorialTusnyaCards18.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards18.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards18.filter(q=>q.photo).length,text:editorialTusnyaCards18.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya19=new Map<string,Item[]>(Object.entries(partyEditorial19).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards19=Array.from(editorialTusnya19.values()).flat().map(x=>x.q);
export const tusnyaEditorial19Count=editorialTusnyaCards19.length;
export const tusnyaEditorial19Counts={tracks:editorialTusnyaCards19.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards19.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards19.filter(q=>q.photo).length,text:editorialTusnyaCards19.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya20=new Map<string,Item[]>(Object.entries(partyEditorial20).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards20=Array.from(editorialTusnya20.values()).flat().map(x=>x.q);
export const tusnyaEditorial20Count=editorialTusnyaCards20.length;
export const tusnyaEditorial20Counts={tracks:editorialTusnyaCards20.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards20.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards20.filter(q=>q.photo).length,text:editorialTusnyaCards20.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya21=new Map<string,Item[]>(Object.entries(partyEditorial21).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards21=Array.from(editorialTusnya21.values()).flat().map(x=>x.q);
export const tusnyaEditorial21Count=editorialTusnyaCards21.length;
export const tusnyaEditorial21Counts={tracks:editorialTusnyaCards21.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards21.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards21.filter(q=>q.photo).length,text:editorialTusnyaCards21.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya22=new Map<string,Item[]>(Object.entries(partyEditorial22).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards22=Array.from(editorialTusnya22.values()).flat().map(x=>x.q);
export const tusnyaEditorial22Count=editorialTusnyaCards22.length;
export const tusnyaEditorial22Counts={tracks:editorialTusnyaCards22.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards22.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards22.filter(q=>q.photo).length,text:editorialTusnyaCards22.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const partyEditorial23={...partyEditorial22,...holiday23};
const partyEditorial23Topics={...partyEditorial22Topics,...holidayTopics23};
const editorialTusnya23=new Map<string,Item[]>(Object.entries(partyEditorial23).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards23=Array.from(editorialTusnya23.values()).flat().map(x=>x.q);
export const tusnyaEditorial23Count=editorialTusnyaCards23.length;
export const tusnyaEditorial23Counts={tracks:editorialTusnyaCards23.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards23.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards23.filter(q=>q.photo).length,text:editorialTusnyaCards23.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya24=new Map<string,Item[]>(Object.entries(pool24).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards24=Array.from(editorialTusnya24.values()).flat().map(x=>x.q);
export const tusnyaEditorial24Count=editorialTusnyaCards24.length;
export const tusnyaEditorial24Counts={tracks:editorialTusnyaCards24.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards24.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards24.filter(q=>q.photo).length,text:editorialTusnyaCards24.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya25=new Map<string,Item[]>(Object.entries(pool25).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards25=Array.from(editorialTusnya25.values()).flat().map(x=>x.q);
export const tusnyaEditorial25Count=editorialTusnyaCards25.length;
export const tusnyaEditorial25Counts={tracks:editorialTusnyaCards25.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards25.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards25.filter(q=>q.photo).length,text:editorialTusnyaCards25.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya26=new Map<string,Item[]>(Object.entries(pool26).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards26=Array.from(editorialTusnya26.values()).flat().map(x=>x.q);
export const tusnyaEditorial26Count=editorialTusnyaCards26.length;
export const tusnyaEditorial26Counts={tracks:editorialTusnyaCards26.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards26.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards26.filter(q=>q.photo).length,text:editorialTusnyaCards26.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya27=new Map<string,Item[]>(Object.entries(pool27).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards27=Array.from(editorialTusnya27.values()).flat().map(x=>x.q);
export const tusnyaEditorial27Count=editorialTusnyaCards27.length;
export const tusnyaEditorial27Counts={tracks:editorialTusnyaCards27.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards27.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards27.filter(q=>q.photo).length,text:editorialTusnyaCards27.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya28=new Map<string,Item[]>(Object.entries(pool28).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards28=Array.from(editorialTusnya28.values()).flat().map(x=>x.q);
export const tusnyaEditorial28Count=editorialTusnyaCards28.length;
export const tusnyaEditorial28Counts={tracks:editorialTusnyaCards28.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards28.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards28.filter(q=>q.photo).length,text:editorialTusnyaCards28.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya29=new Map<string,Item[]>(Object.entries(pool29).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards29=Array.from(editorialTusnya29.values()).flat().map(x=>x.q);
export const tusnyaEditorial29Count=editorialTusnyaCards29.length;
export const tusnyaEditorial29Counts={tracks:editorialTusnyaCards29.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards29.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards29.filter(q=>q.photo).length,text:editorialTusnyaCards29.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya30=new Map<string,Item[]>(Object.entries(pool30).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards30=Array.from(editorialTusnya30.values()).flat().map(x=>x.q);
export const tusnyaEditorial30Count=editorialTusnyaCards30.length;
export const tusnyaEditorial30Counts={tracks:editorialTusnyaCards30.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards30.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards30.filter(q=>q.photo).length,text:editorialTusnyaCards30.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya31=new Map<string,Item[]>(Object.entries(pool31).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards31=Array.from(editorialTusnya31.values()).flat().map(x=>x.q);
export const tusnyaEditorial31Count=editorialTusnyaCards31.length;
export const tusnyaEditorial31Counts={tracks:editorialTusnyaCards31.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards31.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards31.filter(q=>q.photo).length,text:editorialTusnyaCards31.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya32=new Map<string,Item[]>(Object.entries(pool32).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards32=Array.from(editorialTusnya32.values()).flat().map(x=>x.q);
export const tusnyaEditorial32Count=editorialTusnyaCards32.length;
export const tusnyaEditorial32Counts={tracks:editorialTusnyaCards32.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards32.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards32.filter(q=>q.photo).length,text:editorialTusnyaCards32.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya33=new Map<string,Item[]>(Object.entries(pool33).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards33=Array.from(editorialTusnya33.values()).flat().map(x=>x.q);
export const tusnyaEditorial33Count=editorialTusnyaCards33.length;
export const tusnyaEditorial33Counts={tracks:editorialTusnyaCards33.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards33.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards33.filter(q=>q.photo).length,text:editorialTusnyaCards33.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya34=new Map<string,Item[]>(Object.entries(pool34).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards34=Array.from(editorialTusnya34.values()).flat().map(x=>x.q);
export const tusnyaEditorial34Count=editorialTusnyaCards34.length;
export const tusnyaEditorial34Counts={tracks:editorialTusnyaCards34.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards34.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards34.filter(q=>q.photo).length,text:editorialTusnyaCards34.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya35=new Map<string,Item[]>(Object.entries(pool35).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards35=Array.from(editorialTusnya35.values()).flat().map(x=>x.q);
export const tusnyaEditorial35Count=editorialTusnyaCards35.length;
export const tusnyaEditorial35Counts={tracks:editorialTusnyaCards35.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards35.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards35.filter(q=>q.photo).length,text:editorialTusnyaCards35.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya36=new Map<string,Item[]>(Object.entries(pool36).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards36=Array.from(editorialTusnya36.values()).flat().map(x=>x.q);
export const tusnyaEditorial36Count=editorialTusnyaCards36.length;
export const tusnyaEditorial36Counts={tracks:editorialTusnyaCards36.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards36.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards36.filter(q=>q.photo).length,text:editorialTusnyaCards36.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya37=new Map<string,Item[]>(Object.entries(pool37).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards37=Array.from(editorialTusnya37.values()).flat().map(x=>x.q);
export const tusnyaEditorial37Count=editorialTusnyaCards37.length;
export const tusnyaEditorial37Counts={tracks:editorialTusnyaCards37.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards37.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards37.filter(q=>q.photo).length,text:editorialTusnyaCards37.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya38=new Map<string,Item[]>(Object.entries(pool38).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards38=Array.from(editorialTusnya38.values()).flat().map(x=>x.q);
export const tusnyaEditorial38Count=editorialTusnyaCards38.length;
export const tusnyaEditorial38Counts={tracks:editorialTusnyaCards38.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards38.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards38.filter(q=>q.photo).length,text:editorialTusnyaCards38.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya39=new Map<string,Item[]>(Object.entries(pool39).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards39=Array.from(editorialTusnya39.values()).flat().map(x=>x.q);
export const tusnyaEditorial39Count=editorialTusnyaCards39.length;
export const tusnyaEditorial39Counts={tracks:editorialTusnyaCards39.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards39.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards39.filter(q=>q.photo).length,text:editorialTusnyaCards39.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya40=new Map<string,Item[]>(Object.entries(pool40).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards40=Array.from(editorialTusnya40.values()).flat().map(x=>x.q);
export const tusnyaEditorial40Count=editorialTusnyaCards40.length;
export const tusnyaEditorial40Counts={tracks:editorialTusnyaCards40.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards40.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards40.filter(q=>q.photo).length,text:editorialTusnyaCards40.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya41=new Map<string,Item[]>(Object.entries(pool41).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards41=Array.from(editorialTusnya41.values()).flat().map(x=>x.q);
export const tusnyaEditorial41Count=editorialTusnyaCards41.length;
export const tusnyaEditorial41Counts={tracks:editorialTusnyaCards41.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards41.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards41.filter(q=>q.photo).length,text:editorialTusnyaCards41.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya42=new Map<string,Item[]>(Object.entries(pool42).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards42=Array.from(editorialTusnya42.values()).flat().map(x=>x.q);
export const tusnyaEditorial42Count=editorialTusnyaCards42.length;
export const tusnyaEditorial42Counts={tracks:editorialTusnyaCards42.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards42.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards42.filter(q=>q.photo).length,text:editorialTusnyaCards42.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya43=new Map<string,Item[]>(Object.entries(pool43).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards43=Array.from(editorialTusnya43.values()).flat().map(x=>x.q);
export const tusnyaEditorial43Count=editorialTusnyaCards43.length;
export const tusnyaEditorial43Counts={tracks:editorialTusnyaCards43.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards43.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards43.filter(q=>q.photo).length,text:editorialTusnyaCards43.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya44=new Map<string,Item[]>(Object.entries(pool44).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards44=Array.from(editorialTusnya44.values()).flat().map(x=>x.q);
export const tusnyaEditorial44Count=editorialTusnyaCards44.length;
export const tusnyaEditorial44Counts={tracks:editorialTusnyaCards44.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards44.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards44.filter(q=>q.photo).length,text:editorialTusnyaCards44.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya45=new Map<string,Item[]>(Object.entries(pool45).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards45=Array.from(editorialTusnya45.values()).flat().map(x=>x.q);
export const tusnyaEditorial45Count=editorialTusnyaCards45.length;
export const tusnyaEditorial45Counts={tracks:editorialTusnyaCards45.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards45.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards45.filter(q=>q.photo).length,text:editorialTusnyaCards45.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya46=new Map<string,Item[]>(Object.entries(pool46).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards46=Array.from(editorialTusnya46.values()).flat().map(x=>x.q);
export const tusnyaEditorial46Count=editorialTusnyaCards46.length;
export const tusnyaEditorial46Counts={tracks:editorialTusnyaCards46.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards46.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards46.filter(q=>q.photo).length,text:editorialTusnyaCards46.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya47=new Map<string,Item[]>(Object.entries(pool47).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards47=Array.from(editorialTusnya47.values()).flat().map(x=>x.q);
export const tusnyaEditorial47Count=editorialTusnyaCards47.length;
export const tusnyaEditorial47Counts={tracks:editorialTusnyaCards47.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards47.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards47.filter(q=>q.photo).length,text:editorialTusnyaCards47.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya48=new Map<string,Item[]>(Object.entries(pool48).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards48=Array.from(editorialTusnya48.values()).flat().map(x=>x.q);
export const tusnyaEditorial48Count=editorialTusnyaCards48.length;
export const tusnyaEditorial48Counts={tracks:editorialTusnyaCards48.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards48.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards48.filter(q=>q.photo).length,text:editorialTusnyaCards48.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya49=new Map<string,Item[]>(Object.entries(pool49).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards49=Array.from(editorialTusnya49.values()).flat().map(x=>x.q);
export const tusnyaEditorial49Count=editorialTusnyaCards49.length;
export const tusnyaEditorial49Counts={tracks:editorialTusnyaCards49.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards49.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards49.filter(q=>q.photo).length,text:editorialTusnyaCards49.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya50=new Map<string,Item[]>(Object.entries(pool50).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards50=Array.from(editorialTusnya50.values()).flat().map(x=>x.q);
export const tusnyaEditorial50Count=editorialTusnyaCards50.length;
export const tusnyaEditorial50Counts={tracks:editorialTusnyaCards50.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards50.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards50.filter(q=>q.photo).length,text:editorialTusnyaCards50.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya51=new Map<string,Item[]>(Object.entries(pool51).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards51=Array.from(editorialTusnya51.values()).flat().map(x=>x.q);
export const tusnyaEditorial51Count=editorialTusnyaCards51.length;
export const tusnyaEditorial51Counts={tracks:editorialTusnyaCards51.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards51.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards51.filter(q=>q.photo).length,text:editorialTusnyaCards51.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya52=new Map<string,Item[]>(Object.entries(pool52).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards52=Array.from(editorialTusnya52.values()).flat().map(x=>x.q);
export const tusnyaEditorial52Count=editorialTusnyaCards52.length;
export const tusnyaEditorial52Counts={tracks:editorialTusnyaCards52.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards52.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards52.filter(q=>q.photo).length,text:editorialTusnyaCards52.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya53=new Map<string,Item[]>(Object.entries(pool53).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards53=Array.from(editorialTusnya53.values()).flat().map(x=>x.q);
export const tusnyaEditorial53Count=editorialTusnyaCards53.length;
export const tusnyaEditorial53Counts={tracks:editorialTusnyaCards53.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards53.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards53.filter(q=>q.photo).length,text:editorialTusnyaCards53.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const editorialTusnya54=new Map<string,Item[]>(Object.entries(pool54).map(([name,rows])=>[name,rows.map(({tier,q})=>({key:normalize(q.prompt),tier,q}))]));
const editorialTusnyaCards54=Array.from(editorialTusnya54.values()).flat().map(x=>x.q);
export const tusnyaEditorial54Count=editorialTusnyaCards54.length;
export const tusnyaEditorial54Counts={tracks:editorialTusnyaCards54.filter(q=>q.media?.kind==="audio").length,video:editorialTusnyaCards54.filter(q=>q.media?.kind==="video").length,photo:editorialTusnyaCards54.filter(q=>q.photo).length,text:editorialTusnyaCards54.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
const inStudio=Array.from(richerStudioBank.values()).flat().map(row=>row.q);
export const studioFinalCount=partyFinals.length;
export const studioBankCount=inStudio.length;
export const studioCounts={tracks:inStudio.filter(q=>q.djUrl||q.media?.kind==="audio").length,video:inStudio.filter(q=>q.media?.kind==="video").length,photo:inStudio.filter(q=>q.photo).length,text:inStudio.filter(q=>!q.djUrl&&!q.media&&!q.photo).length};
export const arenaBankCount=unique.size;
const mediaTopics=(name:string):Topic[]=>{
 const items=media[name];
 if(!items)return [];
 if(items.some(({q})=>q.media?.kind==="audio"))return ["audio"];
 if(items.some(({q})=>q.media?.kind==="video"))return ["film","video"];
 return /кино|фильм/i.test(name)?["photo","film"]:["photo"];
};
const short=(q:Question):Question=>Object.hasOwn(shortPrompts,q.prompt)?{...q,prompt:shortPrompts[q.prompt]}:q;

export const arenaTopicCounts=Object.fromEntries(Array.from(categoryBank,([n,a])=>[n,a.length]));
export const partyBankCounts=Object.fromEntries(Array.from(lateNames,n=>[n,categoryBank.get(n)?.length??0]));

const finals:Question[]=[
 {prompt:"Монтажёр взял четыре разных клипа: 6, 6, 6 и 7 секунд. На каждом соседнем стыке они ровно на секунду перекрываются, тройных перекрытий нет. Сколько длится результат?",choices:["18 секунд","20 секунд","22 секунды","25 секунд"],correct:2,explanation:"Общая длина клипов 25 секунд, три перекрытия убирают 3. Остаётся 22."},
 {prompt:"На табло три закрытых номера: 2, 4 и 8. Редактор хочет получить 24, используя каждый ровно один раз, с обычными +, −, ×, ÷ и скобками, без склейки чисел. Какая запись даёт 24?",choices:["(8 + 4) × 2","8 × (4 − 2)","(8 + 2) × 4","8 ÷ 2 + 4"],correct:0,explanation:"12 × 2 = 24. Остальные дают 16, 40 и 8."},
 {prompt:"В студии пять кресел в ряд, крайние различаются. Коваль слева от Сатира, Сатир слева от Доры. Сколько способов рассадить именно этих трёх по пяти креслам с таким условием, оставив два пустыми?",choices:["6","8","10","20"],correct:2,explanation:"Нужно выбрать три занятых кресла из пяти. Порядок трёх уже фиксирован: 5 × 4 × 3 / 6 = 10."},
 {prompt:"Робот из барахолки начинает на клетке 0. Он делает ход на 5 вперёд, потом на 2 назад, и повторяет цикл. После какого по счёту хода он впервые окажется на клетке 11?",choices:["Четвёртого","Пятого","Шестого","Седьмого"],correct:1,explanation:"Позиции после ходов: 5, 3, 8, 6, 11. Впервые это пятый ход."},
];
const lateFinals:Question[]=[
 {prompt:"Курьер приехал к дому с двумя подъездами. Одна табличка говорит «Квартира 67 не слева», другая «Квартира 67 справа». Одна табличка точно врёт, вторая говорит правду. Слева или справа он найдёт квартиру?",choices:["Слева","Справа","Обе стороны подходят","Условия противоречат друг другу"],correct:3,explanation:"При двух подъездах это одно и то же утверждение. Они не могут различаться по истинности. Не зови на помощь чат дома."},
 {prompt:"Бармен заявляет: «Кто не взял салфетку, тому не принесли напиток». Что следует строго из его слов?",choices:["Каждому с салфеткой налили","Каждый с напитком взял салфетку","Кому не налили, тот не брал салфетку","В этом баре никто не пьёт"],correct:1,explanation:"Если напиток принесли, посетитель не мог быть без салфетки. Про тех, кто взял салфетку и всё ещё ждёт, обещаний не было."},
 {prompt:"В ремонте играют трое: хозяин, сосед и мастер. Один точно врёт, остальные говорят правду. Хозяин: «Не мастер разбил вазу». Сосед: «Это сделал хозяин». Мастер: «Это был сосед». Кто виноват, если вазу разбил ровно один из них?",choices:["Мастер","Только хозяин","Только сосед","Однозначно не определить"],correct:3,explanation:"Хозяин и сосед по отдельности подходят: каждый вариант делает истинным первое и ровно одно из двух остальных утверждений. Мастер не подходит. Вазу это не склеит."},
 {prompt:"У кафе четыре закрытых двери: А, Б, В, Г. Вход ровно один. А: «вход здесь». Б: «вход не в А». В: «вход в Б или Г». Г: «вход не в Г». Верны ровно три таблички, вход не в Б. Где он?",choices:["А","Б","В","Ни одна: условия противоречат"],correct:3,explanation:"А и Б дают ровно одну истину. Тогда В и Г должны быть правы одновременно, а это возможно только при входе в Б. Но Б исключён. Кафе закрылось ещё до открытия."},
];
const youthFinals:Question[]=[
 {prompt:"На таймкодах dogs over people три фита подряд: «Вода», «Хахахихи», «Город Плачет Вместе С Тобой». Кто на третьем?",choices:["STRANIZA","Toxi$","Рем Дигга","4n Way"],correct:2,explanation:"В официальном треклисте третий трек из этой цепочки записан с Рем Диггой.",reference:"https://www.youtube.com/watch?v=mgFm8CZUcEg"},
 {prompt:"Тиммейт просит войти в голосовой и выключить только входящий звук. Какой орган управления ищем?",choices:["Громкость вывода","Чувствительность микрофона","Громкость уведомлений","Настройку FPS"],correct:0,explanation:"Входящий для тебя звук идёт через устройство вывода; твой микрофон — отдельная настройка."},
 {prompt:"Друг смотрит стрим с задержкой, а ты играешь вживую. Почему его «слева!» пришло уже после момента?",choices:["Стрим отстаёт от игры","Стрим идёт вперёд","Поздний звук быстрее","Ему отключили чат"],correct:0,explanation:"Друг реагирует на картинку, которая доходит до него позже событий в игре."},
 {prompt:"Клип в ленте уже пошёл по кругу, а на экране всё тот же движ. Как называется такой монтаж?",choices:["Луп","Дубляж","Мультистрим","Переозвучка"],correct:0,explanation:"Луп — зацикленный отрывок; конец возвращает к началу."},
];
const newFinals:Question[]=[
 {prompt:"На коротком видео победу показали первой, а потом её причину. Какой приём использовал автор?",choices:["Начал с результата","Спрятал ответ в субтитры","Развернул звук","Вырезал исход"],correct:0,explanation:"Хук показывает итог, а монтаж дальше объясняет, как к нему пришли."},
 {prompt:"В клипе герой заходит в Discord и говорит «я уже в катке». Что про саму игру ещё неизвестно?",choices:["Какой там счёт","В какой мессенджер он зашёл","Какие слова он сказал","Есть ли звук у ролика"],correct:0,explanation:"Сам счёт нельзя вывести ни из звонка, ни из реплики."},
 {prompt:"Официальный клип подписан VILLIAN и madk1d, а на фестивальной версии есть OG Buda. Чьё имя из трёх добавилось именно в лайве?",choices:["OG Buda","VILLIAN","madk1d","Добавились все"],correct:0,explanation:"Официальное видео Random Fest указывает OG Buda вместе с двумя артистами сингла.",reference:"https://www.youtube.com/watch?v=MXWDiIACMUg"},
];
const easyFinals:Question[]=[
 {prompt:"Ладони вверх-вниз. Какой мем?",choices:["6–7","Даб","Манекен","Лабубу"],correct:0,explanation:"6–7. Никто не объяснил, а все уже повторяют."},
 {prompt:"«Я уже выхожу». Следом фото в пижаме. Что это?",choices:["Торжественный запуск отмазки","Телепортация","Прогноз погоды","Финиш марафона"],correct:0,explanation:"Пока из дома вышло только сообщение."},
 {prompt:"Друг смотрит мем без звука и ждёт озвучку. Что включить?",choices:["Звук","Будильник","Фонарик","Режим полёта"],correct:0,explanation:"Пальцы в боевой готовности, а одна кнопка всё решает."},
];
export const editorialFinals16:Record<ArenaRules["pack"],Question[]>={
 mix:[
 {prompt:"Кабан + банкомат: соединяем по общим «бан». Какой финансовый зверь вышел?",choices:["Кабанкомат","Кабанбанкомат","Банкокабан","Кабаномат"],correct:0,explanation:"КАБАН + БАНКОМАТ = КАБАНКОМАТ. Кредит выдают желудями."},
 {prompt:"Какой мем больше подходит к фото гигантской порции, которую положили мужу?",choices:["И Владу","Котость","Плаксик","Муся"],correct:0,explanation:"Владу достаётся огромная порция.",reference:"https://brandanalytics.ru/blog/top-memes-q3-2026"},
 {prompt:"Кто в русскоязычном ранкинге мемов за январь–12 декабря 2026 был номером один?",choices:["6–7","Черемша","Бурмалда","Бекрумс"],correct:0,explanation:"6–7 возглавил годовой рейтинг по сообщениям в соцмедиа.",reference:"https://www.mlg.ru/ratings/research/15270/"},
 ],
 stream:[
 {prompt:"Как называется вымышленная конторка с батраканами, отделом квадров и зарплатой кукишами?",choices:["Конторка","Закулисье","Династия","Сырный офис"],correct:0,explanation:"Это абсурдная офисная вселенная «Конторка».",reference:"https://brandanalytics.ru/blog/top-memes-q3-2026"},
 {prompt:"В названии официального клипа «ДИНАСТИЯ» два артиста. VILLIAN и кто?",choices:["madk1d","Toxi$","Даник","Koss"],correct:0,explanation:"VILLIAN и madk1d.",reference:"https://www.youtube.com/watch?v=J7NFL-eOxiQ"},
 ],
 dark:[
 {prompt:"Горячий финал: какие два человека образуют зелёную сказочную пару?",choices:["Шрек и Фиона","Халк и Белль","Гринч и Ариэль","Йода и Минни"],correct:0,explanation:"Шрек и Фиона. Болото — место встречи."},
 {prompt:"После первого свидания исчез без сообщения. Что в сленге знакомств обозначает это?",choices:["Гостинг","Матч","Шиппинг","Софт-лонч"],correct:0,explanation:"Гостинг — резкий обрыв общения."},
 ],
 classic:[
 {prompt:"Скидка 50%, потом цена поднялась на 50% от новой. Насколько итог ниже первоначального?",choices:["На 25%","На 50%","Не ниже","На 10%"],correct:0,explanation:"0,5 × 1,5 = 0,75 от начальной цены."},
 {prompt:"Пять человек пожали руку друг другу ровно по одному разу. Сколько рукопожатий?",choices:["10","20","5","15"],correct:0,explanation:"Каждая пара пожимает руку один раз: 5×4/2=10."},
 ],
};
export const editorialFinals17:Record<ArenaRules["pack"],Question[]>={
 mix:[
 {prompt:"Какой мем возглавил годовой рейтинг Медиалогии по русскоязычным сообщениям в 2026?",choices:["6–7","Черемша","Бурмалда","Бекрумс"],correct:0,explanation:"6–7 — первое место годового исследования.",reference:"https://www.mlg.ru/ratings/research/15270/"},
 {prompt:"Барс + суши: склей два названия по общему символу.",choices:["Барсуши","Барсосуши","Сушибарс","Барсус"],correct:0,explanation:"БАРС + СУШИ = БАРСУШИ."},
 {prompt:"Бобёр + ёрш: склей по совпадению букв.",choices:["Бобёрш","Бобёрёрш","Ёршобёр","Бобёрж"],correct:0,explanation:"БОБЁР + ЁРШ = БОБЁРШ."},
 {prompt:"В какой трек из декабрьского топа вошли MACAN и YASMI?",choices:["tipa","ЗНАК","Не виновен","Земляк"],correct:0,explanation:"tipa — MACAN и YASMI.",reference:"https://top200chart.ru/"}],
 stream:[
 {prompt:"Как называется мемная вселенная с гигантскими пустыми комнатами?",choices:["Бекрумс","Династия","Сырный офис","Омут"],correct:0,explanation:"Бекрумс — лиминальные пространства.",reference:"https://www.mlg.ru/ratings/research/15270/"},
 {prompt:"Как называется вымышленная конторка с батраканами, отделом квадров и зарплатой кукишами?",choices:["Конторка","Закулисье","Династия","Сырный офис"],correct:0,explanation:"Конторка — абсурдная офисная вселенная.",reference:"https://brandanalytics.ru/blog/top-memes-q3-2026"},
 {prompt:"Что в 2026 стало поводом для тренда «Узкий Чили»?",choices:["Вытянутая форма страны","Новый стадион","Вирусный рецепт","Мемный танец"],correct:0,explanation:"Форма Чили на карте вдохновила узкие пародийные предметы.",reference:"https://brandanalytics.ru/blog/top-memes-q3-2026"},
 {prompt:"Что в официальном TikTok-рейтинге 2026 стало мировой песней №1?",choices:["hate that i made you love me","Raindance","REDRED","Gut Genug"],correct:0,explanation:"Ариана Гранде — первое место глобального итога.",reference:"https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en"}],
 dark:[
 {prompt:"Что зовут фанатским романтическим дуэтом двух героев?",choices:["Шип","Фит","Мьют","Матч"],correct:0,explanation:"Шип — фанатское воображаемое сочетание персонажей."},
 {prompt:"У кого в трилогии Сэма Рэйми любовный интерес Мэри Джейн?",choices:["Питера Паркера","Тони Старка","Доктора Стрэнджа","Локи"],correct:0,explanation:"Питер Паркер."},
 {prompt:"Роза + заяц: склеиваем по общей части.",choices:["Розаяц","Розазаяц","Заяцроза","Розаец"],correct:0,explanation:"РОЗА + ЗАЯЦ = РОЗАЯЦ."},
 {prompt:"Какой киношный персонаж в начале «Титаника» играет в карты за билет?",choices:["Джек","Роуз","Каледон","Капитан"],correct:0,explanation:"Джек выигрывает билет в покер."}],
 classic:[
 {prompt:"На столе 8 карт. Каждый берёт 1 или 2. Забрал последнюю — выиграл. Какой стартовый ход гарантирует победу?",choices:["Взять две","Взять одну","Пропустить","Любой"],correct:0,explanation:"После двух остаётся 6; дополняй каждый ход соперника до трёх."},
 {prompt:"Скидка 50%, потом цена поднялась на 50% от новой. Насколько итог ниже первоначального?",choices:["На 25%","На 50%","Не ниже","На 10%"],correct:0,explanation:"0,5 × 1,5 = 0,75 от начальной цены."},
 {prompt:"Четыре человека пожали руку каждому другому ровно один раз. Сколько рукопожатий?",choices:["6","8","12","4"],correct:0,explanation:"Четыре человека образуют шесть пар."},
 {prompt:"На трёх ящиках неверные этикетки «А», «Б», «В». На ящике А наклейка Б. Где наклейка В?",choices:["На ящике Б","На ящике В","На ящике А","Не определить"],correct:0,explanation:"На ящике А уже наклейка Б; наклейка В должна быть на Б."}],
};
export function partyNarrationPrompts(){
 return Array.from(new Set([...easyBank.values(),...loopStudioBank.values(),...finalStudioBank.values(),...editorialStudioBank.values(),...richerStudioBank.values(),...currentTusnyaBank.values(),...editorialTusnya16.values(),...editorialTusnya17.values(),...editorialTusnya18.values(),...editorialTusnya19.values(),...editorialTusnya20.values(),...editorialTusnya21.values(),...editorialTusnya22.values(),...editorialTusnya23.values(),...editorialTusnya24.values(),...editorialTusnya25.values(),...editorialTusnya26.values(),...editorialTusnya27.values(),...editorialTusnya28.values(),...editorialTusnya29.values(),...editorialTusnya30.values(),...editorialTusnya31.values(),...editorialTusnya32.values(),...editorialTusnya33.values(),...editorialTusnya34.values(),...editorialTusnya35.values(),...editorialTusnya36.values(),...editorialTusnya37.values(),...editorialTusnya38.values(),...editorialTusnya39.values(),...editorialTusnya40.values(),...editorialTusnya41.values(),...editorialTusnya42.values(),...editorialTusnya43.values(),...editorialTusnya44.values(),...editorialTusnya45.values()].flatMap(rows=>rows.map(x=>x.q.prompt)).concat([...easyFinals,...partyFinals,...Object.values(editorialFinals16).flat(),...Object.values(editorialFinals17).flat(),...Object.values(editorialFinals22).flat(),...holidayFinal23].map(q=>q.prompt))));
}
function rng(seed:number){let n=seed>>>0;return ()=>{n=(n+0x9e3779b9)>>>0;let x=n;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296;};}
function mix<T>(a:readonly T[],random:()=>number){const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function shuffleAnswers(q:Question,random:()=>number):Question{
 const order=mix([0,1,2,3],random);return {...q,choices:order.map(i=>q.choices[i]),correct:order.indexOf(q.correct)};
}
const fusionArtwork:Item[]=fusionQuestions.map(({tier,q})=>({key:normalize(q.prompt),tier,q}));
const isDark=(n:string)=>/похорон|могил|некролог|чёрн|этаж|ада|покойни|^Мёртвые души|^Нечисть на удалёнке/i.test(n);
function topicsFor(name:string):Topic[]{
 if(name===soundName16)return ["audio","hits"];
 if(Object.hasOwn(partyEditorial16Topics,name))return [...partyEditorial16Topics[name]];
 if(Object.hasOwn(inlineTrends15,name))return name==="Фонк 2026: угадай эффект"?["audio","hits"]:["video","trend","tiktok"];
 if(Object.hasOwn(lateTrends15,name))return /Плейлист|Топ VK/.test(name)?["hits","culture","trend"]:["trend","tiktok","culture"];
 if(Object.hasOwn(inlineClips14,name))return inlineClips14[name].every(x=>x.q.media?.kind==="audio")?["audio","hits"]:["film","video"];
 if(Object.hasOwn(partyEditorial14Topics,name))return [...partyEditorial14Topics[name]];
 if(Object.hasOwn(inlineClips,name))return name==="Мемный саунд: на слух"?["audio","hits"]:["film","video"];
 if(Object.hasOwn(partyEditorial13Topics,name))return [...partyEditorial13Topics[name]];
 if(Object.hasOwn(partyLoop02,name))return name==="Улетело в рекомендации"?["culture","trend"]:name==="На трене не туда"?["sports","culture"]:["culture"];
 if(Object.hasOwn(partyLoop,name))return name==="Пропавший реквизит"?["culture","film"]:["culture"];
 if(Object.hasOwn(partyExtraTopics,name))return [...partyExtraTopics[name]];
 if(Object.hasOwn(partyFreshTopics,name))return [...partyFreshTopics[name]];
 if(name===secondHitTheme||Object.hasOwn(moreHits,name)||Object.hasOwn(chartExtras,name)||Object.hasOwn(dec23Chart,name))return ["audio","hits"];
 if(Object.hasOwn(studioShorts,name))return ["video","trend","tiktok"];
 if(Object.hasOwn(visualVolume,name)||Object.hasOwn(additionalPhotos,name))return ["photo","culture"];
 if(Object.hasOwn(studioPhotos,name))return ["photo","trend","tiktok"];
 if(Object.hasOwn(studioMemes,name))return ["trend","tiktok","culture"];
 if(name===hitTheme)return ["audio","hits"];
 if(Object.hasOwn(easy,name)){
  if(/мрачн|покойн|гроб/i.test(name))return ["dark","culture"];
  if(/игро|лобби|катк/i.test(name))return ["gaming","culture"];
  return ["trend","tiktok","culture"];
 }

 if(Object.hasOwn(renewPhotos,name))return ["photo"];
 if(Object.hasOwn(renew,name)||Object.hasOwn(hooks,name)){
  if(isDark(name))return ["dark","culture"];
  if(/fortnite|майнкрафт|minecraft|roblox|valorant|бравл|brawl|standoff|катк|геймер|гейм/i.test(name))return ["gaming","culture"];
  if(/трек|репер|рэп|релиз|альбом|музык/i.test(name))return ["hits","video","culture"];
  if(/сериал|кино|фильм|экран|эпизод/i.test(name))return ["film","culture"];
  return ["trend","tiktok","culture"];
 }

 if(Object.hasOwn(chart2026,name))return ["hits","video"];
 if(Object.hasOwn(youth,name))return /лобби|голосовом/i.test(name)?["gaming","culture"]:name==="Оставь на следующий эпизод"?["film","culture"]:["trend","culture"];
 if(Object.hasOwn(youthMedia,name))return youthMedia[name].some(({q})=>q.media?.kind==="audio")?["audio","hits"]:["tiktok","video","trend"];

 if(Object.hasOwn(december,name))return ["trend","tiktok","video"];
 if(Object.hasOwn(media,name))return mediaTopics(name);
 if(Object.hasOwn(chaos,name))return name==="Нечисть на удалёнке"?["dark"]:name==="Съёмки фильма за шаверму"?["culture","video"]:["culture"];
 if(Object.hasOwn(afterHours,name))return isDark(name)?["dark"]:["culture"];
 if(Object.hasOwn(filmCredits,name))return ["culture"];
 if(name===names.fish)return ["fusion","retro"];
 if(name===names.photos||Object.hasOwn(partyPhotos,name))return ["photo"];
 if(/ночная вывеска|заведения|доставк|жизнь|быт|сосед/i.test(name))return ["culture"];
 if(/тик.?ток|свежее|лента|мемы декабря|мемы после полуночи/i.test(name))return ["trend","tiktok"];
 if(/спорт|олимпи|футбол|хоккей|физкульт/i.test(name))return ["sports"];
 if(/стрим|студию|шоу|ютуб|терапи/i.test(name))return ["video"];
 if(isDark(name))return ["dark"];
 if(/ретро|рунета|мемн/i.test(name))return ["retro"];
 if(/геогр|столиц|карта|регио|валют|деньги|рек[аи]|города|росси|страны|миров/i.test(name))return ["map"];
 if(/логик|матема|абсурд|казик|технадзор|шлакоблок/i.test(name))return ["logic"];
 if(/хим|наук|физик|космо|астро|мер|единиц|таблиц|элемент|мисси/i.test(name))return ["science"];
 return ["culture"];
}
function eligible(rules:ArenaRules){
 const custom=rules.topics??[];
 if(rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54){
 const context=rules.pack==="dark"?"adult":rules.context24??(rules.pack==="stream"?"memes":rules.pack==="classic"?"smart":"party");
 const selected=rules.themes24??[];const names=new Set(rules.catalog===54?availableThemeNames54(context,selected):rules.catalog===53?availableThemeNames53(context,selected):rules.catalog===52?availableThemeNames52(context,selected):rules.catalog===51?availableThemeNames51(context,selected):rules.catalog===50?availableThemeNames50(context,selected):rules.catalog===49?availableThemeNames49(context,selected):rules.catalog===48?availableThemeNames48(context,selected):rules.catalog===47?availableThemeNames47(context,selected):rules.catalog===46?availableThemeNames46(context,selected):rules.catalog===45?availableThemeNames45(context,selected):rules.catalog===44?availableThemeNames44(context,selected):rules.catalog===43?availableThemeNames43(context,selected):rules.catalog===42?availableThemeNames42(context,selected):rules.catalog===41?availableThemeNames41(context,selected):rules.catalog===40?availableThemeNames40(context,selected):rules.catalog===39?availableThemeNames39(context,selected):rules.catalog===38?availableThemeNames38(context,selected):rules.catalog===37?availableThemeNames37(context,selected):rules.catalog===36?availableThemeNames36(context,selected):rules.catalog===35?availableThemeNames35(context,selected):rules.catalog===34?availableThemeNames34(context,selected):rules.catalog===33?availableThemeNames33(context,selected):rules.catalog===32?availableThemeNames32(context,selected):rules.catalog===31?availableThemeNames31(context,selected):rules.catalog===30?availableThemeNames30(context,selected):rules.catalog===29?availableThemeNames29(context,selected):rules.catalog===28?availableThemeNames28(context,selected):rules.catalog===27?availableThemeNames27(context,selected):rules.catalog===26?availableThemeNames26(context,selected):rules.catalog===25?availableThemeNames25(context):availableThemeNames24(context));
 return Array.from(rules.catalog===54?editorialTusnya54:rules.catalog===53?editorialTusnya53:rules.catalog===52?editorialTusnya52:rules.catalog===51?editorialTusnya51:rules.catalog===50?editorialTusnya50:rules.catalog===49?editorialTusnya49:rules.catalog===48?editorialTusnya48:rules.catalog===47?editorialTusnya47:rules.catalog===46?editorialTusnya46:rules.catalog===45?editorialTusnya45:rules.catalog===44?editorialTusnya44:rules.catalog===43?editorialTusnya43:rules.catalog===42?editorialTusnya42:rules.catalog===41?editorialTusnya41:rules.catalog===40?editorialTusnya40:rules.catalog===39?editorialTusnya39:rules.catalog===38?editorialTusnya38:rules.catalog===37?editorialTusnya37:rules.catalog===36?editorialTusnya36:rules.catalog===35?editorialTusnya35:rules.catalog===34?editorialTusnya34:rules.catalog===33?editorialTusnya33:rules.catalog===32?editorialTusnya32:rules.catalog===31?editorialTusnya31:rules.catalog===30?editorialTusnya30:rules.catalog===29?editorialTusnya29:rules.catalog===28?editorialTusnya28:rules.catalog===27?editorialTusnya27:rules.catalog===26?editorialTusnya26:rules.catalog===25?editorialTusnya25:editorialTusnya24).filter(([name])=>names.has(name)&&(!selected.length||selected.includes(name)));
 }
 if(rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23){
  return Array.from(rules.catalog===23?editorialTusnya23:rules.catalog===22?editorialTusnya22:rules.catalog===21?editorialTusnya21:rules.catalog===20?editorialTusnya20:rules.catalog===19?editorialTusnya19:rules.catalog===18?editorialTusnya18:editorialTusnya17).filter(([name,rows])=>{
   const topics=(rules.catalog===23?partyEditorial23Topics:rules.catalog===22?partyEditorial22Topics:rules.catalog===21?partyEditorial21Topics:rules.catalog===20?partyEditorial20Topics:rules.catalog===19?partyEditorial19Topics:rules.catalog===18?partyEditorial18Topics:partyEditorial17Topics)[name]??[];
   const hot=topics.includes("dark"),smart=topics.includes("logic")&&!hot;
   const stream=!hot&&!smart&&topics.some(t=>t==="trend"||t==="tiktok"||t==="video"||t==="hits"||t==="audio");
   const ok=rules.pack==="dark"?hot:rules.pack==="classic"?smart:rules.pack==="stream"?stream:!hot&&!smart;
   return ok&&rows.length>=5&&(!custom.length||topics.some(t=>custom.includes(t)))&&(rules.catalog!==23||custom.includes("holiday")||!topics.includes("holiday"));
  });
 }
 if(rules.catalog===16){
  return Array.from(editorialTusnya16).filter(([name,rows])=>{
   const topics=topicsFor(name);
   const hot=Object.hasOwn(partyEditorial16,name)&&topics.includes("dark");
   const smart=Object.hasOwn(partyEditorial16,name)&&topics.includes("logic")&&!hot;
   const stream=!hot&&!smart&&topics.some(t=>t==="trend"||t==="tiktok"||t==="video"||t==="hits"||t==="audio");
   const ok=rules.pack==="dark"?hot:rules.pack==="classic"?smart:rules.pack==="stream"?stream:!hot&&!smart;
   return ok&&rows.length>=5&&(!custom.length||topics.some(t=>custom.includes(t)));
  });
 }
 return Array.from((rules.catalog===15||rules.catalog===16)?currentTusnyaBank:rules.catalog===14?richerStudioBank:rules.catalog===13?editorialStudioBank:rules.catalog===12?finalStudioBank:rules.catalog===11?loopStudioBank:rules.catalog===10?wideStudioBank:rules.catalog===9?freshStudioBank:rules.catalog===8?currentStudioBank:rules.catalog===7?studioBank:rules.catalog===6?easyBank:rules.catalog===5?renewedBank:rules.catalog===4?youthBank:rules.catalog===3?remixCatalog:rules.catalog===2?secondCatalog:rules.catalog===1?firstCatalog:rules.variety?partyBank:legacyBank,([n,rows]):[string,Item[]]=>[n,n===names.fish&&rules.artwork?fusionArtwork:rows]).filter(([n,rows])=>rows.length>=5&&(custom.length?topicsFor(n).some(t=>custom.includes(t)):(rules.pack!=="stream"&&rules.pack!=="classic")||!isDark(n)));
}
export function editorial23Available(rules:ArenaRules){return eligible({...rules,catalog:23}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial22Available(rules:ArenaRules){return eligible({...rules,catalog:22}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial21Available(rules:ArenaRules){return eligible({...rules,catalog:21}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial20Available(rules:ArenaRules){return eligible({...rules,catalog:20}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial19Available(rules:ArenaRules){return eligible({...rules,catalog:19}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial18Available(rules:ArenaRules){return eligible({...rules,catalog:18}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial17Available(rules:ArenaRules){return eligible({...rules,catalog:17}).map(([name,rows])=>({name,count:rows.length}));}
export function editorial16Available(rules:ArenaRules){return eligible({...rules,catalog:16}).map(([name,rows])=>({name,count:rows.length}));}
// Catalog26 never substitutes a nearby difficulty tier to fill a depleted theme.
const themeCapacity=(rules:ArenaRules,rows:readonly Item[])=>(rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?Math.min(3,...[1,2,3,4,5].map(t=>rows.filter(r=>r.tier===t).length)):Math.min(3,Math.floor(rows.length/5));
export function arenaSetupError(rules:ArenaRules):string|undefined{
 const available=eligible(rules);
 if((rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)&&(rules.themes24??[]).some(n=>!available.some(([name])=>name===n)))return "Выбранная тема не соответствует настроению.";
 const capacity=available.reduce((total,[,rows])=>total+themeCapacity(rules,rows),0);
 if(available.length<rules.size||capacity<rules.size*3)return "Для трёх раундов с этим набором пока мало разных вопросов. Выбери больше направлений или уменьши число тем в раунде.";
}
const cache=new Map<string,Deck[]>();
export function arenaDeck(seed:number,round:number,rules:ArenaRules):Deck{
 const custom=rules.topics??[];
 const key=[seed,rules.pack,rules.size,custom.join(","),rules.artwork?2:1,rules.variety?2:1,rules.catalog??0,...((rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?[rules.context24??"",...(rules.themes24??[])]:[])].join(":");
 let saved=cache.get(key);
 if(!saved){
  const random=rng(seed);
  let items=eligible(rules);
  if((rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23||rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)&&(rules.pack==="mix"||rules.pack==="stream")){
   const audio=items.filter(([,rows])=>rows.every(({q})=>q.media?.kind==="audio"));
   const video=items.filter(([,rows])=>rows.every(({q})=>q.media?.kind==="video"));
   const keptAudio=audio.length?audio[Math.floor(random()*audio.length)][0]:undefined;
   const candidate=items.filter(([n])=>!audio.some(([a])=>a===n)||n===keptAudio);
   if(candidate.length>=rules.size*3)items=candidate;
   const withoutVideo=items.filter(([n])=>!video.some(([v])=>v===n));
   if((seed&3)===0&&withoutVideo.length>=rules.size*3)items=withoutVideo;
  }
  const all=mix(items.map(([name])=>name),random);
  const lookup=new Map(items);
  const available=new Map(items.map(([name,qs])=>[name,themeCapacity(rules,qs)]));
  const catalogTopics=(n:string)=>(rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?((rules.catalog===54?contextByTheme54:rules.catalog===53?contextByTheme53:rules.catalog===52?contextByTheme52:rules.catalog===51?contextByTheme51:rules.catalog===50?contextByTheme50:rules.catalog===49?contextByTheme49:rules.catalog===48?contextByTheme48:rules.catalog===47?contextByTheme47:rules.catalog===46?contextByTheme46:rules.catalog===45?contextByTheme45:rules.catalog===44?contextByTheme44:rules.catalog===43?contextByTheme43:rules.catalog===42?contextByTheme42:rules.catalog===41?contextByTheme41:rules.catalog===40?contextByTheme40:rules.catalog===39?contextByTheme39:rules.catalog===38?contextByTheme38:rules.catalog===37?contextByTheme37:rules.catalog===36?contextByTheme36:rules.catalog===35?contextByTheme35:rules.catalog===34?contextByTheme34:rules.catalog===33?contextByTheme33:rules.catalog===32?contextByTheme32:rules.catalog===31?contextByTheme31:rules.catalog===30?contextByTheme30:rules.catalog===29?contextByTheme29:rules.catalog===28?contextByTheme28:rules.catalog===27?contextByTheme27:rules.catalog===26?contextByTheme26:rules.catalog===25?contextByTheme25:contextByTheme24)[n]==="adult"?["dark"]:(rules.catalog===54?contextByTheme54:rules.catalog===53?contextByTheme53:rules.catalog===52?contextByTheme52:rules.catalog===51?contextByTheme51:rules.catalog===50?contextByTheme50:rules.catalog===49?contextByTheme49:rules.catalog===48?contextByTheme48:rules.catalog===47?contextByTheme47:rules.catalog===46?contextByTheme46:rules.catalog===45?contextByTheme45:rules.catalog===44?contextByTheme44:rules.catalog===43?contextByTheme43:rules.catalog===42?contextByTheme42:rules.catalog===41?contextByTheme41:rules.catalog===40?contextByTheme40:rules.catalog===39?contextByTheme39:rules.catalog===38?contextByTheme38:rules.catalog===37?contextByTheme37:rules.catalog===36?contextByTheme36:rules.catalog===35?contextByTheme35:rules.catalog===34?contextByTheme34:rules.catalog===33?contextByTheme33:rules.catalog===32?contextByTheme32:rules.catalog===31?contextByTheme31:rules.catalog===30?contextByTheme30:rules.catalog===29?contextByTheme29:rules.catalog===28?contextByTheme28:rules.catalog===27?contextByTheme27:rules.catalog===26?contextByTheme26:rules.catalog===25?contextByTheme25:contextByTheme24)[n]==="memes"?["trend"]:(rules.catalog===54?contextByTheme54:rules.catalog===53?contextByTheme53:rules.catalog===52?contextByTheme52:rules.catalog===51?contextByTheme51:rules.catalog===50?contextByTheme50:rules.catalog===49?contextByTheme49:rules.catalog===48?contextByTheme48:rules.catalog===47?contextByTheme47:rules.catalog===46?contextByTheme46:rules.catalog===45?contextByTheme45:rules.catalog===44?contextByTheme44:rules.catalog===43?contextByTheme43:rules.catalog===42?contextByTheme42:rules.catalog===41?contextByTheme41:rules.catalog===40?contextByTheme40:rules.catalog===39?contextByTheme39:rules.catalog===38?contextByTheme38:rules.catalog===37?contextByTheme37:rules.catalog===36?contextByTheme36:rules.catalog===35?contextByTheme35:rules.catalog===34?contextByTheme34:rules.catalog===33?contextByTheme33:rules.catalog===32?contextByTheme32:rules.catalog===31?contextByTheme31:rules.catalog===30?contextByTheme30:rules.catalog===29?contextByTheme29:rules.catalog===28?contextByTheme28:rules.catalog===27?contextByTheme27:rules.catalog===26?contextByTheme26:rules.catalog===25?contextByTheme25:contextByTheme24)[n]==="smart"?["logic"]:[]):rules.catalog===23?(partyEditorial23Topics[n]??[]):rules.catalog===22?(partyEditorial22Topics[n]??[]):rules.catalog===21?(partyEditorial21Topics[n]??[]):rules.catalog===20?(partyEditorial20Topics[n]??[]):rules.catalog===19?(partyEditorial19Topics[n]??[]):rules.catalog===18?(partyEditorial18Topics[n]??[]):rules.catalog===17?(partyEditorial17Topics[n]??[]):topicsFor(n);
  const isMedia=(n:string)=>catalogTopics(n).some(t=>t==="video"||t==="trend");
  const isClassic=(n:string)=>catalogTopics(n).includes("retro");
  const newPhoto=rules.variety?all.find(n=>Object.hasOwn(partyPhotos,n)):undefined;
  const photoAnchor=newPhoto??names.photos;
  const priorAnchors=[names.fish,photoAnchor,all.filter(n=>n!==names.fish&&n!==photoAnchor).find(rules.pack==="dark"?isDark:rules.pack==="classic"?isClassic:isMedia)];
  const visual=all.filter(n=>!!lookup.get(n)?.some(({q})=>q.photo));
  const audiovisual=all.filter(n=>(rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54||rules.catalog===34||rules.catalog===33||rules.catalog===32||rules.catalog===31||rules.catalog===30||rules.catalog===29||rules.catalog===28||rules.catalog===27||rules.catalog===26||rules.catalog===25||rules.catalog===23||rules.catalog===22||rules.catalog===21||rules.catalog===20||rules.catalog===19||rules.catalog===18||rules.catalog===17||Object.hasOwn(media,n)||Object.hasOwn(youthMedia,n)||Object.hasOwn(studioShorts,n)||Object.hasOwn(inlineClips,n)||Object.hasOwn(inlineClips14,n)||Object.hasOwn(inlineTrends15,n)||(rules.catalog===16&&n===soundName16))&&lookup.get(n)?.some(({q})=>q.media));
  // One visual category per round when enough are eligible; rotate the type and
  // position, prioritizing an audio/clip category on the opening board.
  const openingMedia=(rules.catalog===15||rules.catalog===16||rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23||rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?(audiovisual.find(n=>lookup.get(n)?.every(({q})=>q.media?.kind==="audio"))??audiovisual[0]??visual[0]):audiovisual[0]??visual[0];
  const rich=(rules.catalog??0)>=14;
  const audioAnchors=(rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23||rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?all.filter(n=>lookup.get(n)?.every(({q})=>q.media?.kind==="audio")).slice(0,1):rich?all.filter(n=>lookup.get(n)?.every(({q})=>q.media?.kind==="audio")).slice(0,3):[];
  const videoAnchors=(rules.catalog===15||rules.catalog===16||rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23||rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?[undefined,all.find(n=>lookup.get(n)?.every(({q})=>q.media?.kind==="video"))]:rich?[...all.filter(n=>(Object.hasOwn(inlineClips,n)||Object.hasOwn(inlineClips14,n))&&lookup.get(n)?.every(({q})=>q.media?.kind==="video")),...all.filter(n=>!Object.hasOwn(inlineClips,n)&&!Object.hasOwn(inlineClips14,n)&&lookup.get(n)?.every(({q})=>q.media?.kind==="video"))].slice(0,3):[];

  const pictures=visual.filter(n=>n!==openingMedia);
  const rotating=(rules.catalog??0)>=3;
 const firstPicture=rotating&&audiovisual.length?pictures[0]:undefined;
 const hitLead=(rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23||rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?all.find(n=>n==="Плейлист на тусовке"||n==="Кто на фите сегодня"):(rules.catalog===15||rules.catalog===16)?all.find(n=>Object.hasOwn(lateTrends15,n)&&/Плейлист|Топ VK/.test(n)):(rules.catalog??0)>=13?all.find(n=>n==="Мемный саунд: на слух"):(rules.catalog??0)>=7?all.find(n=>n===hitTheme||n===secondHitTheme||Object.hasOwn(moreHits,n)||Object.hasOwn(chartExtras,n)||Object.hasOwn(dec23Chart,n)):rules.catalog===6?(all.includes(hitTheme)?hitTheme:undefined):(rules.catalog??0)>=4?all.find(n=>Object.hasOwn(chart2026,n)):undefined;
 const nextPictures=firstPicture?pictures.slice(1):pictures;
 const anchors=(rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21||rules.catalog===22||rules.catalog===23||rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?[openingMedia,nextPictures[0],nextPictures[1]]:(rules.catalog===15||rules.catalog===16)?[openingMedia,nextPictures[0],nextPictures[1]]:rotating?[openingMedia,nextPictures[0]??audiovisual[1],nextPictures[1]??audiovisual.find(n=>n!==openingMedia)]:priorAnchors;
  const primary=rules.pack==="dark"?all.filter(isDark):rules.pack==="stream"?all.filter(isMedia):rules.pack==="classic"?all.filter(isClassic):[];
  const eligibleAnchors=anchors.map(n=>n&&available.has(n)?n:undefined);
  const used=new Set<string>();
  const touched=new Set<string>();
  const seasonFinals=(rules.catalog===24||rules.catalog===25||rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?(rules.context24==="holiday"?holidayFinal23:editorialFinals22[rules.pack]):rules.catalog===23&&custom.includes("holiday")&&rules.pack==="mix"?holidayFinal23:rules.catalog===23?editorialFinals22[rules.pack]:rules.catalog===22?editorialFinals22[rules.pack]:(rules.catalog===17||rules.catalog===18||rules.catalog===19||rules.catalog===20||rules.catalog===21)?editorialFinals17[rules.pack]:rules.catalog===16?editorialFinals16[rules.pack]:(rules.catalog??0)>=12?partyFinals:(rules.catalog??0)>=6?easyFinals:rules.catalog===5?newFinals:rules.catalog===4?youthFinals:rules.variety?[...finals,...lateFinals]:finals;
  const finalQ=seasonFinals[Math.floor(random()*seasonFinals.length)];
  const final=shuffleAnswers(rotating?short(finalQ):finalQ,random);
  // Keep film credits behind the regular mix, with a late-round spotlight.
  // An editorial theme can still get a spotlight without pushing photo/meme anchors out.
  const broad=rules.catalog!==undefined&&custom.length===0&&rules.pack==="mix";
  const plan:string[][]=[[],[],[]];
  const feasible=()=>{
   for(let mask=1;mask<8;mask++){
    let slots=0,capacity=0;
    for(let r=0;r<3;r++)if(mask&(1<<r))slots+=rules.size-plan[r].length;
    for(const n of all){
     let edges=0;
     for(let r=0;r<3;r++)if((mask&(1<<r))&&plan[r].length<rules.size&&!plan[r].includes(n))edges++;
     capacity+=Math.min(available.get(n)??0,edges);
    }
    if(capacity<slots)return false;
   }
   return true;
  };
  for(let ri=0;ri<3;ri++)while(plan[ri].length<rules.size){
   const later=new Set([...eligibleAnchors.slice(ri+1),...audioAnchors.slice(ri+1),...videoAnchors.slice(ri+1)]);
   const candidates=all.filter(n=>!plan[ri].includes(n)&&(available.get(n)??0)>0);
   candidates.sort((a,b)=>{
    const pickedNew=plan[ri].filter(n=>lateNames.has(n)).length;
    const quota=rules.size<5?2:2+((seed>>>(ri*2))&1);
    const freshWeight=rules.variety?(pickedNew<quota?12:-6):0;
    const chooseNew=rules.catalog===1&&!plan[ri].some(n=>Object.hasOwn(afterHours,n));
    const filmUsed=plan.flat().some(n=>Object.hasOwn(filmCredits,n));
    const libraryWeight=(n:string)=>Object.hasOwn(afterHours,n)?(chooseNew?32:-10):Object.hasOwn(filmCredits,n)?(broad?(ri===2&&!filmUsed?27:-30):0):0;
    const hasChaos=plan[ri].some(n=>Object.hasOwn(chaos,n));
    const chaosWeight=(n:string)=>rules.catalog===2&&Object.hasOwn(chaos,n)?(hasChaos?-22:40):0;
    if(rotating){
     const score=(n:string)=>(n===eligibleAnchors[ri]?1000:0)+(ri===0&&n===firstPicture?700:0)+(ri===0&&n===hitLead?630:0)+(n===audioAnchors[ri]?6500:0)+(n===videoAnchors[ri]?6000:0)-(later.has(n)?(rich?3000:25):0)+(touched.has(n)?-18:18)+(primary.includes(n)?5:0);
     return score(b)-score(a);
    }
    const score=(n:string)=>chaosWeight(n)+libraryWeight(n)+(n===eligibleAnchors[ri]?1000:0)+(later.has(n)?(rules.variety?-30:-20):0)+(touched.has(n)?0:20)
      +(primary.includes(n)?(rules.variety?5:1):0)+(available.get(n)??0)
      +(lateNames.has(n)&&!touched.has(n)?freshWeight:0);
    return score(b)-score(a);
   });
   let placed=false;
   for(const name of candidates){
    plan[ri].push(name);available.set(name,available.get(name)!-1);
    if(feasible()){touched.add(name);placed=true;break;}
    plan[ri].pop();available.set(name,available.get(name)!+1);
   }
   if(!placed)throw Error("insufficient arena categories");
  }
  saved=plan.map(categories=>{
   return {rounds:categories.map(name=>{
    const candidates=mix(lookup.get(name)??[],random);
    const chosen=Array.from({length:5},(_,i)=>{
     const tier=i+1;
     const item=(rules.catalog===26||rules.catalog===27||rules.catalog===28||rules.catalog===29||rules.catalog===30||rules.catalog===31||rules.catalog===32||rules.catalog===33||rules.catalog===34||rules.catalog===35||rules.catalog===36||rules.catalog===37||rules.catalog===38||rules.catalog===39||rules.catalog===40||rules.catalog===41||rules.catalog===42||rules.catalog===43||rules.catalog===44||rules.catalog===45||rules.catalog===46||rules.catalog===47||rules.catalog===48||rules.catalog===49||rules.catalog===50||rules.catalog===51||rules.catalog===52||rules.catalog===53||rules.catalog===54)?candidates.find(x=>x.tier===tier&&!used.has(x.key)):rules.catalog!==undefined
      ? candidates.reduce<Item|undefined>((best,x)=>used.has(x.key)||(best&&Math.abs(best.tier-tier)<=Math.abs(x.tier-tier))?best:x,undefined)
      : candidates.filter(x=>!used.has(x.key)).sort((a,b)=>Math.abs(a.tier-tier)-Math.abs(b.tier-tier))[0];
     if(!item)throw Error("incomplete arena category");
     used.add(item.key);return item;
    }).sort((a,b)=>a.tier-b.tier);
    return {name,cells:chosen.map(i=>shuffleAnswers(rotating?short(i.q):i.q,random))};
   }),final,finalTheme:"Последняя кнопка"};
  });
  if(cache.size>=64)cache.delete(cache.keys().next().value!);
  cache.set(key,saved);
 }
 return saved[round]??saved[0];
}

type Draw={seed:number;rules:ArenaRules};
function signature(draw:Draw){
 const boards=[0,1,2].map(n=>arenaDeck(draw.seed,n,draw.rules));
 const questionIds=(qs:Question[])=>new Set(qs.map(q=>q.djUrl??q.media?.file??q.photo??normalize(short(q).prompt)));
 const start=boards[0].rounds;
 return {
  leadThemes:new Set(start.map(r=>r.name)),
  themes:new Set(boards.flatMap(b=>b.rounds.map(r=>r.name))),
  lead:questionIds(start.flatMap(r=>r.cells)),
  all:questionIds(boards.flatMap(b=>b.rounds.flatMap(r=>r.cells))),
  final:normalize(short(boards[0].final).prompt),
 };
}
const shared=(a:Set<string>,b:Set<string>)=>Array.from(a).filter(x=>b.has(x)).length;
export function chooseRemixSeed(candidates:readonly number[],rules:ArenaRules,recent:readonly Draw[]){
 if(!candidates.length)throw Error("no candidates for remix");
 if(!recent.length)return candidates[0];
 const previous=recent.slice(0,2).map(signature);
 let best=candidates[0],lowest=Infinity,bestRepeats=Infinity;
 for(const seed of candidates.slice(0,18)){
  const signatureNow=signature({seed,rules});
  const penalty=previous.reduce((sum,last,i)=>sum+(i===0?2:1)*(
    shared(signatureNow.leadThemes,last.leadThemes)*80
    +shared(signatureNow.lead,last.lead)*30
    +shared(signatureNow.lead,last.all)*7
    +shared(signatureNow.themes,last.themes)*3
    +shared(signatureNow.all,last.all)
    +(signatureNow.final===last.final?7:0)
  ),0);
  const repeats=(rules.catalog??0)>=12?previous.filter(last=>signatureNow.final===last.final).length:0;
  if(repeats<bestRepeats||(repeats===bestRepeats&&penalty<lowest)){bestRepeats=repeats;lowest=penalty;best=seed;}
  if(bestRepeats===0&&lowest===0)break;
 }
 return best;
}
