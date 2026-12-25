/** Optional silent, locally packaged post-answer video. The question and
 * resolution use distinct opaque files. No raw URL or external fetch. */
export type RevealMedia={kind:'video';file:string;variant?:'original'};
const opaqueVideo=/^media\/v16\/m-[a-f0-9]{14}\.mp4$/;
export function safeRevealMedia(value:unknown):RevealMedia|undefined{
 if(!value||typeof value!=='object')return;const x=value as Record<string,unknown>;
 if(x.kind!=='video'||typeof x.file!=='string'||!opaqueVideo.test(x.file)||(x.variant!==undefined&&x.variant!=='original'))return;
 return {kind:'video',file:x.file,variant:'original'};
}
export function predictionReveal(q:{media?:{kind:string;file:string;variant?:string};revealMedia?:unknown;photo?:string;djUrl?:string;visual?:string}|null|undefined):RevealMedia|undefined{
 const result=safeRevealMedia(q?.revealMedia);const initial=q?.media;
 if(!result||!initial||initial.kind!=='video'||!opaqueVideo.test(initial.file)||initial.file===result.file||(initial.variant!==undefined&&initial.variant!=='original')||q?.photo||q?.djUrl||q?.visual)return;
 return result;
}
