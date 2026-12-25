import {validateCatalog,type TopicCard,type TopicGame} from "./topics-v15/party-topic-engine.ts";
/** Load editorial modules only when someone explicitly opens the constructor.
 * Successes are reused on this page even if the connection drops. Failures are
 * not retained in the app cache and must never silently select the stock deck. */
export function createTopicCatalogLoader(loaders:{local:()=>Promise<readonly TopicCard[]>;never:()=>Promise<readonly TopicCard[]>}){
 const views=new Map<TopicGame,readonly TopicCard[]>();
 const loaded=new Map<keyof typeof loaders,readonly TopicCard[]>(), pending=new Map<keyof typeof loaders,Promise<readonly TopicCard[]>>();
 function source(game:TopicGame){return game==="never"?"never":"local";}
 function relevant(game:TopicGame,catalog:readonly TopicCard[]){
  // Other games cannot qualify in eligibleCards. Keep their stable game-specific
  // arrays to avoid scanning two thousand entries for every visible topic.
  const cached=views.get(game);if(cached!==undefined)return cached;
  const cards=catalog.filter(c=>c.game===game&&(game!=="imposter"||!!c.pair)&&(game!=="wrong"||!!c.answer));views.set(game,cards);return cards;
 }
 function peek(game:TopicGame){const data=loaded.get(source(game));return data===undefined?undefined:relevant(game,data);}
 async function load(game:TopicGame){
  const kind=source(game),data=loaded.get(kind);if(data!==undefined)return relevant(game,data);
  let promise=pending.get(kind);
  if(!promise){promise=Promise.resolve().then(loaders[kind]).then(cards=>{if(!Array.isArray(cards)||cards.length===0)throw new Error("Empty editor catalog");validateCatalog(cards);loaded.set(kind,cards);return cards;}).finally(()=>pending.delete(kind));pending.set(kind,promise);}
  return relevant(game,await promise);
 }
 return {peek,load};
}
export const topicCatalog=createTopicCatalogLoader({local:()=>Promise.all([import("./local-topic-v21.ts"),import("./editorial-constructor-v25.ts"),import("./editorial-local-remaining-topics-v25.ts"),import("./editorial-topics-v26.ts"),import("./editorial-topics-v28.ts"),import("./editorial-topics-v29.ts"),import("./editorial-topics-v30.ts"),import("./editorial-topics-v31.ts"),import("./editorial-topics-v32.ts"),import("./editorial-topics-v33.ts"),import("./editorial-topics-v34.ts"),import("./editorial-topics-v35.ts"),import("./editorial-topics-v35b.ts"),import("./editorial-topics-v36.ts"),import("./editorial-topics-v37.ts"),import("./editorial-topics-v37b.ts"),import("./editorial-topics-v36b.ts"),import("./editorial-topics-v38.ts"),import("./editorial-topics-v39.ts"),import("./editorial-topics-v40.ts"),import("./editorial-topics-v41.ts"),import("./editorial-topics-v42.ts"),import("./editorial-topics-v43.ts"),import("./editorial-topics-v44.ts"),import("./editorial-topics-v45.ts"),import("./editorial-topics-v46.ts"),import("./editorial-topics-v49.ts"),import("./editorial-topics-v50.ts"),import("./editorial-topics-v53.ts"),import("./editorial-topics-v54-v55.ts"),import("./editorial-topics-v56.ts"),import("./editorial-topics-v37-social.ts")]).then(([m,e,r,n,q,z,y,j,k,l,v34,v35,b,v36,v37,v37b,v36b,v38,v39,v40,v41,v42,v43,v44,v45,v46,v49,v50,v53,v54v55,v56,v37social])=>v37social.reviewV37SocialTopics(v56.reviewV56Topics(v54v55.reviewV54V55Topics(v53.reviewV53Topics(v50.reviewV50Topics(v49.reviewV49Topics(v46.reviewV46Topics(v45.reviewV45Topics(v44.reviewV44Topics(v43.reviewV43Topics(v42.reviewV42Topics(v41.reviewV41Topics(v40.reviewV40Topics(v39.reviewV39Topics(v38.reviewV38Topics(v36b.reviewV36bTopics(v37b.reviewV37bTopics(v37.reviewV37Topics(v36.reviewV36Topics(b.reviewV35bTopics(v35.reviewV35Topics(v34.reviewV34Topics(l.reviewV33Topics(k.reviewV32Topics(j.reviewV31Topics(y.reviewV30Topics(z.reviewV29Topics(q.reviewV28Topics(n.reviewV26Topics(r.reviewRemainingTopics(e.refineConstructorV25(m.LOCAL_TOPIC_V21)))))))))))))))))))))))))))))))),never:()=>Promise.all([import("./never-topic-v21.ts"),import("./editorial-constructor-v25.ts"),import("./editorial-topics-v26.ts"),import("./editorial-topics-v28.ts"),import("./editorial-topics-v29.ts"),import("./editorial-topics-v30.ts"),import("./editorial-topics-v31.ts"),import("./editorial-topics-v32.ts"),import("./editorial-topics-v33.ts"),import("./editorial-topics-v35.ts"),import("./editorial-topics-v37.ts"),import("./editorial-topics-v41.ts"),import("./editorial-topics-v53.ts"),import("./editorial-topics-v54-v55.ts"),import("./editorial-topics-v56.ts"),import("./editorial-topics-v37-social.ts")]).then(([m,e,n,q,z,y,j,k,l,v35,v37,v41,v53,v54v55,v56,v37social])=>v37social.reviewV37SocialTopics(v56.reviewV56Topics(v54v55.reviewV54V55Topics(v53.reviewV53Topics(v41.reviewV41Topics(v37.reviewV37Topics(v35.reviewV35Topics(l.reviewV33Topics(k.reviewV32Topics(j.reviewV31Topics(y.reviewV30Topics(z.reviewV29Topics(q.reviewV28Topics(n.reviewV26Topics(e.refineConstructorV25(m.NEVER_TOPIC_V21))))))))))))))))});

// Current local constructor overlay; legacy topicCatalog stays pinned for
// historical exact selector/overlap audits. Only active UI and inventory use this.
export const activeTopicCatalogV37=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([topicCatalog.load(game),import("./editorial-v37-refill-catalog.ts")]).then(([cards,m])=>{const next=m.reviewV37RefillCatalog(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V38 exact successor; do not mutate the V37 constructor view.
export const activeTopicCatalogV38=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV37.load(game),import("./editorial-v38-constructor16.ts")]).then(([cards,m])=>{const next=m.reviewV38Constructor16(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V38 strict shortage repair successor; original V37 and V38 exact views stay frozen.
export const activeTopicCatalogV38Repair=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV38.load(game),import("./editorial-v38-strict-repair6.ts")]).then(([cards,m])=>{const next=m.reviewV38StrictRepair6(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V40 sparse selected-topic additions; pinned V38 repair view remains frozen.
export const activeTopicCatalogV39=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV38Repair.load(game),import("./editorial-v40-sparse-social19.ts")]).then(([cards,m])=>{const next=m.addV40SparseSocial19(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V40 exact audit-C successor. Historical V39 sparse selector remains frozen.
export const activeTopicCatalogV40AuditC=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV39.load(game),import("./editorial-v40-audit-c.ts")]).then(([cards,m])=>{const next=m.reviewV40AuditC(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V40 strict-pool repair: independently accepted exact local replacements.
export const activeTopicCatalogV40Repair=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV40AuditC.load(game),import("./editorial-v40-audit-c-repair4.ts")]).then(([cards,m])=>{const next=m.reviewV40AuditCRepair4(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V41 exact audit-D successor. Historical repaired V40 selector stays frozen.
export const activeTopicCatalogV41AuditD=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV40Repair.load(game),import("./editorial-v41-audit-d.ts")]).then(([cards,m])=>{const next=m.reviewV41AuditD(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V41 strict-topic repair. Exact independently accepted new payloads only.
export const activeTopicCatalogV40Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV41AuditD.load(game),import("./editorial-v41-audit-d-repair2.ts")]).then(([cards,m])=>{const next=m.reviewV41AuditDRepair2(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V41 exact audit-E successor. Historical V40 final repaired selector stays frozen.
export const activeTopicCatalogV41Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV40Final.load(game),import("./editorial-v41-audit-e.ts")]).then(([cards,m])=>{const next=m.reviewV41AuditE(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V42 independently approved new strict single-topic cards. Historical V41 fixed.
export const activeTopicCatalogV42Sparse=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV41Final.load(game),import("./editorial-v42-sparse-social.ts")]).then(([cards,m])=>{const next=m.addV42SparseSocial(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V42 audit-F exact local replacements; historical sparse selector stays fixed.
export const activeTopicCatalogV42Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV42Sparse.load(game),import("./editorial-v42-audit-f.ts")]).then(([cards,m])=>{const next=m.reviewV42AuditF(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V43 exact independently approved new strict categories. Historical V42 final fixed.
export const activeTopicCatalogV43Sparse=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV42Final.load(game),import("./editorial-v43-sparse-social.ts")]).then(([cards,m])=>{const next=m.addV43SparseSocial(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V43 audit-G exact local replacements; historical V43 sparse selector stays fixed.
export const activeTopicCatalogV43G=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV43Sparse.load(game),import("./editorial-v43-audit-g.ts")]).then(([cards,m])=>{const next=m.reviewV43AuditG(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V44 exact independently approved new strict categories. Historical V43 G23 fixed.
export const activeTopicCatalogV44Sparse=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV43G.load(game),import("./editorial-v44-sparse-social.ts")]).then(([cards,m])=>{const next=m.addV44SparseSocial(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V44 audit-H exact local replacements; historical V44 sparse selector stays fixed.
export const activeTopicCatalogV44Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV44Sparse.load(game),import("./editorial-v44-audit-h.ts")]).then(([cards,m])=>{const next=m.reviewV44AuditH(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V45 audit-I exact local replacements; historical V44 final selector stays fixed.
export const activeTopicCatalogV46Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV44Final.load(game),import("./editorial-v45-audit-i.ts")]).then(([cards,m])=>{const next=m.reviewV45AuditI(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V47 audit-K exact local replacements; V46 final selector stays fixed. Held J omitted.
export const activeTopicCatalogV47Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV46Final.load(game),import("./editorial-v47-audit-k.ts")]).then(([cards,m])=>{const next=m.reviewV47AuditK(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V48 independent exact new category additions, V47 final pinned.
export const activeTopicCatalogV48Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV47Final.load(game),import("./editorial-v48-original-growth.ts")]).then(([cards,m])=>{const next=m.addV48Growth(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V49 accepted repairs only. Held J/L audit quarantine decisions do not enter runtime.
export const activeTopicCatalogV50Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV48Final.load(game),import("./editorial-v49-jl-accepted-only.ts")]).then(([cards,m])=>{const next=m.reviewV49JLAccepted(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V51 independent approved original growth A only; V50 final remains pinned.
export const activeTopicCatalogV51GrowthA=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV50Final.load(game),import("./editorial-v51-original-growth-a.ts")]).then(([cards,m])=>{const next=m.addV51Growth(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V51 independent approved original growth B only; Growth A remains pinned.
export const activeTopicCatalogV51GrowthB=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV51GrowthA.load(game),import("./editorial-v51-original-growth-b.ts")]).then(([cards,m])=>{const next=m.addV51GrowthB(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V51 M exact accepted repairs only. Unresolved audit not weighted.
export const activeTopicCatalogV51MOnly=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV51GrowthA.load(game),import("./editorial-v51-m-accepted-only.ts")]).then(([cards,m])=>{const next=m.reviewV51MAccepted(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V52: combine the independently accepted original growth and M corrections. Historical component snapshots remain pinned.
export const activeTopicCatalogV52Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV51GrowthB.load(game),import("./editorial-v51-m-accepted-only.ts")]).then(([cards,m])=>{const next=m.reviewV51MAccepted(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V53 independent approved original growth C only; V52 final remains pinned.
export const activeTopicCatalogV53COnly=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV52Final.load(game),import("./editorial-v53-original-growth-c.ts")]).then(([cards,m])=>{const next=m.addV53GrowthC(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V53 N exact accepted repairs only. Unresolved audit not weighted.
export const activeTopicCatalogV53NOnly=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV52Final.load(game),import("./editorial-v53-n-accepted-only.ts")]).then(([cards,m])=>{const next=m.reviewV53NAccepted(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V54 content union: independent N repairs, then independent C additions.
export const activeTopicCatalogV54Final=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV53NOnly.load(game),import("./editorial-v53-original-growth-c.ts")]).then(([cards,m])=>{const next=m.addV53GrowthC(game,cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V55 O exact accepted local repairs; V54 remains pinned.
export const activeTopicCatalogV55OOnly=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV54Final.load(game),import("./editorial-v53-o-accepted-only.ts")]).then(([cards,m])=>{const next=m.reviewV53OAccepted(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V55 exact local P repairs only; historical V54 remains pinned.
export const activeTopicCatalogV55POnly=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV54Final.load(game),import("./editorial-v55-p-local.ts")]).then(([cards,m])=>{const next=m.reviewV55PLocal(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();

// V55 independent O + P exact local union.
export const activeTopicCatalog=(()=>{
 const cache=new Map<TopicGame,readonly TopicCard[]>(),pending=new Map<TopicGame,Promise<readonly TopicCard[]>>();
 function peek(game:TopicGame){return cache.get(game);}
 async function load(game:TopicGame){
  const found=cache.get(game);if(found)return found;
  let task=pending.get(game);
  if(!task){task=Promise.all([activeTopicCatalogV55OOnly.load(game),import("./editorial-v55-p-local.ts")]).then(([cards,m])=>{const next=m.reviewV55PLocal(cards);validateCatalog(next);cache.set(game,next);return next;}).finally(()=>pending.delete(game));pending.set(game,task);}
  return task;
 }
 return {peek,load};
})();
