import type {HubReply,HubView} from "./hub-client";
// Only an explicit CAS/version conflict with no capability may be retried.
// The server cannot have created a token on this reply. Never retry transport
// failures, host transfers, closed rooms or unrelated snapshots.
export function tvPairRetryRoom(previous:HubView|null,reply:HubReply){
 const next=reply.room;
 if(reply.code!=="STALE"||reply.tvPair||!previous||!next||previous.code!==next.code||next.rev<=previous.rev||previous.role!=="player"||!previous.me||previous.me!==previous.host||next.role!=="player"||next.me!==previous.me||next.host!==previous.host||next.phase==="closed")return undefined;
 return next;
}
export function tvPairInvalidated(previous:HubView|null,next:HubView){
 return !!previous&&(previous.code!==next.code||next.phase==="closed"||next.role!=="player"||next.me!==next.host||next.host!==previous.host||previous.players.some(p=>!next.players.some(n=>n.seat===p.seat)));
}

