import type { Rules } from "./rules.ts";
export type Question={prompt:string;choices:string[];correct:number;explanation:string;reference?:string;photo?:string;alt?:string;credit?:string;source?:string;license?:string};
export type Deck={rounds:{name:string;cells:Question[]}[];final:Question;finalTheme?:string};
type Phase="lobby"|"board"|"buzz"|"answer"|"reveal"|"wager"|"final"|"end"|"closed";
type Player={id:string;name:string;points:number;wager:number|null;final:number|null};
type ClueState={cell:number;window:number;winner:number|null;tried:number[];lastName:string|null;selection:number|null;value:number;outcome?:"right"|"missed"|"timeout"};
export type Room={phase:Phase;players:Player[];picker:number;seen:number[];clue:ClueState|null;deadline:number;openAt:number;bonus:number;max:number;rules?:Rules};
export type Action={type:string;name?:string;cell?:number;window?:number;choice?:number;amount?:number};
export const prices=[100,200,300,400];
export const authSeat=(s:Room,id:string)=>s.players.findIndex(p=>p.id===id);
export const create=(id:string,name:string,max:number,bonus:number,rules?:Rules):Room=>({
 phase:"lobby",players:[{id,name,points:0,wager:null,final:null}],picker:0,seen:[],clue:null,deadline:0,openAt:0,bonus,max,rules});
const BAD="Этот ход сейчас недоступен.";
const points=(s:Room,pos:number,delta:number)=>s.players[pos].points+=delta;
const size=(d:Deck)=>d.rounds.length*prices.length;
const getQuestion=(deck:Deck,cell:number)=>deck.rounds[Math.floor(cell/prices.length)].cells[cell%prices.length];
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
 if(s.seen.length===size(d)){s.phase="wager";s.deadline=now+26000;}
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
   c.tried.push(w);c.lastName=s.players[w].name;if(s.rules?.penalty!==false)points(s,w,-c.value);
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
 if(a.type==="start"&&seat===0&&s.phase==="lobby"&&s.players.length>=2){s.phase="board";changed=true;return out();}
 if(a.type==="pick"&&s.phase==="board"&&(seat===0||seat===s.picker)&&Number.isInteger(a.cell)&&a.cell!>=0&&a.cell!<size(d)&&!s.seen.includes(a.cell!)){
  const cell=a.cell!;
  s.seen.push(cell);s.clue={cell,window:1,winner:null,tried:[],lastName:null,selection:null,value:prices[cell%prices.length]*(cell===s.bonus?2:1)};
  s.phase="buzz";s.openAt=now+3000;s.deadline=s.openAt+(s.rules?s.rules.buzz*1000:15500);changed=true;return out();
 }
 const c=s.clue;
 if(a.type==="buzz"&&s.phase==="answer"&&c&&a.cell===c.cell&&a.window===c.window&&c.winner===seat)return out();
 if(a.type==="buzz"&&s.phase==="buzz"&&c&&a.cell===c.cell&&a.window===c.window&&!c.tried.includes(seat)){
  if(now<s.openAt)return out("Кнопка ещё не открылась.");
  c.winner=seat;s.phase="answer";s.openAt=0;s.deadline=now+(s.rules?s.rules.answer*1000:11500);changed=true;return out();
 }
 if(a.type==="answer"&&s.phase==="answer"&&c&&a.cell===c.cell&&a.window===c.window&&c.winner===seat&&Number.isInteger(a.choice)&&a.choice!>=0&&a.choice!<4){
  const right=a.choice===getQuestion(d,c.cell).correct;
  c.lastName=s.players[seat].name;c.selection=a.choice!;c.tried.push(seat);
  if(right||s.rules?.penalty!==false)points(s,seat,right?c.value:-c.value);changed=true;
  if(right){s.picker=seat;reveal(s,now,"right");}
  else retry(s,now);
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
 const q=finalPhase?d.final:c?getQuestion(d,c.cell):null;
 const revealed=s.phase==="end"||s.phase==="reveal";
 return {code,rev,now,phase:s.phase,me,host:me===0,max:s.max,picker:s.picker,seen:s.seen,
  players:s.players.map((p,i)=>({name:p.name,points:p.points,ready:s.phase==="wager"?p.wager!==null:s.phase==="final"?p.final!==null:false,own:i===me,stake:s.phase==="end"?p.wager:undefined})),
  themes:d.rounds.map(r=>r.name),finalTheme:d.finalTheme??"Умом дурь не понять",rules:s.rules,openAt:s.openAt,deadline:s.deadline,
  ownWager:s.players[me]?.wager??null,ownFinal:s.players[me]?.final!==null&&s.players[me]?.final!==undefined,
  clue:c?{cell:c.cell,window:c.window,winner:c.winner,tried:c.tried,lastName:c.lastName,value:c.value,big:c.cell===s.bonus,selection:revealed?c.selection:undefined,outcome:revealed?c.outcome:undefined}:null,
  question:q?{prompt:q.prompt,photo:q.photo,alt:q.alt,credit:revealed?q.credit:undefined,source:revealed?q.source:undefined,license:revealed?q.license:undefined,reference:revealed?q.reference:undefined,
    choices:revealed||s.phase==="final"||(s.phase==="answer"&&c?.winner===me)?q.choices:undefined,
    correct:revealed?q.correct:undefined,explanation:revealed?q.explanation:undefined}:null};
}
