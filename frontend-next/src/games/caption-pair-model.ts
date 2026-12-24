export type CaptionMode='classic'|'alternate';
export type CaptionEntry={owner:number;text:string;alternate?:string};
export type CaptionVote={voter:number;choice:number};
const normalize=(value:string)=>value.normalize('NFKC').trim().toLocaleLowerCase('ru').replace(/\s+/g,' ');
export function validCaption(mode:CaptionMode,text:string,alternate:string){return Boolean(normalize(text)&&text.trim().length<=120&&(mode==='classic'||normalize(alternate)&&alternate.trim().length<=120&&normalize(text)!==normalize(alternate)));}
export function addCaption(entries:readonly CaptionEntry[],count:number,owner:number,mode:CaptionMode,text:string,alternate:string):CaptionEntry[]|null{
 if(!Number.isInteger(owner)||owner<0||owner>=count||entries.length>=count||entries.some(e=>e.owner===owner)||!validCaption(mode,text,alternate))return null;
 return [...entries,{owner,text:text.trim(),...(mode==='alternate'?{alternate:alternate.trim()}:{})}];
}
export function addCaptionVote(votes:readonly CaptionVote[],entries:readonly CaptionEntry[],count:number,voter:number,choice:number):CaptionVote[]|null{
 if(entries.length!==count||votes.length>=count||!Number.isInteger(voter)||voter<0||voter>=count||votes.some(v=>v.voter===voter)||!Number.isInteger(choice)||(choice!==-1&&(!entries[choice]||entries[choice].owner===voter)))return null;
 return [...votes,{voter,choice}];
}
export function captionOutcome(votes:readonly CaptionVote[],entries:readonly CaptionEntry[],count:number):{totals:number[];winners:number[]}|null{
 if(entries.length!==count||votes.length!==count||new Set(entries.map(e=>e.owner)).size!==count||new Set(votes.map(v=>v.voter)).size!==count)return null;
 const totals=entries.map((_,i)=>votes.filter(v=>v.choice===i).length);const best=Math.max(0,...totals);
 return {totals,winners:best>0?totals.flatMap((v,i)=>v===best?[entries[i].owner]:[]):[]};
}
