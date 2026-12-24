import {captionScenesV26Extra} from "./caption-visual-extra-v26.ts";
import {editorialPrompt} from "./caption-visual-editorial.ts";
import {captionScenes,type CaptionScene} from './caption-visual-data.ts';
import {drawCaptionRounds} from './caption-visual-model.ts';
import type {CaptionMood,CaptionRound} from './caption-engine.ts';
export type VisualState={ids:string[];ready:Record<string,boolean>;loadDeadline:number|null;skipped?:boolean;revision?:2|3};
export const visualWaitMs=45_000;
export const currentPhoto=(r:CaptionRound):CaptionScene|undefined=>r.visual&&[...captionScenes,...(r.visual.revision===3?captionScenesV26Extra:[])].find(x=>x.id===r.visual!.ids[r.round-1]);
export function visualDeck(mood:CaptionMood,total:number,rng:()=>number,revision?:2|3){const scenes=revision===3?[...captionScenes,...captionScenesV26Extra]:captionScenes;return drawCaptionRounds(mood,[],[],total,true,rng,scenes).map(x=>({...x,prompt:editorialPrompt(x.scene.id,x.prompt,revision===3?2:revision)}));}
export function resetVisual(r:CaptionRound,now:number){if(r.visual){r.visual.ready={};r.visual.loadDeadline=now+visualWaitMs;delete r.visual.skipped;r.deadline=null;}}
export function visualProjection(r:CaptionRound,seat?:string){const p=currentPhoto(r);if(!p||!r.visual)return;return{photo:{id:p.id,file:p.file,alt:p.alt,source:p.source,author:p.author,credit:p.credit,license:p.license,licenseName:p.licenseName,date:p.date,edit:p.edit,context:p.context},ready:r.seats.filter(s=>r.visual!.ready[s]===true).length,failed:r.seats.filter(s=>r.visual!.ready[s]===false).length,loadDeadline:r.visual.loadDeadline,ownReady:seat?r.visual.ready[seat]:undefined,skipped:r.visual.skipped};}
