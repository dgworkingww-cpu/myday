import {getTelegramWebApp} from "../platform/telegram.ts";

type Rect={left:number;top:number;width:number;height:number};
export type ArtworkSnapshot={src:string;rect:Rect;radius:string};
const reduced=()=>typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const screenArtSelector=".tusnya-mode-art img,.tusnya-pregame-title img,.pg-cover img,.tg-title img,.np-intro img,.pg-status-icon img";
export function screenArtwork(root:HTMLElement|null){return root?.querySelector<HTMLImageElement>(".tusnya-game-screen "+screenArtSelector.split(",").join(",.tusnya-game-screen "))??null;}
export function catalogArtwork(tile:HTMLElement|null){return tile?.querySelector<HTMLImageElement>(".tusnya-tile-cover img")??null;}
export function captureArtwork(img:HTMLImageElement|null,requireLoaded=true):ArtworkSnapshot|undefined{
 if(!img||reduced()||requireLoaded&&(!img.complete||!img.naturalWidth))return;
 const surface=img.closest<HTMLElement>(".tusnya-tile-cover")??img;
 const rect=surface.getBoundingClientRect();
 // If an artwork is only partly on screen, use the normal immediate transition.
 if(rect.width<24||rect.height<24||rect.left<-1||rect.top<-1||rect.right>innerWidth+1||rect.bottom>innerHeight+1)return;
 return {src:img.currentSrc||img.src,rect:{left:rect.left,top:rect.top,width:rect.width,height:rect.height},radius:getComputedStyle(surface).borderRadius};
}
/** A short critically damped settle: continuous motion, no cartoon overshoot. */
export function springProgress(t:number):number{
 const x=Math.min(1,Math.max(0,t)),w=7;
 const curve=(s:number)=>1-(1+w*s)*Math.exp(-w*s);
 return x===1?1:curve(x)/curve(1);
}
/** Only the existing artwork travels. The destination DOM is already mounted and
 * clickable; animation adds no delay, captured content, reflow or input shield. */
export function animateArtwork(source:ArtworkSnapshot|undefined,target:HTMLImageElement|null):()=>void{
 if(!source||!target||reduced()||typeof target.animate!=="function")return()=>{};
 const to=captureArtwork(target,false);if(!to||to.src!==source.src)return()=>{};
 const {rect:from}=source,{rect:dest}=to;
 const dx=dest.left-from.left,dy=dest.top-from.top,sx=dest.width/from.width,sy=dest.height/from.height;
 if(Math.abs(dx)+Math.abs(dy)<5&&Math.abs(sx-1)+Math.abs(sy-1)<.07)return()=>{};
 const layer=document.createElement("div");layer.className="tusnya-art-flight";layer.setAttribute("aria-hidden","true");layer.inert=true;
 const copy=document.createElement("img");copy.alt="";copy.src=source.src;copy.draggable=false;
 Object.assign(copy.style,{left:from.left+"px",top:from.top+"px",width:from.width+"px",height:from.height+"px",borderRadius:source.radius==="0px"?"16px":source.radius});
 layer.append(copy);document.body.append(layer);
 target.setAttribute("data-tusnya-art-moving","true");
 let stopped=false,watchdog:number|undefined;const media=matchMedia("(prefers-reduced-motion: reduce)");
 const finish=()=>{if(stopped)return;stopped=true;if(watchdog!==undefined)window.clearTimeout(watchdog);layer.remove();target.removeAttribute("data-tusnya-art-moving");if(media.removeEventListener)media.removeEventListener("change",motionChange);else media.removeListener?.(motionChange);window.removeEventListener("resize",cancel);document.removeEventListener("visibilitychange",visibilityChange);document.removeEventListener("pointerdown",cancel,true);document.removeEventListener("keydown",cancel,true);document.removeEventListener("wheel",cancel,true);};
 const motionChange=()=>{if(media.matches)cancel();};
 const visibilityChange=()=>{if(document.hidden)cancel();};
 const frames:Keyframe[]=Array.from({length:15},(_,i)=>{const t=i/14,p=springProgress(t);return{offset:t,transform:`translate(${dx*p}px,${dy*p}px) scale(${1+(sx-1)*p},${1+(sy-1)*p})`,opacity:1};});
 const animation=copy.animate(frames,{duration:290,easing:"linear",fill:"both"});
 const cancel=()=>{animation.cancel();finish();};
 animation.onfinish=finish;animation.oncancel=finish;watchdog=window.setTimeout(cancel,420);if(media.addEventListener)media.addEventListener("change",motionChange);else media.addListener?.(motionChange);window.addEventListener("resize",cancel,{passive:true});document.addEventListener("visibilitychange",visibilityChange);document.addEventListener("pointerdown",cancel,{capture:true,passive:true});document.addEventListener("keydown",cancel,true);document.addEventListener("wheel",cancel,{capture:true,passive:true});
 return cancel;
}
/** Native feedback on a deliberate gesture only. Unsupported clients silently no-op. */
export function tusnyaHaptic(kind:"impact"|"selection"){
 try{const feedback=getTelegramWebApp()?.HapticFeedback;
 if(kind==="selection")feedback?.selectionChanged?.();else feedback?.impactOccurred?.("soft");
 }catch{/* Old Telegram versions may ignore a style. */}
}
