import test from 'node:test';
import assert from 'node:assert/strict';
import {memeRegistryQuestions,memeBoardThemes,memeThemeContext,memeThemeRecency,strictMemeQuota,memeQuestionsIn,memeCurrentBoardThemes,memeArchiveBoardThemes} from '../../supabase/functions/myday-svoyak/bank/meme-registry-bank.ts';
test("98 unique, objective four-option draft cards with declared source and no media",()=>{
 assert.equal(memeRegistryQuestions.length,98);
 assert.equal(new Set(memeRegistryQuestions.map(c=>c.id)).size,98);
 assert.equal(new Set(memeRegistryQuestions.map(c=>c.question)).size,98);
 for(const c of memeRegistryQuestions){
  assert.equal(c.choices.length,4);assert.equal(new Set(c.choices).size,4);
  assert(c.correct>=0&&c.correct<=3);assert(c.acceptedAnswers.includes(c.choices[c.correct]));
  assert(c.source.startsWith('https://'));assert(c.sources.includes(c.source));
  assert.equal(c.reviewedAt,'2026-12-24');assert(c.mediaStatus.startsWith('text-only'));
 }
 assert(!memeRegistryQuestions.some(c=>['ru-meme-koch','ru-meme-math49','ru-meme-2027-burning'].includes(c.id)));
});
test("complete board themes all have 1–5 tiers and one recency, sparse themes not shown",()=>{
 assert.equal(Object.keys(memeBoardThemes).length,9);
 assert.equal(Object.keys(memeCurrentBoardThemes).length,7);assert.equal(Object.keys(memeArchiveBoardThemes).length,2);assert(!memeCurrentBoardThemes["Архив 2025"]);assert(!memeCurrentBoardThemes["Легенды Рунета"]);
 assert(!memeBoardThemes["Свежая лента"]);assert(!memeBoardThemes["Декабрьская лента"]);
 for(const [name,rows] of Object.entries(memeBoardThemes)){
  assert.equal(rows.length>=5,true);assert.deepEqual([...new Set(rows.map(r=>r.tier))].sort(),[1,2,3,4,5]);
  assert.equal(memeThemeContext[name],'memes');assert.equal(new Set(memeRegistryQuestions.filter(c=>c.theme===name).map(c=>c.recency)).size,1);assert(memeThemeRecency[name]);
 }
});
test("strict quota reports shortage rather than padding, archive does not enter new mix",()=>{
 const r=strictMemeQuota(20);
 assert.deepEqual(r.quotas,{fresh14:8,recent30:7,quarter26:3,year26:2});
 assert.equal(r.available.fresh14,1);assert.equal(r.available.recent30,3);assert.equal(r.ok,false);assert.equal(r.cards.length,0);
 const fresh=memeQuestionsIn('fresh14');assert.equal(fresh.length,1);assert.equal(memeQuestionsIn('fresh14',[fresh[0].id]).length,0);
 assert.equal(memeQuestionsIn('year25').length,8);assert.equal(memeQuestionsIn('legend').length,5);
});
