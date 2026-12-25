import {MAX_BYTES,MAX_FILES} from './private-media.ts';
import type {PackMediaSpec} from './company-svoyak-pack.ts';
import {inspectAttachment,validateAttachment,type Attachments,type SessionAttachment} from './company-svoyak-media.ts';
export type BulkSlot={id:string;spec:PackMediaSpec};
export type BulkPlan={files:File[];slots:BulkSlot[];assignments:Readonly<Record<string,number>>};
export const bulkHasAmbiguousNames=(files:readonly File[])=>new Set(files.map(f=>f.name.normalize("NFKC").toLowerCase())).size!==files.length;
export const bulkKind=(f:File):PackMediaSpec['kind']|null=>f.type.startsWith('audio/')?'audio':f.type.startsWith('video/')?'video':null;
const own=(x:object,k:string)=>Object.hasOwn(x,k);
export function bulkBytes(existing:Attachments){return Object.values(existing).reduce((n,a)=>n+a.file.size,0);}
export function bulkPlan(files:readonly File[],slots:readonly BulkSlot[],existing:Attachments,authorized:boolean):BulkPlan{
 if(!authorized)throw Error('Сначала подтвердите право использовать локальные файлы.');
 const targets=slots.filter(s=>!own(existing,s.id));
 if(!targets.length||files.length<1||files.length>MAX_FILES)throw Error('Выберите до 24 файлов для свободных вопросов.');
 let total=bulkBytes(existing);for(const f of files){const kind=bulkKind(f);if(!kind)throw Error('Выберите только аудио или видео.');validateAttachment(f,{kind,variant:'original'},true,total);total+=f.size;}
 const assignments:Record<string,number>=Object.create(null);const used=new Set<number>();
 const nameCounts=new Map<string,number>();for(const f of files){const n=f.name.normalize("NFKC").toLowerCase();nameCounts.set(n,(nameCounts.get(n)??0)+1);}
 for(const slot of targets){const index=files.findIndex((f,i)=>!used.has(i)&&bulkKind(f)===slot.spec.kind&&nameCounts.get(f.name.normalize("NFKC").toLowerCase())===1);if(index>=0){assignments[slot.id]=index;used.add(index);}}
 return {files:[...files],slots:targets.map(s=>({id:s.id,spec:{...s.spec}})),assignments};
}
export function assignBulk(plan:BulkPlan,slotId:string,index:number|null):BulkPlan{
 const slot=plan.slots.find(s=>s.id===slotId);if(!slot)return plan;
 if(index!==null&&(!Number.isInteger(index)||index<0||index>=plan.files.length||bulkKind(plan.files[index])!==slot.spec.kind))return plan;
 const rows=Object.entries(plan.assignments).filter(([id,i])=>id!==slotId&&(index===null||i!==index));
 if(index!==null)rows.push([slotId,index]);return {...plan,assignments:Object.fromEntries(rows)};
}
export function validateBulk(plan:BulkPlan,existing:Attachments,authorized:boolean){
 if(!authorized)throw Error('Разрешение на использование файлов снято.');
 const targets=Object.entries(plan.assignments);if(!targets.length)throw Error('Сопоставьте хотя бы один файл с вопросом.');
 if(targets.length>MAX_FILES||new Set(targets.map(([,i])=>i)).size!==targets.length)throw Error('Каждый файл можно прикрепить только к одному вопросу.');
 let total=bulkBytes(existing);const items=targets.map(([id,i])=>{
  const slot=plan.slots.find(s=>s.id===id);if(!slot||own(existing,id)||!Number.isInteger(i)||i<0||i>=plan.files.length)throw Error('Сопоставление изменилось. Соберите его заново.');
  const file=plan.files[i];validateAttachment(file,slot.spec,true,total);total+=file.size;if(total>MAX_BYTES)throw Error('Все выбранные файлы вместе должны занимать до 100 МБ.');return {id,file,spec:slot.spec,questionNumber:plan.slots.indexOf(slot)+1};});
 return items;
}
/** An invalid/cancelled batch returns no partial result; existing attachments never mutated. */
export async function inspectBulk(plan:BulkPlan,existing:Attachments,authorized:boolean,signal:AbortSignal,onProgress:(done:number,total:number)=>void):Promise<Attachments>{
 const items=validateBulk(plan,existing,authorized),staged:Record<string,SessionAttachment>=Object.create(null);let bytes=bulkBytes(existing);onProgress(0,items.length);
 for(const [index,item] of items.entries()){
  if(signal.aborted)throw Error('Проверка отменена.');
  try{staged[item.id]=await inspectAttachment(item.file,item.spec,true,bytes,signal);}catch(e){if(signal.aborted)throw Error('Проверка отменена.');throw Error(`Файл для вопроса ${item.questionNumber} не прошёл проверку. ${e instanceof Error?e.message:'Выберите другой файл.'}`);}
  bytes+=item.file.size;onProgress(index+1,items.length);
 }
 if(signal.aborted)throw Error('Проверка отменена.');return {...existing,...staged};
}
