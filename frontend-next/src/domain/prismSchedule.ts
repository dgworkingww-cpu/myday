import type { DayEntry } from "./day";
export function prismClock(t?:string):number|null{
  const m=/^([01]?\d|2[0-3]):([0-5]\d)$/.exec(t??"");
  return m?Number(m[1])*60+Number(m[2]):null;
}
export function weekRange(entries:DayEntry[]){
  const starts=entries.map(e=>e.carriedOver?0:prismClock(e.start)).filter((v):v is number=>v!==null);
  const ends=entries.map(e=>{const a=prismClock(e.start),b=prismClock(e.end);return a===null?null:e.carriedOver?b:b===null?a+30:b<a?1440:b;}).filter((v):v is number=>v!==null);
  const start=Math.max(0,Math.floor(Math.min(9*60,...starts)/180)*180);
  const end=Math.min(1440,Math.ceil(Math.max(21*60,...ends)/180)*180);
  const step=end-start>13*60?240:180;
  const ticks=Array.from({length:Math.floor((end-start)/step)+1},(_,i)=>start+i*step);
  if(ticks.at(-1)!==end)ticks.push(end);
  return {start,end,ticks};
}

/** Lay out the visible hit boxes as well as the actual times: a minimum
 *  visual height must not make adjacent records cover each other. */
export function layoutPrismWeekBlocks(entries: DayEntry[], start: number, end: number) {
  const minimum = (end - start) * .024;
  const sorted = entries.flatMap(e => {
    const from = prismClock(e.start), to = prismClock(e.end);
    if (from === null) return [];
    const a = e.carriedOver ? 0 : from;
    const finish = e.carriedOver ? (to ?? 30)
      : to !== null && to < from ? 1440 : Math.min(1440, to === null ? from + 30 : Math.max(to, from + 15));
    if (finish <= start || a >= end) return [];
    const top = Math.min(end-minimum, Math.max(start, a));
    return [{e,a:top,b:Math.min(end,Math.max(finish, top+minimum))}];
  }).sort((a,b)=>a.a-b.a||a.b-b.b);
  const blocks: Array<typeof sorted[number] & {lane:number; lanes:number}> = [];
  let active: number[] = [], clusterStart=0, clusterEnd=-1;
  const flush = () => {for(let i=clusterStart;i<blocks.length;i++)blocks[i].lanes=active.length;};
  for (const item of sorted) {
    if(item.a>=clusterEnd){flush();clusterStart=blocks.length;clusterEnd=-1;active=[];}
    let lane=active.findIndex(stop=>stop<=item.a);
    if(lane===-1)lane=active.length;
    active[lane]=item.b;clusterEnd=Math.max(clusterEnd,item.b);
    blocks.push({...item,lane,lanes:1});
  }
  flush();
  return blocks;
}

/** A tap selects a local wall-clock minute, never a date or 24:00. */
export function prismMinuteAt(y: number, height: number, start: number, end: number): number {
  const ratio = height > 0 && Number.isFinite(y) ? Math.min(1, Math.max(0, y / height)) : 0;
  const last = Math.min(1425, Math.floor((end - 1) / 15) * 15);
  return Math.max(start, Math.min(last, Math.round((start + ratio * (end - start)) / 15) * 15));
}

function occupiedMinutes(entry:DayEntry) {
  const a=prismClock(entry.start), b=prismClock(entry.end);
  if(a===null)return null;
  const start=entry.carriedOver?0:a;
  const end=entry.carriedOver?(b??0):b===null?Math.min(1440,a+30):b<a?1440:Math.max(a+1,b);
  return end>start?{start,end}:null;
}
export function prismSlotOverlaps(entries: DayEntry[], start: number, end: number): boolean {
  return entries.some(entry=>{
    const busy=occupiedMinutes(entry);
    return busy!==null&&busy.start<end&&busy.end>start;
  });
}

export type PrismSlot = { date:string; start:string; end:string };
export function readPrismSlot(value:unknown):PrismSlot|null {
  if(!value||typeof value!=="object")return null;
  const {date,start,end} = value as Partial<PrismSlot>;
  if(typeof date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(date)||typeof start!=="string"||typeof end!=="string")return null;
  const a=prismClock(start),b=prismClock(end);
  return a!==null&&b!==null&&a<b?{date,start,end}:null;
}
export function timeFromMinute(min:number):string {
  return String(Math.floor(min/60)).padStart(2,"0")+":"+String(min%60).padStart(2,"0");
}
export const prismPlannerHours = {start: 8*60, end: 22*60};
export function prismPlanDuration(required?:number) {
  return typeof required==="number"&&Number.isFinite(required)&&required>0 ? Math.ceil(required) : 25;
}
export function prismFreeSlots(entries:DayEntry[], from:number, required:number, limit=prismPlannerHours.end) {
  const size=prismPlanDuration(required);
  const result:Array<{start:number;end:number;free:number}>=[];
  let cursor=Math.max(prismPlannerHours.start,Math.ceil(from/5)*5);
  const timed=entries.flatMap(e=>occupiedMinutes(e)??[]).sort((a,b)=>a.start-b.start);
  const gap=(to:number)=>{
    const end=Math.min(to,limit);
    const start=Math.ceil(cursor/5)*5;
    if(end-start>=size)result.push({start,end:start+size,free:end-start});
  };
  for(const item of timed){if(item.start>cursor)gap(item.start);cursor=Math.max(cursor,item.end);}
  gap(limit);
  return result;
}
