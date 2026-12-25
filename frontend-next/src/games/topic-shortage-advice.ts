import {TOPICS,adultTopic,eligibleCards,type TopicCard,type TopicId,type Selection} from "./topics-v15/party-topic-engine.ts";
import {normalizeTopicDraft,type TopicDraft} from "./topic-constructor-model.ts";
export type TopicRecovery={id:string;label:string;available:number;draft:TopicDraft};
const adultRequired=(s:Pick<Selection,"topics"|"audience">)=>s.audience==="adult"||s.topics.some(adultTopic);
const label=(t:TopicId)=>TOPICS[t].label+(adultTopic(t)?" · 18+":"");
/** Only explicit one-filter changes that increase the actual eligible pool.
 * Reuse the identical selection (age/consent, history, exclusions, feedback,
 * editorial priority, quality, count). Never suggest clearing history, an age
 * change, raising intensity, or replacing selected topics with random cards.
 */
export function topicShortageAdvice(catalog:readonly TopicCard[],draft:TopicDraft,selection:Selection,available:number):TopicRecovery[]{
 if(available>=draft.count)return [];
 if((selection.audience!=="safe"||selection.topics.some(adultTopic))&&!selection.adultConsent)return [];
 const out:TopicRecovery[]=[];
 const propose=(id:string,title:string,patch:Partial<TopicDraft>)=>{
  const next=normalizeTopicDraft({...draft,...patch});
  if(adultRequired(next)!==adultRequired(selection)||next.audience!==selection.audience||next.intensity!==selection.intensity)return;
  if(next.exclude.length!==draft.exclude.length||next.exclude.some(t=>!draft.exclude.includes(t)))return;
  try{
   const count=eligibleCards(catalog,{...selection,...next}).length;
   if(count>available)out.push({id,label:title,available:count,draft:next});
  }catch{/* An invalid or unconsented selection is never offered. */}
 };
 const effective=draft.topics.length>1?draft.topics.filter(t=>t!=="adult"):draft.topics;
 if(draft.match==="all"&&effective.length>1){
  propose("match-any","Любая из выбранных тем",{match:"any"});
  for(const t of effective)propose("remove-"+t,`Убрать тему «${label(t)}»`,{topics:draft.topics.filter(x=>x!==t)});
 }
 if(draft.exactIntensity&&draft.intensity>1)propose("up-to-level",`Учитывать уровни до ${draft.intensity}`,{exactIntensity:false});
 // Prefer retaining all topics, then stronger one-filter recoveries. A partial
 // improvement is shown only when no single full-size recovery exists.
 const full=out.filter(x=>x.available>=draft.count);
 const candidates=full.length?full:out;
 return candidates.sort((a,b)=>a.id==="match-any"?-1:b.id==="match-any"?1:b.available-a.available||a.id.localeCompare(b.id,"en")).slice(0,3);
}
/** A roster edit may make the requested count invalid. Don't silently choose
 * another number; offer the best available valid count near the previous one. */
export function suggestedValidCount(available:number,requested:number,options:readonly number[]):number|null{
 if(options.includes(requested))return null;
 const choices=options.filter(n=>Number.isInteger(n)&&n>0&&n<=available);
 return choices.sort((a,b)=>Math.abs(a-requested)-Math.abs(b-requested)||a-b)[0]??null;
}
