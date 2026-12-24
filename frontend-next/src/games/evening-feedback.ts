import {readQuickFeedback,type QuickFeedback} from "./quick-deck-history.ts";
import type {GameId,NightRatings} from "./evening-plan.ts";
import type {TopicGame} from "./topics-v15/party-topic-engine.ts";

// Snapshots are confined to the active mounted game and contain only public
// question hashes plus rating enum. No user answers or player identity.
// Truth & Dare share an evening step but use distinct rating stores.
type Snapshot=Partial<Record<TopicGame,QuickFeedback>>;
export function snapshotEveningRatings(game:GameId,read:(g:TopicGame)=>QuickFeedback=readQuickFeedback):Snapshot{
 const keys:TopicGame[]=game==="truth"?["truth","dare"]:[game];
 return Object.fromEntries(keys.map(k=>[k,{...read(k)}]));
}
export function eveningRatingDelta(before:Snapshot,after:Snapshot):NightRatings{
 const totals:NightRatings={great:0,boring:0,repeat:0};
 for(const [game,ratings] of Object.entries(after)){
  const old=before[game as TopicGame]??{};
  for(const [id,value] of Object.entries(ratings))if(old[id]!==value)totals[value]++;
 }
 return totals;
}
