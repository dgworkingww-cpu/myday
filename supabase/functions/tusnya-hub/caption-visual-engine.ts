import {captionSceneV8} from "./caption-visual-editorial-v8.ts";
import {captionSceneV7} from "./caption-visual-privacy-v7.ts";
import {captionScenesV43Extra} from "./caption-visual-extra-v43.ts";
import {captionScenesV26Extra} from "./caption-visual-extra-v26.ts";
import {editorialPrompt} from "./caption-visual-editorial.ts";
import {captionScenes,type CaptionScene} from './caption-visual-data.ts';
import {drawCaptionRounds} from './caption-visual-model.ts';
import type {CaptionMood,CaptionRound} from './caption-engine.ts';
export type VisualState={ids:string[];ready:Record<string,boolean>;loadDeadline:number|null;skipped?:boolean;revision?:2|3|4|5|6|7|8};
export const visualWaitMs=45_000;
// Revision4 is immutable revision3 minus the pending-rights photo. Old
// active rooms resolve their pinned source IDs using their original revision.
export const captionScenesForRevision=(revision?:2|3|4|5|6|7|8):readonly CaptionScene[]=>{
 const original=revision===3||revision===4||revision===5||(revision===6||revision===7||revision===8)?[...captionScenes,...captionScenesV26Extra,...((revision===6||revision===7||revision===8)?captionScenesV43Extra:[])]:captionScenes;
 const scenes=(revision===6||revision===7||revision===8)?original.filter(scene=>scene.id!=="caption-photo-v21-b4-santa"&&scene.file!=="media/v16/m-6b872f8283722a.webp"&&scene.sha256!=="6f3ea08b11801ed9cafba8fccbca87e4dbeb91e315106398a649307f1babfe8e"):original;
 const filtered=revision===4||revision===5||(revision===6||revision===7||revision===8)?scenes.filter(s=>s.id!=="caption-photo-v21-punch"&&s.file!=="media/v16/m-496f9e9cd5413a.webp"&&s.sha256!=="c551f5f991cfad6d3d7f00c8b90c568420f3e8ab98c9c6a56949ee43f06613c9"):scenes;
 const cropped=revision===7||revision===8?filtered.map(captionSceneV7):filtered;return revision===8?cropped.map(captionSceneV8):cropped;
};
export const currentPhoto=(r:CaptionRound):CaptionScene|undefined=>r.visual&&captionScenesForRevision(r.visual.revision).find(x=>x.id===r.visual!.ids[r.round-1]);
export function visualDeck(mood:CaptionMood,total:number,rng:()=>number,revision?:2|3|4|5|6|7|8){const scenes=captionScenesForRevision(revision);return drawCaptionRounds(mood,[],[],total,true,rng,scenes).map(x=>({...x,prompt:(revision===5||(revision===6||revision===7||revision===8))&&x.scene.id==="caption-photo-v21-mayonnaise"&&x.prompt==="Напиши презентацию продукта одной короткой фразой, не объясняя состав."? "Два эксперта изучают этот аппарат. Придумай сенсационный заголовок их открытия.":editorialPrompt(x.scene.id,x.prompt,revision===3||revision===4||revision===5||(revision===6||revision===7||revision===8)?2:revision)}));}
export function resetVisual(r:CaptionRound,now:number){if(r.visual){r.visual.ready={};r.visual.loadDeadline=now+visualWaitMs;delete r.visual.skipped;r.deadline=null;}}
export function visualProjection(r:CaptionRound,seat?:string){const p=currentPhoto(r);if(!p||!r.visual)return;return{photo:{id:p.id,file:p.file,alt:p.alt,source:p.source,author:p.author,credit:p.credit,license:p.license,licenseName:p.licenseName,date:p.date,edit:p.edit,context:p.context},ready:r.seats.filter(s=>r.visual!.ready[s]===true).length,failed:r.seats.filter(s=>r.visual!.ready[s]===false).length,loadDeadline:r.visual.loadDeadline,ownReady:seat?r.visual.ready[seat]:undefined,skipped:r.visual.skipped};}
