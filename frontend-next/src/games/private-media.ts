export type PrivateVariant="original"|"reverse"|"8bit"|"fast"|"slow";
export type Track={id:number;title:string;file:File;kind:"audio"|"video"};
const audioExt=/\.(mp3|wav|m4a|aac|ogg|opus|flac|aiff?|weba)$/i;
const videoExt=/\.(mp4|mov|m4v|webm|ogv)$/i;
export const MAX_FILES=24;
export const MAX_BYTES=100*1024*1024;
export const MAX_DURATION=12*60;
export const CLIP_SECONDS=12;
export function trackTitle(name:string){return name.replace(/\.[^.]+$/,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim().slice(0,100)||"Без названия";}
export function importTracks(files:File[]){
 const tracks:Track[]=[];let total=0,rejected=0;const titles=new Set<string>();
 for(const file of files){
  const kind=file.type.startsWith("video/")||videoExt.test(file.name)?"video":file.type.startsWith("audio/")||audioExt.test(file.name)?"audio":null;
  const title=trackTitle(file.name),normalized=title.toLocaleLowerCase("ru");
  if(!kind||!file.size||file.size>(kind==="audio"?20:80)*1024*1024||total+file.size>MAX_BYTES||tracks.length>=MAX_FILES||titles.has(normalized)){rejected++;continue;}
  titles.add(normalized);total+=file.size;tracks.push({id:tracks.length,title,file,kind});
 }
 return {tracks,total,rejected};
}
export function shuffle<T>(values:readonly T[],random=Math.random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function clipStart(duration:number,fraction:number){return Math.max(0,Math.min(duration-CLIP_SECONDS, duration*fraction));}
export const variantName:Record<PrivateVariant,string>={original:"Оригинал",reverse:"Реверс", "8bit":"8-битный эффект",fast:"Ускоренная",slow:"Замедленная"};
export function makePrivateRound(tracks:Track[],mode:PrivateVariant|"random"){
 const order=shuffle(tracks);
 return order.map(track=>{
  const variants:PrivateVariant[]=track.kind==="video"?["original"]:["original","reverse","8bit","fast","slow"];
  const variant=track.kind==="video"?"original":mode==="random"?shuffle(variants)[0]:mode;
  const same=shuffle(tracks.filter(t=>t.id!==track.id&&t.kind===track.kind)),others=shuffle(tracks.filter(t=>t.id!==track.id&&t.kind!==track.kind));
  return {track,variant,choices:shuffle([track,...same,...others].slice(0,4)),fraction:.16+Math.random()*.42};
 });
}
export function wavClip(samples:Float32Array,sampleRate:number){
 const result=new ArrayBuffer(44+samples.length*2),v=new DataView(result);
 const str=(i:number,s:string)=>{for(let k=0;k<s.length;k++)v.setUint8(i+k,s.charCodeAt(k));};
 str(0,"RIFF");v.setUint32(4,36+samples.length*2,true);str(8,"WAVE");str(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sampleRate,true);v.setUint32(28,sampleRate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,"data");v.setUint32(40,samples.length*2,true);
 for(let i=0;i<samples.length;i++){const x=Math.max(-1,Math.min(1,samples[i]));v.setInt16(44+2*i,x<0?x*32768:x*32767,true);}
 return result;
}
export function transformClip(channels:Float32Array[],sampleRate:number,variant:PrivateVariant,startSec:number,seconds=CLIP_SECONDS){
 const start=Math.floor(startSec*sampleRate),length=Math.max(0,Math.min(channels[0].length-start,Math.floor(sampleRate*seconds)));
 const speed=variant==="fast"?1.35:variant==="slow"?.72:1;
 const count=Math.floor(length/speed),output=new Float32Array(count);
 let held=0;const holdEvery=Math.max(1,Math.round(sampleRate/8000));
 for(let i=0;i<count;i++){
  const n=Math.min(length-1,Math.floor(i*speed));
  const index=start+(variant==="reverse"?length-1-n:n);
  let sample=0;for(const c of channels)sample+=(c[index]||0)/channels.length;
  if(variant==="8bit"){
   if(i%holdEvery===0)held=Math.round(Math.max(-1,Math.min(1,sample))*127)/127;
   sample=held;
  }
  const fade=Math.min(1,i/(sampleRate*.015),(count-i)/(sampleRate*.03));
  output[i]=sample*fade;
 }
 return output;
}
