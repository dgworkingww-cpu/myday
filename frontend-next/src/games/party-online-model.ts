import {holidayDecks} from "./holiday-data.ts";
import {flagGroups,syncGroups} from "./fresh-data.ts";
import {imposterGroups} from "./trending-data.ts";
import {moodPrompts,moodSpyPlaces} from "./party-data.ts";
export type PartyOnlineGame="flag"|"sync"|"who"|"spy"|"imposter";
export type OnlineMood="party"|"memes"|"smart"|"spicy"|"mix"|"holiday";
export type PartyPhase="lobby"|"discuss"|"vote"|"reveal"|"closed";
export type PartyRoom={
 code:string;game:PartyOnlineGame;phase:PartyPhase;rev:number;me:number;host:number;
 players:{seat:number;name:string;points:number;ready:boolean;own:boolean}[];
 round:number;total:number;finished?:boolean;max:number;mood:OnlineMood;now?:number;
 prompt?:string;choices?:string[];ownVote?:number|null;voted?:number;
 result?:{counts:number[];winner?:number|null;correct?:number|null;secret?:string;otherSecret?:string;caught?:boolean;roleSeat?:number|null;delta?:number[]};
 role?:{kind:"spy"|"word"|"civilian";word?:string;detail?:string};deadline?:number|null;
};
export type PartyReply={room?:PartyRoom;error?:string;code?:string;left?:boolean};
export const partyGameNames:Record<PartyOnlineGame,string>={flag:"Красный флаг",sync:"На одной волне",who:"Кто из нас?",spy:"Шпион",imposter:"Самозванец"};
export const partyMin=(game:PartyOnlineGame)=>game==="flag"||game==="sync"?2:3;
export const partyCode=(input:string)=>input.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,"").slice(0,6);
export const validPartyCode=(input:string)=>/^[A-HJ-NP-Z2-9]{6}$/.test(input);
export function acceptRoom(previous:PartyRoom|null,next:PartyRoom,game:PartyOnlineGame,code?:string){
 if(next.game!==game||code&&next.code!==code||previous&&previous.code===next.code&&previous.rev>next.rev)return previous;
 return next;
}
export function timeLeft(room:PartyRoom,now:number){return room.deadline?Math.max(0,Math.ceil((room.deadline-now)/1000)):null;}
export function ownChoiceVisible(room:PartyRoom){return room.phase==="vote"&&room.ownVote==null;}
export function canReveal(room:PartyRoom,now:number){
 if(room.me!==room.host)return false;
 return room.phase==="discuss"||room.phase==="vote"&&((room.voted??0)>=room.players.length||timeLeft(room,now)===0);
}

// The current online revision is generated from exactly these local decks.
export function partyMoodCount(game:PartyOnlineGame,mood:OnlineMood){
 const groups={flag:flagGroups,sync:syncGroups,imposter:imposterGroups};
 const cards=mood==="holiday"?holidayDecks[game]:game==="who"?moodPrompts("who",mood):game==="spy"?moodSpyPlaces(mood):mood==="mix"?["party","memes","smart"].flatMap(m=>groups[game][m as "party"|"memes"|"smart"] as readonly unknown[]):groups[game][mood];
 return new Set((cards as readonly unknown[]).map(x=>JSON.stringify(x))).size;
}
