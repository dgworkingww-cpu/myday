import {createLie,moveLie,advanceLie,lieView,LieError} from "./lie-engine.ts";
import {createPhone,movePhone,advancePhone,phoneView,PhoneError} from "./phone-engine.ts";
import {createCaption,createVisualCaption,readCaption,moveCaption,advanceCaption,captionView,CaptionError} from "./caption-engine.ts";
import {launchSvoyak,mutateSvoyak} from "./svoyak-adapter.ts";
import {applyParty,createParty,readCreate,strictPartyRevision,type PartyError,type PartyRoom} from "../tusnya-party/engine.ts";
import {attachTrustedMatch,completeTrustedMatch,hostActor,captionReady,captionVisualReady,captionRevision5Ready,captionRevision6Ready,captionRevision7Ready,captionRevision8Ready,abortTrustedCaption,phoneReady,abortTrustedPhone,lieReady,abortTrustedLie,adultAllowed,activeAdult,canReadAdult,HubError,type HubRoom} from "./engine.ts";
export const implementedGameAdapters=["flag","sync","who","spy","imposter","svoyak","caption","phone","lie"] as const;
export type ImplementedGame=typeof implementedGameAdapters[number];
export const gameActions=new Set(["launch","gameVote","gameReveal","gameNext","gameFinish","svoyakAction","captionSubmit","captionVote","captionMediaReady","captionMediaSkip","captionNext","captionFinish","captionAbort","lieSubmit","lieVote","phoneSubmit","phoneFinish","phoneAbort","lieNext","lieFinish","lieAbort"]);
export const gameHostActions=new Set(["launch","gameReveal","gameNext","gameFinish","captionNext","captionFinish","captionAbort","captionMediaSkip","phoneFinish","phoneAbort","lieNext","lieFinish","lieAbort"]);
const fail=(code:string,message:string,status=409):never=>{throw new HubError(code,message,status);};
const allowed=(game:unknown):game is ImplementedGame=>implementedGameAdapters.includes(game as ImplementedGame);
function safeParty<T>(operation:()=>T):T{try{return operation();}catch(e){if(e instanceof Error&&"code" in e&&"status" in e){const p=e as PartyError;throw new HubError(p.code,p.message,p.status);}throw e;}}
export function mutateAdapter(old:HubRoom,actor:string,action:string,d:Record<string,unknown>,now:number,random=Math.random):HubRoom{
 if(!old.players.some(p=>p.actor===actor))return fail("OBSERVER_ONLY","Зритель не управляет игрой.",403);
 if(gameHostActions.has(action)&&!hostActor(old,actor))return fail("HOST_ONLY","Это может сделать только ведущий.",403);
 if(action==="launch"){
  if(old.phase!=="selected"||!old.selected)return fail("BAD_PHASE","Сначала выберите игру голосованием.");
  const game=old.selected.game;if(game==="lie"){if(d.lieProtocol!==1||!lieReady(old))return fail("UPDATE_REQUIRED","Обновите ТУСНЮ и подтвердите готовность.");if(d.mood==="spicy")return fail("BAD_INPUT","Нет взрослого режима.",400);const next=attachTrustedMatch(old,game,"poll-"+old.pollNumber);next.active!.lie=createLie(old.players.map(p=>p.seat),now);return next;}if(game==="phone"){if(d.phoneProtocol!==1||!phoneReady(old))return fail("UPDATE_REQUIRED","Обновите ТУСНЮ и подтвердите готовность всех игроков.");if(d.mood==="spicy")return fail("BAD_INPUT","Телефон не содержит взрослого режима.",400);try{const next=attachTrustedMatch(old,game,"poll-"+old.pollNumber);next.active!.phone=createPhone(old.players.map(p=>p.seat),now);return next;}catch(e){if(e instanceof PhoneError)return fail(e.code,e.message,e.status);throw e;}}if(game==="svoyak")return launchSvoyak(old,d,now,random);if(game==="caption"){if(d.captionProtocol!==1||!captionReady(old))return fail("UPDATE_REQUIRED","Обновите ТУСНЮ и подтвердите готовность всех игроков.");if(d.mood==="spicy"&&(d.adultProtocol!==1||!adultAllowed(old)))return fail("SPICY_CONSENT","Нужно личное согласие 18+ каждого игрока.",403);try{const {mood,total}=readCaption(d.mood,d.total);const next=attachTrustedMatch(old,game,"poll-"+old.pollNumber);if(d.captionVisual===true&&(d.captionVisualProtocol!==1||!captionVisualReady(old)))return fail("UPDATE_REQUIRED","Для картинок обновитесь все и подтвердите готовность.");if(d.captionVisual===true&&d.captionVisualRevision===5&&(d.captionRevision!==5&&d.captionRevision!==6&&d.captionRevision!==7&&d.captionRevision!==8||!captionRevision5Ready(old)))return fail("UPDATE_REQUIRED","Для новой подборки обновитесь все и повторите готовность.");if(d.captionVisual===true&&d.captionVisualRevision===6&&(d.captionRevision!==6&&d.captionRevision!==7&&d.captionRevision!==8||!captionRevision6Ready(old)))return fail("UPDATE_REQUIRED","Для новой подборки обновитесь все и повторите готовность.");if(d.captionVisual===true&&(d.captionVisualRevision!==8||d.captionRevision!==8||!captionRevision8Ready(old)))return fail("UPDATE_REQUIRED","Для новой подборки обновитесь все и повторите готовность.");next.active!.caption=d.captionVisual===true?createVisualCaption(old.players.map(p=>p.seat),mood,total,now,random,d.captionVisualRevision===8?8:d.captionVisualRevision===7?7:d.captionVisualRevision===6?6:d.captionVisualRevision===5?5:4):createCaption(old.players.map(p=>p.seat),mood,total,now,random);return next;}catch(e){if(e instanceof CaptionError)return fail(e.code,e.message,e.status);throw e;}}if(!allowed(game))return fail("ADAPTER_PENDING","Эта игра ещё не подключена к общему лобби.",422);
  if(d.mood==="spicy"&&(d.adultProtocol!==1||!adultAllowed(old)))return fail("SPICY_CONSENT","Нужно личное согласие 18+ каждого игрока.",403);
  const options=safeParty(()=>readCreate({game,mood:d.mood,total:d.total,max:old.players.length,name:old.players[0].name,acceptedSpicy:d.mood==="spicy"&&adultAllowed(old),ageConfirmed:d.mood==="spicy"&&adultAllowed(old),partyBankRevision:d.partyBankRevision}));
  let child=safeParty(()=>createParty(old.players[0].actor,options,random));
  for(const p of old.players.slice(1)){child=safeParty(()=>applyParty(child,p.actor,{action:"join",name:p.name,acceptedSpicy:d.mood==="spicy"&&adultAllowed(old),ageConfirmed:d.mood==="spicy"&&adultAllowed(old),partyBankRevision:options.bankRevision},now,random));child=safeParty(()=>applyParty(child,p.actor,{action:"ready",ready:true},now,random));}
  child=safeParty(()=>applyParty(child,child.players[0].actor,{action:"start"},now,random));
  // Stable hub seat order, authenticated actors, no second join. The child
  // lives atomically inside the same CAS row; selecting twice cannot create
  // orphan child rooms or double-award any score.
  const next=attachTrustedMatch(old,game,"poll-"+old.pollNumber);
  next.active!.party=child;if(d.matchProtocol===2)next.active!.matchProtocol=2;return next;
 }
 if(activeAdult(old)&&(d.adultProtocol!==1||!canReadAdult(old,actor)))return fail("SPICY_CONSENT","Согласие 18+ необходимо для продолжения.",403);
 if(old.active?.svoyak)return mutateSvoyak(old,actor,action,d,now);
 if(old.active?.lie){const child=old.active.lie;if(d.lieProtocol!==1)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ.");if(d.match!==old.pollNumber||d.gameRound!==child.round)return fail("STALE","Раунд или матч уже сменился.");if(action==="lieAbort")return abortTrustedLie(old);if(action==="lieFinish"){if(child.phase!=="reveal"||child.round!==child.seats.length)return fail("BAD_PHASE","Матч ещё не завершён.");return completeTrustedMatch(old,old.active.ref,child.points);}try{const seat=old.players.find(p=>p.actor===actor)!.seat,moved=moveLie(child,seat,action,d,now);if(moved===child)return old;const next=structuredClone(old);next.active!.lie=moved;return next;}catch(e){if(e instanceof LieError)return fail(e.code,e.message,e.status);throw e;}}
 if(old.active?.phone){
  if(d.phoneProtocol!==1)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ для Испорченного телефона.");const child=old.active.phone;if(d.match!==old.pollNumber||d.gameRound!==child.step)return fail("STALE","Шаг или матч уже сменился.");
  if(action==="phoneAbort")return abortTrustedPhone(old);if(action==="phoneFinish"){if(child.step!==3)return fail("BAD_PHASE","Цепочки ещё не завершены.");return completeTrustedMatch(old,old.active.ref,Object.fromEntries(child.seats.map(s=>[s,0])));}
  if(action!=="phoneSubmit")return fail("BAD_INPUT","Неизвестное действие.",400);try{const seat=old.players.find(p=>p.actor===actor)!.seat,moved=movePhone(child,seat,d.entry,now);if(moved===child)return old;const next=structuredClone(old);next.active!.phone=moved;return next;}catch(e){if(e instanceof PhoneError)return fail(e.code,e.message,e.status);throw e;}
 }
 if(old.active?.caption){
  if(d.captionProtocol!==1)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ для Мем-баттла.");
  const child=old.active.caption;if(child.visual&&(d.captionVisualProtocol!==1||child.visual.revision===5&&d.captionRevision!==5&&d.captionRevision!==6&&d.captionRevision!==7&&d.captionRevision!==8||child.visual.revision===6&&d.captionRevision!==6&&d.captionRevision!==7&&d.captionRevision!==8||child.visual.revision===7&&d.captionRevision!==7&&d.captionRevision!==8||child.visual.revision===8&&d.captionRevision!==8))return fail("UPDATE_REQUIRED","Обнови ТУСНЮ для визуального Мем-баттла.");if(d.match!==old.pollNumber||d.gameRound!==child.round)return fail("STALE","Раунд или матч уже сменился.");
  if(action==="captionAbort")return abortTrustedCaption(old);
  if(action==="captionFinish"){if(child.phase!=="reveal"||child.round!==child.total)return fail("BAD_PHASE","Матч ещё не завершён.");return completeTrustedMatch(old,old.active.ref,child.points);}
  try{const seat=old.players.find(p=>p.actor===actor)!.seat;const moved=moveCaption(child,seat,action,action==="captionSubmit"?d.text:action==="captionMediaReady"?{photo:d.photo,ready:d.ready}:d.choice,now,random);if(moved===child)return old;const next=structuredClone(old);next.active!.caption=moved;return next;}catch(e){if(e instanceof CaptionError)return fail(e.code,e.message,e.status);throw e;}
 }
 const current=old.active?.party;if(old.phase!=="playing"||!current)return fail("BAD_PHASE","Нет активной игры.");
 // V2 rooms explicitly opt in at launch. Old active rooms and old clients
 // retain legacy behavior when the epoch is absent, but any explicit stale
 // epoch is rejected. New V2 rooms require it on every move.
 if(old.active!.matchProtocol===2&&d.match===undefined)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ, чтобы продолжить эту игру.",409);
 if(d.match!==undefined&&d.match!==old.pollNumber)return fail("STALE","Матч уже сменился.");
 if(typeof d.gameRound!=="number"||d.gameRound!==current.round)return fail("STALE","Раунд игры уже изменился.");
 if(action==="gameFinish"){
  if(current.phase!=="reveal"||current.round!==current.total)return fail("BAD_PHASE","Матч ещё не завершён.");
  // Flag is a social poll, not score competition. Sync's authoritative
  // points measure exact answer matches. No body awards are trusted.
  const awards=Object.fromEntries(old.players.map(p=>[p.seat,current.players.find(x=>x.actor===p.actor)!.points]));
  return completeTrustedMatch(old,old.active!.ref,awards);
 }
 let child:PartyRoom;
 if(action==="gameVote")child=safeParty(()=>applyParty(current,actor,{action:"vote",round:d.gameRound,choice:d.choice},now,random));
 else if(action==="gameReveal"||action==="gameNext"){
  // Party uses fixed host seat 0; hub host transfer changes authority without
  // reordering stable child seats. Adapter validates the current hub host.
  child=safeParty(()=>applyParty(current,current.players[0].actor,{action:action==="gameReveal"?"reveal":"next"},now,random));
 }else return fail("BAD_INPUT","Неизвестное действие игры.",400);
 if(child===current)return old;
 const next=structuredClone(old);next.active!.party=child;return next;
}
export function adapterView(room:HubRoom,actor:string){
 const child=room.active?.party;if(room.phase!=="playing"||!child||!allowed(child.game)||activeAdult(room)&&!canReadAdult(room,actor))return;
 const player=child.players.findIndex(p=>p.actor===actor),result=child.phase==="reveal"?child.result:undefined;
 const secretGame=child.game==="spy"||child.game==="imposter",card=child.card;
 const active=child.phase==="vote"||child.phase==="discuss";
 let role:{kind:"spy"|"word"|"civilian";word?:string;detail?:string}|undefined;
 if(active&&secretGame&&player>=0&&card){
  if(child.game==="spy")role=player===card.roleSeat?{kind:"spy"}:{kind:"civilian",word:card.secret,detail:card.details?.[player]};
  else role={kind:"word",word:player===card.roleSeat?card.otherSecret:card.secret};
 }
 // Public TV and observer: no role, private answers, actor IDs, or per-player
 // vote. Even player projection is explicit allowlist, not the child state.
 return{match:room.pollNumber,game:child.game,mood:child.mood,bankRevision:strictPartyRevision(child.bankRevision)?child.bankRevision:undefined,phase:child.phase,round:child.round,total:child.total,deadline:child.deadline,prompt:child.card?.prompt,choices:child.phase!=="discuss"&&card?.choices?[...card.choices]:undefined,role,voted:child.votes.filter(v=>v!==null).length,ownVote:player>=0?child.votes[player]:undefined,finished:child.phase==="reveal"&&child.round===child.total,
 result:result?{counts:[...result.counts],winner:result.winner,secret:result.secret,otherSecret:result.otherSecret,caught:result.caught,roleSeat:result.roleSeat==null?undefined:room.players[result.roleSeat]?.seat}:undefined,
 scores:room.players.map(p=>({seat:p.seat,points:child.players.find(x=>x.actor===p.actor)?.points??0}))};
}

export function advanceCaptionHub(old:HubRoom,now:number,random=Math.random):HubRoom{if(old.phase!=="playing"||!old.active?.caption)return old;const child=advanceCaption(old.active.caption,now,random);if(child===old.active.caption)return old;const r=structuredClone(old);r.active!.caption=child;return r;}
export function projectCaption(old:HubRoom,actor:string){if(old.phase!=="playing"||!old.active?.caption||activeAdult(old)&&!canReadAdult(old,actor))return;const seat=old.players.find(p=>p.actor===actor)?.seat;return captionView(old.active.caption,seat,old.pollNumber);}

export function advancePhoneHub(old:HubRoom,now:number):HubRoom{if(old.phase!=="playing"||!old.active?.phone)return old;const child=advancePhone(old.active.phone,now);if(child===old.active.phone)return old;const r=structuredClone(old);r.active!.phone=child;return r;}
export function projectPhone(old:HubRoom,actor:string){if(old.phase!=="playing"||!old.active?.phone)return;const seat=old.players.find(p=>p.actor===actor)?.seat;return phoneView(old.active.phone,seat,old.pollNumber);}

export function advanceLieHub(old:HubRoom,now:number):HubRoom{if(old.phase!=="playing"||!old.active?.lie)return old;const child=advanceLie(old.active.lie,now);if(child===old.active.lie)return old;const r=structuredClone(old);r.active!.lie=child;return r;}
export function projectLie(old:HubRoom,actor:string){if(old.phase!=="playing"||!old.active?.lie)return;return lieView(old.active.lie,old.players.find(p=>p.actor===actor)?.seat,old.pollNumber);}
