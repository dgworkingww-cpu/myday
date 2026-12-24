import {useLayoutEffect,useRef,type RefObject} from "react";

/** A new committed game scene starts at its heading. Changes within that scene
 * (typing, selected cards, countdown ticks, feedback and media controls) never
 * change the scroll position or move focus. No content or game state is stored. */
export function useGameSceneScroll(root:RefObject<HTMLElement|null>,scene:string){
 const previous=useRef<string|null>(null);
 useLayoutEffect(()=>{
  const prior=previous.current;previous.current=scene;
  const element=root.current;if(!element||!scene||prior===scene||scene==="setup"&&prior===null)return;
  window.scrollTo({top:0,left:0,behavior:"instant"});
  // Focus the newly rendered public/current-player scene heading rather than
  // keeping keyboard focus on a now-removed answer or vote button. The heading
  // doesn't open a software keyboard. No focus/scroll changes during typing.
  const heading=element.querySelector<HTMLElement>(scene==="setup"?".np-intro h1":element.matches(".pg-stage")?"h2":".np-card h2,.pg-stage h2");
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
 },[root,scene]);
}
