export type AssetType='image'|'audio'|'video';
export type AssetManifest={id:string;type:AssetType;file:string;source:string|null;license:string|null;credit:string|null;sha256:string;size:number;duration:number|null;width:number|null;height:number|null;status:'verified-local-credit'|'review'|'invalid';date:string};
export type PhotoMode='blur'|'crop'|'pixel'|'silhouette'|'progressive';
export type MediaVariant='original'|'reverse'|'8bit'|'slow'|'fast';
// Public DTO intentionally excludes source URL, title, author, answer, and original filename.
export type PublicMedia={id:string;kind:AssetType;file:string;duration?:number;photoMode?:PhotoMode;variant?:MediaVariant;start?:number;seconds?:number;uploadedUrl?:string;};
const opaque=/^media-opaque\/[a-f0-9]{24}\.(webp|jpg|mp3|wav|mp4|webm)$/;
export const isOpaqueMediaPath=(path:string)=>opaque.test(path)||/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp3|mp4)$/.test(path);
export function validManifest(a:AssetManifest){return /^[a-f0-9]{24}$/.test(a.id)&&/^[a-f0-9]{64}$/.test(a.sha256)&&a.id===a.sha256.slice(0,24)&&Number.isSafeInteger(a.size)&&a.size>0&&a.status==='verified-local-credit'&&!!a.source&&!!a.license&&!!a.credit&&/^\d{4}-\d{2}-\d{2}$/.test(a.date)&&(a.type==='image'?a.width!>0&&a.height!>0:a.duration!>0&&Number.isFinite(a.duration));}
export function publicMedia(a:AssetManifest):PublicMedia|undefined {if(!validManifest(a)||!isOpaqueMediaPath(a.file))return;return {id:a.id,kind:a.type,file:a.file,...(a.duration?{duration:a.duration}:{})};}
export type MediaState={status:'loading'|'ready'|'playing'|'paused'|'complete'|'error';gate:boolean;stage:number;attempt:number;started:boolean;};
export const initialMediaState=():MediaState=>({status:'loading',gate:false,stage:0,attempt:0,started:false});
export type MediaAction={type:'ready'|'play'|'pause'|'end'|'error'|'retry'|'advance'|'photoReady'|'photoAnswer'};
export function mediaReducer(s:MediaState,a:MediaAction):MediaState {
 switch(a.type){
 case 'ready':return s.status==='loading'?{...s,status:'ready'}:s;
 case 'photoReady':return s.status==='loading'?{...s,status:'ready'}:s;
 case 'play':return ['ready','paused','complete'].includes(s.status)?{...s,status:'playing',started:true}:s;
 case 'pause':return s.status==='playing'?{...s,status:'paused'}:s;
 case 'end':return s.started&&['playing','paused'].includes(s.status)?{...s,status:'complete',gate:true}:s;
 case 'error':return {...s,status:'error',gate:false};
 case 'retry':return {...initialMediaState(),attempt:s.attempt+1};
 case 'advance':return ['ready','complete'].includes(s.status)?{...s,stage:Math.min(3,s.stage+1)}:s;
 case 'photoAnswer':return s.status==='ready'?{...s,status:'complete',gate:true}:s;
 }
}
export const clipWindow=(duration:number,start=0,seconds=12)=>{if(!Number.isFinite(duration)||duration<=0)return null;const length=Math.min(duration,Math.max(1,Math.min(12,Number.isFinite(seconds)?seconds:12)));const from=Math.min(duration-length,Math.max(0,Number.isFinite(start)?start:0));return {start:from,end:from+length};};
export function phaseLabel(mode:PhotoMode,stage:number){if(stage>=3)return 'Полностью';if(mode==='progressive')return ['Силуэт','Размыто','Деталь'][stage];return ['Подсказка 1','Подсказка 2','Подсказка 3'][stage];}

// The v25 pilot uses existing opaque file IDs; never pass source or answer to the viewer.
export function pilotMedia(q:{photo?:string;media?:{file:string;kind:"audio"|"video";variant?:MediaVariant}}|null|undefined):PublicMedia|undefined {const file=q?.photo??q?.media?.file;if(!file||!file.startsWith('media/v16/')||!isOpaqueMediaPath(file))return;return {id:file.split('/').pop()!,kind:q?.photo?'image':q!.media!.kind,file,...(q?.photo?{photoMode:'progressive' as const}:{variant:q?.media?.variant,seconds:12})};}
