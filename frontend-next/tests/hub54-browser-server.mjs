// Local-only browser test transport using actual production Hub handler + pure
// adapter and an atomic in-memory DB. Never imported by production runtime.
import {createServer} from "node:http";
import {createHubHandler} from "../../supabase/functions/tusnya-hub/api.ts";
// Test-only seed is set explicitly for the source-backed clue.
const random=crypto.getRandomValues.bind(crypto);
Object.defineProperty(crypto,"getRandomValues",{value:a=>a instanceof Uint32Array&&a.length===1?(a[0]=Number(process.env.MEDIA_SEED??61),a):random(a)});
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
 const result=await handler(new Request("http://127.0.0.1:4860"+req.url,{method:req.method,headers:req.headers,body}));
 const out=Buffer.from(await result.arrayBuffer());try{const d=JSON.parse(body??"{}");const q=JSON.parse(out);if(d.action!=="state"&&d.action!=="tvState")console.log("request",d.action,d.move??"",d.svoyakCatalog,d.rev,result.status,q.code??"",q.room?.svoyak?.phase,q.room?.svoyak?.deadline);}catch{}res.writeHead(result.status,Object.fromEntries(result.headers));res.end(out);
}).listen(4860,"127.0.0.1",()=>console.log("Hub browser harness: 4860"));
