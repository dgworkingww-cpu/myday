import {editorialCanJoin} from "./rules.ts";
import { validateTusnyaInitData,validateTusnyaWebhook,tusnyaBotReply } from "./tusnya.ts";
import { validateTelegramInitData } from "./telegram-auth.ts";
import { apply,authSeat,create,view, type Action,type Room } from "./engine.ts";
import { DECK } from "./deck.ts";
import { deckFor } from "./packs.ts";
import { parseRules,parseArenaRules,type ArenaRules } from "./rules.ts";
import { arenaDeck,arenaSetupError,arenaBankCount,chooseRemixSeed,studioBankCount,studioCounts,studioFinalCount,tusnyaStudioBankCount,tusnyaStudioCounts,tusnyaEditorial16Count,tusnyaEditorial16Counts,tusnyaEditorial17Count,tusnyaEditorial17Counts,tusnyaEditorial18Count,tusnyaEditorial18Counts,tusnyaEditorial19Count,tusnyaEditorial19Counts,tusnyaEditorial20Count,tusnyaEditorial20Counts,tusnyaEditorial21Count,tusnyaEditorial21Counts,tusnyaEditorial22Count,tusnyaEditorial22Counts,tusnyaEditorial23Count,tusnyaEditorial23Counts,tusnyaEditorial24Count,tusnyaEditorial24Counts,tusnyaEditorial25Count,tusnyaEditorial25Counts,tusnyaEditorial26Count,tusnyaEditorial26Counts,tusnyaEditorial27Count,tusnyaEditorial27Counts,tusnyaEditorial28Count,tusnyaEditorial28Counts,tusnyaEditorial29Count,tusnyaEditorial29Counts,tusnyaEditorial30Count,tusnyaEditorial30Counts,tusnyaEditorial31Count,tusnyaEditorial31Counts,tusnyaEditorial32Count,tusnyaEditorial32Counts,tusnyaEditorial33Count,tusnyaEditorial33Counts,tusnyaEditorial34Count,tusnyaEditorial34Counts,tusnyaEditorial35Count,tusnyaEditorial35Counts,tusnyaEditorial36Count,tusnyaEditorial36Counts,tusnyaEditorial37Count,tusnyaEditorial37Counts,tusnyaEditorial38Count,tusnyaEditorial38Counts,tusnyaEditorial39Count,tusnyaEditorial39Counts,tusnyaEditorial40Count,tusnyaEditorial40Counts,tusnyaEditorial41Count,tusnyaEditorial41Counts,tusnyaEditorial42Count,tusnyaEditorial42Counts,tusnyaEditorial43Count,tusnyaEditorial43Counts,tusnyaEditorial44Count,tusnyaEditorial44Counts,tusnyaEditorial45Count,tusnyaEditorial45Counts,tusnyaEditorial46Count,tusnyaEditorial46Counts,tusnyaEditorial47Count,tusnyaEditorial47Counts,tusnyaEditorial48Count,tusnyaEditorial48Counts,tusnyaEditorial49Count,tusnyaEditorial49Counts,tusnyaEditorial50Count,tusnyaEditorial50Counts,tusnyaEditorial51Count,tusnyaEditorial51Counts,tusnyaEditorial52Count,tusnyaEditorial52Counts,tusnyaEditorial53Count,tusnyaEditorial53Counts,tusnyaEditorial54Count,tusnyaEditorial54Counts } from "./arena.ts";

const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS, GET","Cache-Control":"no-store"};
const json=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers:{...cors,"Content-Type":"application/json"}});
const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const roomPattern=/^[A-HJ-NP-Z2-9]{6}$/;
function code(){return Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>alphabet[v%32]).join("");}
const allowed=new Set(["create","join","state","start","pick","buzz","answer","next","wager","final","close","round","pass","gift","bid","dj-start","dj-skip","read-done","media-skip","media-ready"]);
const clean=(input:unknown)=>typeof input==="string"?input.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,22):"";
async function body(req:Request){
 const limit=16000;
 if(Number(req.headers.get("content-length"))>limit)throw Error("TOO_LARGE");
 const reader=req.body?.getReader();
 if(!reader)throw Error("BAD_INPUT");
 const decoder=new TextDecoder();
 let total=0,text="";
 while(true){
  const item=await reader.read();
  if(item.done)break;
  total+=item.value.length;
  if(total>limit){await reader.cancel();throw Error("TOO_LARGE");}
  text+=decoder.decode(item.value,{stream:true});
 }
 return JSON.parse(text+decoder.decode()) as Record<string,unknown>;
}
function credentials(){
 const base=Deno.env.get("SUPABASE_URL")?.replace(/\/+$/,"");
 let key:string|undefined;
 try{key=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default;}catch{/* Legacy deployments use service_role. */}
 key||=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 return {base,key};
}
type Row={state:Room;rev:number;expires_at:string};
Deno.serve(async(req)=>{
 if(new URL(req.url).searchParams.get("bot")==="tusnya"){
  if(req.method!=="POST")return json({error:"Method not allowed"},405);
  if(!await validateTusnyaWebhook(req.headers.get("X-Telegram-Bot-Api-Secret-Token")||""))return json({error:"Unauthorized"},401);
  try{return json(tusnyaBotReply(await body(req)));}catch{return json({});}
 }
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 if(req.method==="GET"){
  const {base,key}=credentials();
  if(!base||!key||!Deno.env.get("TELEGRAM_BOT_TOKEN")?.trim())return json({ok:false},503);
  try{
   const r=await fetch(base+"/rest/v1/myday_svoyak_rooms?select=rev&limit=0",{headers:{apikey:key},signal:AbortSignal.timeout(5000)});
   return json({ok:r.ok,version:5,catalog:54,mydayCatalog:14,finals:studioFinalCount,questions:arenaBankCount,currentPool:tusnyaEditorial54Count,formats:tusnyaEditorial54Counts,mydayCurrentPool:studioBankCount,mydayFormats:studioCounts},r.ok?200:503);
  }catch{return json({ok:false},503);}
 }
 if(req.method!=="POST")return json({error:"Доступен только POST."},405);
 let data:Record<string,unknown>;
 try {data=await body(req);} catch(e){return json({error:e instanceof Error&&e.message==="TOO_LARGE"?"Запрос слишком большой.":"Некорректный запрос."},400);}
 if(!data||typeof data!=="object"||Array.isArray(data)||typeof data.action!=="string"||!allowed.has(data.action))return json({error:"Некорректное действие."},400);
 const action=data.action;
 const tusnya=data.app==="tusnya";
 const telegram=Deno.env.get("TELEGRAM_BOT_TOKEN")?.trim();
 const {base,key}=credentials();
 if((!tusnya&&!telegram)||!base||!key)return json({error:"Онлайн пока недоступен."},503);
 let actor:string;
 try{const init=typeof data.initData==="string"?data.initData:"";actor=tusnya?"tusnya:"+await validateTusnyaInitData(init):await validateTelegramInitData(init,telegram!);}
 catch{return json({error:tusnya?"Закрой и заново открой ТУСНЮ через @TYSNYABOT в обновлённом Telegram.":"Закрой и заново открой MyDay через Telegram.",code:"AUTH_REQUIRED"},401);}
 const headers={apikey:key,"Content-Type":"application/json",Prefer:"return=representation"};
 const db="/rest/v1/myday_svoyak_rooms";
 const dbCall=(path:string,method="GET",value?:unknown)=>fetch(base+path,{method,headers,body:value===undefined?undefined:JSON.stringify(value),signal:AbortSignal.timeout(6000)});
 try{
  if(action==="create"||action==="join"){
   const admitted=await dbCall("/rest/v1/rpc/myday_svoyak_admit","POST",{p_actor:actor,p_action:action});
   if(!admitted.ok)throw Error("admit:"+admitted.status);
   if(await admitted.json()!==true)return json({error:"Слишком много попыток. Попробуй через минуту."},429);
  }
  if(action==="create"){
   const remix=data.format==="arena"&&data.partyEdition===true&&data.mediaEdition===true;
   const youth=remix&&data.youthEdition===true;
   const renew=youth&&data.renewEdition===true;
   const party=renew&&data.partyRoom===true;
   const studio=party&&data.studioEdition===true;
   let recent:{rules:ArenaRules;seed:number}[]=[];
   if(remix){
    try{
     const query=new URLSearchParams({"state->players->0->>id":"eq."+actor,expires_at:"gt."+new Date().toISOString(),select:"previous_rules:state->rules,previous_arena:state->arena",order:"expires_at.desc",limit:"2"});
     const existing=await fetch(base+db+"?"+query,{headers,signal:AbortSignal.timeout(1600)});
     if(existing.ok){
      const rows=await existing.json() as {previous_rules?:ArenaRules;previous_arena?:Room["arena"]}[];
      recent=rows.flatMap(row=>row.previous_rules&&Number.isInteger(row.previous_arena?.seed)?[{rules:row.previous_rules,seed:row.previous_arena!.seed}]:[]);
     }
    }catch{/* Still create a new room when recent history is unavailable. */}
   }
   const name=clean(data.name)||"Ведущий";
   const max=typeof data.max==="number"&&[2,3,4].includes(data.max)?data.max:4;
   for(let i=0;i<5;i++){
    const arena=data.format==="arena";
    if(tusnya&&typeof data.editorialRevision==="number"&&data.editorialRevision>54)return json({error:"Эта версия банка ещё не поддерживается.",code:"UPDATE_REQUIRED"},409);
    const options=parseArenaRules(data.rules,tusnya&&(data.editorialRevision===28||data.editorialRevision===29||data.editorialRevision===30||data.editorialRevision===31||data.editorialRevision===32||data.editorialRevision===33||data.editorialRevision===34||data.editorialRevision===35||data.editorialRevision===36||data.editorialRevision===37||data.editorialRevision===38||data.editorialRevision===39||data.editorialRevision===40||data.editorialRevision===41||data.editorialRevision===42||data.editorialRevision===43||data.editorialRevision===44||data.editorialRevision===45||data.editorialRevision===46||data.editorialRevision===47||data.editorialRevision===48||data.editorialRevision===49||data.editorialRevision===50||data.editorialRevision===51||data.editorialRevision===52||data.editorialRevision===53||data.editorialRevision===54)?180:100);
    // Old clients never create rooms with mechanics they cannot render.
    const {twists,typed,...compatible}=options;
    const rules=arena?{...compatible,...(data.hybridArt===true?{artwork:true as const,twists,typed}:{}),...(data.partyEdition===true?{variety:true as const,catalog:studio?(tusnya?(data.editorialRevision===54?54 as const:data.editorialRevision===53?53 as const:data.editorialRevision===52?52 as const:data.editorialRevision===51?51 as const:data.editorialRevision===50?50 as const:data.editorialRevision===49?49 as const:data.editorialRevision===48?48 as const:data.editorialRevision===47?47 as const:data.editorialRevision===46?46 as const:data.editorialRevision===45?45 as const:data.editorialRevision===44?44 as const:data.editorialRevision===43?43 as const:data.editorialRevision===42?42 as const:data.editorialRevision===41?41 as const:data.editorialRevision===40?40 as const:data.editorialRevision===39?39 as const:data.editorialRevision===38?38 as const:data.editorialRevision===37?37 as const:data.editorialRevision===36?36 as const:data.editorialRevision===35?35 as const:data.editorialRevision===34?34 as const:data.editorialRevision===33?33 as const:data.editorialRevision===32?32 as const:data.editorialRevision===31?31 as const:data.editorialRevision===30?30 as const:data.editorialRevision===29?29 as const:data.editorialRevision===28?28 as const:data.editorialRevision===27?27 as const:data.editorialRevision===26?26 as const:data.editorialRevision===25?25 as const:data.editorialRevision===24?24 as const:data.editorialRevision===23?23 as const:data.editorialRevision===22?22 as const:data.editorialRevision===21?21 as const:data.editorialRevision===20?20 as const:data.editorialRevision===19?19 as const:data.editorialRevision===18?18 as const:data.editorialRevision===17?17 as const:data.editorialEdition===true?16 as const:15 as const):14 as const):party?6 as const:renew?5 as const:youth?4 as const:remix?3 as const:2 as const}:{})}:data.rules===undefined?undefined:parseRules(data.rules);
    if(tusnya&&(data.editorialRevision===24||data.editorialRevision===25||data.editorialRevision===26||data.editorialRevision===27||data.editorialRevision===28||data.editorialRevision===29||data.editorialRevision===30||data.editorialRevision===31||data.editorialRevision===32||data.editorialRevision===33||data.editorialRevision===34||data.editorialRevision===35||data.editorialRevision===36||data.editorialRevision===37||data.editorialRevision===38||data.editorialRevision===39||data.editorialRevision===40||data.editorialRevision===41||data.editorialRevision===42||data.editorialRevision===43||data.editorialRevision===44||data.editorialRevision===45||data.editorialRevision===46||data.editorialRevision===47||data.editorialRevision===48||data.editorialRevision===49||data.editorialRevision===50||data.editorialRevision===51||data.editorialRevision===52||data.editorialRevision===53||data.editorialRevision===54)&&options.context24&&options.pack!==({adult:"dark",memes:"stream",smart:"classic",party:"mix",mix:"mix",holiday:"mix"} as const)[options.context24])return json({error:"Выбери согласованный режим вопросов.",code:"NOT_ENOUGH_THEMES"},422);
    if(tusnya&&(data.editorialRevision===24||data.editorialRevision===25||data.editorialRevision===26||data.editorialRevision===27||data.editorialRevision===28||data.editorialRevision===29||data.editorialRevision===30||data.editorialRevision===31||data.editorialRevision===32||data.editorialRevision===33||data.editorialRevision===34||data.editorialRevision===35||data.editorialRevision===36||data.editorialRevision===37||data.editorialRevision===38||data.editorialRevision===39||data.editorialRevision===40||data.editorialRevision===41||data.editorialRevision===42||data.editorialRevision===43||data.editorialRevision===44||data.editorialRevision===45||data.editorialRevision===46||data.editorialRevision===47||data.editorialRevision===48||data.editorialRevision===49||data.editorialRevision===50||data.editorialRevision===51||data.editorialRevision===52||data.editorialRevision===53||data.editorialRevision===54)&&options.pack==="dark"&&data.acceptedSpicy!==true)return json({error:"Подтверди режим 18+.",code:"SPICY_CONSENT"},403);
    const issue=arena?arenaSetupError(rules as ArenaRules):undefined;
    if(issue)return json({error:issue,code:"NOT_ENOUGH_THEMES"},422);
    const seed=arena?(remix?chooseRemixSeed([...crypto.getRandomValues(new Uint32Array(18))],rules as ArenaRules,recent):crypto.getRandomValues(new Uint32Array(1))[0]):undefined;
    const deck=seed!==undefined?arenaDeck(seed,0,rules as ArenaRules):rules?deckFor(rules):DECK;
    const c=code(),state=create(actor,name,max,rules?.bonus===false?-1:crypto.getRandomValues(new Uint8Array(1))[0]%(deck.rounds.length*4),rules,seed);
    if(tusnya)state.app="tusnya";
    if(tusnya&&arena&&data.mediaSyncProtocol===1&&(data.editorialRevision===53||data.editorialRevision===54))state.mediaSync=1;
    const r=await dbCall(db,"POST",{code:c,state});
    if(r.status===409)continue;
    if(!r.ok)throw Error("create:"+r.status);
    return json({room:view(state,deck,actor,c,0,Date.now())});
   }
   throw Error("code collision");
  }
  const c=typeof data.code==="string"?data.code.trim().toUpperCase():"";
  if(!roomPattern.test(c))return json({error:"Введите код из шести символов комнаты."},400);
  const a:Action={type:action,name:clean(data.name)||"Игрок"};
  for(const f of ["cell","window","choice","amount","round","target"] as const)if(typeof data[f]==="number"&&Number.isInteger(data[f]))a[f]=data[f];
  if(typeof data.text==="string")a.text=data.text.trim().slice(0,120);
  if(typeof data.mediaKey==="string"&&data.mediaKey.length<=200)a.mediaKey=data.mediaKey;
  if(data.ready===true)a.ready=true;
  const path=db+"?code=eq."+c+"&expires_at=gt."+encodeURIComponent(new Date().toISOString());
  for(let i=0;i<8;i++){
   const r=await dbCall(path+"&select=state,rev,expires_at");
   if(!r.ok)throw Error("load:"+r.status);
   const rows:Row[]=await r.json();const current=rows[0];
   if(!current||current.state.phase==="closed"||(current.state.app==="tusnya")!==tusnya)return json({error:"Комната не найдена или уже закрылась.",code:"ROOM_CLOSED"},404);
   if(current.state.arena&&(data.format!=="arena"||((current.state.rules as ArenaRules|undefined)?.variety&&data.partyEdition!==true)))return json({error:"Это комната нового «Свояка». Закрой и заново открой мини-приложение.",code:"UPDATE_REQUIRED"},409);
   if(current.state.mediaSync===1&&data.mediaSyncProtocol!==1)return json({error:"Эта комната проверяет загрузку медиа у всех. Обнови ТУСНЮ.",code:"UPDATE_REQUIRED"},409);
   const roomCatalog=(current.state.rules as ArenaRules|undefined)?.catalog??0;
   if(!editorialCanJoin(roomCatalog,data.editorialRevision))return json({error:"Эта комната с обновлённым банком вопросов. Закрой и заново открой ТУСНЮ.",code:"UPDATE_REQUIRED"},409);
   if(((current.state.rules as ArenaRules|undefined)?.catalog??0)>=16&&data.editorialEdition!==true)return json({error:"Эта комната с новыми настройками вопросов. Закрой и заново открой ТУСНЮ.",code:"UPDATE_REQUIRED"},409);
   if(((current.state.rules as ArenaRules|undefined)?.catalog??0)>=3&&data.mediaEdition!==true)return json({error:"Эта комната с музыкой и видео. Закрой и заново открой мини-приложение.",code:"UPDATE_REQUIRED"},409);
   if(((current.state.rules as ArenaRules|undefined)?.catalog??0)>=6&&data.partyRoom!==true)return json({error:"Это комната «Туса без душноты». Закрой и заново открой мини-приложение.",code:"UPDATE_REQUIRED"},409);
   if(action==="join"&&tusnya&&(roomCatalog===21||roomCatalog===22||roomCatalog===23||roomCatalog===24||roomCatalog===25||roomCatalog===26||roomCatalog===27||roomCatalog===28||roomCatalog===29||roomCatalog===30||roomCatalog===31||roomCatalog===32||roomCatalog===33||roomCatalog===34||roomCatalog===35||roomCatalog===36||roomCatalog===37||roomCatalog===38||roomCatalog===39||roomCatalog===40||roomCatalog===41||roomCatalog===42||roomCatalog===43||roomCatalog===44||roomCatalog===45||roomCatalog===46||roomCatalog===47||roomCatalog===48||roomCatalog===49||roomCatalog===50||roomCatalog===51||roomCatalog===52||roomCatalog===53||roomCatalog===54)&&current.state.rules?.pack==="dark"&&authSeat(current.state,actor)<0&&data.acceptedSpicy!==true)return json({error:"Эта комната 18+. Подтверди, что согласен на взрослые вопросы.",code:"SPICY_CONSENT"},403);
   if(action!=="join"&&authSeat(current.state,actor)<0)return json({error:"Сначала войди по коду.",code:"NOT_JOINED"},403);
   // Derive scores and answer rights from the server state. Only the matching
   // revision can commit; competing clients re-read the winner before proceeding.
   const now=Date.now();
   const oldArena=current.state.arena;
   const deck=oldArena?arenaDeck(oldArena.seed,oldArena.round,current.state.rules as ArenaRules):current.state.rules?deckFor(current.state.rules):DECK;
   const change=apply(current.state,actor,a,deck,now);
   if(change.changed){
    const commit=await dbCall(path+"&rev=eq."+current.rev,"PATCH",{state:change.room,rev:current.rev+1});
    if(!commit.ok)throw Error("commit:"+commit.status);
    if(!(await commit.json() as Row[]).length)continue;
   }
   if(authSeat(change.room,actor)<0)return json({error:change.error||"Не удалось войти."},409);
   const nextArena=change.room.arena;
   const currentDeck=nextArena&&oldArena?.round!==nextArena.round?arenaDeck(nextArena.seed,nextArena.round,change.room.rules as ArenaRules):deck;
   return json({room:view(change.room,currentDeck,actor,c,current.rev+Number(change.changed),now),error:change.error});
  }
  return json({error:"Комната занята. Повтори действие."},409);
 }catch(e){console.error("myday-svoyak storage:",e instanceof Error?e.message:"request failed");return json({error:"Онлайн временно недоступен. Попробуй ещё раз."},503);}
});
