export type CaptionMode='classic'|'alternate'|'author';
export type CaptionEntry={owner:number;text:string;alternate?:string};
export type CaptionVote={voter:number;choice:number};
const normalize=(value:string)=>value.normalize('NFKC').trim().toLocaleLowerCase('ru').replace(/\s+/g,' ');
export function validCaption(mode:CaptionMode,text:string,alternate:string){return Boolean(normalize(text)&&text.trim().length<=120&&(mode!=='alternate'||normalize(alternate)&&alternate.trim().length<=120&&normalize(text)!==normalize(alternate)));}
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

// Shuffled entries determine a random cycle. Each player receives precisely one
// other player's caption, and each caption is assigned once per round.
export function captionAuthorTarget(entries:readonly CaptionEntry[],count:number,voter:number):CaptionEntry|undefined{
 if(count<3||entries.length!==count||new Set(entries.map(e=>e.owner)).size!==count||entries.some(e=>!Number.isInteger(e.owner)||e.owner<0||e.owner>=count))return undefined;
 const own=entries.findIndex(e=>e.owner===voter);return own<0?undefined:entries[(own+1)%count];
}
export function addCaptionGuess(guesses:readonly CaptionVote[],entries:readonly CaptionEntry[],count:number,voter:number,choice:number):CaptionVote[]|null{
 if(!captionAuthorTarget(entries,count,voter)||guesses.length>=count||guesses.some(g=>g.voter===voter)||!Number.isInteger(choice)||(choice!==-1&&(choice<0||choice>=count||choice===voter)))return null;
 return [...guesses,{voter,choice}];
}
export function captionAuthorOutcome(guesses:readonly CaptionVote[],entries:readonly CaptionEntry[],count:number):{correct:number[];guessed:number}|null{
 if(guesses.length!==count||new Set(guesses.map(g=>g.voter)).size!==count)return null;
 let accepted:CaptionVote[]=[];const correct:number[]=[];
 for(const g of guesses){const next=addCaptionGuess(accepted,entries,count,g.voter,g.choice);if(!next)return null;accepted=next;
  const target=captionAuthorTarget(entries,count,g.voter)!;
  // Coincidentally identical captions are ambiguous: any matching other author
  // is accepted rather than marking an inherently unresolvable guess wrong.
  if(g.choice>=0&&entries.some(e=>e.owner===g.choice&&normalize(e.text)===normalize(target.text)))correct.push(g.voter);
 }
 return {correct,guessed:guesses.filter(g=>g.choice>=0).length};
}
