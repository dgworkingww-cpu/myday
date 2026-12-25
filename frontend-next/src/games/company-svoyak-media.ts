import {importTracks,MAX_BYTES,MAX_DURATION,CLIP_SECONDS} from './private-media.ts';
import type {PackMediaSpec} from './company-svoyak-pack.ts';
import {uploadedAudioClue} from './multimedia-v16-upload.ts';
import type {PublicMedia} from './multimedia-v16-model';
export type SessionAttachment={file:File;spec:PackMediaSpec;duration:number};
export type Attachments=Readonly<Record<string,SessionAttachment>>;
export const matchingAttachment=(a:SessionAttachment|undefined,m:PackMediaSpec|undefined)=>!!a?.spec&&!!m&&a.spec.kind===m.kind&&a.spec.variant===m.variant&&Number.isFinite(a.duration)&&a.duration>0&&a.duration<=MAX_DURATION;
export function validateAttachment(file:File,spec:PackMediaSpec,authorized:boolean,othersBytes:number){
 if(!authorized)throw Error('Сначала подтвердите право использовать локальный файл.');
 const {tracks}=importTracks([file]);
 if(tracks.length!==1||tracks[0].kind!==spec.kind||!file.type.startsWith(spec.kind+'/'))throw Error(spec.kind==='audio'?'Выберите поддерживаемый аудиофайл до 20 МБ.':'Выберите поддерживаемое видео до 80 МБ.');
 if(!Number.isFinite(othersBytes)||othersBytes<0||othersBytes+file.size>MAX_BYTES)throw Error('Все выбранные файлы вместе должны занимать до 100 МБ.');
}
export async function inspectAttachment(file:File,spec:PackMediaSpec,authorized:boolean,othersBytes:number,signal?:AbortSignal):Promise<SessionAttachment>{
 validateAttachment(file,spec,authorized,othersBytes);
 if(signal?.aborted)throw Error("Проверка отменена.");
 const node=document.createElement(spec.kind),url=URL.createObjectURL(file);let cancel:(()=>void)|undefined;
 try{
  const duration=await new Promise<number>((resolve,reject)=>{
   const timeout=window.setTimeout(()=>reject(Error('Не удалось открыть файл. Попробуйте другой.')),8000);
   cancel=()=>{clearTimeout(timeout);reject(Error("Проверка отменена."));};signal?.addEventListener("abort",cancel,{once:true});
   node.onloadedmetadata=()=>{if(!Number.isFinite(node.duration)||node.duration<=0||node.duration>MAX_DURATION){clearTimeout(timeout);reject(Error('Длительность файла — до 12 минут.'));}};
   node.onloadeddata=()=>{clearTimeout(timeout);Number.isFinite(node.duration)&&node.duration>0&&node.duration<=MAX_DURATION?resolve(node.duration):reject(Error('Длительность файла — до 12 минут.'));};
   node.onerror=()=>{clearTimeout(timeout);reject(Error('Формат файла не воспроизводится.'));};node.preload='auto';node.src=url;
  });
  return {file,spec:{...spec},duration};
 }finally{if(cancel)signal?.removeEventListener("abort",cancel);node.onloadedmetadata=null;node.onloadeddata=null;node.onerror=null;node.pause();node.removeAttribute('src');node.load();URL.revokeObjectURL(url);}
}
export async function prepareCompanyMedia(a:SessionAttachment,authorized:boolean):Promise<{media:PublicMedia;dispose:()=>void}>{
 if(!authorized||!matchingAttachment(a,a.spec))throw Error('Файл недоступен.');
 if(a.spec.kind==='audio'&&a.spec.variant!=='original')return uploadedAudioClue(a.file,true,a.spec.variant,0,CLIP_SECONDS);
 const url=URL.createObjectURL(a.file);
 return {media:{id:crypto.randomUUID(),kind:a.spec.kind,file:'',uploadedUrl:url,duration:a.duration,start:0,seconds:CLIP_SECONDS,variant:'original'},dispose:()=>URL.revokeObjectURL(url)};
}
