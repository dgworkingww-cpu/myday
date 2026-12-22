import type { Rules } from "./rules.ts";
export type Question={prompt:string;choices:string[];correct:number;explanation:string;reference?:string;visual?:string;photo?:string;alt?:string;credit?:string;source?:string;license?:string};
export type Deck={rounds:{name:string;cells:Question[]}[];final:Question;finalTheme?:string};
type Phase="lobby"|"board"|"buzz"|"answer"|"reveal"|"wager"|"final"|"end"|"closed"|"break";
type Player={id:string;name:string;points:number;wager:number|null;final:number|null;correct?:number;streak?:number;best?:number};
type ClueState={cell:number;window:number;winner:number|null;tried:number[];lastName:string|null;selection:number|null;value:number;doubled?:boolean;outcome?:"right"|"missed"|"timeout"};
export type Room={phase:Phase;players:Player[];picker:number;seen:number[];clue:ClueState|null;deadline:number;openAt:number;bonus:number;max:number;rules?:Rules;arena?:{seed:number;round:number;roundBaseline:number[]}};
export type Action={type:string;name?:string;cell?:number;window?:number;choice?:number;amount?:number;round?:number};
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
const canPick=(s:Room,seat:number)=>seat===s.picker||(!s.arena&&seat===0);
function reveal(s:Room,now:number,outcome:"right"|"missed"|"timeout") {s.phase="reveal";s.deadline=s.rules?.review==="host"?0:now+(s.rules?10000:6500);s.openAt=0;s.clue!.outcome=outcome;}
function retry(s:Room,now:number) {
 const c=s.clue!;
 if(c.tried.length===s.players.length){reveal(s,now,"missed");return;}
 c.window++;c.winner=null;c.selection=null;
 s.phase="buzz";s.openAt=now+2400;s.deadline=s.openAt+(s.rules?s.rules.buzz*1000:8000);
}
function finalStart(s:Room,now:number) {
 s.players.forEach(p=>{p.wager??=0;});
 s.phase="final";s.deadline=now+(s.rules?s.rules.final*1000:28000);s.openAt=now;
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
 if(!s.deadline||s.deadline>now)return false;
 const when=s.deadline;
 switch(s.phase){
  case "buzz": reveal(s,when,"timeout"); break;
  case "answer": {
   const c=s.clue!;const w=c.winner!;
   c.tried.push(w);c.lastName=s.players[w].name;s.players[w].streak=0;if(s.rules?.penalty!==false)points(s,w,-c.value);
   retry(s,when);break;
  }
  case "reveal": next(s,d,when);break;
  case "wager": finalStart(s,when);break;
  case "final": finalize(s,d);break;
  default:return false;
 }
 if(s.deadline&&s.deadline<=now)normalize(s,d,now);
 return true;
}
type Change={room:Room;changed:boolean;error?:string};
export function apply(source:Room, actor:string,a:Action,d:Deck,now:number):Change{
 const s=structuredClone(source); let changed=normalize(s,d,now);
 const out=(error?:string):Change=>({room:s,changed,error});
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
 if(a.type==="close"&&seat===0){s.phase="closed";s.deadline=0;s.openAt=0;changed=true;return out();}
 if(a.type==="start"&&seat===0&&s.phase==="lobby"&&s.players.length>=2){s.phase="board";if(s.arena)s.arena.roundBaseline=s.players.map(p=>p.points);changed=true;return out();}
 if(s.arena&&["pick","buzz","answer","next","round","pass"].includes(a.type)&&a.round!==s.arena.round)return out("Раунд уже сменился. Смотри актуальное табло.");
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
  s.seen.push(cell);s.clue={cell,window:1,winner:null,tried:[],lastName:null,selection:null,value:priceAt(s,cell%rowSize(s))*(doubled?2:1),doubled};
  s.phase="buzz";s.openAt=now+3000;s.deadline=s.openAt+(s.rules?s.rules.buzz*1000:15500);changed=true;return out();
 }
 const c=s.clue;
 if(a.type==="buzz"&&s.phase==="answer"&&c&&a.cell===c.cell&&a.window===c.window&&c.winner===seat)return out();
 if(a.type==="buzz"&&s.phase==="buzz"&&c&&a.cell===c.cell&&a.window===c.window&&!c.tried.includes(seat)){
  if(now<s.openAt)return out("Кнопка ещё не открылась.");
  c.winner=seat;s.phase="answer";s.openAt=0;s.deadline=now+(s.rules?s.rules.answer*1000:11500);changed=true;return out();
 }
 if(a.type==="answer"&&s.phase==="answer"&&c&&a.cell===c.cell&&a.window===c.window&&c.winner===seat&&Number.isInteger(a.choice)&&a.choice!>=0&&a.choice!<4){
  const right=a.choice===getQuestion(s,d,c.cell).correct;
  c.lastName=s.players[seat].name;c.selection=a.choice!;c.tried.push(seat);
  if(right||s.rules?.penalty!==false)points(s,seat,right?c.value:-c.value);changed=true;
  if(right){
   const p=s.players[seat];p.correct=(p.correct??0)+1;p.streak=(p.streak??0)+1;p.best=Math.max(p.best??0,p.streak);
   s.picker=seat;reveal(s,now,"right");
  } else{s.players[seat].streak=0;retry(s,now);}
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
 const q=finalPhase?d.final:c?getQuestion(s,d,c.cell):null;
 const revealed=s.phase==="end"||s.phase==="reveal";
 return {code,rev,now,phase:s.phase,me,host:me===0,max:s.max,picker:s.picker,seen:s.seen,
  players:s.players.map((p,i)=>({name:p.name,points:p.points,correct:p.correct??0,streak:p.streak??0,best:p.best??0,roundPoints:s.arena?p.points-(s.arena.roundBaseline[i]??p.points):undefined,ready:s.phase==="wager"?p.wager!==null:s.phase==="final"?p.final!==null:false,own:i===me,stake:s.phase==="end"?p.wager:undefined})),
  arena:s.arena?{round:s.arena.round+1,total:3}:undefined, prices:s.arena?Array.from({length:5},(_,i)=>priceAt(s,i)):undefined,
  themes:d.rounds.map(r=>r.name),finalTheme:d.finalTheme??"Умом дурь не понять",rules:s.rules,openAt:s.openAt,deadline:s.deadline,
  ownWager:s.players[me]?.wager??null,ownFinal:s.players[me]?.final!==null&&s.players[me]?.final!==undefined,
  clue:c?{cell:c.cell,window:c.window,winner:c.winner,tried:c.tried,lastName:c.lastName,value:c.value,big:c.doubled??(c.cell===s.bonus),selection:revealed?c.selection:undefined,outcome:revealed?c.outcome:undefined}:null,
  question:q?{prompt:q.prompt,visual:q.visual,photo:q.photo,alt:q.alt,credit:revealed?q.credit:undefined,source:revealed?q.source:undefined,license:revealed?q.license:undefined,reference:revealed?q.reference:undefined,
    choices:revealed||s.phase==="final"||(s.arena&&(s.phase==="buzz"||s.phase==="answer"))||(s.phase==="answer"&&c?.winner===me)?q.choices:undefined,
    correct:revealed?q.correct:undefined,explanation:revealed?q.explanation:undefined}:null};
}
