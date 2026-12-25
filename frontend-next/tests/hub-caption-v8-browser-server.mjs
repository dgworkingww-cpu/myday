// Local-only browser test transport using actual production Hub handler + pure
// adapter and an atomic in-memory DB. Never imported by production runtime.
import {createServer} from "node:http";
import {createHubHandler} from "../../supabase/functions/tusnya-hub/api.ts";
const actualRandom=crypto.getRandomValues.bind(crypto);
let seed=80; Object.defineProperty(crypto,"getRandomValues",{value:(a)=>a instanceof Uint32Array&&a.length===1?(seed=Math.ceil(.36*4294967296),a[0]=seed,a):actualRandom(a)});
const rows=new Map();
const store={async health(){return true},async admit(){return true},
 async create(code,state){if(rows.has(code))return null;const row={state:structuredClone(state),rev:0,expires_at:new Date(Date.now()+3600000).toISOString()};rows.set(code,row);return structuredClone(row)},
 async read(code){return rows.has(code)?structuredClone(rows.get(code)):null},
 async cas(code,rev,state,now){const r=rows.get(code);if(!r||r.rev!==rev||Date.parse(r.expires_at)<=now)return null;const row={...r,rev:rev+1,state:structuredClone(state)};rows.set(code,row);return structuredClone(row)}
};
import {createVisualCaption} from "../../supabase/functions/tusnya-hub/caption-engine.ts";
const handler=createHubHandler({store,authenticate:async raw=>{if(!/^hub-test-[a-z]+$/.test(raw))throw Error("bad");return raw;},code:()=>"ABC234"});
createServer(async(req,res)=>{
 const chunks=[];for await(const chunk of req)chunks.push(chunk);
 const body=chunks.length?Buffer.concat(chunks):undefined;
 if(body&&JSON.parse(body).action==="launch")seed=80;
 let result=await handler(new Request("http://127.0.0.1:4731"+req.url,{method:req.method,headers:req.headers,body}));
 // Only this local test transport can inject an immutable stored pre-release room.
 if(process.env.PIN==="7"&&body&&JSON.parse(body).action==="launch"&&result.status===200){
 const row=rows.get("ABC234");row.state.active.caption=createVisualCaption(row.state.players.map(p=>p.seat),"party",3,Date.now(),()=>.36,7);
 const d={...JSON.parse(body),action:"state"};result=await handler(new Request("http://127.0.0.1:4731"+req.url,{method:"POST",headers:req.headers,body:JSON.stringify(d)}));
 }
 res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()));
}).listen(4731,"127.0.0.1",()=>console.log("Hub browser harness: 4731"));
