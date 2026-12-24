// Local-only browser test transport using actual production Hub handler + pure
// adapter and an atomic in-memory DB. Never imported by production runtime.
import {createServer} from "node:http";
import {createHubHandler} from "../../supabase/functions/tusnya-hub/api.ts";
// Deterministic local test only: seed photo/entry draw so the specific new Christmas DIY card is first.
const originalGetRandomValues=crypto.getRandomValues.bind(crypto);
crypto.getRandomValues=(array)=>{if(array instanceof Uint32Array&&array.length===1){array[0]=1503238553;return array;}return originalGetRandomValues(array);};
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
 const result=await handler(new Request("http://127.0.0.1:4391"+req.url,{method:req.method,headers:req.headers,body}));
 res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()));
}).listen(4391,"127.0.0.1",()=>console.log("Hub browser harness: 4391"));
