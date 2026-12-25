import {useEffect,useLayoutEffect,useRef} from "react";
export const MEDIA_LOAD_TIMEOUT_MS=12000;
/** Only one completion for the currently committed image attempt, including
 * success, browser error and timeout. A stale decode/network callback cannot
 * reopen readiness after retry or scene change. */
export function createMediaAttemptGate(initial:string|null=null){
 let active=initial,finished=false;
 return {
  commit(key:string|null){if(key!==active){active=key;finished=false;}},
  claim(key:string|null){if(key===null||key!==active||finished)return false;finished=true;return true;}
 };
}
export function useMediaLoadWatchdog(key:string|null,pending:boolean,onTimeout:()=>void){
 const gate=useRef(createMediaAttemptGate(key));
 useLayoutEffect(()=>{gate.current.commit(key);return ()=>gate.current.commit(null);},[key]);
 const claim=()=>gate.current.claim(key);
 useEffect(()=>{
  if(!key||!pending)return;
  const timer=window.setTimeout(()=>{if(gate.current.claim(key))onTimeout();},MEDIA_LOAD_TIMEOUT_MS);
  return ()=>window.clearTimeout(timer);
 },[key,pending]);
 return claim;
}
