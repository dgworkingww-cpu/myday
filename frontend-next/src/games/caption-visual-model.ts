import {captionSceneV8} from "./caption-visual-editorial-v8.ts";
import {captionSceneV7} from "./caption-visual-privacy-v7.ts";
import {captionScenesV43Extra} from "./caption-visual-extra-v43.ts";
import {captionScenesV26Extra} from "./caption-visual-extra-v26.ts";
import {reviewV26Visual} from "./editorial-visual-v26.ts";
import {captionScenes,type CaptionMood,type CaptionTag,type CaptionScene} from "./caption-visual-data.ts";
export const captionMoods:readonly {id:CaptionMood;label:string;desc:string}[]=[
 {id:"mix",label:"Микс",desc:"Тусовка, реакции и техно · без 18+ и сезонных кадров"},
 {id:"party",label:"Тусовка",desc:"Абсурдные реальные ситуации"},
 {id:"memes",label:"Мемные реакции",desc:"Придумываем свои мемы к узнаваемым эмоциям"},
 {id:"smart",label:"Техно и абсурд",desc:"Странные предметы и изобретения"},
 {id:"holiday",label:"Новый год",desc:"Праздничные фотографии"},
 {id:"spicy",label:"Флирт · 18+",desc:"Дерзкие неловкие взрослые подписи к нейтральным фото"},
];
export const captionTags:readonly {id:CaptionTag;label:string}[]=[{id:"animals",label:"Животные"},{id:"absurd",label:"Абсурд"},{id:"tech",label:"Техника"},{id:"food",label:"Еда"},{id:"holiday",label:"Праздники"}];
export type CaptionRound={scene:CaptionScene;prompt:string};
// Independent V50 exact replacement: only the smart prompt; same photo and metadata.
export function captionSceneV5(scene:CaptionScene):CaptionScene {return scene.id==="caption-photo-v21-mayonnaise"&&scene.prompts.smart==="Напиши презентацию продукта одной короткой фразой, не объясняя состав."?{...scene,prompts:{...scene.prompts,smart:"Два эксперта изучают этот аппарат. Придумай сенсационный заголовок их открытия."}}:scene;}
const safePrompts=(scene:CaptionScene)=>[scene.prompts.party,scene.prompts.memes,scene.prompts.smart].filter((p):p is string=>Boolean(p));
function promptFor(scene:CaptionScene,mood:CaptionMood,index:number):string|undefined{
 if(mood!=="mix")return scene.prompts[mood];
 const candidates=safePrompts(scene);return candidates[index%candidates.length];
}
export function captionPool(mood:CaptionMood,tags:readonly CaptionTag[]=[],revision:2|3|4|5|6|7|8=3):CaptionRound[]{return [...reviewV26Visual(captionScenes),...(revision===3||revision===4||revision===5||(revision===6||revision===7||revision===8)?captionScenesV26Extra:[]),...((revision===6||revision===7||revision===8)?captionScenesV43Extra:[])].filter(scene=>revision!==4&&revision!==5&&(revision!==6&&revision!==7&&revision!==8)||scene.id!=="caption-photo-v21-punch"&&scene.file!=="media/v16/m-496f9e9cd5413a.webp"&&scene.sha256!=="c551f5f991cfad6d3d7f00c8b90c568420f3e8ab98c9c6a56949ee43f06613c9").flatMap((raw,index)=>{const before=revision===5||(revision===6||revision===7||revision===8)?captionSceneV5(raw):raw;const cropped=revision===7||revision===8?captionSceneV7(before):before;const scene=revision===8?captionSceneV8(cropped):cropped;const prompt=promptFor(scene,mood,index);return ((revision!==6&&revision!==7&&revision!==8)||scene.id!=="caption-photo-v21-b4-santa"&&scene.file!=="media/v16/m-6b872f8283722a.webp"&&scene.sha256!=="6f3ea08b11801ed9cafba8fccbca87e4dbeb91e315106398a649307f1babfe8e")&&prompt&&(!tags.length||tags.includes(scene.tag))?[{scene,prompt}]:[]});}
export function captionCount(mood:CaptionMood,tags:readonly CaptionTag[],seen:readonly string[],repeat:boolean){const all=captionPool(mood,tags);const fresh=all.filter(r=>!seen.includes(r.scene.id));return {total:all.length,fresh:fresh.length,available:repeat?all.length:fresh.length};}
function shuffle<T>(input:readonly T[],rng:()=>number){const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.min(i,Math.floor(rng()*(i+1)));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function drawCaptionRounds(mood:CaptionMood,tags:readonly CaptionTag[],seen:readonly string[],rounds:number,repeat:boolean,rng=Math.random,revision:2|3|4|5|6|7|8=3):CaptionRound[]{
 const all=captionPool(mood,tags,revision),known=new Set(seen),fresh=shuffle(all.filter(r=>!known.has(r.scene.id)),rng);const old=repeat?shuffle(all.filter(r=>known.has(r.scene.id)),rng):[];const available=[...fresh,...old];if(!Number.isInteger(rounds)||rounds<=0||available.length<rounds)return [];const selected=available.slice(0,rounds);return mood==="mix"?selected.map(({scene})=>{const options=safePrompts(scene);return {scene,prompt:options[Math.min(options.length-1,Math.floor(rng()*options.length))]};}):selected;
}
