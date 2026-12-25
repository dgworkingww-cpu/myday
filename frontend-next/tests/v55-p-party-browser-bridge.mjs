/** In-process test-only bridge. Exact production HTTP handlers, in-memory store, no live endpoints or credentials. */
import {createInterface} from 'node:readline';
import {createPartyHandler} from '../../supabase/functions/tusnya-party/api.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {createParty,readCreate} from '../../supabase/functions/tusnya-party/engine.ts';
import {bankV27} from '../../supabase/functions/tusnya-party/bank-v27.ts';
const ordinaryChangesV47K=[{game:"imposter",mood:"smart",afterPayload:["Отключить уведомления","Убрать чат в архив"]}];
const rnd=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function makeStore(){const rows=new Map();return{async health(){return true},async admit(){return true},async create(code,state){if(rows.has(code))return null;const row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'};rows.set(code,row);return structuredClone(row)},async read(code){return rows.has(code)?structuredClone(rows.get(code)):null},async cas(code,rev,state){const r=rows.get(code);if(!r||r.rev!==rev)return null;const row={...r,rev:rev+1,state:structuredClone(state)};rows.set(code,row);return structuredClone(row)}}}
const auth=async raw=>{if(!/^hub-test-[a-z]+$/.test(raw))throw Error('test auth');return raw;};
const partyStore=makeStore(),hubStore=makeStore();let r1=rnd(1),r2=rnd(1),codeNo=0;
const nextCode=()=>('ABC23'+'456789ABCD'[codeNo++]);
const party=createPartyHandler({store:partyStore,authenticate:auth,code:nextCode,random:()=>r1()});
// Hub production handler owns crypto RNG (no injected random dependency).
const originalRandom=crypto.getRandomValues.bind(crypto);
Object.defineProperty(crypto,'getRandomValues',{value:a=>a instanceof Uint32Array&&a.length===1?(a[0]=Math.floor(r2()*4294967296),a):originalRandom(a)});
const hub=createHubHandler({store:hubStore,authenticate:auth,code:()=> 'ABC234'});
const key=x=>JSON.stringify(x);
function targeted(game,mood,total,max){const change=ordinaryChangesV47K.find(x=>x.game===game&&x.mood===mood);if(!change)return rnd(1);const target=bankV27[game][mood].findIndex(x=>key(x)===key(change.afterPayload));if(target<0)throw Error('missing target');const opt=readCreate({game,mood,total,max,name:'Host',partyBankRevision:27});for(let i=1;i<10000;i++){if(createParty('test',opt,rnd(i)).deck[0]===target)return rnd(i);}throw Error('no deterministic seed');}
for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity})){
 try{const msg=JSON.parse(line),data=msg.data,kind=msg.kind;if(kind==='party'&&data.action==='create')r1=targeted(data.game,data.mood,data.total??5,data.max??4);
 if(kind==='hub'&&data.action==='launch'){const row=await hubStore.read(data.code);r2=targeted(row.state.selected.game,data.mood,data.total??5,row.state.players.length);}
 const res=await (kind==='party'?party:hub)(new Request('https://test.invalid/functions/v1/tusnya-'+kind,{method:msg.method??'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}));console.log(JSON.stringify({status:res.status,body:await res.text()}));}
 catch(e){console.log(JSON.stringify({status:500,body:JSON.stringify({error:String(e)})}));}
}
