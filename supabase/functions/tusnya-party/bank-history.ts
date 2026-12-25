import {historyCards,historyDeltas,type HistoryCard,type HistoryLayout} from "./bank-history-data.ts";

/** Materialize ordered historical banks once per isolate. Every card occurrence,
 * deck and parent object is new and frozen; no shared mutable references across
 * revisions, moods or duplicate cards. The generated registry has no dependency
 * on the individually frozen legacy source modules.
 */
type PrimaryMood="party"|"memes"|"smart"|"spicy"|"mix";
type FullMood=PrimaryMood|"holiday";
type SyncCard=Readonly<{prompt:string;choices:readonly string[]}>;
type Snapshot<M extends FullMood>=Readonly<{
 flag:Readonly<Record<M,readonly string[]>>;
 sync:Readonly<Record<M,readonly SyncCard[]>>;
 who:Readonly<Record<M,readonly string[]>>;
 spy:Readonly<Record<M,readonly (readonly string[])[]>>;
 imposter:Readonly<Record<M,readonly (readonly string[])[]>>;
}>;
type LegacyBank=Snapshot<PrimaryMood>;
type FullBank=Snapshot<FullMood>;
type RuntimeDecks=Record<string,readonly HistoryCard[]>;
type RuntimeBank=Record<string,Readonly<RuntimeDecks>>;
const snapshots=new Map<"legacy"|number,LegacyBank|FullBank>();
const deckIds=new Map<string,readonly number[]>();
let layout:HistoryLayout|undefined;
const fail=(reason:string):never=>{throw new Error("Invalid generated party history: "+reason);};
const freezeCard=(card:HistoryCard):HistoryCard=>{
 if(typeof card==="string")return card;
 if(Array.isArray(card))return Object.freeze([...card]);
 const value=card as SyncCard;return Object.freeze({prompt:value.prompt,choices:Object.freeze([...value.choices])});
};
for(const delta of historyDeltas){
 if(snapshots.has(delta.revision))fail("duplicate revision");
 if(delta.layout)layout=delta.layout;
 if(!layout)fail("missing layout");
 for(const key of delta.removed??[])if(!deckIds.delete(key))fail("missing removed deck");
 for(const [key,ids] of Object.entries(delta.decks??{}))deckIds.set(key,ids);
 const result:RuntimeBank={};
 let count=0;
 for(const [game,moods] of layout!){
  const decks:RuntimeDecks={};
  if(Object.hasOwn(result,game))fail("duplicate game");
  for(const mood of moods){
   if(Object.hasOwn(decks,mood))fail("duplicate mood");
   const ids=deckIds.get(game+"/"+mood);if(ids===undefined)fail("missing deck");
   count++;
   decks[mood]=Object.freeze(ids!.map(index=>{
    if(!Number.isInteger(index)||index<0||index>=historyCards.length)fail("unknown card");
    return freezeCard(historyCards[index]);
   }));
  }
  result[game]=Object.freeze(decks);
 }
 if(count!==deckIds.size)fail("unexpected deck");
 // Generator independently validates every deck/card shape; no user input is
 // involved. Exact old JSON order and values are checked in automated tests.
 snapshots.set(delta.revision,Object.freeze(result) as unknown as LegacyBank|FullBank);
}
const get=<T extends LegacyBank|FullBank>(revision:"legacy"|number):T=>{
 const value=snapshots.get(revision);if(!value)fail("unknown revision "+revision);
 return value as T;
};
export const bank=get<LegacyBank>("legacy");
export const bankV9=get<LegacyBank>(9);
export const bankV11=get<LegacyBank>(11);
export const bankV12=get<LegacyBank>(12);
export const bankV13=get<FullBank>(13);
export const bankV14=get<FullBank>(14);
export const bankV15=get<FullBank>(15);
export const bankV16=get<FullBank>(16);
export const bankV17=get<FullBank>(17);
export const bankV18=get<FullBank>(18);
export const bankV19=get<FullBank>(19);
export const bankV20=get<FullBank>(20);
export const bankV21=get<FullBank>(21);
export const bankV22=get<FullBank>(22);
export const bankV23=get<FullBank>(23);
export const bankV24=get<FullBank>(24);
export const bankV25=get<FullBank>(25);
export const bankV26=get<FullBank>(26);
export const bankV27=get<FullBank>(27);
