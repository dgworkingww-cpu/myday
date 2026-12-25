import {TOPICS,eligibleCards,type TopicCard,type TopicId,type TopicGame,type Selection,type Intensity} from "./topics-v15/party-topic-engine.ts";
import {normalizeTopicDraft,type TopicDraft} from "./topic-constructor-model.ts";
type ProfileId="warmup"|"company"|"memes"|"holiday"|"adult";
type ProfileDefinition={id:ProfileId;title:string;description:string;topics:readonly TopicId[];intensity:Intensity;audience:"safe"|"adult"};
const definitions:readonly ProfileDefinition[]=[
 {id:"warmup",title:"Разогрев",description:"Лёгкие карточки без 18+",topics:[],intensity:2,audience:"safe"},
 {id:"company",title:"Компания",description:"Дружба, тусовки и юмор",topics:["friendship","parties","humor","absurd","cringe"],intensity:3,audience:"safe"},
 {id:"memes",title:"Мемы",description:"Только мемы",topics:["memes"],intensity:3,audience:"safe"},
 {id:"holiday",title:"Новый год",description:"Только праздничная тема",topics:["newYear"],intensity:3,audience:"safe"},
 {id:"adult",title:"18+",description:"Все взрослые темы, до уровня 5",topics:["adult"],intensity:5,audience:"adult"},
];
export type QuickTopicProfile={id:ProfileId;title:string;description:string;draft:TopicDraft|null;available:number|null;active:boolean;requiresConsent:boolean};
const equalTopics=(a:readonly TopicId[],b:readonly TopicId[])=>a.length===b.length&&a.every(x=>b.includes(x));
function matches(a:TopicDraft,b:TopicDraft){return a.audience===b.audience&&a.mode===b.mode&&a.match===b.match&&a.intensity===b.intensity&&a.exactIntensity===b.exactIntensity&&equalTopics(a.topics,b.topics)&&Object.keys(a.weights).length===0;}
/** Strict pre-sets, not hand-picked question lists. Every card count uses the
 * very same eligible selector and existing history/report/editorial filters.
 * Explicit excluded topics never get removed to make a profile fit. */
export function quickTopicProfiles(game:TopicGame,catalog:readonly TopicCard[],draft:TopicDraft,selection:Selection):QuickTopicProfile[]{
 const present=new Set(catalog.filter(c=>c.game===game).flatMap(c=>c.topics));
 return definitions.map(def=>{
  const topics=def.topics.filter(t=>present.has(t)&&!draft.exclude.includes(t));
  if(def.topics.length&&!topics.length)return {id:def.id,title:def.title,description:def.description,draft:null,available:0,active:false,requiresConsent:false};
  const proposed=normalizeTopicDraft({...draft,topics,exclude:draft.exclude,weights:{},mode:def.topics.length?"selected":"random",match:"any",intensity:def.intensity,exactIntensity:false,audience:def.audience});
  const active=matches(draft,proposed);
  // Switching into a different adult profile never borrows a previous consent.
  // Show no prospective adult count by pretending consent was confirmed.
  const requiresConsent=def.audience==="adult"&&(!active||!selection.adultConsent);
  const available=requiresConsent?null:eligibleCards(catalog,{...selection,...proposed,adultConsent:def.audience==="adult"&&selection.adultConsent}).length;
  const description=def.id==="company"?topics.map(t=>TOPICS[t].label).join(" · "):def.description;
  return {id:def.id,title:def.title,description,draft:proposed,available,active,requiresConsent};
 });
}
const previewGames=new Set<TopicGame>(["truth","dare","never","who","five","flag","sync","auction","court","ranking","story"]);
/** Never expose role words, quiz/incorrect-answer keys, drawing prompts or
 * a player's secret statement. Public prompt only, after real eligibility. */
export function topicPreview(game:TopicGame,eligible:readonly TopicCard[]):string|null{
 if(!previewGames.has(game))return null;
 return eligible.find(c=>c.game===game&&c.prompt.length<=100)?.prompt??null;
}
export function fittingTopicCount(available:number,requested:number,countOptions:readonly number[]):number|null{
 if(available>=requested)return null;
 const fits=countOptions.filter(n=>Number.isInteger(n)&&n>0&&n<=available&&n<requested);
 return fits.length?Math.max(...fits):null;
}
