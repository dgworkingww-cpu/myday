import {transformClip,wavClip,MAX_DURATION,type PrivateVariant} from './private-media.ts';
import type {PublicMedia} from './multimedia-v16-model';
// Only a directly provided, explicitly authorized local File qualifies. No network
// fetch, no reconstructed melody, no access to existing device files implicitly.
export async function uploadedAudioClue(file:File,authorized:boolean,variant:PrivateVariant,start=0,seconds=12):Promise<{media:PublicMedia;dispose:()=>void}> {
 if(!authorized)throw Error('Требуется разрешение на использование этого локального файла.');
 if(!file.size||file.size>20*1024*1024||!file.type.startsWith('audio/'))throw Error('Выберите аудиофайл до 20 МБ.');
 const Ctx=window.AudioContext||((window as unknown as {webkitAudioContext?:typeof AudioContext}).webkitAudioContext);
 if(!Ctx)throw Error('Декодирование на устройстве недоступно.');
 // Pre-probe via local object URL, rejecting long files before decoding.
 const probe=new Audio(),probeUrl=URL.createObjectURL(file);
 try{await new Promise<void>((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Не открывается аудиофайл.')),6000);probe.onloadedmetadata=()=>{clearTimeout(timeout);Number.isFinite(probe.duration)&&probe.duration>0&&probe.duration<=MAX_DURATION?resolve():reject(Error('Нужен файл длительностью до 12 минут.'));};probe.onerror=()=>{clearTimeout(timeout);reject(Error('Неподдерживаемый формат.'));};probe.preload='metadata';probe.src=probeUrl;});}finally{probe.removeAttribute('src');probe.load();URL.revokeObjectURL(probeUrl)}
 const ctx=new Ctx();try{const buffer=await ctx.decodeAudioData(await file.arrayBuffer());if(buffer.duration>MAX_DURATION||buffer.duration<=0)throw Error('Файл слишком длинный.');const input=Array.from({length:Math.min(buffer.numberOfChannels,2)},(_,i)=>buffer.getChannelData(i));const n=Math.max(1,Math.min(12,seconds));const s=Math.max(0,Math.min(start,buffer.duration-n));const samples=transformClip(input,buffer.sampleRate,variant,s,n);const blob=new Blob([wavClip(samples,buffer.sampleRate)],{type:'audio/wav'}),url=URL.createObjectURL(blob);return {media:{id:crypto.randomUUID(),kind:'audio',file:'',uploadedUrl:url,duration:samples.length/buffer.sampleRate,variant,seconds:Math.min(12,samples.length/buffer.sampleRate)},dispose:()=>URL.revokeObjectURL(url)};}finally{await ctx.close()}
}
