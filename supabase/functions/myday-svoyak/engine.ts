import {predictionReveal,type RevealMedia} from "./reveal-media.ts";
import type { ArenaRules,Rules } from "./rules.ts";
import { partyModifierAt,partyModifiers,settlePartyModifier } from "./party-modifiers.ts";
const partyById=new Map(partyModifiers.map(m=>[m.id,m]));
const targeted=new Set(["pick-pocket","gift-pick","gift-from-me","dividend","debt-relief","swap-close"]);
export type Question={prompt:string;choices:string[];correct:number;explanation:string;reference?:string;visual?:string;typed?:boolean;aliases?:string[];photo?:string;media?:{kind:"audio"|"video";file:string;variant?:"original"|"8bit"|"reverse"|"slow"|"fast"};revealMedia?:RevealMedia;djUrl?:string;alt?:string;credit?:string;source?:string;license?:string};
export type Deck={rounds:{name:string;cells:Question[]}[];final:Question;finalTheme?:string};
type Phase="lobby"|"board"|"buzz"|"answer"|"reveal"|"wager"|"final"|"end"|"closed"|"break"|"gift"|"bid"|"race";
type Player={id:string;name:string;points:number;wager:number|null;final:number|null;correct?:number;streak?:number;best?:number};
export type Twist="gift"|"auction"|"free"|"race"|"wild"|"comeback";
type ClueState={cell:number;window:number;winner:number|null;tried:number[];lastName:string|null;selection:number|null;value:number;rawPrice?:number;doubled?:boolean;typed?:boolean;twist?:Twist;bids?:(number|null)[];written?:string|null;outcome?:"right"|"missed"|"timeout";dj?:true;partyMod?:string;partySettled?:true;partyEffects?:{seat:number;delta:number}[]};
export type Room={app?:"tusnya";phase:Phase;players:Player[];picker:number;seen:number[];clue:ClueState|null;deadline:number;openAt:number;bonus:number;max:number;rules?:Rules & Pick<ArenaRules,"catalog">;reading?:true;mediaSync?:1;mediaWait?:{key:string;ready:number[];expiresAt:number};arena?:{seed:number;round:number;roundBaseline:number[]}};
export type Action={type:string;name?:string;cell?:number;window?:number;choice?:number;amount?:number;round?:number;target?:number;text?:string;mediaKey?:string;ready?:boolean};
export const prices=[100,200,300,400];
export const authSeat=(s:Room,id:string)=>s.players.findIndex(p=>p.id===id);
export const create=(id:string,name:string,max:number,bonus:number,rules?:Rules,seed?:number):Room=>({
 phase:"lobby",players:[{id,name,points:0,wager:null,final:null}],picker:0,seen:[],clue:null,deadline:0,openAt:0,bonus,max,rules,arena:seed===undefined?undefined:{seed,round:0,roundBaseline:[]}});
const BAD="Этот ход сейчас недоступен.";
const points=(s:Room,pos:number,delta:number)=>s.players[pos].points+=delta;
const rowSize=(s:Room)=>s.arena?5:prices.length;
const priceAt=(s:Room,index:number)=>s.arena?(s.arena.round+1)*100*(index+1):prices[index];
const size=(s:Room,d:Deck)=>d.rounds.length*rowSize(s);
const getQuestion=(s:Room,deck:Deck,cell:number)=>deck.rounds[Math.floor(cell/rowSize(s))].cells[cell%rowSize(s)];
const answerKey=(text:string)=>text.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu,"");
const modOptions=(s:Room)=>s.rules as ArenaRules|undefined;
const bidMax=(s:Room,i:number)=>Math.max(s.clue!.value,s.players[i].points);
const penalty=(s:Room)=>s.clue?.twist==="auction"||(s.rules?.penalty!==false&&s.clue?.twist!=="free"&&s.clue?.twist!=="race");
const soloTwist=(s:Room)=>["gift","auction","comeback"].includes(s.clue?.twist??"");
function beforeReading(s:Room,_now:number) {
 if((modOptions(s)?.catalog??0)<6)return;
 s.reading=true;s.openAt=0;s.deadline=0;
}
// Only freshly capability-negotiated TUSNYA arena rooms use this gate.
const MEDIA_WAIT_MS=60_000;
function mediaEpoch(s:Room,d:Deck):string|undefined {
 if(s.mediaSync!==1||!s.reading||!s.clue||!s.arena)return;
 const q=getQuestion(s,d,s.clue.cell),file=q.photo??q.media?.file;
 // Every pinned photo including legacy hybrid; opaque pilots already have a
 // playback-complete client acknowledgement. Final/nonopaque playback unchanged.
 if(!file||(!q.photo&&!/^media\/v16\/m-[a-f0-9]{14}\.(mp3|mp4)$/.test(file)))return;
 return s.arena.round+":"+s.clue.cell+":"+file;
}
function syncMediaWait(s:Room,d:Deck,now:number){
 if(s.mediaSync!==1)return;
 const key=mediaEpoch(s,d);
 if(!key){delete s.mediaWait;return;}
 if(s.mediaWait?.key!==key)s.mediaWait={key,ready:[],expiresAt:now+MEDIA_WAIT_MS};
}
function activeMediaWait(s:Room,d:Deck){
 const key=mediaEpoch(s,d);return key&&s.mediaWait?.key===key?s.mediaWait:undefined;
}
function finishReading(s:Room,now:number) {
 s.reading=undefined;
 s.openAt=s.phase==="answer"?now+650:now;
 const r=s.rules;
 s.deadline=now+1000*(s.phase==="buzz"?(r?.buzz??15):s.phase==="final"?(r?.final??40):(r?.answer??30));
}
function exclusive(s:Room,seat:number,now:number,read=false) {
 s.phase="answer";s.clue!.winner=seat;s.openAt=(modOptions(s)?.catalog??0)>=6?now+650:0;s.deadline=now+(s.rules?s.rules.answer*1000:11500);
 if(read)beforeReading(s,now);
}
function shared(s:Room,now:number,read=false) {
 s.phase="buzz";s.openAt=now+3000;s.deadline=s.openAt+(s.rules?s.rules.buzz*1000:15500);
 if(read)beforeReading(s,now);
}
function finishBids(s:Room,now:number){
 const c=s.clue!;
 const rank=(c.bids??[]).map((stake,seat)=>({stake:stake??0,seat})).filter(x=>x.stake>0).sort((a,b)=>b.stake-a.stake||(a.seat===s.picker?-1:b.seat===s.picker?1:a.seat-b.seat));
 if(rank.length){c.value=rank[0].stake;exclusive(s,rank[0].seat,now,true);}
 else{c.twist=undefined;shared(s,now,true);}
}
const canPick=(s:Room,seat:number)=>seat===s.picker||(!s.arena&&seat===0);
function reveal(s:Room,d:Deck,now:number,outcome:"right"|"missed"|"timeout") {s.phase="reveal";s.deadline=s.rules?.review==="host"||predictionReveal(getQuestion(s,d,s.clue!.cell))?0:now+(s.rules?10000:6500);s.openAt=0;s.clue!.outcome=outcome;}
function retry(s:Room,d:Deck,now:number) {
 const c=s.clue!;
 if(c.tried.length===s.players.length){reveal(s,d,now,"missed");return;}
 c.window++;c.winner=null;c.selection=null;c.written=null;
 s.phase="buzz";s.openAt=now+2400;s.deadline=s.openAt+(s.rules?s.rules.buzz*1000:8000);
}
function finalStart(s:Room,now:number) {
 s.players.forEach(p=>{p.wager??=0;});
 s.phase="final";s.deadline=now+(s.rules?s.rules.final*1000:28000);s.openAt=now;beforeReading(s,now);
}
function finalize(s:Room,d:Deck){
 s.players.forEach(p=>p.points+=(p.final===d.final.correct?1:-1)*(p.wager??0));
 s.phase="end";s.deadline=0;s.openAt=0;
}
function next(s:Room,d:Deck,now:number){
 if(s.seen.length===size(s,d)){
  if(s.arena&&s.arena.round<2){s.phase="break";s.deadline=0;}
  else{s.phase="wager";s.deadline=now+26000;}
 }
 else {s.phase="board";s.deadline=0;}
 s.clue=null;s.openAt=0;
}
export function normalize(s:Room,d:Deck,now:number):boolean{
 const media=activeMediaWait(s,d);if(media&&media.expiresAt<=now){s.reading=undefined;reveal(s,d,now,"missed");syncMediaWait(s,d,now);return true;}
 if(!s.deadline||s.deadline>now)return false;
 const when=s.deadline;
 switch(s.phase){
  case "gift": exclusive(s,(s.picker+1)%s.players.length,when,true);break;
  case "bid": finishBids(s,when);break;
  case "race":
  case "buzz": reveal(s,d,when,"timeout"); break;
  case "answer": {
   const c=s.clue!;const w=c.winner!;
   c.tried.push(w);c.lastName=s.players[w].name;s.players[w].streak=0;if(penalty(s))points(s,w,-c.value);
   if(soloTwist(s))reveal(s,d,when,"timeout");else retry(s,d,when);break;
  }
  case "reveal": next(s,d,when);break;
  case "wager": finalStart(s,when);break;
  case "final": finalize(s,d);break;
  default:return false;
 }
 syncMediaWait(s,d,now);
 if(s.deadline&&s.deadline<=now)normalize(s,d,now);
 return true;
}
type Change={room:Room;changed:boolean;error?:string};
export function apply(source:Room, actor:string,a:Action,d:Deck,now:number):Change{
 const s=structuredClone(source); let changed=normalize(s,d,now);
 const out=(error?:string):Change=>{if(changed)syncMediaWait(s,d,now);return {room:s,changed,error};};
 let seat=authSeat(s,actor);
 if(s.phase==="closed")return out("Комната закрыта.");
 if(a.type==="join"){
  if(seat>=0)return out();
  if(s.phase!=="lobby"||s.players.length>=s.max)return out("Комната уже играет или в ней нет места.");
  if(!a.name)return out("Введи имя.");
  s.players.push({id:actor,name:a.name,points:0,wager:null,final:null});changed=true;return out();
 }
 if(seat<0)return out("Сначала войди по коду.");
 if(a.type==="state")return out();
 if(a.type==="close"&&seat===0){s.phase="closed";s.deadline=0;s.openAt=0;s.reading=undefined;changed=true;return out();}
 if(a.type==="start"&&seat===0&&s.phase==="lobby"&&s.players.length>=2){s.phase="board";if(s.arena)s.arena.roundBaseline=s.players.map(p=>p.points);changed=true;return out();}
 if(s.arena&&["pick","buzz","answer","next","round","pass","gift","bid","dj-start","dj-skip","read-done","media-skip","media-ready"].includes(a.type)&&a.round!==s.arena.round)return out("Раунд уже сменился. Смотри актуальное табло.");
 if(s.mediaSync===1&&a.type==="media-ready"){
  const gate=activeMediaWait(s,d);if(!gate||a.cell!==s.clue?.cell||a.mediaKey!==gate.key||a.ready!==true)return out("Медиа-вопрос уже сменился.");
  if(gate.ready.includes(seat))return out();gate.ready.push(seat);changed=true;return out();
 }
 if(s.mediaSync===1&&a.type==="media-skip"){
  const gate=activeMediaWait(s,d);if(seat!==0||!gate||a.cell!==s.clue?.cell||a.mediaKey!==gate.key)return out("Пропустить можно только текущую медиа-подсказку до ответа.");
  s.reading=undefined;reveal(s,d,now,"missed");changed=true;return out();
 }
 if(a.type==="media-skip"&&seat===0&&(modOptions(s)?.catalog===25||modOptions(s)?.catalog===26||modOptions(s)?.catalog===27||modOptions(s)?.catalog===28||modOptions(s)?.catalog===29||modOptions(s)?.catalog===30||modOptions(s)?.catalog===31||modOptions(s)?.catalog===32||modOptions(s)?.catalog===33||modOptions(s)?.catalog===34||modOptions(s)?.catalog===35||modOptions(s)?.catalog===36||modOptions(s)?.catalog===37||modOptions(s)?.catalog===38||modOptions(s)?.catalog===39||modOptions(s)?.catalog===40||modOptions(s)?.catalog===41||modOptions(s)?.catalog===42||modOptions(s)?.catalog===43||modOptions(s)?.catalog===44||modOptions(s)?.catalog===45||modOptions(s)?.catalog===46||modOptions(s)?.catalog===47||modOptions(s)?.catalog===48||modOptions(s)?.catalog===49||modOptions(s)?.catalog===50||modOptions(s)?.catalog===51||modOptions(s)?.catalog===52||modOptions(s)?.catalog===53||modOptions(s)?.catalog===54)&&s.clue&&a.cell===s.clue.cell&&["buzz","answer","race"].includes(s.phase)){
  const q=getQuestion(s,d,s.clue.cell);if((q.photo??q.media?.file)?.startsWith("media/v16/")){s.reading=undefined;reveal(s,d,now,"missed");changed=true;return out();}
 }
 if(s.reading){
  if(a.type==="read-done"&&seat===0&&(s.clue?s.clue.cell===a.cell:s.phase==="final")){
   const gate=activeMediaWait(s,d);if(gate&&(a.mediaKey!==gate.key||!s.players.every((_,i)=>gate.ready.includes(i))))return out("Дождись готовности всех игроков или пропусти вопрос.");
   finishReading(s,now);changed=true;return out();
  }
  return out("Сначала ведущий дочитает вопрос.");
 }
 if(a.type==="round"&&s.arena&&s.phase==="break"&&(seat===0||seat===s.picker)){
  s.arena.round++;s.arena.roundBaseline=s.players.map(p=>p.points);s.seen=[];s.phase="board";changed=true;return out();
 }
 if(a.type==="pass"&&s.arena&&s.phase==="board"&&seat===s.picker){
  s.picker=(s.picker+1)%s.players.length;changed=true;return out();
 }
 if(a.type==="pick"&&s.phase==="board"&&canPick(s,seat)&&Number.isInteger(a.cell)&&a.cell!>=0&&a.cell!<size(s,d)&&!s.seen.includes(a.cell!)){
  const cell=a.cell!;
  const doubleCell=s.arena?(s.arena.seed+s.arena.round*17)%size(s,d):s.bonus;
  const doubled=s.rules?.bonus!==false&&cell===doubleCell;
  const config=modOptions(s);
  const roster:Twist[]=["gift","auction","free","race","wild","comeback"];
  const variant=config?.variety===true&&s.arena;
  const stride=variant&&((s.arena!.seed+s.arena!.round)%2===1)?size(s,d)-1:1;
  const order=variant?Array.from({length:6},(_,i)=>[roster[(i+((s.arena!.seed>>>9)%6)+s.arena!.round)%6],(i+1)*stride] as const):([["gift",3],["auction",7],["free",11]] as const);
  const clueQuestion=getQuestion(s,d,cell);
  const dj=Boolean(clueQuestion.djUrl);
  const twist=!dj&&s.arena&&config?.twists===true?order.find(([,offset])=>(doubleCell+offset)%size(s,d)===cell)?.[0]:undefined;
  const specialOffset=(cell+size(s,d)-doubleCell)%size(s,d);
  const extraSlot=[2,5,8,11,14,17,20,23].indexOf(specialOffset);
  const partyMod=!dj&&!twist&&s.arena&&(config?.catalog??0)>=6&&config?.twists===true&&extraSlot>=0
    ?partyModifierAt(s.arena.seed,s.arena.round*8+extraSlot,s.players.length,{timer:true,streak:true}).id:undefined;
  const rawPrice=priceAt(s,cell%rowSize(s));
  const wildScale=twist==="wild"?[0.5,1.5,2][((s.arena!.seed>>>16)+cell+s.arena!.round)%3]:1;
  const price=rawPrice*(doubled?2:1)*wildScale;
  s.seen.push(cell);s.clue={cell,window:1,winner:null,tried:dj?[0]:[],lastName:null,selection:null,value:price,rawPrice:twist==="wild"?rawPrice:undefined,doubled,twist,
   typed:!dj&&config?.typed===true&&clueQuestion.typed===true,
   ...(dj?{dj:true as const}:{}),
   ...(partyMod?{partyMod}:{}),
   ...(twist==="auction"?{bids:s.players.map(()=>null)}:{})};
  if(dj){s.phase="buzz";s.openAt=0;s.deadline=now+90000;}
  else if(twist==="gift"||twist==="auction"){s.phase=twist==="gift"?"gift":"bid";s.openAt=0;s.deadline=now+25000;}
  else if(twist==="comeback"){
   const ranks=s.players.map((p,i)=>({i,points:p.points})).sort((a,b)=>a.points-b.points||Number(a.i===s.picker)-Number(b.i===s.picker)||a.i-b.i);
   exclusive(s,ranks[0].i,now,true);
  } else if(twist==="race"){s.phase="race";s.openAt=now+3000;s.deadline=s.openAt+(s.rules?.answer??30)*1000;beforeReading(s,now);}
  else shared(s,now,true);
  changed=true;return out();
 }
 const c=s.clue;
 if(c?.dj&&s.phase==="buzz"&&seat===0&&a.cell===c.cell){
  if(a.type==="dj-start"&&!s.openAt){shared(s,now);changed=true;return out();}
  if(a.type==="dj-skip"){reveal(s,d,now,"missed");changed=true;return out();}
 }
 if(a.type==="gift"&&s.phase==="gift"&&c&&seat===s.picker&&Number.isInteger(a.target)&&a.target!>=0&&a.target!<s.players.length&&a.target!==seat){
  exclusive(s,a.target!,now,true);changed=true;return out();
 }
 if(a.type==="bid"&&s.phase==="bid"&&c?.bids&&c.bids[seat]===null&&Number.isInteger(a.amount)&&a.amount!>=0&&a.amount!<=bidMax(s,seat)&&(a.amount===0||a.amount!>=c.value)){
  c.bids[seat]=a.amount!;if(c.bids.every(x=>x!==null))finishBids(s,now);changed=true;return out();
 }
 if(a.type==="buzz"&&s.phase==="answer"&&c&&a.cell===c.cell&&a.window===c.window&&c.winner===seat)return out();
 if(a.type==="buzz"&&s.phase==="buzz"&&c&&a.cell===c.cell&&a.window===c.window&&!c.tried.includes(seat)){
  if(now<s.openAt||(c.dj&&!s.openAt))return out("Кнопка ещё не открылась.");
  exclusive(s,seat,now);changed=true;return out();
 }
 if(a.type==="answer"&&c&&a.cell===c.cell&&a.window===c.window&&((s.phase==="answer"&&c.winner===seat)||(s.phase==="race"&&now>=s.openAt&&!c.tried.includes(seat)))){
  if(s.phase==="answer"&&now<s.openAt)return out("Сначала отпусти кнопку и выбери ответ.");
  const q=getQuestion(s,d,c.cell);
  if(c.typed?(!a.text||!answerKey(a.text)):(!Number.isInteger(a.choice)||a.choice!<0||a.choice!>=4))return out("Сначала дай ответ.");
  const right=c.typed?[q.choices[q.correct],...(q.aliases??[])].some(x=>answerKey(x)===answerKey(a.text!)):a.choice===q.correct;
  c.tried.push(seat);
  if(s.phase!=="race"||right){c.lastName=s.players[seat].name;c.selection=c.typed?null:a.choice!;c.written=c.typed?a.text!.slice(0,120):null;}
  const baseDelta=right?c.value:penalty(s)?-c.value:0;
  if(baseDelta)points(s,seat,baseDelta);changed=true;
  const extra=c.partyMod?partyById.get(c.partyMod):undefined;
  if(extra&&!c.partySettled&&((extra.trigger==="correct")===right)){
   const opponent=Number.isInteger(a.target)&&a.target!==seat?s.players[a.target!]?.id:undefined;
   const result=settlePartyModifier(extra,{
    players:s.players,answererId:actor,opponentId:opponent,questionValue:c.value,correct:right,
    baseDelta,remainingMs:Math.max(0,s.deadline-now),streakBefore:s.players[seat].streak??0,
   });
   if(result.consumed){
    c.partySettled=true;
    c.partyEffects=result.effects.map(e=>({seat:authSeat(s,e.id),delta:e.delta}));
    result.players.forEach((p,i)=>{s.players[i].points=p.points;});
   }
  }
  if(right){
   const p=s.players[seat];p.correct=(p.correct??0)+1;p.streak=(p.streak??0)+1;p.best=Math.max(p.best??0,p.streak);
   s.picker=seat;c.winner=seat;reveal(s,d,now,"right");
  } else{s.players[seat].streak=0;if(s.phase==="race"){if(c.tried.length===s.players.length)reveal(s,d,now,"missed");}else if(soloTwist(s))reveal(s,d,now,"missed");else retry(s,d,now);}
  return out();
 }
 if(a.type==="next"&&s.phase==="reveal"&&(seat===0||seat===s.picker)){next(s,d,now);changed=true;return out();}
 if(a.type==="wager"&&s.phase==="wager"&&s.players[seat].wager===null&&Number.isInteger(a.amount)&&a.amount!>=0&&a.amount!<=Math.max(0,s.players[seat].points)){
  s.players[seat].wager=a.amount!;if(s.players.every(p=>p.wager!==null))finalStart(s,now);
  changed=true;return out();
 }
 if(a.type==="final"&&s.phase==="final"&&s.players[seat].final===null&&Number.isInteger(a.choice)&&a.choice!>=0&&a.choice!<4){
  s.players[seat].final=a.choice!;if(s.players.every(p=>p.final!==null))finalize(s,d);
  changed=true;return out();
 }
 return out(a.type==="buzz"?"Не успел. Следи за табло.":BAD);
}
export function view(s:Room,d:Deck,actor:string,code:string,rev:number,now:number){
 const me=authSeat(s,actor);
 const finalPhase=["final","end"].includes(s.phase);
 const c=s.clue;
 const q=finalPhase?d.final:c&&s.phase!=="gift"&&s.phase!=="bid"?getQuestion(s,d,c.cell):null;
 const revealed=s.phase==="end"||s.phase==="reveal";
 const resultMedia=predictionReveal(q);
 const partyMod=c?.partyMod?partyById.get(c.partyMod):undefined;
 const media=activeMediaWait(s,d);
 return {code,rev,now,phase:s.phase,me,host:me===0,max:s.max,picker:s.picker,seen:s.seen,
  players:s.players.map((p,i)=>({name:p.name,points:p.points,correct:p.correct??0,streak:p.streak??0,best:p.best??0,roundPoints:s.arena?p.points-(s.arena.roundBaseline[i]??p.points):undefined,ready:s.phase==="wager"?p.wager!==null:s.phase==="final"?p.final!==null:false,own:i===me,stake:s.phase==="end"?p.wager:undefined})),
  arena:s.arena?{round:s.arena.round+1,total:3}:undefined, prices:s.arena?Array.from({length:5},(_,i)=>priceAt(s,i)):undefined,
  themes:d.rounds.map(r=>r.name),finalTheme:d.finalTheme??"Умом дурь не понять",rules:s.rules,reading:s.reading,openAt:s.openAt,deadline:s.reading?0:s.deadline,...(s.mediaSync===1?{mediaSync:1 as const}:{}),...(media?{mediaGate:{key:media.key,ready:media.ready.length,total:s.players.length,expiresAt:media.expiresAt,...(me>=0?{ownReady:media.ready.includes(me)}:{})}}:{}),
  ownWager:s.players[me]?.wager??null,ownFinal:s.players[me]?.final!==null&&s.players[me]?.final!==undefined,
  clue:c?{partyMod:partyMod?{title:partyMod.title,description:partyMod.description,targeted:targeted.has(partyMod.id),spent:!!c.partySettled}:undefined,partyEffects:c.partyEffects,cell:c.cell,window:c.window,winner:c.winner,tried:c.tried,lastName:c.lastName,value:c.value,rawPrice:c.rawPrice,big:c.doubled??(c.cell===s.bonus),selection:revealed?c.selection:undefined,outcome:revealed?c.outcome:undefined,twist:c.twist,typed:c.typed,written:revealed?c.written:undefined,ownBid:c.bids?.[me],offered:c.bids?.filter(x=>x!==null).length,bidMax:s.phase==="bid"&&me>=0?bidMax(s,me):undefined}:null,
  question:q?{prompt:q.prompt,visual:q.visual,photo:q.photo,media:q.media,...(revealed&&resultMedia?{revealMedia:resultMedia}:{}),dj:!!c?.dj||undefined,djUrl:c?.dj&&me===0&&!revealed?q.djUrl:undefined,alt:resultMedia&&!revealed?undefined:(modOptions(s)?.catalog===27||modOptions(s)?.catalog===28||modOptions(s)?.catalog===29||modOptions(s)?.catalog===30||modOptions(s)?.catalog===31||modOptions(s)?.catalog===32||modOptions(s)?.catalog===33||modOptions(s)?.catalog===34||modOptions(s)?.catalog===35||modOptions(s)?.catalog===36||modOptions(s)?.catalog===37||modOptions(s)?.catalog===38||modOptions(s)?.catalog===39||modOptions(s)?.catalog===40||modOptions(s)?.catalog===41||modOptions(s)?.catalog===42||modOptions(s)?.catalog===43||modOptions(s)?.catalog===44||modOptions(s)?.catalog===45||modOptions(s)?.catalog===46||modOptions(s)?.catalog===47||modOptions(s)?.catalog===48||modOptions(s)?.catalog===49||modOptions(s)?.catalog===50||modOptions(s)?.catalog===51||modOptions(s)?.catalog===52||modOptions(s)?.catalog===53||modOptions(s)?.catalog===54)&&!revealed&&((q.photo??q.media?.file)?.startsWith("media/v16/")||(modOptions(s)?.catalog===33||modOptions(s)?.catalog===34||modOptions(s)?.catalog===35||modOptions(s)?.catalog===36||modOptions(s)?.catalog===37||modOptions(s)?.catalog===38||modOptions(s)?.catalog===39||modOptions(s)?.catalog===40||modOptions(s)?.catalog===41||modOptions(s)?.catalog===42||modOptions(s)?.catalog===43||modOptions(s)?.catalog===44||modOptions(s)?.catalog===45||modOptions(s)?.catalog===46||modOptions(s)?.catalog===47||modOptions(s)?.catalog===48||modOptions(s)?.catalog===49||modOptions(s)?.catalog===50||modOptions(s)?.catalog===51||modOptions(s)?.catalog===52||modOptions(s)?.catalog===53||modOptions(s)?.catalog===54)&&!!q.photo)?undefined:q.alt,credit:revealed?q.credit:undefined,source:revealed?q.source:undefined,license:revealed?q.license:undefined,reference:revealed?q.reference:undefined,
    choices:!(c?.dj&&!s.openAt&&s.phase==="buzz")&&!c?.typed&&(revealed||s.phase==="final"||(s.arena&&(s.phase==="buzz"||s.phase==="answer"||s.phase==="race"))||(s.phase==="answer"&&c?.winner===me))?q.choices:undefined,
    correct:revealed&&!c?.typed?q.correct:undefined,answer:revealed&&c?.typed?q.choices[q.correct]:undefined,explanation:revealed?q.explanation:undefined}:null};
}
