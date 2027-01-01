// Test process only: real HTTP handlers, temporary in-memory CAS store and dummy
// auth signatures. No production verifier changes, real credentials or network.
import {createInterface} from 'node:readline';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {createHub,readCreate,mutateHub} from '../../supabase/functions/tusnya-hub/engine.ts';
import {launchSvoyak} from '../../supabase/functions/tusnya-hub/svoyak-adapter.ts';
import {create,apply} from '../../supabase/functions/myday-svoyak/engine.ts';
import {arenaDeck} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
const catalog=Number(process.env.CATALOG??54);const players=['h','a','b'],ids={h:10001,a:10002,b:10003},now=()=>Date.now(),rules={...parseArenaRules({size:3,twists:false}),pack:'mix',context24:'party',themes24:[],topics:[],catalog,artwork:true,variety:true};
const code='ABC234',seed=process.env.QA_OPAQUE==='1'?0:11;
const sync=process.env.QA_LEGACY!=='1';
let room=createHub('h',readCreate({name:'Host',max:3}));const m=(a,action,x={})=>room=mutateHub(room,a,{action,...x},now());for(const a of players.slice(1))m(a,'join',{name:a});for(const a of players)m(a,'ready',{ready:true,svoyakCatalog:catalog,...(sync?{mediaSyncProtocol:1}:{})});m('h','poll',{games:['svoyak']});for(const a of players)m(a,'vote',{poll:room.poll.id,vote:'svoyak'});m('h','resolve',{poll:room.poll.id});m('observer','join',{role:'observer'});
room=launchSvoyak(room,{mood:'party',svoyakCatalog:catalog,rules:{size:3,twists:false},...(sync?{mediaSyncProtocol:1}:{})},now(),()=>seed/4294967296);
let hubRow={state:room,rev:1,expires_at:'2099-01-01T00:00:00Z'};const hub=createHubHandler({store:{async health(){return true},async admit(){return true},async read(){return structuredClone(hubRow)},async cas(c,rev,state){if(rev!==hubRow.rev)return null;hubRow={...hubRow,state:structuredClone(state),rev:rev+1};return structuredClone(hubRow)}},authenticate:async raw=>raw.startsWith('test:')?raw.slice(5):raw,code:()=>code});
const deck=arenaDeck(seed,0,rules),actor=a=>'tusnya:'+ids[a];let solo=create(actor('h'),'Host',3,0,rules,seed);solo.app='tusnya';if(sync)solo.mediaSync=1;for(const a of players.slice(1))solo=apply(solo,actor(a),{type:'join',name:a},deck,now()).room;solo=apply(solo,actor('h'),{type:'start'},deck,now()).room;
let row={code,state:solo,rev:1,expires_at:'2099-01-01T00:00:00Z'},handler;
globalThis.Deno={env:{get:k=>({SUPABASE_URL:'https://fake-db.test',SUPABASE_SERVICE_ROLE_KEY:'test-only-storage',TELEGRAM_BOT_TOKEN:'test-only-token'})[k]},serve:f=>{handler=f}};
const sameFetch=globalThis.fetch;globalThis.fetch=async (address,init={})=>{const u=new URL(address);if(u.host!=='fake-db.test')throw Error('Network disabled in fixture');if(u.pathname.endsWith('/myday_svoyak_admit'))return Response.json(true);if(u.searchParams.has('state->players->0->>id'))return Response.json([]);if(u.searchParams.get('limit')==='0')return Response.json([]);if(init.method==='POST'){row={...JSON.parse(init.body),rev:0,expires_at:'2099-01-01T00:00:00Z'};return Response.json([row]);}if(init.method==='PATCH'){if(u.searchParams.get('rev')!=='eq.'+row.rev)return Response.json([]);row={...row,...JSON.parse(init.body)};}if(u.searchParams.has('code')&&u.searchParams.get('code')!=='eq.'+row.code)return Response.json([]);return Response.json([structuredClone(row)]);};
const originalVerify=crypto.subtle.verify.bind(crypto.subtle);Object.defineProperty(crypto.subtle,'verify',{value:async (alg,key,sig,data)=>{const s=new TextDecoder().decode(data);if(s.includes('9050111427:WebAppData')&&s.includes('auth_date=')&&Object.values(ids).some(id=>s.includes('"id":'+id)))return true;return originalVerify(alg,key,sig,data);}});
await import('../../supabase/functions/myday-svoyak/index.ts');
function fakeData(a){const p=new URLSearchParams({auth_date:String(Math.floor(Date.now()/1000)),user:JSON.stringify({id:ids[a]}),signature:'A'.repeat(86)});return p.toString();}
for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity})){
 try{const x=JSON.parse(line),body={...x.data};if(x.kind==='solo')body.initData=fakeData(body.initData.replace('test:',''));
 const res=await (x.kind==='solo'?handler:hub)(new Request('https://test.invalid/',{method:'POST',body:JSON.stringify(body)}));console.log(JSON.stringify({status:res.status,body:await res.text()}));}
 catch(e){console.log(JSON.stringify({error:String(e)}));}
}
