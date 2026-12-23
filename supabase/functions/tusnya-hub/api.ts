import {adapterView,gameActions,gameHostActions,implementedGameAdapters,mutateAdapter} from "./adapter.ts";
import {createHub,generateCode,hostActions,hostActor,hubView,member,mutateHub,readCreate,validCode,HubError,type HubMutation,type HubRoom} from "./engine.ts";
export type Row={state:HubRoom;rev:number;expires_at:string};
type Limit="create"|"join"|"state"|"mutation";
export type HubStore={health():Promise<boolean>;admit(actor:string,action:Limit):Promise<boolean>;create(code:string,state:HubRoom):Promise<Row|null>;read(code:string):Promise<Row|null>;cas(code:string,rev:number,state:HubRoom,now:number):Promise<Row|null>};
export type HubDeps={store:HubStore;authenticate(raw:string):Promise<string>;now?:()=>number;code?:()=>string};
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS, GET","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{...cors,"Content-Type":"application/json"}});
const missing=()=>json({error:"Комната не найдена или недоступна.",code:"NOT_FOUND"},404);
const limited=()=>json({error:"Слишком много попыток. Попробуй через минуту.",code:"RATE_LIMIT"},429);
const actions=new Set([...gameActions,"create","join","state","ready","rename","transfer","kick","leave","poll","vote","resolve","reset","close"]);
async function body(req:Request){const limit=16000;if(Number(req.headers.get("content-length"))>limit||!req.body)throw Error("body");const reader=req.body.getReader(),decoder=new TextDecoder();let size=0,text="";while(true){const x=await reader.read();if(x.done)break;if((size+=x.value.length)>limit){await reader.cancel();throw Error("body");}text+=decoder.decode(x.value,{stream:true});}const d=JSON.parse(text+decoder.decode());if(!d||typeof d!=="object"||Array.isArray(d))throw Error("body");return d as Record<string,unknown>;}
export const project=(r:Row,actor:string,code:string,now:number)=>({...hubView(r.state,actor,code,r.rev,now),implemented:[...implementedGameAdapters],match:adapterView(r.state,actor)});
const stale=(r:Row,actor:string,code:string,now:number)=>json({error:"Комната уже обновилась. Повтори действие.",code:"STALE",room:project(r,actor,code,now)},409);
export function createHubHandler(deps:HubDeps){const {store,authenticate}=deps,clock=deps.now??Date.now;
 return async(req:Request)=>{
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
  if(req.method==="GET"){try{const ok=await store.health();return json({ok,hubVersion:1,gameAdapters:[...implementedGameAdapters]},ok?200:503);}catch{return json({ok:false},503);}}
  if(req.method!=="POST")return json({error:"Доступен только POST."},405);
  let d:Record<string,unknown>;
  try{d=await body(req);}catch{return json({error:"Некорректный запрос.",code:"BAD_INPUT"},400);}
  if(typeof d.action!=="string"||!actions.has(d.action))return json({error:"Некорректное действие.",code:"BAD_INPUT"},400);
  const action=d.action;
  let actor:string;try{if(typeof d.initData!=="string"||!d.initData)throw Error("auth");actor=await authenticate(d.initData);if(!actor)throw Error("auth");}catch{return json({error:"Открой ТУСНЮ через Telegram.",code:"AUTH_REQUIRED"},401);}
  try{
   if(!await store.admit(actor,action==="create"?"create":action==="join"?"join":action==="state"?"state":"mutation"))return limited();
   if(action==="create"){const options=readCreate(d);for(let i=0;i<6;i++){const code=(deps.code??generateCode)(),row=await store.create(code,createHub(actor,options));if(row)return json({room:project(row,actor,code,clock())});}return json({error:"Не получилось создать комнату.",code:"CODE_EXHAUSTED"},503);}
   const code=typeof d.code==="string"?d.code.trim().toUpperCase():"";
   if(!validCode.test(code))return missing();
   for(let i=0;i<6;i++){
    const now=clock(),row=await store.read(code);
    if(!row||Date.parse(row.expires_at)<=now||action!=="join"&&!member(row.state,actor)){if(action!=="join"&&!await store.admit(actor,"join"))return limited();return missing();}
    if(action==="state"||action==="join"&&member(row.state,actor))return json({room:project(row,actor,code,now)});
    if(hostActions.has(action)||gameHostActions.has(action)){if(!hostActor(row.state,actor))return json({error:"Это может сделать только ведущий.",code:"HOST_ONLY"},403);if(d.rev!==row.rev)return stale(row,actor,code,now);}
    // No trusted child match operations or score input in the public API.
    if(action==="poll"&&(!Array.isArray(d.games)||d.games.some(g=>!implementedGameAdapters.includes(g as typeof implementedGameAdapters[number]))))throw new HubError("ADAPTER_PENDING","В общем лобби доступны только подключённые игры.",422);
    const next=gameActions.has(action)?mutateAdapter(row.state,actor,action,d,now,()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296):mutateHub(row.state,actor,{action,name:d.name,role:d.role,target:d.target,ready:d.ready,games:d.games,poll:d.poll,vote:d.vote} as HubMutation,now);
    if(next===row.state)return json({room:project(row,actor,code,now)});
    const saved=await store.cas(code,row.rev,next,now);
    if(saved)return action==="leave"?json({left:true}):json({room:project(saved,actor,code,clock())});
   }
   const latest=await store.read(code);
   if(latest&&Date.parse(latest.expires_at)>clock()&&member(latest.state,actor))return stale(latest,actor,code,clock());
   return json({error:"Комната обновляется. Повтори попытку.",code:"STALE"},409);
  }catch(e){if(e instanceof HubError)return json({error:e.message,code:e.code},e.status);return json({error:"Онлайн временно недоступен.",code:"UNAVAILABLE"},503);}
 };
}
