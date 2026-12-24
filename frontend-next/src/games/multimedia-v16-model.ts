export type AssetType='image'|'audio'|'video';
export type AssetManifest={id:string;type:AssetType;file:string;source:string|null;license:string|null;credit:string|null;sha256:string;size:number;duration:number|null;width:number|null;height:number|null;status:'verified-local-credit'|'review'|'invalid';date:string};
export const PHOTO_MODES=["progressive","blur","pixel","crop","silhouette"] as const;
export type PhotoMode=typeof PHOTO_MODES[number];
export const photoModeName:Record<PhotoMode,string>={progressive:"Постепенное раскрытие",blur:"Размытый кадр",pixel:"Пиксельный кадр",crop:"Крупный план",silhouette:"Силуэт"};
// Stable assignment from opaque asset ID, same on each device without changing question identity.
// Reviewed presentation choices for catalog25 and staged catalog26 photos. The mapping is opaque;
// neither an answer, title, source URL nor artist is shipped with it.
const PHOTO_EFFECTS:Readonly<Record<string,PhotoMode>>={
 "496f9e9cd5413a":"progressive","d60221032aa0f8":"blur","be278d495af675":"pixel","de17b5a767a8c3":"crop","35436c7ee2b6fe":"silhouette",
 "d4331c1ae18492":"silhouette","57f47622a8be31":"progressive","374a1735273187":"crop","612fbce7838c2e":"blur",
 "8d98fe39f7243c":"crop","96d85626bc4ac4":"pixel","12e654b6a8ccd6":"blur","789c05db875b42":"progressive","e4b1790a35df58":"pixel",
 "d26fb39965a6bd":"progressive","d0aa51eeb2f117":"silhouette","ab5fa5d62a0cf5":"crop","0040b00d114518":"silhouette","c57137fa7bcf12":"pixel",
 "a34aa0bbfb07b2":"crop","b07f034743f64c":"blur","cd4e1f9ffb7c15":"crop","faef88067b12c2":"pixel","436070937a5c5a":"progressive",
 "282c8da74572d9":"crop","43bb3815edb1cb":"silhouette","bb406a52fe1cd3":"silhouette","e85de9ac075cef":"progressive","6ec0892d200ee4":"crop",
 "0762c99c5bb69d":"pixel","25bc5d9f12d9a2":"blur","7aa9edb0c31bf2":"silhouette","a70ce0f7229bae":"silhouette","0c8ef462ad72fa":"pixel"
};
export function photoModeFor(id:string):PhotoMode {const opaqueId=id.match(/(?:m-)?([a-f0-9]{14,24})(?:\.[a-z]+)?$/)?.[1];if(opaqueId)return PHOTO_EFFECTS[opaqueId]??PHOTO_MODES[parseInt(opaqueId[6],16)%PHOTO_MODES.length];let hash=2166136261;for(let i=0;i<id.length;i++){hash=Math.imul(hash^id.charCodeAt(i),16777619);}return PHOTO_MODES[(hash>>>0)%PHOTO_MODES.length];}
export const effectAt=(mode:PhotoMode,stage:number)=>stage>=3?"original":mode;
export const photoProgress=(stage:number)=>Math.max(1,Math.min(4,stage+1));
export const pixelScale=(stage:number)=>[12,24,48,150][Math.max(0,Math.min(3,stage))];
export const variantLabel:Record<MediaVariant,string>={original:"Оригинал",reverse:"Реверс","8bit":"8-битный эффект",slow:"Замедлено",fast:"Ускорено"};
export type MediaVariant='original'|'reverse'|'8bit'|'slow'|'fast';
// Public DTO intentionally excludes source URL, title, author, answer, and original filename.
export type PublicMedia={id:string;kind:AssetType;file:string;duration?:number;photoMode?:PhotoMode;variant?:MediaVariant;start?:number;seconds?:number;uploadedUrl?:string;};
const opaque=/^media-opaque\/[a-f0-9]{24}\.(webp|jpg|mp3|wav|mp4|webm)$/;
export const isOpaqueMediaPath=(path:string)=>opaque.test(path)||/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp3|mp4)$/.test(path);
export function validManifest(a:AssetManifest){return /^[a-f0-9]{24}$/.test(a.id)&&/^[a-f0-9]{64}$/.test(a.sha256)&&a.id===a.sha256.slice(0,24)&&Number.isSafeInteger(a.size)&&a.size>0&&a.status==='verified-local-credit'&&!!a.source&&!!a.license&&!!a.credit&&/^\d{4}-\d{2}-\d{2}$/.test(a.date)&&(a.type==='image'?a.width!>0&&a.height!>0:a.duration!>0&&Number.isFinite(a.duration));}
export function publicMedia(a:AssetManifest):PublicMedia|undefined {if(!validManifest(a)||!isOpaqueMediaPath(a.file))return;return {id:a.id,kind:a.type,file:a.file,...(a.duration?{duration:a.duration}:{})};}
export type MediaState={status:'loading'|'ready'|'playing'|'paused'|'complete'|'error';gate:boolean;stage:number;attempt:number;started:boolean;};
export const initialMediaState=():MediaState=>({status:'loading',gate:false,stage:0,attempt:0,started:false});
export type MediaAction={type:'ready'|'play'|'pause'|'end'|'error'|'retry'|'advance'|'photoReady'|'photoAnswer'|'resetPhoto'|'externalReady'};
export function mediaReducer(s:MediaState,a:MediaAction):MediaState {
 switch(a.type){
 case 'ready':return s.status==='loading'?{...s,status:'ready'}:s;
 case 'photoReady':return s.status==='loading'?{...s,status:'ready'}:s;
 case 'play':return ['ready','paused','complete'].includes(s.status)?{...s,status:'playing',started:true}:s;
 case 'pause':return s.status==='playing'?{...s,status:'paused'}:s;
 case 'end':return s.started&&['playing','paused'].includes(s.status)?{...s,status:'complete',gate:true}:s;
 case 'error':return {...s,status:'error'};
 case 'retry':return {...initialMediaState(),attempt:s.attempt+1,gate:s.gate};
 case 'advance':return s.status==='ready'&&!s.gate?{...s,stage:Math.min(3,s.stage+1)}:s;
 case 'resetPhoto':return s.status==='ready'&&!s.gate?{...s,stage:0}:s;
 case 'externalReady':return {...s,gate:true};
 case 'photoAnswer':return s.status==='ready'?{...s,status:'complete',gate:true}:s;
 }
}
export const clipWindow=(duration:number,start=0,seconds=12)=>{if(!Number.isFinite(duration)||duration<=0)return null;const length=Math.min(duration,Math.max(1,Math.min(12,Number.isFinite(seconds)?seconds:12)));const from=Math.min(duration-length,Math.max(0,Number.isFinite(start)?start:0));return {start:from,end:from+length};};
export function phaseLabel(mode:PhotoMode,stage:number){if(stage>=3)return 'Полностью';return ({progressive:['Маленький фрагмент','Открылась часть','Почти весь кадр'],blur:['Сильное размытие','Меньше размытия','Почти резко'],pixel:['Крупные пиксели','Больше деталей','Почти ясно'],crop:['Крупная деталь','Кадр шире','Почти весь кадр'],silhouette:['Тёмный контур','Оттенки серого','Больше света']} as const)[mode][Math.max(0,stage)];}

// The v25 pilot uses existing opaque file IDs; never pass source or answer to the viewer.
export function pilotMedia(q:{photo?:string;media?:{file:string;kind:"audio"|"video";variant?:MediaVariant}}|null|undefined):PublicMedia|undefined {const file=q?.photo??q?.media?.file;if(!file||!file.startsWith('media/v16/')||!isOpaqueMediaPath(file))return;return {id:file.split('/').pop()!,kind:q?.photo?'image':q!.media!.kind,file,...(q?.photo?{photoMode:photoModeFor(file)}:{variant:q?.media?.variant,seconds:12})};}
