/** A shown timed card belongs to exactly one team, even when time expires or
 * the presenter ends the turn without scoring it. A committed advance may
 * already have consumed that card; never consume the next unseen card. */
export function consumeExposedCard(current:number,exposed:number|null,total:number):number{
 if(exposed===null||exposed<0||exposed>=total)return current;
 return Math.min(total,Math.max(current,exposed+1));
}
