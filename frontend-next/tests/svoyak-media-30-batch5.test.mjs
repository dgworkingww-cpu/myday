import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {media30Batch5,media30Batch5Contexts} from '../../supabase/functions/myday-svoyak/bank/media-30-batch5.ts';
import {localMedia30Batch5} from '../src/games/local-media-30-batch5.ts';
const manifest=JSON.parse(readFileSync(new URL('../../docs/tusnya-v16-media-batch5-manifest.json',import.meta.url)));
const base=new URL('../public/svoyak/',import.meta.url);
const normalizeUrl=s=>decodeURIComponent(s.split('?')[0]).toLowerCase().replaceAll('_',' ');
test('40 curated actual licensed files across eight complete 5-tier themes, exact mirrors',()=>{
 assert.equal(manifest.records.length,40);assert.equal(Object.keys(media30Batch5).length,8);assert.equal(new Set(manifest.records.map(r=>r.sha256)).size,40);assert.equal(new Set(manifest.records.map(r=>normalizeUrl(r.source))).size,40);
 for(const prefix of ['', '-batch2','-batch3','-batch4']){const source=new URL('../../docs/tusnya-v16-media'+prefix+'-manifest.json',import.meta.url);if(existsSync(source)){const old=JSON.parse(readFileSync(source));assert.equal(manifest.records.filter(a=>old.records.some(b=>normalizeUrl(a.source)===normalizeUrl(b.source)||a.sha256===b.sha256)).length,0);}}
 for(const [theme,rows] of Object.entries(media30Batch5)){
  assert.equal(rows.length,5);assert.deepEqual(rows.map(r=>r.tier),[1,2,3,4,5]);assert.ok(['party','memes','smart'].includes(media30Batch5Contexts[theme]));
  assert.deepEqual(localMedia30Batch5[theme].map(({tier,q:{answer,...q}})=>({tier,q})),rows);
  for(const {tier,q} of rows){const file=q.photo||q.media?.file;assert.match(file,/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp4)$/);const m=manifest.records.find(a=>a.file===file);assert.ok(m);assert.equal(m.theme,theme);assert.equal(m.tier,tier);assert.equal(m.answer,q.choices[q.correct]);assert.equal(m.clue,q.prompt);assert.equal(new Set(q.choices).size,4);assert.ok(m.author&&q.credit&&q.explanation&&q.alt);assert.match(q.source,/https:\/\/commons\.wikimedia\.org\//);assert.match(q.license,/https?:\/\/creativecommons\.org\//);const bytes=readFileSync(new URL(file,base));assert.equal(bytes.length,m.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256);if(q.photo){assert.ok(m.width>100&&m.height>100);assert.equal(bytes.subarray(8,12).toString(),'WEBP')}else{assert.ok(m.duration>=1&&m.duration<12);assert.equal(q.media.kind,'video');assert.equal(q.media.variant,m.playbackVariant);}
   if(media30Batch5Contexts[theme]==='memes'){assert.match(m.relationship,/illustrative reference; not original meme/);assert.ok(m.trendReference&&m.trendPeriod&&q.reference);assert.match(q.explanation,/не (исходн|та|кадр|вирусн)/i)}
  }
 }
 assert.equal(manifest.records.filter(a=>a.kind==='photo').length,25);assert.equal(manifest.records.filter(a=>a.stillKind==='photograph').length,20);assert.equal(manifest.records.filter(a=>a.kind==='video').length,15);
 assert.equal(manifest.records.filter(a=>a.playbackVariant==='reverse').length,5);assert.equal(manifest.records.filter(a=>a.originalFormat==='.gif').length,2);
});
