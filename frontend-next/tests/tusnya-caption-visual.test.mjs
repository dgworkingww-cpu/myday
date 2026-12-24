import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {captionScenes} from '../src/games/caption-visual-data.ts';
import {captionPool,captionCount,drawCaptionRounds} from '../src/games/caption-visual-model.ts';
const ids=rs=>rs.map(r=>r.scene.id);
test('20 real existing licensed photos with exact integrity, credit, natural dimensions and dated provenance',()=>{
 assert.equal(captionScenes.length,20);assert.equal(new Set(captionScenes.map(s=>s.id)).size,20);assert.equal(new Set(captionScenes.map(s=>s.file)).size,20);assert.equal(new Set(captionScenes.map(s=>s.sha256)).size,20);
 for(const a of captionScenes){assert.match(a.file,/^media\/v16\/m-[a-f0-9]{14}\.webp$/);const bytes=readFileSync(new URL('../public/svoyak/'+a.file,import.meta.url));assert.equal(bytes.subarray(8,12).toString(),'WEBP');assert.equal(bytes.length,a.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256);assert.ok(a.author&&a.credit&&a.date&&a.edit&&a.alt&&a.width>100&&a.height>100);assert.match(a.source,/^https:\/\/commons\.wikimedia\.org\//);assert.match(a.license,/^https?:\/\/creativecommons\.org\//);assert.match(a.relationship,/authentic photograph/);assert.ok(Object.values(a.prompts).every(p=>!p.includes('Воображаемый кадр')));}
 assert.equal(captionScenes.filter(s=>s.date.includes('2026')).length,19);
});
test('strict mood and multi-topic filters, no 18+ or holiday spill into mix',()=>{
 for(const mood of ['party','memes','smart','spicy','holiday']){const deck=captionPool(mood);assert.ok(deck.length>=5,mood);assert.ok(deck.every(r=>r.prompt===r.scene.prompts[mood]));}
 const mix=captionPool('mix');assert.ok(mix.length>=10);assert.ok(mix.every(r=>r.scene.tag!=='holiday'&&[r.scene.prompts.party,r.scene.prompts.memes,r.scene.prompts.smart].includes(r.prompt)));assert.ok(captionPool('party',['food','tech']).every(r=>['food','tech'].includes(r.scene.tag)));assert.equal(captionPool('holiday',['tech']).length,0);
});
test('history exhaustion is explicit and repeats cannot duplicate a photo inside a match',()=>{
 const all=captionPool('mix');const seen=ids(all.slice(0,5));const chosen=drawCaptionRounds('mix',[],seen,5,false,()=>0.5);assert.equal(chosen.length,5);assert.ok(ids(chosen).every(id=>!seen.includes(id)));assert.equal(new Set(ids(chosen)).size,5);
 const full=ids(all);assert.equal(captionCount('mix',[],full,false).available,0);assert.deepEqual(drawCaptionRounds('mix',[],full,3,false),[]);const repeat=drawCaptionRounds('mix',[],full,5,true,()=>0.4);assert.equal(repeat.length,5);assert.equal(new Set(ids(repeat)).size,5);const fresh=all.at(-1).scene.id;const mixed=drawCaptionRounds('mix',[],full.filter(id=>id!==fresh),3,true);assert.equal(mixed[0].scene.id,fresh);
});
