/**
 * Shared versioned TUSNYA selection engine. No network, persistence or UI coupling.
 * Catalog metadata is editorial; reactions are separate runtime inputs.
 * Caller must keep sensitive answer keys/server-only payloads out of public views.
 */
export const TAXONOMY_VERSION = 1 as const;
export const TOPICS = {
  humor: { label:"Угар",group:"Юмор" }, cringe:{label:"Кринж",group:"Юмор"}, absurd:{label:"Абсурд",group:"Юмор"},
  darkHumor:{label:"Чёрный юмор",group:"Юмор"}, secondhand:{label:"Испанский стыд",group:"Юмор"}, memes:{label:"Мемы",group:"Юмор"},
  stupid:{label:"Тупые ситуации",group:"Юмор"}, nonsense:{label:"Максимальный бред",group:"Юмор"},
  exes:{label:"Бывшие",group:"Отношения"}, flirting:{label:"Флирт",group:"Отношения"}, love:{label:"Любовь",group:"Отношения"},
  jealousy:{label:"Ревность",group:"Отношения"}, cheating:{label:"Измены",group:"Отношения"}, redFlags:{label:"Красные флаги",group:"Отношения"},
  greenFlags:{label:"Зелёные флаги",group:"Отношения"}, secretCrush:{label:"Тайные симпатии",group:"Отношения"},
  friendship:{label:"Дружба",group:"Компания"}, whoAmong:{label:"Кто из нас",group:"Компания"}, roast:{label:"Прожарка",group:"Компания"},
  secrets:{label:"Секреты",group:"Компания"}, betrayal:{label:"Предательство",group:"Компания"}, reputation:{label:"Репутация",group:"Компания"},
  provocations:{label:"Провокации",group:"Компания"}, opinion:{label:"Честное мнение",group:"Компания"},
  students:{label:"Студенчество",group:"Жизнь"}, work:{label:"Работа",group:"Жизнь"}, money:{label:"Деньги",group:"Жизнь"},
  parties:{label:"Тусовки",group:"Жизнь"}, socialMedia:{label:"Социальные сети",group:"Жизнь"}, chats:{label:"Переписки",group:"Жизнь"},
  parents:{label:"Родители",group:"Жизнь"}, childhood:{label:"Детство",group:"Жизнь"}, cars:{label:"Автомобили",group:"Жизнь"},
  newYear:{label:"Новый год",group:"Жизнь"},
  adult:{label:"18+",group:"Особое",adult:true}, hardcore:{label:"Жесть",group:"Особое"}, uncensored:{label:"Без цензуры",group:"Особое",adult:true},
  ethics:{label:"Моральные дилеммы",group:"Особое"}, psychology:{label:"Психология",group:"Особое"},
  midnight:{label:"После полуночи",group:"Особое",adult:true}, couples:{label:"Для двоих",group:"Особое"}, family:{label:"Семейный",group:"Особое"},
  bawdy:{label:"Пошлость",group:"18+ · Темы",adult:true}, intimateSecrets:{label:"Интимные секреты",group:"18+ · Темы",adult:true},
  adultExes:{label:"Бывшие",group:"18+ · Темы",adult:true}, adultFlirt:{label:"Флирт",group:"18+ · Темы",adult:true},
  adultCrush:{label:"Тайные симпатии",group:"18+ · Темы",adult:true}, badDate:{label:"Позорные свидания",group:"18+ · Темы",adult:true},
  adultChats:{label:"Переписки",group:"18+ · Темы",adult:true}, adultJealousy:{label:"Ревность",group:"18+ · Темы",adult:true},
  adultCheating:{label:"Измены",group:"18+ · Темы",adult:true}, awkwardConfession:{label:"Неловкие признания",group:"18+ · Темы",adult:true},
  dirtyHumor:{label:"Грязный юмор",group:"18+ · Темы",adult:true}, adultRedFlags:{label:"Красные флаги",group:"18+ · Темы",adult:true},
  doNotTell:{label:"Никому не рассказывай",group:"18+ · Темы",adult:true}, afterDark:{label:"После полуночи",group:"18+ · Темы",adult:true},
  noBrakes:{label:"Без тормозов",group:"18+ · Темы",adult:true},
} as const;
export type TopicId=keyof typeof TOPICS;
export const INTENSITY_LABELS={1:"Приличные люди",2:"Уже интересно",3:"Пошла жара",4:"Без тормозов",5:"Полный пиздец"} as const;
export type Intensity=keyof typeof INTENSITY_LABELS;
export const GAME_IDS=["truth","dare","never","who","lie","five","charades","alias","spy","flag","sync","identity","imposter","phone","wrong","svoyak","auction","court","caption","ranking","story"] as const;
export type TopicGame=typeof GAME_IDS[number];
export type Quality={interest:number;originality:number;emotionalReaction:number;relevance:number;naturalness:number};
export const QUALITY_KEYS=["interest","originality","emotionalReaction","relevance","naturalness"] as const;
export interface TopicCard {
 id:string;
 game:TopicGame;
 prompt:string;
 topics:readonly TopicId[];
 intensity:Intensity;
 adult:boolean;
 quality:Readonly<Quality>;
 // Explicit content where a game needs options or a key. Never send solutions
 // to other players before reveal. The engine is agnostic to transport.
 choices?:readonly string[];
 answer?:string;
 forbidden?:readonly string[];
 roles?:readonly string[];
 pair?:readonly [string,string];
 reference?:string;
}
export interface CardFeedback { liked?:number; disliked?:number; skipped?:number; reported?:number }
export interface Selection {
 game:TopicGame; count:number; seed:string;
 // "random" is a mode, not a fictional card category. It may still use a selected subset.
 topics:readonly TopicId[]; exclude?:readonly TopicId[];
 match?:"any"|"all"; mode?:"selected"|"random";
 intensity:Intensity; exactIntensity?:boolean;
 audience:"safe"|"mixed"|"adult"; adultConsent:boolean;
 weights?:Partial<Record<TopicId,number>>;
 history?:readonly string[]; // persisted seen stable ids; never relaxed by engine
 current?:readonly string[]; // cards already used this session
 dislikedIds?:readonly string[]; // personal explicit opt-outs
 feedback?:Readonly<Record<string,CardFeedback>>;
 minimumQuality?:number;
 // Optional local constructor-only weighting of exact independently reviewed payloads.
 // Missing means unreviewed/neutral, 0 is an explicit editorial hard-stop.
 editorialPriority?:Readonly<Record<string,0|0.55|1.2>>;
}
export type SelectionErrorCode="INVALID_FILTER"|"ADULT_CONSENT_REQUIRED"|"NO_TOPICS"|"INSUFFICIENT_CARDS"|"INVALID_CATALOG";
export class TopicSelectionError extends Error {
 readonly code:SelectionErrorCode; readonly available:number; readonly requested:number;
 constructor(code:SelectionErrorCode,message:string,available=0,requested=0){super(message);this.name="TopicSelectionError";this.code=code;this.available=available;this.requested=requested;}
}
const known=(v:unknown):v is TopicId=>typeof v==="string"&&Object.hasOwn(TOPICS,v);
export const adultTopic=(id:TopicId)=>"adult" in TOPICS[id];
const normalize=(s:string)=>s.normalize("NFKC").toLocaleLowerCase("ru").replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
export const editorialScore=(q:Quality):number=>QUALITY_KEYS.reduce((s,k)=>s+q[k],0)/QUALITY_KEYS.length;
function assertFilter(ok:unknown,message:string):asserts ok {if(!ok)throw new TopicSelectionError("INVALID_FILTER",message);}
export function validateCatalog(cards:readonly TopicCard[]):void {
 const ids=new Set<string>(),prompts=new Set<string>();
 for(const c of cards){
   const bad=(m:string):never=>{throw new TopicSelectionError("INVALID_CATALOG",c.id+": "+m)};
   if(!/^[a-z0-9][a-z0-9-]{2,79}$/.test(c.id)||ids.has(c.id))bad("invalid or duplicate stable id");
   ids.add(c.id);
   if(!GAME_IDS.includes(c.game)||typeof c.prompt!=="string"||!normalize(c.prompt)||c.prompt.length>240)bad("game or prompt invalid");
   const key=normalize(c.prompt);if(prompts.has(key))bad("duplicate normalized prompt");prompts.add(key);
   if(!c.topics.length||new Set(c.topics).size!==c.topics.length||c.topics.some(x=>!known(x)))bad("topics invalid");
   if(![1,2,3,4,5].includes(c.intensity)||typeof c.adult!=="boolean")bad("intensity/audience invalid");
   if(c.adult!==c.topics.some(adultTopic))bad("adult metadata inconsistent");
   if(c.adult&&!c.topics.includes("adult"))bad("adult cards require broad adult tag");
   if(c.adult&&c.topics.includes("family"))bad("adult card cannot be family safe");
   if(!c.quality||QUALITY_KEYS.some(k=>!Number.isInteger(c.quality[k])||c.quality[k]<1||c.quality[k]>5))bad("editorial ratings invalid");
   if(c.game==="sync"&&(c.choices?.length!==3||new Set(c.choices.map(normalize)).size!==3))bad("sync requires three distinct options");
   if(c.game==="svoyak"&&(c.choices?.length!==4||new Set(c.choices.map(normalize)).size!==4||!c.answer||!c.choices.includes(c.answer)))bad("svoyak requires four options and answer");
   if(c.game==="wrong"&&!c.answer)bad("wrong requires answer");
   if(c.game==="alias"&&(c.forbidden?.length!==3||new Set(c.forbidden.map(normalize)).size!==3))bad("alias requires 3 taboo words");
   if(c.game==="spy"&&(c.roles?.length!==6||new Set(c.roles.map(normalize)).size!==6))bad("spy requires 6 distinct roles");
   if(c.game==="imposter"&&(c.pair?.length!==2||normalize(c.pair[0])===normalize(c.pair[1])))bad("imposter requires distinct pair");
   if(c.game==="charades"&&c.prompt.trim().split(/\s+/).length>3)bad("charades requires at most 3 words");
 }
}
function filterInfo(p:Selection){
 assertFilter(p&&typeof p==="object","Invalid filters");
 assertFilter(GAME_IDS.includes(p.game),"Unknown game");
 assertFilter(Number.isInteger(p.count)&&p.count>0&&p.count<=1000,"Invalid card count (1–1000)");
 assertFilter(typeof p.seed==="string"&&p.seed.length>0&&p.seed.length<=200,"Seed must be nonempty");
 assertFilter(Array.isArray(p.topics)&&Array.isArray(p.exclude??[])&&p.topics.every(known)&&(p.exclude??[]).every(known),"Unknown topic");
 for(const a of [p.history,p.current,p.dislikedIds])assertFilter(a===undefined||(Array.isArray(a)&&a.every(x=>typeof x==="string")),"Invalid history");
 assertFilter(p.exactIntensity===undefined||typeof p.exactIntensity==="boolean","Invalid intensity policy");
 assertFilter(["safe","mixed","adult"].includes(p.audience)&&typeof p.adultConsent==="boolean","Invalid audience");
 assertFilter([1,2,3,4,5].includes(p.intensity),"Invalid intensity");
 assertFilter(p.mode===undefined||["selected","random"].includes(p.mode),"Invalid mode");
 assertFilter(p.match===undefined||["any","all"].includes(p.match),"Invalid topic match");
 assertFilter(p.editorialPriority===undefined||(typeof p.editorialPriority==="object"&&!Array.isArray(p.editorialPriority)&&p.editorialPriority!==null&&Object.values(p.editorialPriority).every(v=>v===0||v===0.55||v===1.2)),"Invalid editorial priority");
 const chosen=[...new Set(p.topics)],excluded=new Set(p.exclude??[]);
 assertFilter(!chosen.some(t=>excluded.has(t)),"Topic cannot be included and excluded simultaneously");
 if(!chosen.length&&p.mode!=="random")throw new TopicSelectionError("NO_TOPICS","Select a topic or random mode");
 const adultRequested=chosen.some(adultTopic)||p.audience==="adult";
 if((adultRequested||p.audience==="mixed")&&!p.adultConsent)throw new TopicSelectionError("ADULT_CONSENT_REQUIRED","Explicit adult consent required");
 if(adultRequested&&p.audience==="safe")throw new TopicSelectionError("INVALID_FILTER","Adult topics cannot be used in safe audience");
 assertFilter(p.minimumQuality===undefined||(Number.isFinite(p.minimumQuality)&&p.minimumQuality>=1&&p.minimumQuality<=5),"Invalid quality threshold");
 // The broad adult toggle is an audience gate when specific topics also occur;
 // otherwise including it would collapse every specific adult filter.
 const effective=chosen.length>1?chosen.filter(t=>t!=="adult"):chosen;
 for(const [k,v] of Object.entries(p.weights??{})) assertFilter(known(k)&&effective.includes(k)&&typeof v==="number"&&Number.isFinite(v)&&v>0&&v<=100,"Weight must refer to a selected specific topic and be >0, ≤100");
 return {chosen:effective,excluded,adultRequested};
}
export function eligibleCards(catalog:readonly TopicCard[],p:Selection):TopicCard[]{
 const {chosen,excluded,adultRequested}=filterInfo(p);
 const seen=new Set([...(p.history??[]),...(p.current??[]),...(p.dislikedIds??[])]);
 const minimum=p.minimumQuality??3.6;
 const selectedAdult=chosen.filter(adultTopic);
 return catalog.filter(c=>{
   if(c.game!==p.game||seen.has(c.id)||c.topics.some(t=>excluded.has(t))||p.editorialPriority?.[c.id]===0)return false;
   if(c.adult&&(!p.adultConsent||p.audience==="safe"))return false;
   // Selecting any adult-specific filter is deliberate: safe cards never silently
   // fill it, even if an ordinary topic is selected as well.
   if(adultRequested&&!c.adult)return false;
   if(selectedAdult.length&&!selectedAdult.some(t=>c.topics.includes(t)))return false;
   if(p.exactIntensity?c.intensity!==p.intensity:c.intensity>p.intensity)return false;
   if(editorialScore(c.quality)<minimum||QUALITY_KEYS.some(k=>c.quality[k]<3))return false;
   if(chosen.length&&(p.match==="all"?!chosen.every(t=>c.topics.includes(t)):!chosen.some(t=>c.topics.includes(t))))return false;
   if(typeof p.feedback?.[c.id]?.reported==="number"&&p.feedback[c.id].reported!>0)return false; // a caller's own moderated report quarantines it
   return true;
 }).sort((a,b)=>a.id.localeCompare(b.id,"en"));
}
function seeded(seed:string){
 let x=2166136261;
 for(let i=0;i<seed.length;i++){x^=seed.charCodeAt(i);x=Math.imul(x,16777619)}
 return ()=>{x+=0x6D2B79F5;let z=x;z=Math.imul(z^z>>>15,z|1);z^=z+Math.imul(z^z>>>7,z|61);return ((z^z>>>14)>>>0)/4294967296};
}
function weighted<T>(a:readonly T[],w:(item:T)=>number,rng:()=>number):T{
 const weights=a.map(w),total=weights.reduce((x,y)=>x+y,0);let r=rng()*total;
 for(let i=0;i<a.length;i++){r-=weights[i];if(r<0)return a[i];}
 return a[a.length-1];
}
function feedbackWeight(c:TopicCard,f?:CardFeedback){
 const n=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)?Math.max(0,Math.min(v,1000)):0;
 return Math.max(.25,editorialScore(c.quality)+.55*Math.log1p(n(f?.liked))-.45*Math.log1p(n(f?.skipped))-.85*Math.log1p(n(f?.disliked)));
}
export interface SelectedDeck {cards:readonly TopicCard[];usedIds:readonly string[];available:number;taxonomyVersion:typeof TAXONOMY_VERSION;}
export function selectTopicDeck(catalog:readonly TopicCard[],p:Selection):SelectedDeck{
 validateCatalog(catalog);
 const {chosen}=filterInfo(p),rng=seeded(p.seed),eligible=eligibleCards(catalog,p);
 if(eligible.length<p.count)throw new TopicSelectionError("INSUFFICIENT_CARDS","Not enough unseen cards in selected topics, intensity and audience. Change the selection or explicitly clear history.",eligible.length,p.count);
 const remaining=[...eligible],out:TopicCard[]=[];
 for(let i=0;i<p.count;i++){
   // Weight topics, not cards. Themes with many cards do not automatically
   // swamp small themes. Categories with no remaining cards are skipped;
   // every chosen card still satisfies the original filter.
   let pool=remaining;
   if(chosen.length>1&&p.match!=="all"){
    const available=chosen.filter(t=>remaining.some(c=>c.topics.includes(t)));
    if(available.length){const topic=weighted(available,t=>p.weights?.[t]??1,rng);pool=remaining.filter(c=>c.topics.includes(topic));}
   }
   const next=weighted(pool,c=>feedbackWeight(c,p.feedback?.[c.id])*(p.editorialPriority?.[c.id]??1),rng);
   out.push(next);remaining.splice(remaining.indexOf(next),1);
 }
 return {cards:out,usedIds:out.map(c=>c.id),available:eligible.length,taxonomyVersion:TAXONOMY_VERSION};
}
