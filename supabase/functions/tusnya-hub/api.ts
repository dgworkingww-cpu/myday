import {svoyakView,advanceSvoyak} from "./svoyak-adapter.ts";
import {advanceLieHub,projectLie,advancePhoneHub,projectPhone,advanceCaptionHub,projectCaption,adapterView,gameActions,gameHostActions,implementedGameAdapters,mutateAdapter} from "./adapter.ts";
import {createHub,generateCode,hostActions,hostActor,hubView,member,mutateHub,readCreate,validCode,captionVisualReady,captionRevision5Ready,captionRevision6Ready,svoyakCatalog42Ready,svoyakCatalog43Ready,svoyakCatalog44Ready,svoyakCatalog45Ready,svoyakCatalog46Ready,svoyakCatalog47Ready,svoyakCatalog48Ready,svoyakCatalog49Ready,activeAdult,canReadAdult,HubError,type HubMutation,type HubRoom} from "./engine.ts";
export type Row={state:HubRoom;rev:number;expires_at:string};
type Limit="create"|"join"|"state"|"mutation";
export type HubStore={health():Promise<boolean>;admit(actor:string,action:Limit):Promise<boolean>;create(code:string,state:HubRoom):Promise<Row|null>;read(code:string):Promise<Row|null>;cas(code:string,rev:number,state:HubRoom,now:number):Promise<Row|null>};
export type HubDeps={store:HubStore;authenticate(raw:string):Promise<string>;now?:()=>number;code?:()=>string};
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS, GET","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"};
const json=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{...cors,"Content-Type":"application/json"}});
const missing=()=>json({error:"Комната не найдена или недоступна.",code:"NOT_FOUND"},404);
const limited=()=>json({error:"Слишком много попыток. Попробуй через минуту.",code:"RATE_LIMIT"},429);
const actions=new Set([...gameActions,"create","join","state","ready","rename","transfer","kick","leave","poll","vote","resolve","reset","close","tvPair","tvRevoke","tvState","adultConsent","adultClear"]);
async function body(req:Request){const limit=16000;if(Number(req.headers.get("content-length"))>limit||!req.body)throw Error("body");const reader=req.body.getReader(),decoder=new TextDecoder();let size=0,text="";while(true){const x=await reader.read();if(x.done)break;if((size+=x.value.length)>limit){await reader.cancel();throw Error("body");}text+=decoder.decode(x.value,{stream:true});}const d=JSON.parse(text+decoder.decode());if(!d||typeof d!=="object"||Array.isArray(d))throw Error("body");return d as Record<string,unknown>;}
const captionFlow=(r:HubRoom)=>r.active?.game==="caption"||r.selected?.game==="caption"||r.poll?.options.includes("caption");
const phoneFlow=(r:HubRoom)=>r.active?.game==="phone"||r.selected?.game==="phone"||r.poll?.options.includes("phone");
const lieFlow=(r:HubRoom)=>r.active?.game==="lie"||r.selected?.game==="lie"||r.poll?.options.includes("lie");
export const project=(r:Row,actor:string,code:string,now:number,adultProtocol=false,captionProtocol=false,phoneProtocol=false,lieProtocol=false,captionVisualProtocol=false,svoyak42=false,caption5=false,svoyak43=false,svoyak44=false,svoyak45=false,svoyak46=false,svoyak47=false,svoyak48=false,caption6=false,svoyak49=false)=>{
 const hidden=!!activeAdult(r.state)&&(!adultProtocol||!canReadAdult(r.state,actor));
 const view=hubView(r.state,actor,code,r.rev,now),captionHidden=(!captionProtocol&&captionFlow(r.state))||!!r.state.active?.caption?.visual&&(!captionVisualProtocol||r.state.active.caption.visual.revision===5&&!caption5||r.state.active.caption.visual.revision===6&&!caption6),phoneHidden=!phoneProtocol&&phoneFlow(r.state),lieHidden=!lieProtocol&&lieFlow(r.state),svoyakHidden=(r.state.active?.svoyak?.rules?.catalog===42&&!svoyak42&&!svoyak43&&!svoyak44&&!svoyak45&&!svoyak46&&!svoyak47&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===43&&!svoyak43&&!svoyak44&&!svoyak45&&!svoyak46&&!svoyak47&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===44&&!svoyak44&&!svoyak45&&!svoyak46&&!svoyak47&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===45&&!svoyak45&&!svoyak46&&!svoyak47&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===46&&!svoyak46&&!svoyak47&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===47&&!svoyak47&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===48&&!svoyak48&&!svoyak49||r.state.active?.svoyak?.rules?.catalog===49&&!svoyak49),hiddenFlow=captionHidden||phoneHidden||lieHidden||svoyakHidden;
 const supported=(g:string)=>(captionProtocol||g!=="caption")&&(phoneProtocol||g!=="phone")&&(lieProtocol||g!=="lie");
 return {...view,implemented:implementedGameAdapters.filter(supported),available:view.available.filter(supported),history:view.history.filter(g=>supported(g.game)),poll:hiddenFlow?undefined:view.poll,selected:hiddenFlow?undefined:view.selected,active:hiddenFlow?undefined:view.active,adultHidden:hidden||undefined,captionHidden:captionHidden||undefined,phoneHidden:phoneHidden||undefined,lieHidden:lieHidden||undefined,lie:lieProtocol?projectLie(r.state,actor):undefined,phone:phoneProtocol?projectPhone(r.state,actor):undefined,match:hidden?undefined:adapterView(r.state,actor),svoyakHidden:svoyakHidden||undefined,svoyakCatalog42Ready:svoyak42||svoyak43||svoyak44||svoyak45||svoyak46||svoyak47||svoyak48||svoyak49?svoyakCatalog42Ready(r.state):undefined,svoyakCatalog43Ready:svoyak43||svoyak44||svoyak45||svoyak46||svoyak47||svoyak48||svoyak49?svoyakCatalog43Ready(r.state):undefined,svoyakCatalog44Ready:svoyak44||svoyak45||svoyak46||svoyak47||svoyak48||svoyak49?svoyakCatalog44Ready(r.state):undefined,svoyakCatalog45Ready:svoyak45||svoyak46||svoyak47||svoyak48||svoyak49?svoyakCatalog45Ready(r.state):undefined,svoyakCatalog46Ready:svoyak46||svoyak47||svoyak48||svoyak49?svoyakCatalog46Ready(r.state):undefined,svoyakCatalog47Ready:svoyak47||svoyak48||svoyak49?svoyakCatalog47Ready(r.state):undefined,svoyakCatalog48Ready:svoyak48||svoyak49?svoyakCatalog48Ready(r.state):undefined,svoyakCatalog49Ready:svoyak49?svoyakCatalog49Ready(r.state):undefined,svoyak:hidden||svoyakHidden?undefined:svoyakView(r.state,actor,code,r.rev,now),captionVisualAvailable:captionVisualProtocol?captionVisualReady(r.state):undefined,captionBankRevision:captionVisualProtocol?(caption6?6:caption5?5:4):undefined,captionRevision5Ready:captionVisualProtocol&&caption5?captionRevision5Ready(r.state):undefined,captionRevision6Ready:captionVisualProtocol&&caption6?captionRevision6Ready(r.state):undefined,caption:hidden||captionHidden||!captionProtocol?undefined:projectCaption(r.state,actor)};
};
// Older player client receives an explicit refresh message and safe projection
// instead of viewing adult content without the revocation UI.
const stateReply=(r:Row,actor:string,code:string,now:number,adultProtocol:boolean,captionProtocol:boolean,phoneProtocol:boolean,lieProtocol:boolean,captionVisualProtocol=false,svoyak42=false,caption5=false,svoyak43=false,svoyak44=false,svoyak45=false,svoyak46=false,svoyak47=false,svoyak48=false,caption6=false,svoyak49=false)=>{
 const room=project(r,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);
 if(room.svoyakHidden&&room.role==="player")return json({room,error:"Обнови ТУСНЮ для текущего Свояка.",code:"UPDATE_REQUIRED"},409);
 if(room.lieHidden&&room.role==="player")return json({room,error:"Обнови ТУСНЮ для Две правды, одна ложь.",code:"UPDATE_REQUIRED"},409);
 if(room.phoneHidden&&room.role==="player")return json({room,error:"Обнови ТУСНЮ для Испорченного телефона.",code:"UPDATE_REQUIRED"},409);
 if(room.captionHidden&&room.role==="player")return json({room,error:"Обнови ТУСНЮ для Мем-баттла.",code:"UPDATE_REQUIRED"},409);
 return room.adultHidden&&room.role==="player"?json({room,error:"Обнови ТУСНЮ для режима 18+ или отзови согласие.",code:"UPDATE_REQUIRED"},409):json({room});
};
const hex=(bytes:Uint8Array)=>Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
const sha=async(s:string)=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s))));
const tvToken=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const tvHash=(code:string,token:string)=>sha("tusnya:tv:"+code+":"+token);
const equalHash=(a:string,b:string)=>{if(a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;};
// Synthetic principal is only added to the temporary copy, never persisted.
const projectTv=(r:Row,code:string,now:number,captionProtocol:boolean,phoneProtocol:boolean,lieProtocol:boolean,captionVisualProtocol=false,svoyak42=false,caption5=false,svoyak43=false,svoyak44=false,svoyak45=false,svoyak46=false,svoyak47=false,svoyak48=false,caption6=false,svoyak49=false)=>{const actor="tv-public-observer",safe={...r.state,observers:[...r.state.observers,{actor}]};const result=project({...r,state:safe},actor,code,now,false,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);return {...result,observerCount:r.state.observers.length};};
const stale=(r:Row,actor:string,code:string,now:number,adultProtocol=false,captionProtocol=false,phoneProtocol=false,lieProtocol=false,captionVisualProtocol=false,svoyak42=false,caption5=false,svoyak43=false,svoyak44=false,svoyak45=false,svoyak46=false,svoyak47=false,svoyak48=false,caption6=false,svoyak49=false)=>json({error:"Комната уже обновилась. Повтори действие.",code:"STALE",room:project(r,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49)},409);
export function createHubHandler(deps:HubDeps){const {store,authenticate}=deps,clock=deps.now??Date.now;
 return async(req:Request)=>{
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
  if(req.method==="GET"){try{const ok=await store.health();return json({ok,hubVersion:1,gameAdapters:[...implementedGameAdapters]},ok?200:503);}catch{return json({ok:false},503);}}
  if(req.method!=="POST")return json({error:"Доступен только POST."},405);
  let d:Record<string,unknown>;
  try{d=await body(req);}catch{return json({error:"Некорректный запрос.",code:"BAD_INPUT"},400);}
  if(typeof d.action!=="string"||!actions.has(d.action))return json({error:"Некорректное действие.",code:"BAD_INPUT"},400);
  const action=d.action,adultProtocol=d.adultProtocol===1,captionProtocol=d.captionProtocol===1,phoneProtocol=d.phoneProtocol===1,lieProtocol=d.lieProtocol===1,captionVisualProtocol=d.captionVisualProtocol===1,svoyak42=d.svoyakCatalog===42||d.svoyakCatalog===43||d.svoyakCatalog===44||d.svoyakCatalog===45||d.svoyakCatalog===46||d.svoyakCatalog===47||d.svoyakCatalog===48||d.svoyakCatalog===49,caption5=d.captionRevision===5||d.captionRevision===6,caption6=d.captionRevision===6,svoyak43=d.svoyakCatalog===43||d.svoyakCatalog===44||d.svoyakCatalog===45||d.svoyakCatalog===46||d.svoyakCatalog===47||d.svoyakCatalog===48||d.svoyakCatalog===49,svoyak44=d.svoyakCatalog===44||d.svoyakCatalog===45||d.svoyakCatalog===46||d.svoyakCatalog===47||d.svoyakCatalog===48||d.svoyakCatalog===49,svoyak45=d.svoyakCatalog===45||d.svoyakCatalog===46||d.svoyakCatalog===47||d.svoyakCatalog===48||d.svoyakCatalog===49,svoyak46=d.svoyakCatalog===46||d.svoyakCatalog===47||d.svoyakCatalog===48||d.svoyakCatalog===49,svoyak47=d.svoyakCatalog===47||d.svoyakCatalog===48||d.svoyakCatalog===49,svoyak48=d.svoyakCatalog===48||d.svoyakCatalog===49,svoyak49=d.svoyakCatalog===49;
  const random=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
  if(action==="tvState"){
   const code=typeof d.code==="string"?d.code.trim().toUpperCase():"",token=typeof d.token==="string"?d.token:"";
   if(!validCode.test(code)||!(/^[0-9a-f]{64}$/).test(token))return missing();
   try{
    // Rate limit per room, not attacker-controlled token; 100 reads/minute.
    if(!await store.admit(await sha("tusnya:tv-rate:"+code),"state"))return limited();
    const digest=await tvHash(code,token),now=clock(),row=await store.read(code);
    if(!row||row.state.phase==="closed"||Date.parse(row.expires_at)<=now||!row.state.tv||row.state.tv.expires<=now||!equalHash(row.state.tv.hash,digest))return missing();
    // Anonymous projector can't mutate even an expired timer; player state poll owns advancement.
    return json({room:projectTv(row,code,now,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49)});
   }catch{return json({error:"ТВ временно недоступно.",code:"UNAVAILABLE"},503);}
  }
  let actor:string;try{if(typeof d.initData!=="string"||!d.initData)throw Error("auth");actor=await authenticate(d.initData);if(!actor)throw Error("auth");}catch{return json({error:"Открой ТУСНЮ через Telegram.",code:"AUTH_REQUIRED"},401);}
  try{
   if(!await store.admit(actor,action==="create"?"create":action==="join"?"join":action==="state"?"state":"mutation"))return limited();
   if(action==="create"){const options=readCreate(d);for(let i=0;i<6;i++){const code=(deps.code??generateCode)(),row=await store.create(code,createHub(actor,options));if(row)return json({room:project(row,actor,code,clock(),adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49)});}return json({error:"Не получилось создать комнату.",code:"CODE_EXHAUSTED"},503);}
   const code=typeof d.code==="string"?d.code.trim().toUpperCase():"";
   if(!validCode.test(code))return missing();
   for(let i=0;i<6;i++){
    const now=clock(),row=await store.read(code);
    if(!row||Date.parse(row.expires_at)<=now||action!=="join"&&!member(row.state,actor)){if(action!=="join"&&!await store.admit(actor,"join"))return limited();return missing();}
    if(action==="state"||action==="join"&&member(row.state,actor)){const advanced=advanceLieHub(advancePhoneHub(advanceCaptionHub(advanceSvoyak(row.state,now),now,random),now),now);if(advanced!==row.state){const saved=await store.cas(code,row.rev,advanced,now);if(!saved)continue;return stateReply(saved,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);}return stateReply(row,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);}
    if(lieFlow(row.state)&&!lieProtocol&&["vote","resolve","launch","lieSubmit","lieVote","lieNext","lieFinish","lieAbort"].includes(action))return stateReply(row,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);
    if(phoneFlow(row.state)&&!phoneProtocol&&["vote","resolve","launch","phoneSubmit","phoneFinish","phoneAbort"].includes(action))return stateReply(row,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);
    if(captionFlow(row.state)&&(!captionProtocol||!!row.state.active?.caption?.visual&&(!captionVisualProtocol||row.state.active.caption.visual.revision===5&&!caption5||row.state.active.caption.visual.revision===6&&!caption6))&&["vote","resolve","launch","captionSubmit","captionVote","captionMediaReady","captionMediaSkip","captionNext","captionFinish","captionAbort"].includes(action))return stateReply(row,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);
    if(hostActions.has(action)||gameHostActions.has(action)||action==="tvPair"||action==="tvRevoke"){if(!hostActor(row.state,actor))return json({error:"Это может сделать только ведущий.",code:"HOST_ONLY"},403);if(d.rev!==row.rev)return stale(row,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);}
    if(action==="tvPair"||action==="tvRevoke"){
     if(row.state.phase==="closed")return missing();
     const next=structuredClone(row.state),token=action==="tvPair"?tvToken():undefined,expires=Math.min(now+3*60*60*1000,Date.parse(row.expires_at));
     if(token)next.tv={hash:await tvHash(code,token),expires};else delete next.tv;
     const saved=await store.cas(code,row.rev,next,now);if(!saved)continue;
     // Capability is delivered once, only in current authenticated host's reply.
     return json({room:project(saved,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49),...(token?{tvPair:{code,token,expires}}:{})});
    }
    // No trusted child match operations or score input in the public API.
    if(action==="poll"&&(!Array.isArray(d.games)||d.games.some(g=>!implementedGameAdapters.includes(g as typeof implementedGameAdapters[number])||g==="caption"&&!captionProtocol||g==="phone"&&!phoneProtocol||g==="lie"&&!lieProtocol)))throw new HubError("ADAPTER_PENDING","В общем лобби доступны только подключённые игры.",422);
    const next=gameActions.has(action)?mutateAdapter(row.state,actor,action,d,now,random):mutateHub(row.state,actor,{action,name:d.name,role:d.role,target:d.target,ready:d.ready,games:d.games,poll:d.poll,vote:d.vote,accepted:d.accepted,ageConfirmed:d.ageConfirmed,adultProtocol:d.adultProtocol,captionProtocol:d.captionProtocol,captionVisualProtocol:d.captionVisualProtocol,captionRevision:d.captionRevision,phoneProtocol:d.phoneProtocol,lieProtocol:d.lieProtocol,svoyakCatalog:d.svoyakCatalog} as HubMutation,now);
    if(next!==row.state&&(next.host!==row.state.host||next.players.length<row.state.players.length||next.phase==="closed"))delete next.tv;
    if(next===row.state)return json({room:project(row,actor,code,now,adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49)});
    const saved=await store.cas(code,row.rev,next,now);
    if(saved)return action==="leave"?json({left:true}):json({room:project(saved,actor,code,clock(),adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49)});
   }
   const latest=await store.read(code);
   if(latest&&Date.parse(latest.expires_at)>clock()&&member(latest.state,actor))return stale(latest,actor,code,clock(),adultProtocol,captionProtocol,phoneProtocol,lieProtocol,captionVisualProtocol,svoyak42,caption5,svoyak43,svoyak44,svoyak45,svoyak46,svoyak47,svoyak48,caption6,svoyak49);
   return json({error:"Комната обновляется. Повтори попытку.",code:"STALE"},409);
  }catch(e){if(e instanceof HubError)return json({error:e.message,code:e.code},e.status);return json({error:"Онлайн временно недоступен.",code:"UNAVAILABLE"},503);}
 };
}
