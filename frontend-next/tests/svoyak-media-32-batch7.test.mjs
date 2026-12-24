import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {media32Batch7,media32Batch7Contexts} from '../../supabase/functions/myday-svoyak/bank/media-32-batch7.ts';
import {localMedia32Batch7} from '../src/games/local-media-32-batch7.ts';
const manifest=JSON.parse(readFileSync(new URL('../../docs/tusnya-v16-media-batch7-manifest.json',import.meta.url)));
const base=new URL('../public/svoyak/',import.meta.url);
const normalizeUrl=s=>decodeURIComponent(s.split('?')[0]).toLowerCase().replaceAll('_',' ');
const norm=s=>s.normalize('NFKC').toLowerCase().replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
test('45 curated real licensed files across nine complete five-tier themes, exact mirrors',()=>{
 assert.equal(manifest.records.length,45);assert.equal(Object.keys(media32Batch7).length,9);assert.equal(new Set(manifest.records.map(r=>r.sha256)).size,45);assert.equal(new Set(manifest.records.map(r=>normalizeUrl(r.source))).size,45);assert.equal(new Set(manifest.records.map(r=>norm(r.clue))).size,45);
 for(const prefix of ['', '-batch2','-batch3','-batch4','-batch5','-batch6']){const source=new URL('../../docs/tusnya-v16-media'+prefix+'-manifest.json',import.meta.url);if(existsSync(source)){const old=JSON.parse(readFileSync(source));assert.equal(manifest.records.filter(a=>old.records.some(b=>normalizeUrl(a.source)===normalizeUrl(b.source)||a.sha256===b.sha256||norm(a.clue)===norm(b.clue))).length,0);}}
 for(const [theme,rows] of Object.entries(media32Batch7)){
  assert.equal(rows.length,5);assert.deepEqual(rows.map(r=>r.tier),[1,2,3,4,5]);assert.ok(['party','smart'].includes(media32Batch7Contexts[theme]));
  assert.deepEqual(localMedia32Batch7[theme].map(({tier,q:{answer,...q}})=>({tier,q})),rows);
  for(const {tier,q} of rows){const file=q.photo||q.media?.file;assert.match(file,/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp4|mp3)$/);const m=manifest.records.find(a=>a.file===file);assert.ok(m);assert.equal(m.theme,theme);assert.equal(m.tier,tier);assert.equal(m.answer,q.choices[q.correct]);assert.equal(m.clue,q.prompt);assert.equal(new Set(q.choices).size,4);assert.ok(m.author&&q.credit&&q.explanation&&q.alt);assert.match(q.source,/https:\/\/commons\.wikimedia\.org\//);assert.match(q.license,/https?:\/\/creativecommons\.org\//);const bytes=readFileSync(new URL(file,base));assert.equal(bytes.length,m.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256);
   if(q.photo){assert.ok(m.width>100&&m.height>100);assert.equal(bytes.subarray(8,12).toString(),'WEBP')}else{assert.ok(m.duration>=1&&m.duration<12);assert.ok(['audio','video'].includes(q.media.kind));assert.equal(q.media.kind,m.kind);assert.equal(q.media.variant,m.playbackVariant);if(q.media.variant==='reverse')assert.match(m.edit,/input interval selected before reversing/)}
   if(m.trendReference){assert.match(m.relationship,/contextual reference, not original meme/);assert.ok(m.trendPeriod&&q.reference);assert.match(q.explanation,/не (оригинальн|является)/i);}
  }
 }
 assert.equal(manifest.records.filter(a=>a.kind==='photo').length,15);assert.equal(manifest.records.filter(a=>a.kind==='video').length,20);assert.equal(manifest.records.filter(a=>a.kind==='audio').length,10);assert.ok(manifest.records.filter(a=>a.kind==='audio').every(x=>x.relationship.includes('nonmusical')));
 assert.equal(manifest.records.filter(a=>a.playbackVariant==='reverse').length,5);assert.equal(manifest.records.filter(a=>a.originalFormat==='.gif').length,2);assert.equal(manifest.records.filter(a=>a.trendReference).length,3);assert.equal(manifest.records.filter(a=>a.anticipation).length,2);assert.ok(manifest.records.filter(a=>a.anticipation).every(a=>a.edit.includes('freezes before')));
});
