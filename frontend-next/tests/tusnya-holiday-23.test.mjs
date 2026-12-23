import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,editorial23Available,tusnyaEditorial23Count,tusnyaEditorial23Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules,editorialCanJoin} from '../../supabase/functions/myday-svoyak/rules.ts';
import {holiday23,holidayFinal23,holidayTopics23} from '../../supabase/functions/myday-svoyak/bank/holiday-23.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
import {holiday23 as localHoliday23,holidayFinal23 as localHolidayFinal23} from '../src/games/local-holiday-23.ts';
test('local snapshot matches server holiday questions exactly',()=>{
 const strip=({answer,...q})=>q;
 assert.deepEqual(Object.fromEntries(Object.entries(localHoliday23).map(([k,rows])=>[k,rows.map(({tier,q})=>({tier,q:strip(q)}))])),holiday23);
 assert.deepEqual(localHolidayFinal23.map(strip),holidayFinal23);
});
test('19 original holiday themes, 95 cards and 4 finals; all answer choices and media files valid',()=>{
 assert.equal(tusnyaEditorial23Count,476);
 assert.deepEqual(tusnyaEditorial23Counts,{tracks:15,video:12,photo:29,text:420});
 assert.equal(Object.keys(holiday23).length,19);assert.equal(holidayFinal23.length,4);
 const seen=new Set();
 for(const [name,rows] of Object.entries(holiday23)){
   assert.equal(rows.length,5);assert.ok(holidayTopics23[name].includes('holiday'));
   for(const {q} of rows){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok(q.choices[q.correct]&&q.explanation);assert.ok(!seen.has(q.prompt));seen.add(q.prompt);
    if(q.photo||q.media){assert.ok(fs.existsSync(new URL('../public/svoyak/'+(q.photo??q.media.file),import.meta.url)));assert.ok(q.credit||q.source);}
   }
 }
});
test('holiday board has 75 distinct cards and no dark content, audio/video/photos; local save stable',()=>{
 const r={...parseArenaRules({topics:['holiday']}),catalog:23,variety:true,artwork:true};assert.equal(arenaSetupError(r),undefined);assert.equal(editorial23Available(r).length,19);
 for(let seed=0;seed<70;seed++){
  const rounds=[0,1,2].flatMap(i=>arenaDeck(seed*127,i,r).rounds),q=rounds.flatMap(g=>g.cells);
  assert.equal(q.length,75);assert.equal(new Set(q.map(q=>q.prompt)).size,75);assert.ok(rounds.every(g=>holidayTopics23[g.name]?.includes('holiday')));assert.ok(q.some(q=>q.photo));assert.ok(q.some(q=>q.media?.kind==='audio'));
  const d=newGame('solo',[],true,seed*127,30,'party-inline-v11','holiday'),board=localDeck(d);assert.deepEqual(localDeck(restore(d)),board);assert.equal(board.groups.length,6);assert.ok(board.groups.some(g=>g.clues.every(q=>q.photo)));assert.ok(board.groups.some(g=>g.clues.every(q=>q.media?.kind==='audio')));assert.ok(board.groups.some(g=>g.clues.every(q=>q.media?.kind==='video')));
 }
});
test('revision 23 joins historical rooms; historical clients cannot join newer rooms; nonholiday rooms remain unchanged',()=>{
 for(let catalog=17;catalog<=23;catalog++)for(let revision=16;revision<=24;revision++) assert.equal(editorialCanJoin(catalog,revision),revision>=catalog&&revision<=24);
 for(const pack of ['mix','stream','dark','classic']){
  const r={...parseArenaRules({pack}),catalog:22,variety:true,artwork:true};
  for(let seed=0;seed<5;seed++)assert.deepEqual(arenaDeck(seed,0,r),arenaDeck(seed,0,{...r,catalog:23}));
 }
});
