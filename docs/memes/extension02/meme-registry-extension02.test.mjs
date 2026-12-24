import test from 'node:test';
import assert from 'node:assert/strict';
import {memeRegistryQuestions} from '../../../supabase/functions/myday-svoyak/bank/meme-registry-bank.ts';
import {memeExtension02Questions as ext,memeExtension02Themes as themes,memeExtension02Context as context,memeExtension02Recency as recency} from './meme-registry-extension02.ts';
test('18 new families, distinct from all 98 base ids and exact normalized prompts',()=>{
 const all=[...memeRegistryQuestions,...ext];
 assert.equal(ext.length,18);
 assert.equal(new Set(all.map(x=>x.id)).size,all.length);
 assert.equal(new Set(all.map(x=>x.question.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,''))).size,all.length);
 for (const x of ext){assert.equal(new Set(x.choices).size,4);assert(x.acceptedAnswers.includes(x.choices[x.correct]));assert(x.sources.every(s=>s.startsWith('https://')));assert(x.mediaStatus.startsWith('text-only'))}
});
test('sparse fresh or 30-day tiers do not become complete board themes',()=>{
 assert.equal(ext.filter(x=>x.recency==='fresh14').length,2);
 assert.equal(ext.filter(x=>x.recency==='recent30').length,4);
 assert.equal(Object.keys(themes).length,2);
 for(const [name,rows] of Object.entries(themes)){assert.deepEqual([...new Set(rows.map(x=>x.tier))].sort(),[1,2,3,4,5]);assert.equal(recency[name],'quarter26');assert.equal(context[name],'memes')}
});
test('only actual fresh inventory: 3/8 new, 7/7 previous30; retain shortage',()=>{
 const all=[...memeRegistryQuestions,...ext];
 assert.equal(all.filter(x=>x.recency==='fresh14').length,3);
 assert.equal(all.filter(x=>x.recency==='recent30').length,7);
 assert(8>all.filter(x=>x.recency==='fresh14').length);
});
