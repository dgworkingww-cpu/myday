export type CatalogPrefs={recent:string[];favorites:string[];autoSort?:boolean;seasonal?:boolean;lastMood?:string};
export const catalogKeys=["svoyak","flag","sync","identity","spy","charades","who","truth","five","alias","never","lie","imposter","phone","wrong","auction","court","caption","ranking","story"] as const;
const allowed=new Set<string>(catalogKeys);
export const catalogPreferenceKey=(userId?:number)=>"tusnya:catalog:v1:"+(userId?"user:"+userId:"preview");
export function normalizeCatalogPrefs(raw:unknown):CatalogPrefs{
 const obj=raw&&typeof raw==="object"?raw as Partial<CatalogPrefs>:{};
 const clean=(list:unknown)=>Array.isArray(list)?Array.from(new Set(list.filter((key):key is string=>typeof key==="string"&&allowed.has(key)))):[];
 return {recent:clean(obj.recent),favorites:clean(obj.favorites),autoSort:obj.autoSort!==false,seasonal:obj.seasonal!==false,...(typeof obj.lastMood==="string"?{lastMood:obj.lastMood}:{})};
}
export function catalogOpen(prefs:CatalogPrefs,key:string,mood?:string):CatalogPrefs{
 if(!allowed.has(key))return prefs;
 return {...prefs,recent:[key,...prefs.recent.filter(x=>x!==key)],...(mood?{lastMood:mood}:{})};
}
export function catalogFavorite(prefs:CatalogPrefs,key:string):CatalogPrefs{
 if(!allowed.has(key))return prefs;
 return {...prefs,favorites:prefs.favorites.includes(key)?prefs.favorites.filter(x=>x!==key):[...prefs.favorites,key]};
}
export function catalogSort<T extends string>(keys:readonly T[],recent:readonly string[],favorites:readonly string[]=[],autoSort=true):T[]{
 const rank=new Map(recent.map((key,index)=>[key,index])),pinned=new Set(favorites);
 return [...new Set(keys)].sort((a,b)=>Number(pinned.has(b))-Number(pinned.has(a))||(autoSort?(rank.get(a)??Infinity)-(rank.get(b)??Infinity):0));
}
export const GAME_LAUNCHED_EVENT="tusnya:game-launched";
export function markGameLaunched(id:string,mood?:string){
 if(typeof window!=="undefined"&&window.TUSNYA_APP&&allowed.has(id))window.dispatchEvent(new CustomEvent(GAME_LAUNCHED_EVENT,{detail:{id,mood}}));
}
export const seasonalEnabled=()=>typeof document==="undefined"||document.documentElement.dataset.tusnyaSeason!=="off";
export const defaultTusnyaMood=(): "holiday"|"party"=>seasonalEnabled()?"holiday":"party";
const ordinaryGames=new Set(catalogKeys);
export function tusnyaGameArt(id:string,seasonal=seasonalEnabled()){
 return import.meta.env.BASE_URL+"tusnya/"+(!seasonal&&ordinaryGames.has(id as typeof catalogKeys[number])?"games-classic/":"games/")+id+".webp";
}
export function catalogSearch(text:string,query:string){
 const norm=(value:string)=>value.toLocaleLowerCase("ru").replace(/ё/g,"е").trim();
 const haystack=norm(text);return norm(query).split(/\s+/).every(word=>haystack.includes(word));
}
const memory=new Map<string,CatalogPrefs>();
export function readCatalogPreferences(userId?:number):CatalogPrefs{
 const key=catalogPreferenceKey(userId);
 try{const raw=(userId?localStorage:sessionStorage).getItem(key);if(raw!==null)return normalizeCatalogPrefs(JSON.parse(raw));}catch{/* restricted storage */}
 return normalizeCatalogPrefs(memory.get(key));
}
export function writeCatalogPreferences(prefs:CatalogPrefs,userId?:number){
 const key=catalogPreferenceKey(userId),copy=normalizeCatalogPrefs(prefs);memory.set(key,copy);
 try{(userId?localStorage:sessionStorage).setItem(key,JSON.stringify(copy));}catch{/* memory fallback */}
}

export type RecommendationMood="any"|"party"|"memes"|"smart"|"spicy"|"holiday";
const recommendationPools:Record<RecommendationMood,readonly string[]>={
 any:["svoyak","flag","sync","truth","charades","auction","spy","who"],
 party:["who","truth","never","charades","flag","court","sync"],
 memes:["caption","wrong","charades","story","phone","imposter"],
 smart:["svoyak","auction","alias","spy","ranking","identity","imposter"],
 spicy:["truth","never","flag","who","ranking","court"],
 holiday:["svoyak","caption","charades","who","story","sync","auction"]
};
export function recommendGames(people:number,time:"short"|"long"|"any",mood:RecommendationMood):string[]{
 const min=(id:string)=>["svoyak","flag","sync","identity"].includes(id)?2:["charades","alias"].includes(id)?4:3;
 const max=(id:string)=>id==="svoyak"?4:10;
 const quick=new Set(["flag","sync","five","wrong","charades","truth","never","who","ranking","identity","caption"]);
 const fits=(id:string)=>people>=min(id)&&people<=max(id);
 const pool=recommendationPools[mood].filter(fits);
 const timed=time==="any"?pool:pool.filter(id=>quick.has(id)===(time==="short"));
 return (timed.length?timed:pool).slice(0,3);
}
