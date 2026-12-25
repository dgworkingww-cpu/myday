import {captionSceneV8} from "./caption-visual-editorial-v8.ts";
import {captionSceneV7} from "./caption-visual-privacy-v7.ts";
import {captionScenesV43Extra} from "./caption-visual-extra-v43.ts";
import {captionMoods,captionPool,captionSceneV5,type CaptionRound} from './caption-visual-model.ts';
import {captionOriginal2026} from './caption-original-2026.ts';
import type {CaptionMood,CaptionTag} from './caption-visual-data.ts';
export type LocalCaptionMood=CaptionMood|'reactions';
type OriginalMemeApproval={sceneId:string;sha256:string;assetSource:string;memeName:string;exactOriginalSource:string;recognitionEvidence:string;rightsEvidence:string;additionalRecognitionEvidence:string};
// Editorial allowlist, not a heuristic inferred from a meme-themed caption,
// an uploader's general photo license, context mention, or a photo of a hero.
// None of the 30 existing creative-photo assets has all four independent
// checks establishing an actual recognizable original meme image + rights.
export const ORIGINAL_MEME_APPROVALS:readonly OriginalMemeApproval[]=[{sceneId:'caption-original-2026-artemis-jar',sha256:'d6c416803768782e588dd34923cefda6093c34195c774dce52bd0f05facde41d',assetSource:'https://commons.wikimedia.org/wiki/File:Levitating_Nutella_in_Artemis_2.gif',memeName:'Банка Nutella в эфире Artemis II, 6 апреля 2026',exactOriginalSource:'https://commons.wikimedia.org/wiki/File:Nutella_Artemis_2_(flight_day_6).webm',recognitionEvidence:'https://nerdist.com/article/random-jar-of-nutella-photobombs-artemis-ii-livestream/',additionalRecognitionEvidence:'https://kz.kursiv.media/2026-04-07/aina-kak-missiya-artemida-2-prevratila-lunu-v-glavnyi-reklamnyi-trend-goda/',rightsEvidence:'https://www.nasa.gov/nasa-brand-center/images-and-media/'}];
// Pending third-party toy copyright review, not a finding of infringement.
// Local NEW selection only: immutable online banks/old rooms and the source
// record are intentionally unchanged until a separately versioned review.
const CAPTION_QUARANTINE={id:'caption-photo-v21-punch',file:'media/v16/m-496f9e9cd5413a.webp',sha256:'c551f5f991cfad6d3d7f00c8b90c568420f3e8ab98c9c6a56949ee43f06613c9',source:'https://commons.wikimedia.org/wiki/File:Punch_the_Monkey_Ichikawa_City_Zoo_2026_9.png',review:'https://commons.wikimedia.org/wiki/Commons:Deletion_requests/File:Punch_the_Monkey_Ichikawa_City_Zoo_2026_9.png',checkedOn:'2026-12-24'} as const;
export function isSantaPendingCaption(round:CaptionRound){const scene=round.scene;return !(scene.id!=="caption-photo-v21-b4-santa"&&scene.file!=="media/v16/m-6b872f8283722a.webp"&&scene.sha256!=="6f3ea08b11801ed9cafba8fccbca87e4dbeb91e315106398a649307f1babfe8e");}
export function isQuarantinedCaption(round:CaptionRound){const s=round.scene;return s.id===CAPTION_QUARANTINE.id||s.file===CAPTION_QUARANTINE.file||s.sha256===CAPTION_QUARANTINE.sha256||s.source===CAPTION_QUARANTINE.source;}

export const localCaptionMoods:readonly {id:LocalCaptionMood;label:string;desc:string}[]=captionMoods.flatMap<{id:LocalCaptionMood;label:string;desc:string}>(m=>m.id==='memes'?[{id:'memes',label:'Мемы 2026 · оригиналы',desc:'Подтверждённые оригинальные кадры 2026 года. Не обещаем тренд недели.'},{id:'reactions',label:'Свои мемные подписи',desc:'Реальные фотографии для ваших шуток. Это не оригиналы мемов.'}]:[{...m,...(m.id==='mix'?{desc:'Тусовка, свои подписи и техно · реальные фото, без 18+ и сезонных кадров'}:{})}]);
export function isVerifiedOriginalMeme(round:CaptionRound){return ORIGINAL_MEME_APPROVALS.some(a=>a.sceneId===round.scene.id&&a.sha256===round.scene.sha256&&a.assetSource===round.scene.source&&/^https:\/\//.test(a.assetSource)&&a.memeName.length>0&&/^https:\/\//.test(a.exactOriginalSource)&&/^https:\/\//.test(a.recognitionEvidence)&&/^https:\/\//.test(a.additionalRecognitionEvidence)&&/^https:\/\//.test(a.rightsEvidence));}
export function localCaptionPool(mood:LocalCaptionMood,tags:readonly CaptionTag[]=[],revision:5|6|7|8=8){
 if(mood==='memes')return captionOriginal2026.filter(r=>!isQuarantinedCaption(r)&&isVerifiedOriginalMeme(r)&&(!tags.length||tags.includes(r.scene.tag)));
 return [...captionPool(mood==='reactions'?'memes':mood,tags),...((revision===6||revision===7||revision===8)&&(mood==='mix'||mood==='party')?captionScenesV43Extra.filter(scene=>!tags.length||tags.includes(scene.tag)).map(scene=>({scene,prompt:scene.prompts.party!})):[])].filter(r=>!isQuarantinedCaption(r)&&((revision!==6&&revision!==7&&revision!==8)||!isSantaPendingCaption(r))).map(r=>{const pre=captionSceneV5(r.scene);const cropped=revision===7||revision===8?captionSceneV7(pre):pre;const scene=revision===8?captionSceneV8(cropped):cropped;const prompt=r.prompt===r.scene.prompts.smart&&scene!==r.scene?scene.prompts.smart!:r.prompt===r.scene.prompts.party&&scene!==r.scene?scene.prompts.party!:r.prompt;return {...r,scene,prompt};});
}
export function localCaptionCount(mood:LocalCaptionMood,tags:readonly CaptionTag[],seen:readonly string[],repeat:boolean){const all=localCaptionPool(mood,tags);const fresh=all.filter(r=>!seen.includes(r.scene.id));return {total:all.length,fresh:fresh.length,available:repeat?all.length:fresh.length};}
export function drawLocalCaptionRounds(mood:LocalCaptionMood,tags:readonly CaptionTag[],seen:readonly string[],rounds:number,repeat:boolean,rng=Math.random,revision:5|6|7|8=8):CaptionRound[]{
 const pool=localCaptionPool(mood,tags,revision),known=new Set(seen),shuffle=(input:CaptionRound[])=>{const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.min(i,Math.floor(rng()*(i+1)));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const fresh=shuffle(pool.filter(r=>!known.has(r.scene.id))),old=repeat?shuffle(pool.filter(r=>known.has(r.scene.id))):[];const available=[...fresh,...old];if(!Number.isInteger(rounds)||rounds<=0||available.length<rounds)return [];const selected=available.slice(0,rounds);
 return mood==='mix'?selected.map(({scene})=>{const options=[scene.prompts.party,scene.prompts.memes,scene.prompts.smart].filter((p):p is string=>Boolean(p));return {scene,prompt:options[Math.min(options.length-1,Math.floor(rng()*options.length))]};}):selected;
}
// Global mood is locked in a session. The only narrow exception is an explicit
// host choice to create their own captions instead of unavailable original memes.
export function localCaptionMoodAllowed(nightMood:CaptionMood|undefined,choice:LocalCaptionMood){return !nightMood||nightMood===choice||nightMood==='memes'&&choice==='reactions';}
