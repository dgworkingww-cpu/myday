import type { Question } from "../engine.ts";

type Track=readonly [title:string,artist:string,url:string];
type Group=readonly [theme:string,tracks:readonly Track[]];
type Card={tier:number;q:Question};
const norm=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();

export function importChart(groups:readonly Group[],checked:string):Record<string,readonly Card[]>{
 const seenThemes=new Set<string>(), seenUrls=new Set<string>(), seenTitles=new Set<string>();
 return Object.fromEntries(groups.map(([theme,rows])=>{
  const name=norm(theme);
  if(!name||seenThemes.has(name)||rows.length!==5)throw new Error("Invalid chart theme");
  seenThemes.add(name);
  for(const [title,artist,url] of rows){
   const key=norm(title);
   if(!key||!artist.trim()||!/^https:\/\/zvuk\.com\/track\/[1-9]\d+$/.test(url)||seenUrls.has(url)||seenTitles.has(key))throw new Error("Invalid or repeated chart track: "+title);
   seenUrls.add(url);seenTitles.add(key);
  }
  return [theme,rows.map(([title,artist,url],i)=>({tier:i+1,q:{
    prompt:"Угадай песню по фрагменту.",choices:[title,...[1,2,3].map(offset=>rows[(i+offset)%rows.length][0])],correct:0,
    reference:url,djUrl:url,explanation:title+" · "+artist+". Дневной топ «Звука», "+checked+".",
  }}))];
 }));
}
