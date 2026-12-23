import test from "node:test";
import assert from "node:assert/strict";
import {importTracks,makePrivateRound,trackTitle,clipStart,wavClip,transformClip} from "../src/games/private-media.ts";
test("private files are bounded and real filename options stay distinct",()=>{
 const files=[new File(["x"],"Artist_One.mp3",{type:"audio/mpeg"}),new File(["x"],"Movie.mp4",{type:"video/mp4"}),new File(["x"],"Song.mp3",{type:"audio/mpeg"}),new File(["x"],"Song.wav",{type:"audio/wav"}),new File(["x"],"readme.txt",{type:"text/plain"})];
 const {tracks,rejected}=importTracks(files);
 assert.equal(tracks.length,3);assert.equal(rejected,2);assert.equal(trackTitle("Artist_One.mp3"),"Artist One");
 const rounds=makePrivateRound(tracks,"reverse");assert.equal(rounds.length,3);
 for(const round of rounds){assert.equal(round.choices.length,3);assert.ok(round.choices.some(t=>t.id===round.track.id));assert.equal(round.variant,round.track.kind==="video"?"original":"reverse");}
});
test("private original PCM processing reverses, bitcrushes, changes speed and writes valid WAV",()=>{
 const src=Float32Array.from({length:2000},(_,i)=>i/2000),rate=1000;
 const orig=transformClip([src],rate,"original",0,2);
 const rev=transformClip([src],rate,"reverse",0,2);
 assert.ok(orig[100]<orig[1000]&&rev[100]>rev[1000]);assert.equal(orig.length,rev.length);
 const crushed=transformClip([src],rate,"8bit",0,2);
 assert.notEqual(crushed[401],orig[401]);assert.equal(crushed[400],crushed[401]);
 assert.ok(transformClip([src],rate,"fast",0,2).length<orig.length);
 assert.ok(transformClip([src],rate,"slow",0,2).length>orig.length);
 const wav=wavClip(orig,rate),view=new DataView(wav);
 assert.equal(String.fromCharCode(...new Uint8Array(wav,0,4)),"RIFF");assert.equal(view.getUint32(24,true),rate);assert.equal(view.getUint32(40,true),orig.length*2);
 assert.equal(clipStart(5,.6),0);assert.ok(clipStart(70,.5)<=58);
});
