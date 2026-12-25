import {choices54} from "./local-editorial-54.ts";
import {choices53} from "./local-editorial-53.ts";
import {choices52} from "./local-editorial-52.ts";
import {choices51} from "./local-editorial-51.ts";
import {choices50} from "./local-editorial-50.ts";
import {choices49} from "./local-editorial-49.ts";
import {choices48} from "./local-editorial-48.ts";
import {choices47} from "./local-editorial-47.ts";
import {choices46} from "./local-editorial-46.ts";
import type {RevealMedia} from "../../../supabase/functions/myday-svoyak/reveal-media.ts";
import {choices45} from "./local-editorial-45.ts";
import {choices44} from "./local-editorial-44.ts";
import {choices43} from "./local-editorial-43.ts";
import {choices42} from "./local-editorial-42.ts";
import {choices41} from "./local-editorial-41.ts";
import {choices40} from "./local-editorial-40.ts";
import {choices39} from "./local-editorial-39.ts";
import {choices38} from "./local-editorial-38.ts";
import {choices37} from "./local-editorial-37.ts";
import {choices36} from "./local-editorial-36.ts";
import {choices35} from "./local-editorial-35.ts";
import {choices34} from "./local-editorial-34.ts";
import {choices33} from "./local-editorial-33.ts";
import {choices32} from "./local-editorial-32.ts";
import {choices31} from "./local-editorial-31.ts";
import {choices30} from "./local-editorial-30.ts";
import {choices29} from "./local-editorial-29.ts";
import {choices28} from "./local-editorial-28.ts";
import {choices27} from "./local-editorial-27.ts";
import {choices26} from "./local-editorial-26.ts";
import {choices25} from "./local-editorial-25.ts";
import {choices24} from "./local-editorial-24.ts";
export type Clue = {prompt:string;choices:string[];answer:number;explanation:string;visual?:string;photo?:string;alt?:string;label?:string;media?:{kind:"audio"|"video";file:string;variant?:"original"|"8bit"|"reverse"|"slow"|"fast"};revealMedia?:RevealMedia;djUrl?:string;credit?:string;source?:string;license?:string;reference?:string;typed?:boolean;aliases?:string[]};
export type Category = {title:string;clues:Clue[]};
export type Mode = "solo" | "party";
export type Phase = "board" | "special" | "clue" | "result" | "finalStake" | "finalClue" | "end";
export type Special = "double" | "auction" | "mystery";
export type Turn = {id:number; player:number; stake:number; deadline:number; selection:number|null; outcome:"correct"|"wrong"|"timeout"|"skip"|null;reading?:true};
export type Mood = "party"|"stream"|"hot"|"smart"|"holiday"|"mix";
export type Game = {mode:Mode; teams:{name:string;score:number}[]; phase:Phase; active:number; found:number; attempted:number; seen:number[]; turn:Turn|null; finalIndex:number; finalLog:{stake:number;selection:number|null;delta:number}[]; seed:number; timer:boolean;answerSeconds?:number;mood?:Mood;themes24?:string[];edition?:"youth-2026"|"party-2026"|"party-inline-2026"|"party-inline-v2"|"party-inline-v3"|"party-inline-v4"|"party-inline-v5"|"party-inline-v6"|"party-inline-v7"|"party-inline-v8"|"party-inline-v9"|"party-inline-v10"|"party-inline-v11"|"party-inline-v12"|"party-inline-v13"|"party-inline-v14"|"party-inline-v15"|"party-inline-v16"|"party-inline-v17"|"party-inline-v18"|"party-inline-v19"|"party-inline-v20"|"party-inline-v21"|"party-inline-v22"|"party-inline-v23"|"party-inline-v24"|"party-inline-v25"|"party-inline-v26"|"party-inline-v27"|"party-inline-v28"|"party-inline-v29"|"party-inline-v30"|"party-inline-v31"|"party-inline-v32"|"party-inline-v33"|"party-inline-v34"|"party-inline-v35"|"party-inline-v36"|"party-inline-v37"|"party-inline-v38"|"party-inline-v39"|"party-inline-v40"|"party-inline-v41"|"party-inline-v42"};
export const VALUES = [100, 200, 300, 400, 500];
export const CLUE_COUNT = 30;
export const TIMER_SECONDS = 25;
export const FINAL_SECONDS = 30;
export const STORAGE_KEY = "myday-svoyak-s01-v1";
export const BEST_KEY = "myday-svoyak-record-s01-v1";
export function newGame(mode:Mode, names:string[], timer:boolean, seed:number,answerSeconds?:number,edition?:Game["edition"],mood?:Mood,themes24?:string[]):Game {
 const limited = mode==="solo"?["Ты"]:names.slice(0,4);
 const teams=limited.length>=2||mode==="solo"?limited:["Команда 1","Команда 2"];
 return {mode,teams:teams.map((n,i)=>({name:n.trim().slice(0,22)||"Команда "+(i+1),score:0})),phase:"board",active:0,found:0,attempted:0,seen:[],turn:null,finalIndex:0,finalLog:[],seed:seed>>>0,timer,answerSeconds,edition,...((edition==="party-inline-v12"||edition==="party-inline-v13"||edition==="party-inline-v14"||edition==="party-inline-v15"||edition==="party-inline-v16"||edition==="party-inline-v17"||edition==="party-inline-v18"||edition==="party-inline-v19"||edition==="party-inline-v20"||edition==="party-inline-v21"||edition==="party-inline-v22"||edition==="party-inline-v23"||edition==="party-inline-v24"||edition==="party-inline-v25"||edition==="party-inline-v26"||edition==="party-inline-v27"||edition==="party-inline-v28"||edition==="party-inline-v29"||edition==="party-inline-v30"||edition==="party-inline-v31"||edition==="party-inline-v32"||edition==="party-inline-v33"||edition==="party-inline-v34"||edition==="party-inline-v35"||edition==="party-inline-v36"||edition==="party-inline-v37"||edition==="party-inline-v38"||edition==="party-inline-v39"||edition==="party-inline-v40"||edition==="party-inline-v41"||edition==="party-inline-v42")?{themes24:themes24??[]}:{}),...((edition==="party-inline-v4"||edition==="party-inline-v5"||edition==="party-inline-v6"||edition==="party-inline-v7"||edition==="party-inline-v8"||edition==="party-inline-v9"||edition==="party-inline-v10"||edition==="party-inline-v11"||edition==="party-inline-v12"||edition==="party-inline-v13"||edition==="party-inline-v14"||edition==="party-inline-v15"||edition==="party-inline-v16"||edition==="party-inline-v17"||edition==="party-inline-v18"||edition==="party-inline-v19"||edition==="party-inline-v20"||edition==="party-inline-v21"||edition==="party-inline-v22"||edition==="party-inline-v23"||edition==="party-inline-v24"||edition==="party-inline-v25"||edition==="party-inline-v26"||edition==="party-inline-v27"||edition==="party-inline-v28"||edition==="party-inline-v29"||edition==="party-inline-v30"||edition==="party-inline-v31"||edition==="party-inline-v32"||edition==="party-inline-v33"||edition==="party-inline-v34"||edition==="party-inline-v35"||edition==="party-inline-v36"||edition==="party-inline-v37"||edition==="party-inline-v38"||edition==="party-inline-v39"||edition==="party-inline-v40"||edition==="party-inline-v41"||edition==="party-inline-v42")?{mood:mood??"party"}:{})};
}
export function eventAt(id:number, seed:number):Special|undefined {
 const c=seed%6, r=(seed>>>5)%3;
 if(id===c*5+r+2)return "double";
 if(id===((c+2)%6)*5+(r+1)%3+2)return "mystery";
 if(id===((c+4)%6)*5+(r+2)%3+2)return "auction";
}
export const cellValue=(id:number)=>VALUES[id%5];
export function auctionMax(g:Game,id:number){return Math.max(cellValue(id),g.teams[g.active].score);}
export function finalMax(g:Game){return Math.max(100,g.teams[g.finalIndex].score);}
export function optionsOrder(g:Game,id:number){
 const order=[0,1,2,3];
 let x=(g.seed ^ Math.imul(id+1, 0x9e3779b9))>>>0;
 for(let i=3;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=x%(i+1);[order[i],order[j]]=[order[j],order[i]];}
 return order;
}
export type Action =
 | {type:"pick";id:number;now:number}
 | {type:"startClue";now:number;stake?:number;player?:number}
 | {type:"answer";selection:number|null;correct:number;now:number;id:number;player:number;skip?:boolean}
 | {type:"read";id:number;player:number;now:number}
 | {type:"continue"}
 | {type:"final";now:number;stake:number};
function deadline(g:Game,now:number,seconds:number){return g.timer?now+seconds*1000:0;}
function newClock(g:Game,now:number,seconds:number){
 return (g.edition==="party-2026"||g.edition==="party-inline-2026"||g.edition==="party-inline-v2"||g.edition==="party-inline-v3"||g.edition==="party-inline-v4"||g.edition==="party-inline-v5"||g.edition==="party-inline-v6"||g.edition==="party-inline-v7"||g.edition==="party-inline-v8"||g.edition==="party-inline-v9"||g.edition==="party-inline-v10"||g.edition==="party-inline-v11"||g.edition==="party-inline-v12"||g.edition==="party-inline-v13"||g.edition==="party-inline-v14"||g.edition==="party-inline-v15"||g.edition==="party-inline-v16"||g.edition==="party-inline-v17"||g.edition==="party-inline-v18"||g.edition==="party-inline-v19"||g.edition==="party-inline-v20"||g.edition==="party-inline-v21"||g.edition==="party-inline-v22"||g.edition==="party-inline-v23"||g.edition==="party-inline-v24"||g.edition==="party-inline-v25"||g.edition==="party-inline-v26"||g.edition==="party-inline-v27"||g.edition==="party-inline-v28"||g.edition==="party-inline-v29"||g.edition==="party-inline-v30"||g.edition==="party-inline-v31"||g.edition==="party-inline-v32"||g.edition==="party-inline-v33"||g.edition==="party-inline-v34"||g.edition==="party-inline-v35"||g.edition==="party-inline-v36"||g.edition==="party-inline-v37"||g.edition==="party-inline-v38"||g.edition==="party-inline-v39"||g.edition==="party-inline-v40"||g.edition==="party-inline-v41"||g.edition==="party-inline-v42")&&g.timer?{deadline:0,reading:true as const}:{deadline:deadline(g,now,seconds)};
}
function bet(value:number|undefined,max:number,minimum=100){
 const n=value??minimum;
 return !Number.isFinite(n)?minimum:Math.min(max,Math.max(minimum,Math.floor(n)));
}
export function play(g:Game,a:Action):Game {
 if(a.type==="pick"){
  if(g.phase!=="board"||!Number.isInteger(a.id)||a.id<0||a.id>=CLUE_COUNT||g.seen.includes(a.id))return g;
  const event=eventAt(a.id,g.seed);
  return {...g,phase:event?"special":"clue",turn:{id:a.id,player:g.active,stake:cellValue(a.id),...(event?{deadline:0}:newClock(g,a.now,g.answerSeconds??TIMER_SECONDS)),selection:null,outcome:null}};
 }
 if(a.type==="startClue"){
  if(g.phase!=="special"||!g.turn)return g;
  const event=eventAt(g.turn.id,g.seed);
  const player=event==="mystery"&&g.mode==="party"&&Number.isInteger(a.player)&&a.player!>=0&&a.player!<g.teams.length&&a.player!==g.active?a.player!:g.active;
  const stake=event==="double"?g.turn.stake*2:event==="auction"?bet(a.stake,auctionMax(g,g.turn.id)):g.turn.stake;
  return {...g,phase:"clue",turn:{...g.turn,player,stake,...newClock(g,a.now,g.answerSeconds??TIMER_SECONDS)}};
 }
 if(a.type==="read"){
  const t=g.turn;
  if(!t?.reading||t.id!==a.id||t.player!==a.player)return g;
  return {...g,turn:{...t,reading:undefined,deadline:deadline(g,a.now,t.id===CLUE_COUNT?FINAL_SECONDS:g.answerSeconds??TIMER_SECONDS)}};
 }
 if(a.type==="answer"){
  const t=g.turn;
  if(!t||t.reading||(g.phase!=="clue"&&g.phase!=="finalClue")||a.id!==t.id||a.player!==t.player)return g;
  if(!Number.isInteger(a.correct)||a.correct<0||a.correct>3)return g;
  const expired=!!t.deadline&&a.now>=t.deadline;
  if(a.selection===null&&!a.skip&&!expired)return g;
  if(a.selection!==null&&(!Number.isInteger(a.selection)||a.selection<0||a.selection>3))return g;
  const selection=expired||a.skip?null:a.selection;
  const correct=selection===a.correct;
  const isFinal=g.phase==="finalClue";
  const delta=correct?t.stake:selection!==null||isFinal?-t.stake:0;
  const teams=g.teams.map((team,i)=>i===t.player?{...team,score:team.score+delta}:team);
  if(isFinal){
   const log=[...g.finalLog,{stake:t.stake,selection,delta}];
   return {...g,teams,finalLog:log,finalIndex:g.finalIndex+1,turn:null,phase:log.length===g.teams.length?"end":"finalStake"};
  }
  return {...g,teams,seen:[...g.seen,t.id],attempted:g.attempted+Number(selection!==null),found:g.found+Number(correct),phase:"result",
   turn:{...t,deadline:0,selection,outcome:correct?"correct":expired?"timeout":selection!==null?"wrong":"skip"}};
 }
 if(a.type==="continue"){
  if(g.phase!=="result")return g;
  return {...g,active:(g.active+1)%g.teams.length,phase:g.seen.length===CLUE_COUNT?"finalStake":"board",turn:null};
 }
 if(a.type==="final"){
  if(g.phase!=="finalStake")return g;
  return {...g,phase:"finalClue",turn:{id:CLUE_COUNT,player:g.finalIndex,stake:bet(a.stake,finalMax(g),0),...newClock(g,a.now,FINAL_SECONDS),selection:null,outcome:null}};
 }
 return g;
}
export function restore(raw: unknown):Game|null {
 if(!raw||typeof raw!=="object")return null;
 const x=raw as Partial<Game>;
 if(x.edition!==undefined&&x.edition!=="youth-2026"&&x.edition!=="party-2026"&&x.edition!=="party-inline-2026"&&x.edition!=="party-inline-v2"&&x.edition!=="party-inline-v3"&&x.edition!=="party-inline-v4"&&x.edition!=="party-inline-v5"&&x.edition!=="party-inline-v6"&&x.edition!=="party-inline-v7"&&x.edition!=="party-inline-v8"&&x.edition!=="party-inline-v9"&&x.edition!=="party-inline-v10"&&x.edition!=="party-inline-v11"&&x.edition!=="party-inline-v12"&&x.edition!=="party-inline-v13"&&x.edition!=="party-inline-v14"&&x.edition!=="party-inline-v15"&&x.edition!=="party-inline-v16"&&x.edition!=="party-inline-v17"&&x.edition!=="party-inline-v18"&&x.edition!=="party-inline-v19"&&x.edition!=="party-inline-v20"&&x.edition!=="party-inline-v21"&&x.edition!=="party-inline-v22"&&x.edition!=="party-inline-v23"&&x.edition!=="party-inline-v24"&&x.edition!=="party-inline-v25"&&x.edition!=="party-inline-v26"&&x.edition!=="party-inline-v27"&&x.edition!=="party-inline-v28"&&x.edition!=="party-inline-v29"&&x.edition!=="party-inline-v30"&&x.edition!=="party-inline-v31"&&x.edition!=="party-inline-v32"&&x.edition!=="party-inline-v33"&&x.edition!=="party-inline-v34"&&x.edition!=="party-inline-v35"&&x.edition!=="party-inline-v36"&&x.edition!=="party-inline-v37"&&x.edition!=="party-inline-v38"&&x.edition!=="party-inline-v39"&&x.edition!=="party-inline-v40"&&x.edition!=="party-inline-v41"&&x.edition!=="party-inline-v42")return null;
 if(x.mood!==undefined&&(!["party","stream","hot","smart","holiday","mix"].includes(x.mood)||x.edition!=="party-inline-v4"&&x.edition!=="party-inline-v5"&&x.edition!=="party-inline-v6"&&x.edition!=="party-inline-v7"&&x.edition!=="party-inline-v8"&&x.edition!=="party-inline-v9"&&x.edition!=="party-inline-v10"&&x.edition!=="party-inline-v11"&&x.edition!=="party-inline-v12"&&x.edition!=="party-inline-v13"&&x.edition!=="party-inline-v14"&&x.edition!=="party-inline-v15"&&x.edition!=="party-inline-v16"&&x.edition!=="party-inline-v17"&&x.edition!=="party-inline-v18"&&x.edition!=="party-inline-v19"&&x.edition!=="party-inline-v20"&&x.edition!=="party-inline-v21"&&x.edition!=="party-inline-v22"&&x.edition!=="party-inline-v23"&&x.edition!=="party-inline-v24"&&x.edition!=="party-inline-v25"&&x.edition!=="party-inline-v26"&&x.edition!=="party-inline-v27"&&x.edition!=="party-inline-v28"&&x.edition!=="party-inline-v29"&&x.edition!=="party-inline-v30"&&x.edition!=="party-inline-v31"&&x.edition!=="party-inline-v32"&&x.edition!=="party-inline-v33"&&x.edition!=="party-inline-v34"&&x.edition!=="party-inline-v35"&&x.edition!=="party-inline-v36"&&x.edition!=="party-inline-v37"&&x.edition!=="party-inline-v38"&&x.edition!=="party-inline-v39"&&x.edition!=="party-inline-v40"&&x.edition!=="party-inline-v41"&&x.edition!=="party-inline-v42"))return null;
 if(x.edition==="party-inline-v12"||x.edition==="party-inline-v13"||x.edition==="party-inline-v14"||x.edition==="party-inline-v15"||x.edition==="party-inline-v16"||x.edition==="party-inline-v17"||x.edition==="party-inline-v18"||x.edition==="party-inline-v19"||x.edition==="party-inline-v20"||x.edition==="party-inline-v21"||x.edition==="party-inline-v22"||x.edition==="party-inline-v23"||x.edition==="party-inline-v24"||x.edition==="party-inline-v25"||x.edition==="party-inline-v26"||x.edition==="party-inline-v27"||x.edition==="party-inline-v28"||x.edition==="party-inline-v29"||x.edition==="party-inline-v30"||x.edition==="party-inline-v31"||x.edition==="party-inline-v32"||x.edition==="party-inline-v33"||x.edition==="party-inline-v34"||x.edition==="party-inline-v35"||x.edition==="party-inline-v36"||x.edition==="party-inline-v37"||x.edition==="party-inline-v38"||x.edition==="party-inline-v39"||x.edition==="party-inline-v40"||x.edition==="party-inline-v41"||x.edition==="party-inline-v42"){
 const context=x.mood==="hot"?"adult":x.mood==="stream"?"memes":x.mood??"party";
 const choices=x.edition==="party-inline-v42"?choices54(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v41"?choices53(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v40"?choices52(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v39"?choices51(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v38"?choices50(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v37"?choices49(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v36"?choices48(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v35"?choices47(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v34"?choices46(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v33"?choices45(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v32"?choices44(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v31"?choices43(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v30"?choices42(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v29"?choices41(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v28"?choices40(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v27"?choices39(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v26"?choices38(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v25"?choices37(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v24"?choices36(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v23"?choices35(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v22"?choices34(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v21"?choices33(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v20"?choices32(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v19"?choices31(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v18"?choices30(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v17"?choices29(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v16"?choices28(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v15"?choices27(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v14"?choices26(context,Array.isArray(x.themes24)?x.themes24:[]):x.edition==="party-inline-v13"?choices25(context):choices24(context);
 if(!Array.isArray(x.themes24)||x.themes24.length>((x.edition==="party-inline-v16"||x.edition==="party-inline-v17"||x.edition==="party-inline-v18"||x.edition==="party-inline-v19"||x.edition==="party-inline-v20"||x.edition==="party-inline-v21"||x.edition==="party-inline-v22"||x.edition==="party-inline-v23"||x.edition==="party-inline-v24"||x.edition==="party-inline-v25"||x.edition==="party-inline-v26"||x.edition==="party-inline-v27"||x.edition==="party-inline-v28"||x.edition==="party-inline-v29"||x.edition==="party-inline-v30"||x.edition==="party-inline-v31"||x.edition==="party-inline-v32"||x.edition==="party-inline-v33"||x.edition==="party-inline-v34"||x.edition==="party-inline-v35"||x.edition==="party-inline-v36"||x.edition==="party-inline-v37"||x.edition==="party-inline-v38"||x.edition==="party-inline-v39"||x.edition==="party-inline-v40"||x.edition==="party-inline-v41"||x.edition==="party-inline-v42")?180:100)||new Set(x.themes24).size!==x.themes24.length||x.themes24.some(n=>!choices.includes(n))||(x.themes24.length>0&&x.themes24.length<6))return null;
 }
 const integer=(n:unknown,min:number,max:number)=>Number.isInteger(n)&&Number(n)>=min&&Number(n)<=max;
 if(!["solo","party"].includes(x.mode??"")||!["board","special","clue","result","finalStake","finalClue","end"].includes(x.phase??"")||
  !Array.isArray(x.teams)||x.teams.length<(x.mode==="solo"?1:2)||x.teams.length>(x.mode==="solo"?1:4)||
  x.teams.some(t=>!t||typeof t.name!=="string"||!t.name||t.name.length>22||!integer(t.score,-20000,40000))||
  !Array.isArray(x.seen)||x.seen.some(i=>!integer(i,0,CLUE_COUNT-1))||new Set(x.seen).size!==x.seen.length||
  !integer(x.active,0,x.teams.length-1)||!integer(x.found,0,x.seen.length)||!integer(x.attempted,0,x.seen.length)||x.found!>x.attempted!||
  !integer(x.finalIndex,0,x.teams.length)||!integer(x.seed,0,0xffffffff)||typeof x.timer!=="boolean"||(x.answerSeconds!==undefined&&![10,15,20,25,30,45,60].includes(x.answerSeconds))||
  !Array.isArray(x.finalLog)||x.finalLog.length!==x.finalIndex||x.finalLog.some(l=>!l||!integer(l.stake,0,40000)||(l.selection!==null&&!integer(l.selection,0,3))||![l.stake,-l.stake].includes(l.delta)))return null;
 const isTurn=["special","clue","result","finalClue"].includes(x.phase!);
 if(isTurn!==!!x.turn)return null;
 if(x.turn){
  const t=x.turn;
  if(t.reading!==undefined&&(t.reading!==true||t.deadline!==0||(x.edition!=="party-2026"&&x.edition!=="party-inline-2026"&&x.edition!=="party-inline-v2"&&x.edition!=="party-inline-v3"&&x.edition!=="party-inline-v4"&&x.edition!=="party-inline-v5"&&x.edition!=="party-inline-v6"&&x.edition!=="party-inline-v7"&&x.edition!=="party-inline-v8"&&x.edition!=="party-inline-v9"&&x.edition!=="party-inline-v10"&&x.edition!=="party-inline-v11"&&x.edition!=="party-inline-v12"&&x.edition!=="party-inline-v13"&&x.edition!=="party-inline-v14"&&x.edition!=="party-inline-v15"&&x.edition!=="party-inline-v16"&&x.edition!=="party-inline-v17"&&x.edition!=="party-inline-v18"&&x.edition!=="party-inline-v19"&&x.edition!=="party-inline-v20"&&x.edition!=="party-inline-v21"&&x.edition!=="party-inline-v22"&&x.edition!=="party-inline-v23"&&x.edition!=="party-inline-v24"&&x.edition!=="party-inline-v25"&&x.edition!=="party-inline-v26"&&x.edition!=="party-inline-v27"&&x.edition!=="party-inline-v28"&&x.edition!=="party-inline-v29"&&x.edition!=="party-inline-v30"&&x.edition!=="party-inline-v31"&&x.edition!=="party-inline-v32"&&x.edition!=="party-inline-v33"&&x.edition!=="party-inline-v34"&&x.edition!=="party-inline-v35"&&x.edition!=="party-inline-v36"&&x.edition!=="party-inline-v37"&&x.edition!=="party-inline-v38"&&x.edition!=="party-inline-v39"&&x.edition!=="party-inline-v40"&&x.edition!=="party-inline-v41"&&x.edition!=="party-inline-v42")||!["clue","finalClue"].includes(x.phase!)))return null;
  if(!integer(t.id,0,CLUE_COUNT)||!integer(t.player,0,x.teams.length-1)||!integer(t.stake,0,40000)||!integer(t.deadline,0,1e15)||
   (t.selection!==null&&!integer(t.selection,0,3))||![null,"correct","wrong","timeout","skip"].includes(t.outcome)||
   (x.phase==="finalClue"?t.id!==CLUE_COUNT||t.player!==x.finalIndex:t.id===CLUE_COUNT)||
   (x.phase==="result")!==x.seen.includes(t.id)||(x.phase==="result")!==(t.outcome!==null))return null;
 }
 if(["finalStake","finalClue","end"].includes(x.phase!)){
  if(x.seen.length!==CLUE_COUNT||(x.phase==="end")!==(x.finalIndex===x.teams.length))return null;
 } else if(x.finalIndex!==0)return null;
 return x as Game;
}

export function typedLocalCorrect(q:Clue,text:string){const key=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu,"");return !!key(text)&&[q.choices[q.answer],...(q.aliases??[])].some(a=>key(a)===key(text));}
