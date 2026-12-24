import {getTelegramWebApp} from "../platform/telegram.ts";
import {GAME_IDS,type TopicGame} from "./topics-v15/party-topic-engine.ts";
import {aggregateFeedback,normalizeFeedback,addFeedback,clearCardFeedback,feedbackGameOk,type FeedbackState,type FeedbackChoice} from "./card-feedback.ts";
const memory=new Map<string,FeedbackState>();
function scope(){
 const id=typeof window==="undefined"?undefined:getTelegramWebApp()?.initDataUnsafe?.user?.id;
 return Number.isSafeInteger(id)&&id!>0?id:undefined;
}
const key=(game:TopicGame,id?:number)=>"tusnya:feedback:v1:"+game+":"+(id?"user:"+id:"preview");
const storage=(id?:number)=>id?localStorage:sessionStorage;
export function readCardFeedback(game:TopicGame):FeedbackState{
 if(!feedbackGameOk(game))return normalizeFeedback(null);
 const id=scope(),k=key(game,id);try{const raw=storage(id).getItem(k);if(raw!==null)return normalizeFeedback(JSON.parse(raw));}catch{/* restricted storage */}
 return normalizeFeedback(memory.get(k));
}
function write(game:TopicGame,value:FeedbackState){
 if(!feedbackGameOk(game))return;
 const id=scope(),k=key(game,id),copy=normalizeFeedback(value);memory.set(k,copy);try{storage(id).setItem(k,JSON.stringify(copy));}catch{/* in-memory fallback */}
}
export function saveFeedbackChoice(game:TopicGame,cardId:string,choice:FeedbackChoice){const old=readCardFeedback(game),next=addFeedback(old,cardId,choice);if(next!==old)write(game,next);return next;}
export function removeCardFeedback(game:TopicGame,cardId:string){const next=clearCardFeedback(readCardFeedback(game),cardId);write(game,next);return next;}
export function clearGameFeedback(game:TopicGame){write(game,normalizeFeedback(null));}
export function exportLocalFeedback(){return aggregateFeedback(Object.fromEntries(GAME_IDS.map(g=>[g,readCardFeedback(g)])));}
