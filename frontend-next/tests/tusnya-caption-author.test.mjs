import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validCaption,addCaption,captionAuthorTarget,addCaptionGuess,captionAuthorOutcome} from '../src/games/caption-pair-model.ts';
const entries=[{owner:2,text:'Хлеб'},{owner:0,text:'Мем'},{owner:1,text:'Соль'}];
test('author mode accepts one short caption; every randomized cycle assigns exactly one foreign caption',()=>{
 assert.equal(validCaption('author',' Хлеб ',''),true);assert.deepEqual(addCaption([],3,0,'author',' Хлеб ',''),[{owner:0,text:'Хлеб'}]);
 for(let n=3;n<=10;n++){const rows=Array.from({length:n},(_,i)=>({owner:(i+2)%n,text:String(i)}));const targets=rows.map(({owner})=>captionAuthorTarget(rows,n,owner));assert.ok(targets.every((t,i)=>t.owner!==rows[i].owner));assert.equal(new Set(targets.map(t=>t.owner)).size,n);}
 assert.equal(captionAuthorTarget(entries.slice(0,2),3,0),undefined);assert.equal(captionAuthorTarget([{owner:0,text:'a'},{owner:0,text:'b'},{owner:1,text:'c'}],3,0),undefined);
});
test('guesses are one per participant; invalid/self choices rejected, reveal waits for all',()=>{
 assert.equal(addCaptionGuess([],entries,3,0,0),null);assert.equal(addCaptionGuess([],entries,3,0,4),null);const a=addCaptionGuess([],entries,3,0,1);assert.equal(addCaptionGuess(a,entries,3,0,2),null);assert.equal(captionAuthorOutcome(a,entries,3),null);
 const b=addCaptionGuess(a,entries,3,1,0);const c=addCaptionGuess(b,entries,3,2,-1);assert.deepEqual(captionAuthorOutcome(c,entries,3),{correct:[0],guessed:2});
 assert.equal(captionAuthorOutcome([{voter:0,choice:0},{voter:1,choice:2},{voter:2,choice:1}],entries,3),null);
});
test('identical anonymous captions credit any possible foreign author, never own; all abstain zero',()=>{
 const same=[{owner:0,text:' Сон '},{owner:1,text:'СОН'},{owner:2,text:'Сон'}];
 assert.deepEqual(captionAuthorOutcome([{voter:0,choice:2},{voter:1,choice:0},{voter:2,choice:1}],same,3),{correct:[0,1,2],guessed:3});
 assert.deepEqual(captionAuthorOutcome([0,1,2].map(voter=>({voter,choice:-1})),entries,3),{correct:[],guessed:0});
});
