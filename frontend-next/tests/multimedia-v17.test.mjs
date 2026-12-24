import test from 'node:test';
import assert from 'node:assert/strict';
import {initialMediaState,mediaReducer,clipWindow,validManifest,publicMedia,isOpaqueMediaPath,PHOTO_MODES,photoModeFor,effectAt,phaseLabel,pixelScale,pilotMedia} from '../src/games/multimedia-v16-model.ts';
import {uploadedAudioClue} from '../src/games/multimedia-v16-upload.ts';
import {readdirSync} from 'node:fs';
const reduce=(...actions)=>actions.reduce((s,type)=>mediaReducer(s,{type}),initialMediaState());
test('audio/video requires actual start + completion, pause/replay do not start timer or revoke already earned readiness',()=>{
 assert.equal(reduce('end').gate,false);assert.equal(reduce('externalReady').gate,true);assert.equal(reduce('ready','end').gate,false);assert.equal(reduce('ready','play','pause').gate,false);
 const done=reduce('ready','play','pause','play','end');assert.equal(done.gate,true);
 assert.equal(mediaReducer(done,{type:'play'}).gate,true);assert.equal(mediaReducer(done,{type:'error'}).gate,true);
 const initialError=reduce('ready','play','error');assert.equal(initialError.gate,false);
 assert.equal(mediaReducer(initialError,{type:'retry'}).gate,false);
 assert.equal(mediaReducer(mediaReducer(done,{type:'error'}),{type:'retry'}).gate,true);
});
test('photo advance/reset only before answer readiness; four levels and explicit unlock',()=>{
 assert.equal(reduce('advance','photoAnswer').gate,false);
 let s=reduce('photoReady','advance','advance','advance','advance');assert.equal(s.stage,3);assert.equal(s.gate,false);
 s=mediaReducer(s,{type:'resetPhoto'});assert.equal(s.stage,0);s=mediaReducer(s,{type:'photoAnswer'});assert.equal(s.gate,true);
 assert.equal(mediaReducer(s,{type:'advance'}).stage,0);assert.equal(mediaReducer(s,{type:'resetPhoto'}).stage,0);
});
test('all five photo modes actually occur in existing opaque assets and are deterministic, with nonidentical stages',()=>{
 const files=readdirSync(new URL('../public/svoyak/media/v16/',import.meta.url)).filter(x=>x.endsWith('.webp'));
 const modes=files.map(x=>pilotMedia({photo:'media/v16/'+x}).photoMode);
 assert.deepEqual(new Set(modes),new Set(PHOTO_MODES));
 for(const f of files){assert.equal(photoModeFor(f),photoModeFor('media/v16/'+f));}
 for(const m of PHOTO_MODES){assert.equal(effectAt(m,0),m);assert.equal(effectAt(m,3),'original');assert.equal(new Set([0,1,2,3].map(n=>phaseLabel(m,n))).size,4);}
 assert.deepEqual([0,1,2].map(pixelScale),[12,24,48]);
});
test('clip windows bounded; no invalid duration or unapproved assets',()=>{
 assert.deepEqual(clipWindow(21,8,7),{start:8,end:15});assert.deepEqual(clipWindow(5,99),{start:0,end:5});assert.deepEqual(clipWindow(100,999,99),{start:88,end:100});assert.equal(clipWindow(NaN),null);
 const sha='a'.repeat(64),a={id:sha.slice(0,24),type:'audio',file:'media-opaque/'+sha.slice(0,24)+'.mp3',source:'source name',license:'PD',credit:'artist/title',sha256:sha,size:100,duration:12,width:null,height:null,status:'verified-local-credit',date:'2026-12-24'};
 assert.ok(validManifest(a));assert.deepEqual(publicMedia(a),{id:a.id,kind:'audio',file:a.file,duration:12});assert.equal(publicMedia({...a,file:'media/secret-title.mp3'}),undefined);assert.equal(publicMedia({...a,status:'review'}),undefined);assert.equal(isOpaqueMediaPath('../secret'),false);
});
test('local audio transform requires explicit authorization before any decoder or object URL',async()=>{
 await assert.rejects(uploadedAudioClue({size:1,type:'audio/mp3'},false,'reverse'),/разрешение/);
 await assert.rejects(uploadedAudioClue({size:0,type:'audio/mp3'},true,'8bit'),/аудиофайл/);
});
