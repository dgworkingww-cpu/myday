import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arenaDeck,arenaSetupError,tusnyaRetiredMediaThemes,tusnyaStudioCounts,chooseRemixSeed} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules} from '../../supabase/functions/myday-svoyak/rules.ts';
import {inlineTrends15} from '../../supabase/functions/myday-svoyak/bank/inline-trends-15.ts';
import {lateTrends15} from '../../supabase/functions/myday-svoyak/bank/late-trends-15.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore} from '../src/games/svoyak.ts';
const base={...parseArenaRules(null),catalog:15,variety:true,artwork:true};
test('TUSNYA catalog15: 3 rounds, dated actual media and diverse text, no old clips or repeated questions',()=>{
 assert.equal(arenaSetupError(base),undefined);
 assert.equal(tusnyaStudioCounts.tracks,5);
 assert.equal(tusnyaStudioCounts.video,5);
 assert.ok(tusnyaRetiredMediaThemes.includes('Мемный саунд: на слух'));
 assert.ok(tusnyaRetiredMediaThemes.includes('Кино без подсказок'));
 const expected=Object.values(inlineTrends15).flat().map(x=>x.q);
 const signature=new Set();
 for(let seed=0;seed<100;seed++){
  const rounds=[0,1,2].map(n=>arenaDeck(seed*127,n,base).rounds);
  assert.deepEqual(rounds,[0,1,2].map(n=>arenaDeck(seed*127,n,base).rounds));
  assert.ok(rounds.every(r=>r.length===5&&r.every(g=>g.cells.length===5)));
  const qs=rounds.flatMap(r=>r.flatMap(g=>g.cells));
  assert.equal(qs.length,75);
  assert.equal(new Set(qs.map(q=>q.prompt)).size,75);
  assert.equal(qs.filter(q=>q.media?.kind==='audio').length,5);
  assert.equal(qs.filter(q=>q.media?.kind==='video').length,5);
  assert.ok(rounds[0].some(g=>Object.hasOwn(lateTrends15,g.name)));
  assert.ok(rounds.every(r=>r.every(g=>!tusnyaRetiredMediaThemes.includes(g.name))));
  const media=qs.filter(q=>q.media);
  assert.deepEqual(new Set(media.map(q=>q.media.file)),new Set(expected.map(q=>q.media.file)));
  for(const q of media){assert.ok(q.source&&q.license&&q.credit);assert.ok(fs.statSync(new URL('../public/svoyak/'+q.media.file,import.meta.url)).size>5000);}
  signature.add(rounds.map(r=>r.map(g=>g.name).join('|')).join('/'));
 }
 assert.ok(signature.size>=90);
 const next=chooseRemixSeed([101,102,103,104],base,[{seed:101,rules:base}]);
 assert.notEqual(next,101);
});
test('new TUSNYA solo uses v3 media, old edition restores and reconstructs independently',()=>{
 const signature=new Set();
 for(let seed=0;seed<80;seed++){
  const g=newGame('solo',['Игрок'],true,seed,30,'party-inline-v3');
  assert.deepEqual(restore(g),g);
  const local=localDeck(g).groups;
  assert.equal(local.length,6); assert.deepEqual(local,localDeck(g).groups);
  assert.ok(local.some(g=>g.title==='Фонк 2026: угадай эффект'));
  assert.ok(local.some(g=>g.title==='В кадре 2026'));
  assert.ok(local.every(g=>!tusnyaRetiredMediaThemes.includes(g.title)));
  signature.add(local.map(g=>g.title).join('/'));
  for(const edition of ['party-inline-v2','party-inline-2026','party-2026','youth-2026']){
   const old=newGame('solo',['Игрок'],true,seed,30,edition);
   assert.deepEqual(restore(old),old);assert.equal(localDeck(old).groups.length,6);
  }
 }
 assert.ok(signature.size>=60);
});
