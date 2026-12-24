/** Versioned seven-factor editorial estimate. Not a player rating or proof of comedy. */
export const EDITORIAL_WEIGHTS={emotional:25,category:20,originality:15,relevance:15,natural:10,clarity:10,replay:5} as const;
export type EditorialRatings={ [K in keyof typeof EDITORIAL_WEIGHTS]:number };
export function assertEditorialRatings(r:EditorialRatings):void {
 for(const k of Object.keys(EDITORIAL_WEIGHTS) as (keyof EditorialRatings)[]){
  if(!Number.isInteger(r[k])||r[k]<1||r[k]>5)throw new RangeError("Invalid editorial factor: "+k);
 }
}
export function scoreEditorial(r:EditorialRatings):number{
 assertEditorialRatings(r);
 return (Object.keys(EDITORIAL_WEIGHTS) as (keyof EditorialRatings)[]).reduce((sum,k)=>sum+r[k]*EDITORIAL_WEIGHTS[k],0)/50;
}
/** A human-editor review threshold. This does not imply real-player approval. */
export function passesEditorialThreshold(r:EditorialRatings,minimum=8):boolean {
 if(!Number.isFinite(minimum)||minimum<0||minimum>10)throw new RangeError("Invalid editorial threshold");
 return scoreEditorial(r)>=minimum;
}
