import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {captionPool} from '../src/games/caption-visual-model.ts';
import {localCaptionPool,drawLocalCaptionRounds} from '../src/games/caption-meme-integrity.ts';
import {captionScenesForRevision,visualDeck} from '../../supabase/functions/tusnya-hub/caption-visual-engine.ts';
import {createVisualCaption,captionView,moveCaption} from '../../supabase/functions/tusnya-hub/caption-engine.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
import {attachTrustedMatch} from '../../supabase/functions/tusnya-hub/engine.ts';
const id='caption-photo-v21-mayonnaise',file='media/v16/m-1591df787d10c9.webp',oldPrompt='Как назвать этот десерт в меню дорогого ресторана?',newPrompt='Придумай тост, который эти двое скажут, если аппарат заработает.';
const sha=p=>createHash('sha256').update(readFileSync(new URL('../public/svoyak/'+p,import.meta.url))).digest('hex');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const users=['h','a','b'];
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
test('Caption8 only exact party prompt, real unchanged photo and metadata, crop and all siblings retained',()=>{
 const old=captionScenesForRevision(7),fresh=captionScenesForRevision(8);
 assert.deepEqual(old.filter(s=>s.id!==id),fresh.filter(s=>s.id!==id));
 const a=old.find(s=>s.id===id),b=fresh.find(s=>s.id===id);assert.deepEqual(b,{...a,prompts:{...a.prompts,party:newPrompt}});assert.equal(a.prompts.party,oldPrompt);
 assert.equal(sha(file),'d16fad3321f2c027f672e27b48ba3f7242043ddae18f7e7cd0f2207df02fad52');
 const p=localCaptionPool('party').find(r=>r.scene.id===id),q=localCaptionPool('party',[],7).find(r=>r.scene.id===id);
 assert.equal(p.prompt,newPrompt);assert.equal(q.prompt,oldPrompt);assert.equal(p.scene.file,file);
 assert.equal(digest([p.prompt,{sceneId:id,tag:p.scene.tag},p.scene.file,p.scene.source]),'f2ea1e5d23dd2131502f527c1297881187883dda5ea46a4c1bc95801f2188abb');
 assert.equal(digest([q.prompt,{sceneId:id,tag:q.scene.tag},q.scene.file,q.scene.source]),'d00b5918b7cdce477e9e455b509fd5418f035d8ddb14e18c002a6400f95105f8');
 for(const m of ['smart','reactions']){const a=localCaptionPool(m,[],7).find(r=>r.scene.id===id),b=localCaptionPool(m).find(r=>r.scene.id===id);assert.equal(a.prompt,b.prompt);assert.equal(a.scene.file,b.scene.file);assert.equal(a.scene.credit,b.scene.credit);}
 for(const m of ['party','mix','reactions','smart','spicy','holiday'])for(const r of localCaptionPool(m))if(r.scene.id==='caption-photo-v21-dogs')assert.equal(r.scene.file,'media/v16/m-7ce879e6db0002.webp');
 assert.deepEqual(localCaptionPool('memes'),localCaptionPool('memes',[],7));
 let hits=0;
 for(const m of ['mix','party','memes','smart','spicy','holiday']){const p=captionPool(m,[],8);assert.equal(p.length,captionPool(m,[],7).length);for(let n=1;n<=100;n++){const sz=Math.min(6,p.length),a=visualDeck(m,sz,rng(n),8),b=drawLocalCaptionRounds(m==='memes'?'reactions':m,[],[],sz,true,rng(n)),old=visualDeck(m,sz,rng(n),7);
 assert.deepEqual(a.map(x=>[x.scene.id,x.scene.file,x.prompt]),b.map(x=>[x.scene.id,x.scene.file,x.prompt]));
 assert.deepEqual(a.map(x=>[x.scene.id,x.scene.file,x.prompt]),old.map(x=>[x.scene.id,x.scene.file,x.scene.id===id&&x.prompt===oldPrompt?newPrompt:x.prompt]));
 hits+=a.filter(x=>x.scene.id===id&&x.prompt===newPrompt).length;
 assert.ok(a.every(x=>x.scene.file!=='media/v16/m-35436c7ee2b6fe.webp'));}}
 assert.ok(hits>0);
});
function harness(){let row;let now=1000;const store={async health(){return true},async admit(){return true},async create(_c,state){return row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'}},async read(){return structuredClone(row)},async cas(_c,rev,state){if(rev!==row.rev)return null;return row={...row,state:structuredClone(state),rev:row.rev+1}}};const handler=createHubHandler({store,now:()=>now,code:()=> 'ABC234',authenticate:async raw=>raw});const send=async(a,action,extra={})=>{const r=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({action,code:'ABC234',initData:a,adultProtocol:1,captionProtocol:1,captionVisualProtocol:1,captionRevision:8,svoyakCatalog:51,partyBankRevision:26,...extra})}));return {status:r.status,...await r.json()}};return {send,row:()=>structuredClone(row),replace:r=>row=structuredClone(r)};}
async function select(h,mixed=false){for(const [i,p] of users.entries())await h.send(p,i?'join':'create',{name:p});for(const p of users)await h.send(p,'ready',{ready:true,captionRevision:mixed&&p==='b'?7:8});let q=await h.send('h','state');q=await h.send('h','poll',{games:['caption'],rev:q.room.rev});for(const p of users)await h.send(p,'vote',{poll:q.room.poll.id,vote:'caption'});q=await h.send('h','state');return h.send('h','resolve',{poll:q.room.poll.id,rev:q.room.rev});}
test('Caption8 fresh negotiation, previous new visual launch denied, stored old7 exact prompt and crop, private TV',async()=>{
 const mixed=harness();let q=await select(mixed,true);assert.equal(q.room.captionRevision8Ready,false);let x=await mixed.send('h','launch',{rev:q.room.rev,mood:'party',total:3,captionVisual:true,captionVisualRevision:8});assert.equal(x.code,'UPDATE_REQUIRED');assert.equal(mixed.row().state.phase,'selected');
 const h=harness();q=await select(h);assert.equal(q.room.captionRevision8Ready,true);for(const r of [undefined,2,3,4,5,6,7]){x=await h.send('h','launch',{rev:q.room.rev,mood:'party',total:3,captionVisual:true,captionVisualRevision:r,captionRevision:r});assert.equal(x.code,'UPDATE_REQUIRED');assert.equal(h.row().state.phase,'selected');}
 q=await h.send('h','tvPair',{rev:q.room.rev});const token=q.tvPair.token;const snapshot=h.row();q=await h.send('h','launch',{rev:q.room.rev,mood:'party',total:3,captionVisual:true,captionVisualRevision:8});assert.equal(q.status,200);assert.equal(h.row().state.active.caption.visual.revision,8);assert.equal((await h.send('a','state',{captionRevision:7})).status,409);assert.equal((await h.send(undefined,'tvState',{token,captionRevision:7})).room.caption,undefined);
 const row=structuredClone(snapshot),state=attachTrustedMatch(row.state,'caption','poll-'+row.state.pollNumber);state.active.caption=createVisualCaption(state.players.map(p=>p.seat),'party',3,1000,()=>.36,7);assert.equal(state.active.caption.visual.ids[0],id);assert.ok(state.active.caption.visual.ids.includes('caption-photo-v21-dogs'));h.replace({...row,state});const old=h.row();for(const r of [7,8]){const res=await h.send('a','state',{captionRevision:r});assert.equal(res.status,200);assert.equal(res.room.caption.visual.photo.file,file);assert.equal(res.room.caption.prompt,oldPrompt);assert.equal((await h.send(undefined,'tvState',{token,captionRevision:r})).room.caption.prompt,oldPrompt);}assert.deepEqual(h.row(),old);const match=(await h.send('h','state')).room.caption.match;for(const p of users){assert.equal((await h.send(p,'captionMediaReady',{captionRevision:7,match,gameRound:1,photo:id,ready:true})).status,200);}
 assert.ok((await h.send('h','state',{captionRevision:7})).room.caption.deadline);
 await h.send('h','captionSubmit',{captionRevision:7,match,gameRound:1,text:'private test'});assert.ok(!JSON.stringify((await h.send(undefined,'tvState',{token,captionRevision:7})).room).includes('private test'));
});
test('100 revision8 simulations preserve readiness, opaque current photo only, historical pin, anonymous vote, media retry',()=>{let touched=0;for(let i=1;i<=100;i++){let s=createVisualCaption(users,'party',3,1000,rng(i),8);for(let n=1;n<=3;n++){const photo=s.visual.ids[n-1],project=()=>captionView(s,undefined,1);if(photo===id){assert.equal(project().visual.photo.file,file);assert.equal(project().prompt,newPrompt);touched++;}assert.equal(s.deadline,null);s=moveCaption(s,'b','captionMediaReady',{photo,ready:false},1000);assert.equal(s.deadline,null);for(const user of users){s=moveCaption(s,user,'captionMediaReady',{photo,ready:true},1000);}assert.ok(s.deadline);for(const user of users)s=moveCaption(s,user,'captionSubmit','private-'+user,1000,rng(i));assert.equal(project().entries,undefined);for(const user of users)s=moveCaption(s,user,'captionVote',s.entries.find(x=>x.seat!==user).id,1000);assert.equal(s.phase,'reveal');assert.ok(project().entries.every(x=>!('seat' in x)));if(n<3)s=moveCaption(s,'h','captionNext',null,1000);}}assert.ok(touched>0);});

test('combined V50 capabilities remain independent: Catalog52, Caption8 and Party26',async()=>{
 const h=harness();
 for(const [i,p] of users.entries())await h.send(p,i?'join':'create',{name:p,svoyakCatalog:52});
 for(const p of users)await h.send(p,'ready',{ready:true,captionRevision:8,svoyakCatalog:52});
 const modern=await h.send('h','state',{svoyakCatalog:52});
 assert.equal(modern.status,200);assert.equal(modern.room.captionBankRevision,8);
 assert.equal(modern.room.captionRevision8Ready,true);assert.equal(modern.room.svoyakCatalog52Ready,true);
 const previousQuiz=await h.send('a','state',{svoyakCatalog:51});
 assert.equal(previousQuiz.room.captionRevision8Ready,true);assert.equal(previousQuiz.room.svoyakCatalog52Ready,undefined);
 const previousCaption=await h.send('a','state',{svoyakCatalog:52,captionRevision:7});
 assert.equal(previousCaption.room.captionBankRevision,7);assert.equal(previousCaption.room.captionRevision8Ready,undefined);assert.equal(previousCaption.room.svoyakCatalog52Ready,true);
 const stored=h.row();assert.equal(stored.state.players.every(p=>p.captionV8&&p.svoyakV52),true);
 await h.send('b','ready',{ready:true,captionRevision:7,svoyakCatalog:52});
 let q=await h.send('h','state',{svoyakCatalog:52});assert.equal(q.room.captionRevision8Ready,false);assert.equal(q.room.svoyakCatalog52Ready,true);
 await h.send('b','ready',{ready:true,captionRevision:8,svoyakCatalog:51});
 q=await h.send('h','state',{svoyakCatalog:52});assert.equal(q.room.captionRevision8Ready,true);assert.equal(q.room.svoyakCatalog52Ready,false);
});
