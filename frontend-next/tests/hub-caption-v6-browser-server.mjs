// Local-only browser test transport using actual production Hub handler + pure
// adapter and an atomic in-memory DB. Never imported by production runtime.
import {createServer} from "node:http";
import {createHubHandler} from "../../supabase/functions/tusnya-hub/api.ts";
const actualRandom=crypto.getRandomValues.bind(crypto);
let seed=80; Object.defineProperty(crypto,"getRandomValues",{value:(a)=>a instanceof Uint32Array&&a.length===1?(seed=(Math.imul(seed,1664525)+1013904223)>>>0,a[0]=seed,a):actualRandom(a)});
const rows=new Map();
const store={async health(){return true},async admit(){return true},
 async create(code,state){if(rows.has(code))return null;const row={state:structuredClone(state),rev:0,expires_at:new Date(Date.now()+3600000).toISOString()};rows.set(code,row);return structuredClone(row)},
 async read(code){return rows.has(code)?structuredClone(rows.get(code)):null},
 async cas(code,rev,state,now){const r=rows.get(code);if(!r||r.rev!==rev||Date.parse(r.expires_at)<=now)return null;const row={...r,rev:rev+1,state:structuredClone(state)};rows.set(code,row);return structuredClone(row)}
};
const handler=createHubHandler({store,authenticate:async raw=>{if(!/^hub-test-[a-z]+$/.test(raw))throw Error("bad");return raw;},code:()=>"ABC234"});
createServer(async(req,res)=>{
 const chunks=[];for await(const chunk of req)chunks.push(chunk);
 const body=chunks.length?Buffer.concat(chunks):undefined;
 if(body&&JSON.parse(body).action==="launch")seed=80;
 const result=await handler(new Request("http://127.0.0.1:4691"+req.url,{method:req.method,headers:req.headers,body}));
 res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()));
}).listen(4691,"127.0.0.1",()=>console.log("Hub browser harness: 4691"));
