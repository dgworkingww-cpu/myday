import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {SPY_PHOTOS,remainingSpyPhotos,drawSpyPhoto,makeSpyPhotoDeal,visibleSpyPhoto} from '../src/games/spy-photo-deck.ts';
const path=new URL('../public/tusnya/spy-locations/',import.meta.url);
test('only exact five independent approved media bytes; neither hold, no semantic file names',()=>{
 assert.equal(SPY_PHOTOS.length,5);assert.deepEqual(new Set(SPY_PHOTOS.map(s=>s.label)),new Set(['Боулинг','Тренажёрный зал','Радиостудия','Кухня ресторана','Деревянный домик']));
 // Only five approved assets plus the explicit public attribution manifest.
 assert.deepEqual(readdirSync(path).sort(),[...SPY_PHOTOS.map(x=>x.file),'credits.json'].sort());
 const credits=JSON.parse(readFileSync(new URL('credits.json',path),'utf8'));assert.equal(credits.type,'real public location photographs for optional Spy game; not a current meme bank');assert.equal(credits.assets.length,5);
 assert.equal(new Set(credits.assets.map(x=>x.file)).size,5);
 for(const s of SPY_PHOTOS){const c=credits.assets.find(x=>x.file===s.file);assert.ok(c);assert.equal(c.sha256,s.sha256);assert.equal(c.source,s.source);assert.equal(c.license,s.license);assert.equal(c.author,s.author);assert.ok(c.date.startsWith(s.date));assert.match(c.changes,/converted to WebP/);}

 for(const s of SPY_PHOTOS){assert.match(s.file,/^s-[a-f0-9]{14}\.webp$/);assert.equal(createHash('sha256').update(readFileSync(new URL(s.file,path))).digest('hex'),s.sha256);assert.ok(s.source.startsWith('https://commons.wikimedia.org/wiki/File:'));assert.ok(s.license.startsWith('https://creativecommons.org/'));assert.equal(new Set(s.roles).size,10);assert.equal(new Set(s.cues).size,3)}
});
test('all five scenes once, exact exhaustion no quiet fallback',()=>{let seen=[];for(let i=0;i<5;i++){const scene=drawSpyPhoto(seen,()=>0);assert.ok(scene&&!seen.includes(scene.id));seen.push(scene.id);assert.equal(remainingSpyPhotos(seen).length,4-i)}assert.equal(drawSpyPhoto(seen),undefined);assert.equal(remainingSpyPhotos(seen).length,0)});
test('many player counts and seeded rolls exactly one spy, unique civilian roles',()=>{for(const scene of SPY_PHOTOS)for(let n=3;n<=10;n++)for(let seed=0;seed<25;seed++){let x=seed+1;const rng=()=>{x=(x*16807)%2147483647;return x/2147483647};const deal=makeSpyPhotoDeal(scene,n,rng);assert.equal(deal.roles.length,n);assert.equal(deal.roles[deal.spy],'Шпион');assert.equal(deal.roles.filter(v=>v==='Шпион').length,1);assert.equal(new Set(deal.roles).size,n);assert.ok(deal.roles.every(v=>v==='Шпион'||scene.roles.includes(v)))}assert.equal(makeSpyPhotoDeal(SPY_PHOTOS[0],2),null);assert.equal(makeSpyPhotoDeal(SPY_PHOTOS[0],11),null)});
test('photo, source, alt and cues exposed only to current civilian or final reveal; spy or all public phases null',()=>{for(const scene of SPY_PHOTOS)for(let spy=0;spy<10;spy++)for(let seat=0;seat<10;seat++){assert.equal(visibleSpyPhoto(scene,'role',seat,spy),seat===spy?null:scene);for(const phase of ['setup','photo-loading','photo-error','handoff','discussion','vote-handoff','vote'])assert.equal(visibleSpyPhoto(scene,phase,seat,spy),null);assert.equal(visibleSpyPhoto(scene,'result',seat,spy),scene)}});
