import {cellValue,typedLocalCorrect} from "./svoyak.ts";
import {MAX_FILES,type PrivateVariant} from "./private-media.ts";

export const PACK_VERSION=1;
export const MAX_PACKS=8, MAX_TOPICS=6, MAX_QUESTIONS=5, MAX_PHOTO_CHARS=160_000, MAX_STORAGE_CHARS=2_400_000;
export type PackMediaSpec={kind:"audio"|"video";variant:PrivateVariant};
export type PackQuestion={id:string;prompt:string;answer:string;aliases:string[];photo?:string;media?:PackMediaSpec};
export function validPackMedia(m:unknown):m is PackMediaSpec{if(!m||typeof m!=="object")return false;const v=m as PackMediaSpec;return (v.kind==="video"&&v.variant==="original")||(v.kind==="audio"&&["original","reverse","8bit","fast","slow"].includes(v.variant));}
export type PackTopic={id:string;title:string;questions:PackQuestion[]};
export type CompanyPack={id:string;name:string;revision:number;topics:PackTopic[]};
export type PackLibrary={version:1;revision:number;packs:CompanyPack[]};
export type PackRead={status:"ok";library:PackLibrary}|{status:"invalid"|"unavailable"};
export type PackWrite={ok:true;library:PackLibrary}|{ok:false;reason:"invalid"|"unavailable"|"stale"|"limit"|"duplicate"};
type StorageLike=Pick<Storage,"getItem"|"setItem"|"removeItem">;
const text=(v:unknown,max:number):v is string=>typeof v==="string"&&v.trim()===v&&v.length>0&&v.length<=max&&!/[\x00-\x1f\x7f]/.test(v);
const id=(v:unknown):v is string=>typeof v==="string"&&/^[a-zA-Z0-9_-]{1,60}$/.test(v);
const integer=(v:unknown,min:number,max:number):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=min&&v<=max;
export const key=(value:string)=>value.normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const answerKey=(value:string)=>key(value).replace(/ /g,"");
export const packStorageKey=(userId?:number)=>"tusnya:company-svoyak-packs:v1:"+(integer(userId,1,Number.MAX_SAFE_INTEGER)?"user:"+userId:"preview");
export const emptyLibrary=():PackLibrary=>({version:1,revision:0,packs:[]});
export function createId(){return globalThis.crypto?.randomUUID?.()??("p"+Date.now().toString(36)+Math.random().toString(36).slice(2,15));}
export const blankQuestion=():PackQuestion=>({id:createId(),prompt:"",answer:"",aliases:[]});
export const blankTopic=():PackTopic=>({id:createId(),title:"",questions:[blankQuestion()]});
export const blankPack=():CompanyPack=>({id:createId(),revision:0,name:"",topics:[blankTopic()]});
export function validPhoto(value:unknown):value is string{
 if(typeof value!=="string"||value.length>MAX_PHOTO_CHARS||!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(value))return false;
 try{const b=atob(value.slice("data:image/jpeg;base64,".length));return b.length>20&&b.charCodeAt(0)===255&&b.charCodeAt(1)===216&&b.charCodeAt(b.length-2)===255&&b.charCodeAt(b.length-1)===217;}catch{return false;}
}
export function questionCount(pack:CompanyPack){return pack.topics.reduce((n,t)=>n+t.questions.length,0);}
export function normalizePack(pack:CompanyPack):CompanyPack{
 return {id:pack.id,revision:pack.revision,name:pack.name.trim(),topics:pack.topics.map(t=>({id:t.id,title:t.title.trim(),questions:t.questions.map(q=>({id:q.id,prompt:q.prompt.trim(),answer:q.answer.trim(),aliases:q.aliases.map(a=>a.trim()).filter(Boolean),...(q.photo?{photo:q.photo}:{}),...(q.media?{media:{kind:q.media.kind,variant:q.media.variant}}:{})}))}))};
}
export function packErrors(raw:unknown):string[]{
 if(!raw||typeof raw!=="object")return ["Некорректный набор."];
 const p=raw as CompanyPack,errors:string[]=[];
 if(!id(p.id)||!integer(p.revision,0,Number.MAX_SAFE_INTEGER-1))errors.push("Некорректный идентификатор набора.");
 if(!text(p.name,50)||!key(p.name))errors.push("Название набора: от 1 до 50 символов.");
 if(!Array.isArray(p.topics)||p.topics.length<1||p.topics.length>MAX_TOPICS)return [...errors,"Добавь от 1 до 6 тем."];
 const ids=new Set<string>(),titles=new Set<string>(),prompts=new Set<string>();let mediaCount=0;
 for(const [ti,t] of p.topics.entries()){
  const label="Тема "+(ti+1);
  if(!t||!id(t.id)||ids.has(t.id)){errors.push(label+": некорректный идентификатор.");continue;}
  ids.add(t.id);
  if(!text(t.title,40)||!key(t.title))errors.push(label+": название от 1 до 40 символов.");else if(titles.has(key(t.title)))errors.push(label+": темы не должны повторяться.");else titles.add(key(t.title));
  if(!Array.isArray(t.questions)||t.questions.length<1||t.questions.length>MAX_QUESTIONS){errors.push(label+": от 1 до 5 вопросов.");continue;}
  for(const [qi,q] of t.questions.entries()){
   const ql=label+", вопрос "+(qi+1);
   if(!q||!id(q.id)||ids.has(q.id)){errors.push(ql+": некорректный идентификатор.");continue;}
   ids.add(q.id);
   if(!text(q.prompt,180)||!key(q.prompt))errors.push(ql+": введи вопрос до 180 символов.");else if(prompts.has(key(q.prompt)))errors.push(ql+": вопрос уже есть в наборе.");else prompts.add(key(q.prompt));
   if(!text(q.answer,80)||!answerKey(q.answer))errors.push(ql+": введи ответ до 80 символов.");
   if(!Array.isArray(q.aliases)||q.aliases.length>4||q.aliases.some(a=>!text(a,80)||!answerKey(a))||new Set([q.answer,...(Array.isArray(q.aliases)?q.aliases:[])].filter(a=>typeof a==="string").map(answerKey)).size!==(Array.isArray(q.aliases)?q.aliases.length+1:1))errors.push(ql+": допустимо до 4 уникальных дополнительных ответов.");
   if(q.photo!==undefined&&!validPhoto(q.photo))errors.push(ql+": некорректное фото.");
   if(q.media!==undefined){mediaCount++;if(!validPackMedia(q.media))errors.push(ql+": некорректный медиаформат.");}
  }
 }
 if(mediaCount>MAX_FILES)errors.push("Не больше 24 аудио- и видеовопросов в наборе.");
 return errors;
}
export function parseLibrary(raw:string|null):PackRead{
 if(raw===null)return {status:"ok",library:emptyLibrary()};
 if(raw.length>MAX_STORAGE_CHARS)return {status:"invalid"};
 try{
  const x:unknown=JSON.parse(raw);
  if(!x||typeof x!=="object")return {status:"invalid"};
  const l=x as PackLibrary;
  if(l.version!==PACK_VERSION||!integer(l.revision,0,Number.MAX_SAFE_INTEGER-1)||!Array.isArray(l.packs)||l.packs.length>MAX_PACKS||l.packs.some(p=>packErrors(p).length||p.revision<1))return {status:"invalid"};
  if(new Set(l.packs.map(p=>p.id)).size!==l.packs.length||new Set(l.packs.map(p=>key(p.name))).size!==l.packs.length)return {status:"invalid"};
  // Only known data fields survive; URLs, scripts, unknown properties are never rendered.
  return {status:"ok",library:{version:1,revision:l.revision,packs:l.packs.map(normalizePack)}};
 }catch{return {status:"invalid"};}
}
export function readLibrary(storage:StorageLike,storageKey:string):PackRead{
 try{return parseLibrary(storage.getItem(storageKey));}catch{return {status:"unavailable"};}
}
/** Explicit recovery only: never erase a library that became readable since confirmation opened. */
export function resetInvalidLibrary(storage:StorageLike,storageKey:string):PackWrite{
 try{
  const raw=storage.getItem(storageKey);
  if(parseLibrary(raw).status!=="invalid")return {ok:false,reason:"stale"};
  storage.removeItem(storageKey);return {ok:true,library:emptyLibrary()};
 }catch{return {ok:false,reason:"unavailable"};}
}
export function writePack(storage:StorageLike,storageKey:string,expectedLibraryRevision:number,draft:CompanyPack):PackWrite{
 let p:CompanyPack;try{p=normalizePack(draft);}catch{return {ok:false,reason:"invalid"};}
 if(packErrors(p).length)return {ok:false,reason:"invalid"};
 const r=readLibrary(storage,storageKey);
 if(r.status!=="ok")return {ok:false,reason:r.status};
 if(r.library.revision!==expectedLibraryRevision)return {ok:false,reason:"stale"};
 const old=r.library.packs.find(x=>x.id===p.id);
 if(old?(old.revision!==p.revision):p.revision!==0)return {ok:false,reason:"stale"};
 if(r.library.packs.some(x=>x.id!==p.id&&key(x.name)===key(p.name)))return {ok:false,reason:"duplicate"};
 if(!old&&r.library.packs.length>=MAX_PACKS)return {ok:false,reason:"limit"};
 const next:PackLibrary={version:1,revision:r.library.revision+1,packs:old?r.library.packs.map(x=>x.id===p.id?{...p,revision:old.revision+1}:x):[...r.library.packs,{...p,revision:1}]};
 return commit(storage,storageKey,next);
}
export function deletePack(storage:StorageLike,storageKey:string,expectedLibraryRevision:number,packId:string,packRevision:number):PackWrite{
 const r=readLibrary(storage,storageKey);
 if(r.status!=="ok")return {ok:false,reason:r.status};
 if(r.library.revision!==expectedLibraryRevision||r.library.packs.find(p=>p.id===packId)?.revision!==packRevision)return {ok:false,reason:"stale"};
 return commit(storage,storageKey,{version:1,revision:r.library.revision+1,packs:r.library.packs.filter(p=>p.id!==packId)});
}
function commit(storage:StorageLike,storageKey:string,next:PackLibrary):PackWrite{
 const raw=JSON.stringify(next);
 if(raw.length>MAX_STORAGE_CHARS)return {ok:false,reason:"limit"};
 if(parseLibrary(raw).status!=="ok")return {ok:false,reason:"invalid"};
 try{storage.setItem(storageKey,raw);return {ok:true,library:next};}catch{return {ok:false,reason:"unavailable"};}
}
export type MiniTurn={topicId:string;questionId:string;player:number;stake:number;result?:"correct"|"wrong"|"skip";typed?:string};
export type MiniGame={pack:CompanyPack;players:{name:string;score:number}[];seen:string[];active:number;phase:"board"|"clue"|"result"|"end";turn?:MiniTurn};
export function createMini(pack:CompanyPack,names:string[]):MiniGame|null{
 const clean=names.map(n=>n.trim());
 if(packErrors(pack).length||clean.length<1||clean.length>4||clean.some(n=>!text(n,22)||!key(n))||new Set(clean.map(key)).size!==clean.length)return null;
 return {pack:normalizePack(pack),players:clean.map(name=>({name,score:0})),seen:[],active:0,phase:"board"};
}
export function questionAt(g:MiniGame,topicId:string,questionId:string){const t=g.pack.topics.find(t=>t.id===topicId);const i=t?.questions.findIndex(q=>q.id===questionId)??-1;return t&&i>=0?{question:t.questions[i],index:i}:null;}
export type MiniAction={type:"pick";topicId:string;questionId:string}|{type:"answer";questionId:string;typed:string;skip?:boolean;mediaReady?:boolean}|{type:"continue"};
export function miniPlay(g:MiniGame,a:MiniAction):MiniGame{
 if(a.type==="pick"){
  if(g.phase!=="board"||g.seen.includes(a.questionId))return g;
  const cell=questionAt(g,a.topicId,a.questionId);if(!cell)return g;
  return {...g,phase:"clue",turn:{topicId:a.topicId,questionId:a.questionId,player:g.active,stake:cellValue(cell.index)}};
 }
 if(a.type==="answer"){
  const t=g.turn;if(g.phase!=="clue"||!t||t.questionId!==a.questionId||typeof a.typed!=="string"||a.typed.length>100||(!a.skip&&!answerKey(a.typed)))return g;
  const cell=questionAt(g,t.topicId,t.questionId);if(!cell)return g;
  const q=cell.question,correct=!a.skip&&typedLocalCorrect({prompt:q.prompt,choices:[q.answer],answer:0,explanation:"",aliases:q.aliases},a.typed);
  if(q.media&&!a.skip&&!a.mediaReady)return g;
  const delta=a.skip?0:correct?t.stake:-t.stake;
  return {...g,phase:"result",seen:[...g.seen,t.questionId],players:g.players.map((p,i)=>i===t.player?{...p,score:p.score+delta}:p),turn:{...t,result:a.skip?"skip":correct?"correct":"wrong",typed:a.skip?"":a.typed}};
 }
 if(a.type==="continue"&&g.phase==="result")return {...g,phase:g.seen.length===questionCount(g.pack)?"end":"board",active:(g.active+1)%g.players.length,turn:undefined};
 return g;
}
