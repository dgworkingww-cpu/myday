import {useLayoutEffect,useRef} from "react";
/** One transition per committed stage. A stale DOM callback cannot consume a
 * later stage, even when multiple clicks arrive before React commits. */
export function createCommittedActionGate(initial:string){
 let active=initial,consumed=false;
 return {
  commit(key:string){if(key!==active){active=key;consumed=false;}},
  take(key:string){if(key!==active||consumed)return false;consumed=true;return true;},
 };
}
export function useCommittedActionGuard(key:string){
 const gate=useRef(createCommittedActionGate(key));
 useLayoutEffect(()=>{gate.current.commit(key);},[key]);
 return ()=>gate.current.take(key);
}
