import test from 'node:test';
import assert from 'node:assert/strict';
import {create,apply,view,normalize} from '../../supabase/functions/myday-svoyak/engine.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {arenaDeck} from '../../supabase/functions/myday-svoyak/arena.ts';
import {createHub,readCreate,mutateHub} from '../../supabase/functions/tusnya-hub/engine.ts';
import {launchSvoyak,mutateSvoyak,svoyakView,advanceSvoyak} from '../../supabase/functions/tusnya-hub/svoyak-adapter.ts';
const now=1000,players=['h','a','b'],rules={...parseArenaRules({size:3,twists:false}),pack:'mix',context24:'party',themes24:[],topics:[],catalog:54,artwork:true,variety:true};
const d=arenaDeck(11,0,rules),cell=5,f='hybrid/qa17-03.webp',key='0:5:'+f;
function setup(sync=true){let r=create('h','Host',3,0,rules,11);if(sync)r.mediaSync=1;for(const a of players.slice(1))r=apply(r,a,{type:'join',name:a},d,now).room;r=apply(r,'h',{type:'start'},d,now).room;return apply(r,'h',{type:'pick',round:0,cell},d,now).room;}
const mv=(r,a,type,x={},t=now)=>apply(r,a,{type,round:0,cell,...x},d,t);
const v=(r,a='h',t=now)=>view(r,d,a,'ABC234',0,t);
test('new negotiated shared engine gates real hybrid photo and never starts until all three seats; old no flag retains old behavior',()=>{
 let r=setup();assert.equal(v(r).question.photo,f);assert.deepEqual(v(r).mediaGate,{key,ready:0,total:3,expiresAt:61000,ownReady:false});assert.equal(v(r).deadline,0);assert.equal(v(r).question.correct,undefined);
 assert.ok(mv(r,'h','read-done',{mediaKey:key}).error);assert.ok(mv(r,'a','read-done',{mediaKey:key}).error);assert.ok(mv(r,'b','buzz',{window:1}).error);assert.ok(mv(r,'observer','media-ready',{mediaKey:key,ready:true}).error);
 assert.ok(mv(r,'a','media-ready',{mediaKey:'stale',ready:true}).error);assert.ok(mv(r,'a','media-ready',{mediaKey:key,ready:true,cell:4}).error);
 for(const a of players){r=mv(r,a,'media-ready',{mediaKey:key,ready:true}).room;assert.equal(mv(r,a,'media-ready',{mediaKey:key,ready:true}).changed,false);}
 assert.equal(v(r).mediaGate.ready,3);assert.equal(v(r,'observer').mediaGate.ownReady,undefined);assert.equal(v(r).deadline,0);assert.ok(mv(r,'h','read-done',{mediaKey:'stale'}).error);
 r=mv(r,'h','read-done',{mediaKey:key},now+5000).room;assert.equal(v(r).deadline,now+5000+rules.buzz*1000);assert.equal(v(r).mediaGate,undefined);assert.ok(mv(r,'h','media-skip',{mediaKey:key}).error);assert.ok(mv(r,'a','media-ready',{mediaKey:key,ready:true}).error);
 const old=setup(false);assert.equal(v(old).mediaGate,undefined);assert.equal(v(old).mediaSync,undefined);assert.equal(mv(old,'h','read-done').changed,true);
});
test('neutral current-only skip and 60s timeout do not penalize; no timeout on old room',()=>{
 let r=setup();const scores=r.players.map(p=>p.points);assert.ok(mv(r,'a','media-skip',{mediaKey:key}).error);assert.ok(mv(r,'h','media-skip',{mediaKey:'stale'}).error);
 const skip=mv(r,'h','media-skip',{mediaKey:key}).room;assert.equal(skip.phase,'reveal');assert.equal(skip.clue.outcome,'missed');assert.deepEqual(skip.players.map(p=>p.points),scores);assert.equal(v(skip).mediaGate,undefined);
 r=mv(r,'h','media-ready',{mediaKey:key,ready:true}).room;assert.equal(normalize(r,d,60999),false);assert.equal(normalize(r,d,61000),true);assert.equal(r.phase,'reveal');assert.equal(r.clue.outcome,'missed');assert.deepEqual(r.players.map(p=>p.points),scores);
 const old=setup(false);assert.equal(normalize(old,d,1000000),false);assert.equal(old.reading,true);
});
function select(caps){let r=createHub('h',readCreate({name:'Host',max:3}));const m=(a,action,x={})=>r=mutateHub(r,a,{action,...x},now);for(const a of players.slice(1))m(a,'join',{name:a});for(const [i,a] of players.entries())m(a,'ready',{ready:true,svoyakCatalog:54,...(caps[i]?{mediaSyncProtocol:1}:{})});m('h','poll',{games:['svoyak']});for(const a of players)m(a,'vote',{poll:r.poll.id,vote:'svoyak'});m('h','resolve',{poll:r.poll.id});m('observer','join',{role:'observer'});return r;}
const launch=(r,sync)=>launchSvoyak(r,{mood:'party',svoyakCatalog:54,rules:{size:3,twists:false},...(sync?{mediaSyncProtocol:1}:{})},now,()=>11/4294967296);
const hm=(r,a,move,x={})=>mutateSvoyak(r,a,'svoyakAction',{match:r.pollNumber,round:0,cell,move,svoyakCatalog:54,mediaSyncProtocol:1,...x},now);
test('Hub mixed capabilities cannot silently create new gate; all-capable match uses shared engine, observer read only; old launch works',()=>{
 assert.throws(()=>launch(select([true,true,false]),true),e=>e.code==='UPDATE_REQUIRED');
 let r=launch(select([true,true,true]),true);r=hm(r,'h','pick');assert.equal(r.active.svoyak.mediaSync,1);const q=svoyakView(r,'observer','ABC234',0,now);assert.equal(q.mediaGate.key,key);assert.equal(q.mediaGate.ownReady,undefined);assert.equal(q.question.correct,undefined);assert.equal(q.question.source,undefined);assert.equal(r.active.svoyakMedia,undefined);
 assert.throws(()=>hm(r,'a','media-ready',{mediaKey:key,ready:true,mediaSyncProtocol:undefined}),e=>e.code==='UPDATE_REQUIRED');assert.throws(()=>hm(r,'h','read-done',{mediaKey:key}),e=>e.code==='BAD_MOVE');assert.throws(()=>hm(r,'observer','media-ready',{mediaKey:key,ready:true}),e=>e.code==='OBSERVER_ONLY');
 for(const a of players)r=hm(r,a,'media-ready',{mediaKey:key,ready:true});assert.equal(svoyakView(r,'h','ABC234',0,now).mediaGate.ready,3);const done=hm(r,'h','read-done',{mediaKey:key});assert.equal(done.active.svoyak.reading,undefined);
 const timed=advanceSvoyak(r,61000);assert.equal(timed.active.svoyak.clue.outcome,'missed');assert.deepEqual(timed.active.svoyak.players.map(p=>p.points),[0,0,0]);
 let old=launch(select([true,true,false]),false);old=hm(old,'h','pick',{mediaSyncProtocol:undefined});assert.equal(svoyakView(old,'h','ABC234',0,now).mediaGate,undefined);assert.equal(hm(old,'h','read-done',{mediaSyncProtocol:undefined}).active.svoyak.reading,undefined);
});
