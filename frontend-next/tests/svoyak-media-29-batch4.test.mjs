import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {media29Batch4,media29Batch4Contexts} from '../../supabase/functions/myday-svoyak/bank/media-29-batch4.ts';
import {localMedia29Batch4} from '../src/games/local-media-29-batch4.ts';
const manifest=JSON.parse(readFileSync(new URL('../../docs/tusnya-v16-media-batch4-manifest.json',import.meta.url)));
const prior=new URL('../../docs/tusnya-v16-media-manifest.json',import.meta.url);
const base=new URL('../public/svoyak/',import.meta.url);
test('45 curated actual licensed media files across nine complete 5-tier themes, exact mirrors',()=>{
 assert.equal(manifest.records.length,45);assert.equal(Object.keys(media29Batch4).length,9);assert.equal(new Set(manifest.records.map(r=>r.sha256)).size,45);
 const prior2=new URL('../../docs/tusnya-v16-media-batch2-manifest.json',import.meta.url);
 for(const source of [prior,prior2])if(existsSync(source)){const old=JSON.parse(readFileSync(source));assert.equal(manifest.records.filter(a=>old.records.some(b=>a.source===b.source||a.sha256===b.sha256)).length,0);}
 for(const [theme,rows] of Object.entries(media29Batch4)){
  assert.equal(rows.length,5);assert.deepEqual(rows.map(r=>r.tier).sort(),[1,2,3,4,5]);assert.ok(['party','holiday','smart'].includes(media29Batch4Contexts[theme]));
  assert.deepEqual(localMedia29Batch4[theme].map(({tier,q:{answer,...q}})=>({tier,q})),rows);
  for(const {tier,q} of rows){const file=q.photo||q.media?.file;assert.match(file,/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp4|mp3)$/);const m=manifest.records.find(a=>a.file===file);assert.ok(m);assert.equal(m.theme,theme);assert.equal(m.tier,tier);assert.equal(m.answer,q.choices[q.correct]);assert.equal(m.clue,q.prompt);assert.equal(new Set(q.choices).size,4);assert.ok(m.author&&q.credit&&q.explanation&&q.alt);assert.match(q.source,/https:\/\/commons\.wikimedia\.org\//);assert.match(q.license,/https?:\/\/creativecommons\.org\//);const bytes=readFileSync(new URL(file,base));assert.equal(bytes.length,m.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256);if(q.photo){assert.ok(m.width>100&&m.height>100);assert.equal(bytes.subarray(8,12).toString(),'WEBP')}else{assert.ok(m.duration>=1&&m.duration<12);assert.ok(q.media.kind==='audio'||q.media.kind==='video');}
  if(m.relationship.includes('reconstruction')){assert.ok(/реконструкция|иллюстрация/i.test(q.explanation));assert.match(m.relationship,/not original/);}
  }
 }
 assert.equal(manifest.records.filter(a=>a.kind==='photo').length+manifest.records.filter(a=>a.kind==='audio').length+manifest.records.filter(a=>a.kind==='video').length,45);
});
