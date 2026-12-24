import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {VISUAL_ASSETS,VISUAL_THEMES} from '../src/games/visual-round-data.ts';
import {startVisual,visualReducer,visualQuestion,visualImages,visualOrder,visualLabels,visualReady,canSubmitVisual,visualToken} from '../src/games/visual-round-model.ts';
import {localMedia30Batch5} from '../src/games/local-media-30-batch5.ts';
import {localMedia29Batch4} from '../src/games/local-media-29-batch4.ts';
import {localMedia28Batch3} from '../src/games/local-media-28-batch3.ts';
const act=(s,type,extra={})=>visualReducer(s,{type,token:visualToken(s),...extra});
function load(s){const q=visualQuestion(s);for(const image of visualImages(q,s))s=act(s,'load',{image});return s;}
function correct(s){const q=visualQuestion(s);if(s.phase==='study'){s=load(s);s=act(s,'memorize');}s=load(s);if(q.kind==='match'){for(const l of q.labels){s=act(s,'choose',{image:l.image});s=act(s,'pair',{label:l.id});}}else for(const image of q.correct)s=act(s,'choose',{image});assert.ok(canSubmitVisual(q,s));return act(s,'submit');}
test('two complete five-tier themes, six formats / five different interaction families, 25 existing licensed assets only',()=>{
 const known=new Map(Object.values({...localMedia28Batch3,...localMedia29Batch4,...localMedia30Batch5}).flat().map(x=>[x.q.photo,x.q]));const files=new Set(),ids=new Set(),kinds=new Set();assert.equal(VISUAL_THEMES.length,2);assert.equal(Object.keys(VISUAL_ASSETS).length,25);
 for(const a of Object.values(VISUAL_ASSETS)){assert.match(a.file,/^media\/v16\/m-[a-f0-9]+\.webp$/);assert.ok(existsSync(new URL('../public/svoyak/'+a.file,import.meta.url)));assert.ok(!files.has(a.file));files.add(a.file);const source=known.get(a.file);assert.ok(source,a.file);for(const k of ['credit','source','license'])assert.equal(a[k],source[k]);assert.ok(a.alt.length>5);}
 for(const theme of VISUAL_THEMES){assert.deepEqual(theme.rounds.map(q=>q.tier),[1,2,3,4,5]);for(const q of theme.rounds){assert.ok(!ids.has(q.id));ids.add(q.id);kinds.add(q.kind);assert.ok(q.prompt&&q.explanation);assert.equal(new Set(q.images).size,q.images.length);assert.ok(q.images.every(id=>id in VISUAL_ASSETS));assert.ok(q.correct.every(id=>q.images.includes(id)));assert.equal(new Set(q.correct).size,q.correct.length);if(q.kind==='match')assert.deepEqual(q.labels.map(l=>l.image).sort(),[...q.images].sort());else if(q.kind==='order')assert.deepEqual([...q.correct].sort(),[...q.images].sort());else if(q.kind==='memory'){assert.equal(q.study.length,3);assert.ok(!q.study.includes(q.correct[0]));assert.ok(q.study.every(id=>q.images.includes(id)));}else if(q.kind==='multi')assert.equal(q.correct.length,2);else assert.equal(q.correct.length,1);}}
 assert.equal(ids.size,10);assert.equal(kinds.size,6);
});
test('100 full actual reducer rounds, every mechanic grades correctly, scores capped and stale actions ignored',()=>{
 for(const theme of VISUAL_THEMES)for(let seed=0;seed<50;seed++){
  let s=startVisual(theme.id,seed);assert.equal(s.score,0);assert.equal(visualReducer(s,{type:'start',theme:theme.id,seed:90}),s);
  for(let i=0;i<5;i++){const old=s,q=visualQuestion(s);assert.deepEqual(visualOrder(q,s),visualOrder(q,s));assert.equal(act(s,'submit'),s);s=correct(s);assert.equal(s.outcome,'correct');assert.equal(s.score,(i+1)*(i+2)/2*100);assert.equal(act(s,'submit'),s);assert.equal(act(s,'skip'),s);const result=s;s=act(s,'next');assert.equal(visualReducer(s,{type:'next',token:visualToken(result)}),s);assert.equal(visualReducer(s,{type:'skip',token:visualToken(old)}),s);}
  assert.equal(s.phase,'end');assert.equal(s.score,1500);assert.equal(s.won,5);
 }
});
test('wrong, skip, missing media, retries, incomplete pair and memory study gates are honest',()=>{
 let s=startVisual('food-frame',1);const q=visualQuestion(s),token=visualToken(s);assert.equal(visualReducer(s,{type:'choose',image:q.correct[0],token}),s);s=act(s,'error',{image:q.correct[0]});assert.ok(!visualReady(q,s));assert.equal(act(s,'submit'),s);s=act(s,'retry');assert.equal(s.failed.length,0);assert.equal(visualReducer(s,{type:'load',image:q.correct[0],token}),s);s=load(s);s=act(s,'choose',{image:q.images.find(id=>!q.correct.includes(id))});s=act(s,'submit');assert.equal(s.outcome,'wrong');assert.equal(s.score,0);
 s=act(s,'next');s=act(s,'skip');assert.equal(s.outcome,'skip');assert.equal(s.score,0);s=act(s,'next');const match=visualQuestion(s);s=load(s);s=act(s,'pair',{label:match.labels[0].id});assert.equal(Object.keys(s.pairs).length,0);s=act(s,'choose',{image:match.images[0]});s=act(s,'pair',{label:match.labels[0].id});assert.equal(canSubmitVisual(match,s),false);s=act(s,'choose',{image:match.images[1]});s=act(s,'pair',{label:match.labels[0].id});assert.equal(Object.keys(s.pairs).length,1);s=act(s,'reset');assert.equal(Object.keys(s.pairs).length,0);s=act(s,'skip');s=act(s,'next');s=act(s,'skip');s=act(s,'next');assert.equal(s.phase,'study');assert.equal(act(s,'memorize'),s);s=load(s);s=act(s,'memorize');assert.equal(s.phase,'answer');assert.equal(canSubmitVisual(visualQuestion(s),s),false);s=act(s,'skip');s=act(s,'next');assert.equal(s.phase,'end');assert.equal(s.score,0);
});
