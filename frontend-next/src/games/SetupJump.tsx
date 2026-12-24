import {useRef,type ReactNode} from "react";
import {ArrowDown} from "lucide-react";
import "./setup-jump.css";

// Focusable group is the fallback destination when a real disabled start
// cannot receive keyboard focus (for example 18+ awaiting consent).
export function SetupStart({children}:{children:ReactNode}){
 return <div className="setup-start-target" data-setup-start tabIndex={-1} role="group" aria-label="Запуск партии">{children}</div>;
}

// An optional shortcut through long, already configured setup screens. It
// never starts a round or changes a selection/consent. The real start stays
// the single source of truth for disabled state and validation.
export default function SetupJump({scope}:{scope:string}){
 const self=useRef<HTMLButtonElement>(null);
 function jump(){
  const target=self.current?.closest(scope)?.querySelector<HTMLElement>("[data-setup-start]");
  if(!target)return;
  const button=target instanceof HTMLButtonElement?target:target.querySelector<HTMLButtonElement>("button");
  const reduce=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({block:"center",behavior:reduce?"instant":"smooth"});
  if(button&&!button.disabled)button.focus({preventScroll:true});
  else if(target!==button)target.focus({preventScroll:true});
 }
 return <button type="button" className="setup-jump" ref={self} onClick={jump}>К запуску <ArrowDown aria-hidden="true" size={17}/></button>;
}
