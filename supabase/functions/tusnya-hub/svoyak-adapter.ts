import {apply,create,normalize,view,type Room,type Action} from "../myday-svoyak/engine.ts";
import {arenaDeck,arenaSetupError} from "../myday-svoyak/arena.ts";
import {parseArenaRules,type ArenaRules} from "../myday-svoyak/rules.ts";
import {attachTrustedMatch,completeTrustedMatch,hostActor,adultAllowed,activeAdult,canReadAdult,svoyakCatalog42Ready,svoyakCatalog43Ready,svoyakCatalog44Ready,svoyakCatalog45Ready,svoyakCatalog46Ready,svoyakCatalog47Ready,svoyakCatalog48Ready,svoyakCatalog49Ready,svoyakCatalog50Ready,svoyakCatalog51Ready,svoyakCatalog52Ready,svoyakCatalog53Ready,svoyakCatalog54Ready,HubError,type HubRoom} from "./engine.ts";
const fail=(code:string,message:string,status=409):never=>{throw new HubError(code,message,status);};
const packs={party:"mix",memes:"stream",smart:"classic",holiday:"mix",mix:"mix",spicy:"dark"} as const;
const deck=(s:Room)=>arenaDeck(s.arena!.seed,s.arena!.round,s.rules as ArenaRules);
export function launchSvoyak(old:HubRoom,d:Record<string,unknown>,now:number,random=Math.random){
 if(old.phase!=="selected"||old.selected?.game!=="svoyak"||old.players.length<2||old.players.length>4)return fail("BAD_PHASE","Свояк: нужно 2–4 игрока.");
 const mood=typeof d.mood==="string"?d.mood:"mix";if(!Object.hasOwn(packs,mood))return fail("BAD_INPUT","Выбери режим.",400);
 if(mood==="spicy"&&(d.adultProtocol!==1||!adultAllowed(old)))return fail("SPICY_CONSENT","Нужно личное согласие 18+ каждого игрока.",403);
 if(d.svoyakCatalog!==undefined&&d.svoyakCatalog!==24&&d.svoyakCatalog!==42&&d.svoyakCatalog!==43&&d.svoyakCatalog!==44&&d.svoyakCatalog!==45&&d.svoyakCatalog!==46&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ: версия Свояка недоступна.");
 const catalog=d.svoyakCatalog===54?54:d.svoyakCatalog===53?53:d.svoyakCatalog===52?52:d.svoyakCatalog===51?51:d.svoyakCatalog===50?50:d.svoyakCatalog===49?49:d.svoyakCatalog===48?48:d.svoyakCatalog===47?47:d.svoyakCatalog===46?46:d.svoyakCatalog===45?45:d.svoyakCatalog===44?44:d.svoyakCatalog===43?43:d.svoyakCatalog===42?42:24;if(catalog===54&&!svoyakCatalog54Ready(old)||catalog===53&&!svoyakCatalog53Ready(old)||catalog===52&&!svoyakCatalog52Ready(old)||catalog===51&&!svoyakCatalog51Ready(old)||catalog===50&&!svoyakCatalog50Ready(old)||catalog===49&&!svoyakCatalog49Ready(old)||catalog===48&&!svoyakCatalog48Ready(old)||catalog===47&&!svoyakCatalog47Ready(old)||catalog===46&&!svoyakCatalog46Ready(old)||catalog===45&&!svoyakCatalog45Ready(old)||catalog===44&&!svoyakCatalog44Ready(old)||catalog===43&&!svoyakCatalog43Ready(old)||catalog===42&&!svoyakCatalog42Ready(old))return fail("UPDATE_REQUIRED","Все игроки должны обновить ТУСНЮ и повторить готовность для новой базы Свояка.");
 const sync=d.mediaSyncProtocol===1&&(catalog===53||catalog===54);
 if(sync&&!old.players.every(p=>p.svoyakMediaSync===true))return fail("UPDATE_REQUIRED","Все игроки должны обновить ТУСНЮ и повторить готовность для медиа.");
 const context=mood as keyof typeof packs;
 const rules:ArenaRules={...parseArenaRules(d.rules),pack:packs[context],context24:context==="spicy"?"adult":context,themes24:[],topics:[],catalog,artwork:true,variety:true};
 const error=arenaSetupError(rules);if(error)return fail("NOT_ENOUGH_THEMES",error,422);
 const seed=Math.floor(random()*4294967296),host=old.players.find(p=>p.actor===old.host)!;
 let child=create(host.actor,host.name,old.players.length,0,rules,seed);child.app="tusnya";if(sync)child.mediaSync=1;
 for(const p of old.players.filter(p=>p.actor!==old.host)){const j=apply(child,p.actor,{type:"join",name:p.name},deck(child),now);if(j.error)return fail("BAD_PHASE",j.error);child=j.room;}
 const start=apply(child,host.actor,{type:"start"},deck(child),now);if(start.error||start.room.phase!=="board")return fail("BAD_PHASE",start.error??"Не удалось начать.");
 const next=attachTrustedMatch(old,"svoyak","poll-"+old.pollNumber);next.active!.svoyak=start.room;return next;
}
const allowed=new Set(["pick","buzz","answer","next","round","pass","gift","bid","dj-start","dj-skip","read-done","wager","final","media-skip","media-ready"]);
// Only new catalog44 Hub regular opaque clues require unanimous player acknowledgement.
// The server derives the epoch from the pinned deck, never an arbitrary client file.
function mediaEpoch(child:Room):string|undefined {
 if(child.mediaSync===1)return; // shared engine owns the negotiated gate
 if(((child.rules as ArenaRules).catalog!==44&&(child.rules as ArenaRules).catalog!==45&&(child.rules as ArenaRules).catalog!==46&&(child.rules as ArenaRules).catalog!==47&&(child.rules as ArenaRules).catalog!==48&&(child.rules as ArenaRules).catalog!==49&&(child.rules as ArenaRules).catalog!==50&&(child.rules as ArenaRules).catalog!==51&&(child.rules as ArenaRules).catalog!==52&&(child.rules as ArenaRules).catalog!==53&&(child.rules as ArenaRules).catalog!==54)||!child.reading||!child.clue||!child.arena)return;
 const q=deck(child).rounds[Math.floor(child.clue.cell/5)]?.cells[child.clue.cell%5],file=q?.photo??q?.media?.file;
 return file&&/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp3|mp4)$/.test(file)?child.arena.round+":"+child.clue.cell+":"+file:undefined;
}
const mediaActors=(r:HubRoom,key:string):string[]=>r.active?.svoyakMedia?.key===key?r.active.svoyakMedia.actors:[];
function mediaProjection(r:HubRoom,child:Room,actor:string){
 const key=mediaEpoch(child);if(!key)return;
 const acknowledged=mediaActors(r,key),player=r.players.some(p=>p.actor===actor);
 return {key,ready:r.players.filter(p=>acknowledged.includes(p.actor)).length,total:r.players.length,...(player?{ownReady:acknowledged.includes(actor)}:{})};
}
function syncMedia(r:HubRoom) {
 const key=r.active?.svoyak&&mediaEpoch(r.active.svoyak);
 if(r.active?.svoyakMedia&&r.active.svoyakMedia.key!==key)delete r.active.svoyakMedia;
}
export function mutateSvoyak(old:HubRoom,actor:string,action:string,d:Record<string,unknown>,now:number){
 const child=old.active?.svoyak;if(old.phase!=="playing"||!child)return fail("BAD_PHASE","Нет активного Свояка.");
 if(!old.players.some(p=>p.actor===actor))return fail("OBSERVER_ONLY","Зритель не управляет игрой.",403);
 if(activeAdult(old)&&(d.adultProtocol!==1||!canReadAdult(old,actor)))return fail("SPICY_CONSENT","Согласие 18+ необходимо для продолжения.",403);
 if((child.rules as ArenaRules).catalog===54&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===53&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===52&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===51&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===50&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===49&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===48&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===47&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===46&&d.svoyakCatalog!==46&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===45&&d.svoyakCatalog!==45&&d.svoyakCatalog!==46&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===44&&d.svoyakCatalog!==44&&d.svoyakCatalog!==45&&d.svoyakCatalog!==46&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===43&&d.svoyakCatalog!==43&&d.svoyakCatalog!==44&&d.svoyakCatalog!==45&&d.svoyakCatalog!==46&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54||(child.rules as ArenaRules).catalog===42&&d.svoyakCatalog!==42&&d.svoyakCatalog!==43&&d.svoyakCatalog!==44&&d.svoyakCatalog!==45&&d.svoyakCatalog!==46&&d.svoyakCatalog!==47&&d.svoyakCatalog!==48&&d.svoyakCatalog!==49&&d.svoyakCatalog!==50&&d.svoyakCatalog!==51&&d.svoyakCatalog!==52&&d.svoyakCatalog!==53&&d.svoyakCatalog!==54)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ для текущего Свояка.");
 if(child.mediaSync===1&&d.mediaSyncProtocol!==1)return fail("UPDATE_REQUIRED","Обнови ТУСНЮ для общей готовности медиа.");
 if(d.match!==old.pollNumber)return fail("STALE","Игра уже сменилась.");
 if(action==="gameFinish"){
  if(!hostActor(old,actor))return fail("HOST_ONLY","Только ведущий завершает матч.",403);
  if(child.phase!=="end")return fail("BAD_PHASE","Матч ещё не завершён.");
  // Shared series uses placement points; raw SV scores can go negative or into thousands.
  const awards=Object.fromEntries(old.players.map(p=>{const points=child.players.find(x=>x.id===p.actor)!.points;return [p.seat,Math.max(0,3-child.players.filter(x=>x.points>points).length)];}));
  return completeTrustedMatch(old,old.active!.ref,awards);
 }
 if(action!=="svoyakAction"||typeof d.move!=="string"||!allowed.has(d.move))return fail("BAD_INPUT","Неизвестный ход.",400);
 if(d.move==="media-skip"&&(child.rules as ArenaRules).catalog!==42&&(child.rules as ArenaRules).catalog!==43&&(child.rules as ArenaRules).catalog!==44&&(child.rules as ArenaRules).catalog!==45&&(child.rules as ArenaRules).catalog!==46&&(child.rules as ArenaRules).catalog!==47&&(child.rules as ArenaRules).catalog!==48&&(child.rules as ArenaRules).catalog!==49&&(child.rules as ArenaRules).catalog!==50&&(child.rules as ArenaRules).catalog!==51&&(child.rules as ArenaRules).catalog!==52&&(child.rules as ArenaRules).catalog!==53&&(child.rules as ArenaRules).catalog!==54)return fail("BAD_INPUT","Неизвестный ход.",400);
 // Readiness is an authenticated playback acknowledgement, idempotent and
 // scoped to this exact cell/file. No observer, old client or stale callback.
 const gate=mediaEpoch(child);
 if(d.move==="media-ready"&&child.mediaSync!==1){
  if(!gate||d.round!==child.arena!.round||d.cell!==child.clue!.cell||d.mediaKey!==gate||d.ready!==true)return fail("STALE","Медиа-вопрос уже сменился.");
  const actors=mediaActors(old,gate);if(actors.includes(actor))return old;
  const next=structuredClone(old);next.active!.svoyakMedia={key:gate,actors:[...actors,actor]};return next;
 }

 if((d.move==="read-done"||d.move==="dj-start"||d.move==="dj-skip"||d.move==="media-skip")&&!hostActor(old,actor))return fail("HOST_ONLY","Только ведущий.",403);
 // Final actions lack the engine's round check, so require the child revision context too.
 if(d.round!==child.arena!.round)return fail("STALE","Раунд уже сменился.");
 if(gate&&d.move==="read-done"&&(d.cell!==child.clue!.cell||d.mediaKey!==gate||!old.players.every(p=>mediaActors(old,gate).includes(p.actor))))return fail("MEDIA_WAIT","Дождись готовности всех игроков или пропусти вопрос.");
 if(child.mediaSync!==1&&((child.rules as ArenaRules).catalog===44||(child.rules as ArenaRules).catalog===45||(child.rules as ArenaRules).catalog===46||(child.rules as ArenaRules).catalog===47||(child.rules as ArenaRules).catalog===48||(child.rules as ArenaRules).catalog===49||(child.rules as ArenaRules).catalog===50||(child.rules as ArenaRules).catalog===51||(child.rules as ArenaRules).catalog===52||(child.rules as ArenaRules).catalog===53||(child.rules as ArenaRules).catalog===54)&&d.move==="media-skip"&&(!gate||d.cell!==child.clue!.cell||d.mediaKey!==gate))return fail("STALE","Пропустить можно только текущую медиа-подсказку до ответа.");

 const a:Action={type:d.move};for(const k of ["cell","window","choice","amount","round","target"] as const)if(typeof d[k]==="number"&&Number.isSafeInteger(d[k]))a[k]=d[k];
 if(typeof d.text==="string")a.text=d.text.trim().slice(0,120);
 if(typeof d.mediaKey==="string"&&d.mediaKey.length<=200)a.mediaKey=d.mediaKey;
 if(d.ready===true)a.ready=true;
 const result=apply(child,actor,a,deck(child),now);if(result.error)return fail("BAD_MOVE",result.error);
 if(!result.changed)return old;const next=structuredClone(old);next.active!.svoyak=result.room;syncMedia(next);return next;
}
export function advanceSvoyak(old:HubRoom,now:number){
 const child=old.active?.svoyak;if(old.phase!=="playing"||!child)return old;
 const next=structuredClone(old);if(!normalize(next.active!.svoyak!,deck(child),now))return old;syncMedia(next);return next;
}
export function svoyakView(old:HubRoom,actor:string,code:string,rev:number,now:number){
 const child=old.active?.svoyak;if(old.phase!=="playing"||!child||activeAdult(old)&&!canReadAdult(old,actor))return;
 const v=view(child,deck(child),actor,code,rev,now);const gate=mediaProjection(old,child,actor);
 // Observer never gets private selection fields (not even null placeholders).
 if(v.me<0){const {ownWager:_w,ownFinal:_f,...publicView}=v;const clue=v.clue?{...v.clue,ownBid:undefined,bidMax:undefined}:null;return {...publicView,clue,match:old.pollNumber,...(gate?{mediaGate:gate}:{})};}
 return {...v,match:old.pollNumber,...(gate?{mediaGate:gate}:{})};
}
