import {normalizeQuickFeedback,quickCardId,type QuickFeedback} from "./quick-deck-history.ts";
import type {Category,Clue,Game} from "./svoyak.ts";
type Board={groups:Category[];final:Clue};
export const LOCAL_BOARD_CANDIDATES=32;
export const LOCAL_RECENT_LIMIT=90;
/** The shared quick history normalizes punctuation; store only hashed IDs. */
export const localSeenId=(prompt:string)=>quickCardId(prompt).replaceAll("-"," ");
/** Only inspect the published catalogue prompts, never player answers, scores or names. */
export function localBoardRatingScore(board:Board,ratings:QuickFeedback,recent:ReadonlySet<string>=new Set()):readonly [number,number,number,number]{
 let repeats=0,seen=0,boring=0,liked=0;for(const clue of [...board.groups.flatMap(group=>group.clues),board.final]){
  const rating=ratings[quickCardId(clue.prompt)];if(recent.has(localSeenId(clue.prompt)))seen++;if(rating==="repeat")repeats++;else if(rating==="boring")boring++;else if(rating==="great")liked++;
 }
 return [repeats,seen,boring,-liked];
}
function better(a:readonly number[],b:readonly number[]){for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]<b[i];}return false;}
/** Called only when creating a brand-new local game. The existing deterministic
 * catalogue selects each legal complete board; we merely compare bounded seeds.
 * No catalogue mutation, edition changes, theme substitutions or saved board reordering.
 * When no rating applies or all sampled boards tie, keep the original seed. */
export function preferLocalBoardSeed(base:Game,build:(game:Game)=>Board,raw:QuickFeedback,history:readonly string[]=[]):Game{
 const ratings=normalizeQuickFeedback(raw),recent=new Set(history.slice(-LOCAL_RECENT_LIMIT).filter(x=>/^q1 [a-f0-9]{16} [1-9][0-9]{0,2}$/.test(x)));if(!Object.keys(ratings).length&&!recent.size)return base;
 let best=base,bestScore=localBoardRatingScore(build(base),ratings,recent);
 for(let i=1;i<LOCAL_BOARD_CANDIDATES;i++){
  const candidate={...base,seed:(base.seed+Math.imul(i,0x9e3779b9))>>>0},score=localBoardRatingScore(build(candidate),ratings,recent);
  if(better(score,bestScore)){best=candidate;bestScore=score;}
 }
 return best;
}
