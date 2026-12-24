import {applyParty,createParty,currentPartyBankRevision,strictPartyRevision,generateCode,games,PartyError,partyView,readCreate,seatOf,validCode,type Mutation,type PartyRoom} from "./engine.ts";
export type Row={state:PartyRoom;rev:number;expires_at:string};
export type PartyStore={
 admit(actor:string,action:"create"|"join"|"state"|"mutation"):Promise<boolean>;
 create(code:string,state:PartyRoom):Promise<Row|null>;
 read(code:string):Promise<Row|null>;
 cas(code:string,expectedRev:number,state:PartyRoom,now:number):Promise<Row|null>;
 health():Promise<boolean>;
};
export type PartyDeps={store:PartyStore;authenticate:(raw:string)=>Promise<string>;now?:()=>number;code?:()=>string;random?:()=>number};
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS, GET","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
export const json=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{...cors,"Content-Type":"application/json"}});
const actions=new Set(["create","join","state","ready","start","vote","reveal","next","close","kick","leave","adultRevoke"]);
const hostActions=new Set(["start","reveal","next","close","kick"]);
async function body(req:Request){
 const limit=16000;
 if(Number(req.headers.get("content-length"))>limit)throw Error("TOO_LARGE");
 const reader=req.body?.getReader();
 if(!reader)throw Error("BAD_INPUT");
 const decoder=new TextDecoder();let total=0,text="";
 while(true){
  const item=await reader.read();if(item.done)break;
  total+=item.value.length;
  if(total>limit){await reader.cancel();throw Error("TOO_LARGE");}
  text+=decoder.decode(item.value,{stream:true});
 }
 const data=JSON.parse(text+decoder.decode());
 if(!data||typeof data!=="object"||Array.isArray(data))throw Error("BAD_INPUT");
 return data as Record<string,unknown>;
}
const missing=()=>json({error:"Комната не найдена или недоступна.",code:"NOT_FOUND"},404);
const limited=()=>json({error:"Слишком много попыток. Попробуй через минуту.",code:"RATE_LIMIT"},429);
const stale=(row:Row,actor:string,code:string,now:number)=>json({error:"Комната уже обновилась. Повтори действие.",code:"STALE",room:partyView(row.state,actor,code,row.rev,now)},409);
export function createPartyHandler(deps:PartyDeps){
 const {store,authenticate}=deps,clock=deps.now??Date.now;
 return async(req:Request)=>{
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
  if(req.method==="GET"){try{const ok=await store.health();return json({ok,bankRevision:currentPartyBankRevision},ok?200:503);}catch{return json({ok:false},503);}}
  if(req.method!=="POST")return json({error:"Доступен только POST."},405);
  let data:Record<string,unknown>;
  try{data=await body(req);}catch{return json({error:"Некорректный запрос.",code:"BAD_INPUT"},400);}
  if(typeof data.action!=="string"||!actions.has(data.action))return json({error:"Некорректное действие.",code:"BAD_INPUT"},400);
  const action=data.action;
  let actor:string;
  try{
   if(typeof data.initData!=="string"||!data.initData)throw Error("missing");
   actor=await authenticate(data.initData);
   if(!actor)throw Error("invalid");
  }catch{return json({error:"Закрой и снова открой ТУСНЮ через @TYSNYABOT.",code:"AUTH_REQUIRED"},401);}
  try{
   const category=action==="create"?"create":action==="join"?"join":action==="state"?"state":"mutation";
   if(!await store.admit(actor,category))return limited();
   if(action==="create"){
    const options=readCreate(data);
    for(let i=0;i<6;i++){
     const code=(deps.code??generateCode)(),state=createParty(actor,options,deps.random);
     const row=await store.create(code,state);
     if(row)return json({room:partyView(row.state,actor,code,row.rev,clock())});
    }
    return json({error:"Не получилось создать комнату, попробуй снова.",code:"CODE_EXHAUSTED"},503);
   }
   if(!games.includes(data.game as typeof games[number]))return missing();
   const code=typeof data.code==="string"?data.code.trim().toUpperCase():"";
   if(!validCode.test(code))return missing();
   // State and mutations require membership; even a guessed real room is
   // indistinguishable from a missing one until an explicit admitted join.
   for(let attempt=0;attempt<6;attempt++){
    const now=clock(),row=await store.read(code);
    if(!row||Date.parse(row.expires_at)<=now||row.state.game!==data.game){
     if(action!=="join"&&!await store.admit(actor,"join"))return limited();
     return missing();
    }
    const seat=seatOf(row.state,actor);
    if(action!=="join"&&seat<0){
     if(!await store.admit(actor,"join"))return limited();
     return missing();
    }
    if(strictPartyRevision(row.state.bankRevision)&&row.state.mood==="spicy"&&!strictPartyRevision(data.partyBankRevision)&&action!=="adultRevoke")return json({error:"Обнови ТУСНЮ для взрослой комнаты.",code:"UPDATE_REQUIRED"},409);
    if(action==="state")return json({room:partyView(row.state,actor,code,row.rev,now)});
    if(action==="join"&&seat>=0)return json({room:partyView(row.state,actor,code,row.rev,now)});
    if(hostActions.has(action)){
     // Authority checked before returning any stale state.
     if(seat!==0)return json({error:"Это может сделать только ведущий.",code:"HOST_ONLY"},403);
     if(data.rev!==row.rev)return stale(row,actor,code,now);
    }
    const next=applyParty(row.state,actor,{action,target:data.target,name:data.name,choice:data.choice,ready:data.ready,round:data.round,acceptedSpicy:data.acceptedSpicy,ageConfirmed:data.ageConfirmed,partyBankRevision:data.partyBankRevision} as Mutation,now,deps.random);
    if(next===row.state)return json({room:partyView(row.state,actor,code,row.rev,now)});
    const saved=await store.cas(code,row.rev,next,now);
    if(saved)return action==="leave"?json({left:true}):json({room:partyView(saved.state,actor,code,saved.rev,clock())});
    // A racing guest action is replayed against latest state with round and
    // immutable-vote checks. Host commands must match the new revision first.
   }
   const current=await store.read(code);
   if(current&&current.state.game===data.game&&Date.parse(current.expires_at)>clock()&&seatOf(current.state,actor)>=0){if(strictPartyRevision(current.state.bankRevision)&&current.state.mood==="spicy"&&!strictPartyRevision(data.partyBankRevision))return json({error:"Обнови ТУСНЮ для взрослой комнаты.",code:"UPDATE_REQUIRED"},409);return stale(current,actor,code,clock());}
   return json({error:"Комната обновляется. Повтори попытку.",code:"STALE"},409);
  }catch(e){
   if(e instanceof PartyError)return json({error:e.message,code:e.code},e.status);
   // Do not leak credentials, raw initData, room internals or upstream body.
   return json({error:"Онлайн временно недоступен. Попробуй ещё раз.",code:"UNAVAILABLE"},503);
  }
 };
}
