// Local-only browser test transport using actual production Hub handler + pure
// adapter and an atomic in-memory DB. Never imported by production runtime.
import {createServer} from "node:http";
import {createHubHandler} from "../../supabase/functions/tusnya-hub/api.ts";
import {createHub,readCreate,mutateHub} from "../../supabase/functions/tusnya-hub/engine.ts";
import {mutateAdapter} from "../../supabase/functions/tusnya-hub/adapter.ts";
import {arenaDeck} from "../../supabase/functions/myday-svoyak/arena.ts";
const rows=new Map();let fixtureClock;
const store={async health(){return true},async admit(){return true},
 async create(code,state){if(rows.has(code))return null;const row={state:structuredClone(state),rev:0,expires_at:new Date(Date.now()+3600000).toISOString()};rows.set(code,row);return structuredClone(row)},
 async read(code){return rows.has(code)?structuredClone(rows.get(code)):null},
 async cas(code,rev,state,now){const r=rows.get(code);if(!r||r.rev!==rev||Date.parse(r.expires_at)<=now)return null;const row={...r,rev:rev+1,state:structuredClone(state)};rows.set(code,row);return structuredClone(row)}
};
const handler=createHubHandler({store,now:()=>fixtureClock??Date.now(),authenticate:async raw=>{if(!/^hub-test-[a-z]+$/.test(raw))throw Error("bad");return raw;},code:()=>"ABC234"});
createServer(async(req,res)=>{
 if(req.url==="/__fixture/auction"&&req.method==="POST"){
  // Test-only local fixture. Every transition uses production Hub + Svoyak engine;
  // fixed clock prevents browser startup latency from expiring 25s auction.
  const now=fixtureClock=Date.now(),host="hub-test-host",players=[host,"hub-test-alice","hub-test-bob"];
  let r=createHub(host,readCreate({name:"Host",max:3}));for(const [i,p] of players.slice(1).entries())r=mutateHub(r,p,{action:"join",name:"P"+(i+2)},now);
  r=mutateHub(r,"hub-test-tv",{action:"join",role:"observer"},now);for(const p of players)r=mutateHub(r,p,{action:"ready",ready:true},now);
  r=mutateHub(r,host,{action:"poll",games:["svoyak"]},now);for(const p of players)r=mutateHub(r,p,{action:"vote",poll:r.poll.id,vote:"svoyak"},now);r=mutateHub(r,host,{action:"resolve",poll:r.poll.id},now);
  r=mutateAdapter(r,host,"launch",{mood:"mix",rules:{size:3,twists:true},matchProtocol:2},now,()=>.5);
  const s=r.active.svoyak,deck=arenaDeck(s.arena.seed,s.arena.round,s.rules);let auction;
  for(let cell=0;cell<deck.rounds.length*5;cell++){const next=mutateAdapter(r,host,"svoyakAction",{match:r.pollNumber,round:0,move:"pick",cell},now,()=>.5);if(next.active.svoyak.phase==="bid"){auction=next;break;}}
  if(!auction){res.writeHead(500);res.end("No seeded auction");return;}
  await store.create("TVA234",auction);res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify({code:"TVA234"}));return;
 }
 const chunks=[];for await(const chunk of req)chunks.push(chunk);
 const body=chunks.length?Buffer.concat(chunks):undefined;
 const result=await handler(new Request("http://127.0.0.1:4200"+req.url,{method:req.method,headers:req.headers,body}));
 res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()));
}).listen(4200,"127.0.0.1",()=>console.log("Hub browser harness: 4200"));
