import {isTusnya} from "./game-brand.ts";
import {getTelegramWebApp} from "../platform/telegram.ts";

// This namespace is independent of every saved match and of online rooms.
// Names live on this device only, scoped to the currently opened Telegram profile.
const memory=new Map<string,string[]>();
export const companyKey=(id?:number)=>"tusnya:company:v1:"+(id?"user:"+id:"preview");
const id=()=>getTelegramWebApp()?.initDataUnsafe?.user?.id;
const key=()=>companyKey(id());
const storage=()=>id()?localStorage:sessionStorage;
const canonical=(s:string)=>s.normalize("NFC").trim().slice(0,24);
const nameKey=(s:string)=>s.toLocaleLowerCase("ru");
export function normalizeCompany(value:unknown):string[]|null{
 if(!Array.isArray(value)||value.length<2||value.length>10||!value.every(x=>typeof x==="string"))return null;
 const names=(value as string[]).map(canonical);
 return names.every(Boolean)&&new Set(names.map(nameKey)).size===names.length?names:null;
}
export function readCompany():string[]|null{
 if(!isTusnya())return null;
 const k=key();
 try{
  const raw=storage().getItem(k);
  if(raw!==null){const saved=normalizeCompany(JSON.parse(raw));return saved?[...saved]:null;}
 }catch{/* WebView private mode or unavailable storage. */}
 const fallback=memory.get(k);
 return fallback?[...fallback]:null;
}
export function saveCompany(names:readonly string[]):boolean{
 if(!isTusnya())return false;
 const valid=normalizeCompany([...names]);if(!valid)return false;
 const k=key();memory.set(k,valid);
 try{storage().setItem(k,JSON.stringify(valid));}catch{/* memory fallback */}
 return true;
}
export function clearCompany(){
 if(!isTusnya())return;
 const k=key();memory.delete(k);
 try{storage().removeItem(k);}catch{/* memory cleared */}
}
export function nextPlayerName(names:readonly string[]){
 const used=new Set(names.map(n=>nameKey(canonical(n))));let i=1;
 while(used.has(nameKey("Игрок "+i)))i++;
 return "Игрок "+i;
}
export function rosterForGame(minimum=3,defaultCount=minimum):string[]{
 const saved=readCompany(),names=saved??[];
 const count=Math.max(2,Math.min(10,saved?minimum:defaultCount));
 while(names.length<count)names.push(nextPlayerName(names));
 return names;
}
export function splitCompany(names:readonly string[],count:number):string[][]{
 const n=Math.max(2,Math.min(4,Math.floor(count)));
 return Array.from({length:n},(_,i)=>names.filter((_,seat)=>seat%n===i));
}
export function companyTeamNames(names:readonly string[],count:number,maxLength=22):string[]{
 const groups=splitCompany(names,count),used=new Set<string>();
 return groups.map((group,i)=>{
  const fallback="Команда "+(i+1),suffix=group.length>1?" +"+(group.length-1):"";
  let label=group[0]?group[0].slice(0,maxLength-suffix.length)+suffix:fallback;
  const original=label;let discriminator=i+1;while(used.has(nameKey(label))){const unique=" ·"+discriminator++;label=original.slice(0,maxLength-unique.length)+unique;}
  used.add(nameKey(label));return label;
 });
}
