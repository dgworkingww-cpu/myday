import {attachTrustedMatch} from '../../supabase/functions/tusnya-hub/engine.ts';
async function historical(h,actor,request,revision){
 const denied=await h.send(actor,'launch',request);assert.equal(denied.code,'UPDATE_REQUIRED');const row=h.row();assert.equal(row.state.phase,'selected');
 const state=attachTrustedMatch(row.state,'caption','poll-'+row.state.pollNumber);state.active.caption=createVisualCaption(state.players.map(p=>p.seat),request.mood,request.total,1000,()=>0,revision);
 (h.replaceForTest??h.replace)({...row,state,rev:row.rev+1});return h.send(actor,'state',request.captionRevision===undefined&&revision===4?{captionRevision:undefined}:{});
}
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {captionPool,drawCaptionRounds} from '../src/games/caption-visual-model.ts';
import {localCaptionPool,drawLocalCaptionRounds} from '../src/games/caption-meme-integrity.ts';
import {visualDeck,captionScenesForRevision} from '../../supabase/functions/tusnya-hub/caption-visual-engine.ts';
import {createVisualCaption,captionView,moveCaption,advanceCaption} from '../../supabase/functions/tusnya-hub/caption-engine.ts';
import {createHubHandler} from '../../supabase/functions/tusnya-hub/api.ts';
const gate=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/caption5/approved.json',import.meta.url),'utf8'));
const sceneId=gate.beforePayload.sceneId,oldPrompt=gate.beforePrompt,newPrompt=gate.afterPrompt,quarantined='caption-photo-v21-punch',seats=['p1','p2','p3'];
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const keys=rows=>rows.map(x=>[x.scene.id,x.prompt]);const wanted=(id,p)=>id===sceneId&&p===oldPrompt?newPrompt:p;
test('exact independently gated single photo prompt replacement, original bytes and source unchanged',()=>{
 assert.equal(gate.decision,'pass');assert.ok(gate.weightedScore>=8);
 const original=captionScenesForRevision(4).find(x=>x.id===sceneId);assert.equal(original.prompts.smart,oldPrompt);
 assert.equal(original.source,gate.afterSource);
 const bytes=readFileSync(new URL('../public/svoyak/'+original.file,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),gate.sourceVerification.mediaSha256);assert.equal(original.sha256,gate.sourceVerification.mediaSha256);
 assert.deepEqual(captionScenesForRevision(5),captionScenesForRevision(4));
 assert.ok(!captionScenesForRevision(5).some(x=>x.id===quarantined));
 for(const mood of ['party','memes','smart','spicy','holiday']){
  const old=captionPool(mood,[],4),latest=captionPool(mood,[],5);
  assert.deepEqual(keys(latest),keys(old).map(([id,p])=>[id,wanted(id,p)]));
  const local=localCaptionPool(mood==='memes'?'reactions':mood,[],5);
  assert.deepEqual(keys(local),keys(latest));
 }
 assert.notEqual(localCaptionPool('memes')[0]?.scene.id,sceneId); // actual original meme feed is separate.
});
test('all six moods ×100 seeds: exact old v4 draw, new v5 prompt parity and quarantine, 600 deterministic sessions',()=>{
 let touched=0;for(const mood of ['party','memes','smart','spicy','holiday','mix']){
 const n=Math.min(6,captionPool(mood,[],4).length);
 for(let i=1;i<=100;i++){const old=visualDeck(mood,n,rng(i),4),next=visualDeck(mood,n,rng(i),5);assert.deepEqual(keys(next),keys(old).map(([id,p])=>[id,wanted(id,p)]));assert.deepEqual(keys(next),keys(drawCaptionRounds(mood,[],[],n,true,rng(i),5)));assert.deepEqual(keys(next),keys(drawLocalCaptionRounds(mood==='memes'?'reactions':mood,[],[],n,true,rng(i),5)));assert.ok(next.every(x=>x.scene.id!==quarantined));for(const x of next)if(x.scene.id===sceneId&&x.prompt===newPrompt)touched++;const r=createVisualCaption(seats,mood,n,1000,rng(i),5);assert.equal(r.visual.revision,5);const historic=createVisualCaption(seats,mood,n,1000,rng(i),4);assert.deepEqual(r.visual.ids,historic.visual.ids);assert.deepEqual(r.prompts,historic.prompts.map((p,j)=>wanted(historic.visual.ids[j],p)));}
 }assert.ok(touched>5);
});
function harness(){let row;let now=1000;const store={async health(){return true},async admit(){return true},async create(_c,state){return row={state:structuredClone(state),rev:0,expires_at:'2099-01-01T00:00:00Z'}},async read(){return structuredClone(row)},async cas(_c,rev,state){if(rev!==row.rev)return null;return row={...row,state:structuredClone(state),rev:row.rev+1}}};const handler=createHubHandler({store,now:()=>now,code:()=> 'ABC234',authenticate:async raw=>raw});const send=async(a,action,extra={})=>{const r=await handler(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({action,code:'ABC234',initData:a,adultProtocol:1,captionProtocol:1,captionVisualProtocol:1,captionRevision:5,svoyakCatalog:42,partyBankRevision:20,...extra})}));return {status:r.status,...await r.json()}};return {send,row:()=>structuredClone(row),replace:r=>row=structuredClone(r),time:x=>now=x};}
const users=['h','a','b'];
async function select(h,mixed=false){for(const [i,p] of users.entries())await h.send(p,i?'join':'create',{name:p});for(const p of users)await h.send(p,'ready',{ready:true,captionRevision:mixed&&p==='b'?undefined:5});let q=await h.send('h','state');q=await h.send('h','poll',{games:['caption'],rev:q.room.rev});for(const p of users)await h.send(p,'vote',{poll:q.room.poll.id,vote:'caption'});q=await h.send('h','state');return h.send('h','resolve',{poll:q.room.poll.id,rev:q.room.rev});}
test('mixed client negotiation: modern v5 explicit and all ready, no silent fallback; old client fresh visual denied; pinned v4 unchanged',async()=>{
 const h=harness();let q=await select(h,true);assert.equal(q.room.captionBankRevision,5);assert.equal(q.room.captionRevision5Ready,false);q=await h.send('h','launch',{rev:q.room.rev,mood:'smart',total:3,captionVisual:true,captionVisualRevision:5});assert.equal(q.code,'UPDATE_REQUIRED');assert.equal(h.row().state.phase,'selected');q=await h.send('h','state',{captionRevision:undefined});assert.equal(q.room.captionBankRevision,4);assert.equal(q.room.captionRevision5Ready,undefined);q=await historical(h,'h',{rev:q.room.rev,mood:'smart',total:3,captionVisual:true,captionVisualRevision:4,captionRevision:undefined},4);assert.equal(q.status,200);assert.equal(h.row().state.active.caption.visual.revision,4);assert.ok(h.row().state.active.caption.visual.ids.every(id=>id!==quarantined));
 const old=h.row();for(const actor of users){const p=await h.send(actor,'state');assert.equal(p.status,200);assert.equal(p.room.caption.prompt,old.state.active.caption.prompts[0]);}assert.deepEqual(h.row(),old);
});
test('actual HTTP v5 private answer, old/downgraded clients denied, existing adult and TV authority unchanged',async()=>{
 const h=harness();let q=await select(h);assert.equal(q.room.captionRevision5Ready,true);q=await h.send('h','tvPair',{rev:q.room.rev});const token=q.tvPair.token;q=await h.send('h','launch',{rev:q.room.rev,mood:'spicy',total:3,captionVisual:true,captionVisualRevision:5});assert.equal(q.code,'SPICY_CONSENT');q=await h.send('h','state');q=await historical(h,'h',{rev:q.room.rev,mood:'smart',total:3,captionVisual:true,captionVisualRevision:5},5);assert.equal(q.status,200);assert.equal(h.row().state.active.caption.visual.revision,5);
 const match=q.room.caption.match,photo=q.room.caption.visual.photo.id,A=(p,action,e={})=>h.send(p,action,{match,gameRound:1,...e});const old=await h.send('a','state',{captionRevision:undefined});assert.equal(old.status,409);assert.ok(old.room.captionHidden);assert.equal(old.room.caption,undefined);
 const prev=h.row();assert.equal((await A('a','captionMediaReady',{photo,ready:true,captionRevision:undefined})).status,409);assert.deepEqual(h.row(),prev);
 const legacyTv=await h.send(undefined,'tvState',{token,captionRevision:undefined});assert.equal(legacyTv.status,200);assert.equal(legacyTv.room.caption,undefined);const tv=await h.send(undefined,'tvState',{token});assert.equal(tv.room.caption.visual.photo.id,photo);assert.equal(tv.room.caption.visual.ownReady,undefined);assert.equal(tv.room.caption.entries,undefined);
 for(const p of users)await A(p,'captionMediaReady',{photo,ready:true});await A('h','captionSubmit',{text:'secret one'});assert.ok(!JSON.stringify((await h.send(undefined,'tvState',{token})).room).includes('secret one'));assert.ok(!JSON.stringify((await h.send('a','state')).room).includes('secret one'));
});
test('100 complete v5 matches: readiness, skip, timeout, anonymous voting, pinned prompts and revision',()=>{
 let rounds=0,skips=0;
 for(let i=1;i<=100;i++){const mood=['party','memes','smart','spicy','holiday','mix'][i%6];let now=1000;const r=rng(i);let state=createVisualCaption(seats,mood,3,now,r,5);const pinned=structuredClone(state);for(let n=1;n<=3;n++){rounds++;const id=state.visual.ids[n-1];assert.equal(state.visual.revision,5);assert.equal(captionView(state,undefined,i).prompt,pinned.prompts[n-1]);assert.equal(state.deadline,null);assert.throws(()=>moveCaption(state,seats[0],'captionSubmit','early',now),e=>e.code==='MEDIA_WAIT');for(const s of seats.slice(0,2))state=moveCaption(state,s,'captionMediaReady',{photo:id,ready:true},now);if((i+n)%7===0){state=moveCaption(state,seats[2],'captionMediaReady',{photo:id,ready:false},now);state=moveCaption(state,seats[0],'captionMediaSkip',null,now);skips++;}else if((i+n)%9===0){state=advanceCaption(state,state.visual.loadDeadline);skips++;}else{state=moveCaption(state,seats[2],'captionMediaReady',{photo:id,ready:true},now);assert.equal(state.deadline,now+60000);for(const s of seats)state=moveCaption(state,s,'captionSubmit','secret-'+s,now,r);assert.equal(captionView(state,undefined,i).entries,undefined);for(const s of seats){const own=state.entries.find(e=>e.seat===s);assert.throws(()=>moveCaption(state,s,'captionVote',own.id,now),e=>e.code==='BAD_INPUT');state=moveCaption(state,s,'captionVote',state.entries.find(e=>e.seat!==s).id,now);}assert.ok(captionView(state,undefined,i).entries.every(e=>!('seat' in e)));}assert.equal(state.phase,'reveal');assert.equal(captionView(state,undefined,i).visual.photo.id,id);assert.deepEqual(state.prompts,pinned.prompts);if(n<3){now++;state=moveCaption(state,seats[0],'captionNext',null,now);state=JSON.parse(JSON.stringify(state));assert.deepEqual(state.visual.ready,{});}}}
 assert.equal(rounds,300);assert.ok(skips>40);
});
