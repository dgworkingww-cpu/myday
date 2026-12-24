import {validateTusnyaInitData} from "./telegram-auth.ts";
import {createHubHandler,type HubStore,type Row} from "./api.ts";
import type {HubRoom} from "./engine.ts";
const table="/rest/v1/tusnya_hub_rooms";
function credentials(){
 const base=Deno.env.get("SUPABASE_URL")?.replace(/\/+$/,"");
 let key:string|undefined;
 try{key=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default;}catch{/* Legacy deployments use service_role. */}
 key||=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 return {base,key};
}
const {base,key}=credentials();
const dbCall=(path:string,method="GET",value?:unknown)=>{
 if(!base||!key)throw Error("credentials");
 const headers:Record<string,string>={apikey:key,"Content-Type":"application/json",Prefer:"return=representation"};
 // Legacy service-role JWT is accepted in Authorization as well as apikey.
 // New sb_secret keys use apikey, not a bearer JWT.
 if(!key.startsWith("sb_secret_"))headers.Authorization="Bearer "+key;
 return fetch(base+path,{method,headers,body:value===undefined?undefined:JSON.stringify(value),signal:AbortSignal.timeout(6000)});
};
const filters=(code:string,extra:Record<string,string>={})=>"?"+new URLSearchParams({code:"eq."+code,select:"state,rev,expires_at",...extra});
const rows=async(r:Response):Promise<Row[]>=>{if(!r.ok)throw Error("db");return await r.json() as Row[];};
const store:HubStore={
 async health(){if(!base||!key)return false;const r=await dbCall(table+"?select=rev&limit=0");return r.ok;},
 async admit(actor,action){
  const r=await dbCall("/rest/v1/rpc/tusnya_hub_admit","POST",{p_actor:actor,p_action:action});
  if(!r.ok)throw Error("admit");return await r.json()===true;
 },
 async create(code,state){const r=await dbCall(table,"POST",{code,state});if(r.status===409)return null;return (await rows(r))[0]??null;},
 async read(code){return (await rows(await dbCall(table+filters(code))))[0]??null;},
 async cas(code,expectedRev,state:HubRoom,now){
  // Atomic compare-and-swap is executed inside Postgres by the filtered UPDATE.
  // Expiry filter prevents resurrection of an expired room during a race.
  return (await rows(await dbCall(table+filters(code,{rev:"eq."+expectedRev,expires_at:"gt."+new Date(now).toISOString()}),"PATCH",{state,rev:expectedRev+1})))[0]??null;
 }
};
const authenticate=async(raw:string)=>{
 const id=await validateTusnyaInitData(raw);
 // Same opaque actor principal as existing party engine for future trusted adapter.
 // Do not persist the Telegram numeric ID as-is. Domain-separated digest
 // preserves deterministic reconnect, but is never transmitted to clients.
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("tusnya-party:"+id));
 return Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,"0")).join("");
};
const handler=createHubHandler({store,authenticate});
Deno.serve(handler);
