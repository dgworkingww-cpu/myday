import {GAME_IDS,type TopicGame,type CardFeedback} from "./topics-v15/party-topic-engine.ts";
export const RATINGS=["laugh","great","boring"] as const;
export const REPORTS=["repeat","offTopic","wrong","outdated","audio","video"] as const;
export type Rating=typeof RATINGS[number];
export type Report=typeof REPORTS[number];
export type FeedbackChoice=Rating|Report;
export type FeedbackRow={rating?:Rating;reports:Report[]};
export type FeedbackState=Record<string,FeedbackRow>;
const MAX=15000;
const idOk=(id:unknown):id is string=>typeof id==="string"&&/^[a-z0-9][a-z0-9-]{2,79}$/.test(id);
const ratingOk=(value:unknown):value is Rating=>(RATINGS as readonly unknown[]).includes(value);
const reportOk=(value:unknown):value is Report=>(REPORTS as readonly unknown[]).includes(value);
export const feedbackGameOk=(game:unknown):game is TopicGame=>(GAME_IDS as readonly unknown[]).includes(game);
export function normalizeFeedback(raw:unknown):FeedbackState{
 const out:FeedbackState=Object.create(null);if(!raw||typeof raw!=="object"||Array.isArray(raw))return out;
 for(const [id,value] of Object.entries(raw).slice(-MAX)){
  if(!idOk(id)||!value||typeof value!=="object"||Array.isArray(value))continue;
  const row=value as Partial<FeedbackRow>,reports=Array.isArray(row.reports)?REPORTS.filter(r=>row.reports!.includes(r)):[];
  if(ratingOk(row.rating)||reports.length)out[id]={...(ratingOk(row.rating)?{rating:row.rating}:{}),reports:[...reports]};
 }
 return out;
}
/** Repeated same choice is a no-op; rating may be changed, reports coexist. */
export function addFeedback(state:FeedbackState,id:string,choice:FeedbackChoice):FeedbackState{
 if(!idOk(id)||!ratingOk(choice)&&!reportOk(choice))return state;
 const old=state[id]??{reports:[]};
 if(ratingOk(choice)?old.rating===choice:old.reports.includes(choice))return state;
 return normalizeFeedback({...state,[id]:ratingOk(choice)?{...old,rating:choice}:{...old,reports:[...old.reports,choice]}});
}
export function clearCardFeedback(state:FeedbackState,id:string):FeedbackState{
 if(!idOk(id)||!Object.hasOwn(state,id))return state;
 const next={...state};delete next[id];return normalizeFeedback(next);
}
/** Feedback never relaxes selected topics. Repeat-only report stays blocked until explicitly removed. */
export function feedbackFilters(state:FeedbackState):{dislikedIds:string[];feedback:Record<string,CardFeedback>}{
 const dislikedIds:string[]=[],feedback:Record<string,CardFeedback>=Object.create(null);
 for(const [id,row] of Object.entries(normalizeFeedback(state))){
  const disliked=row.rating==="boring",reported=row.reports.some(r=>r!=="repeat");
  if(disliked||row.reports.length)dislikedIds.push(id);
  feedback[id]={liked:row.rating==="laugh"||row.rating==="great"?1:0,disliked:disliked?1:0,skipped:row.reports.includes("repeat")?1:0,reported:reported?1:0};
 }
 return {dislikedIds,feedback};
}
/** Export has only catalog IDs and counts. No timestamp, Telegram ID, name, vote or answer. */
export function aggregateFeedback(perGame:Partial<Record<TopicGame,FeedbackState>>){
 return {schemaVersion:1,cards:GAME_IDS.flatMap(game=>Object.entries(normalizeFeedback(perGame[game])).sort(([a],[b])=>a.localeCompare(b,"en")).map(([id,row])=>({
  game,cardId:id,counts:Object.fromEntries([...RATINGS,...REPORTS].map(k=>[k,Number(row.rating===k||row.reports.includes(k as Report))]))
 })))};
}
