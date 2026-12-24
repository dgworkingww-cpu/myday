import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pool25,contextByTheme25} from '../../supabase/functions/myday-svoyak/bank/editorial-25.ts';
import {pool26,contextByTheme26,availableThemeNames26,archiveThemes26} from '../../supabase/functions/myday-svoyak/bank/editorial-26.ts';
import {media27Batch2,media27Batch2Contexts} from '../../supabase/functions/myday-svoyak/bank/media-27-batch2.ts';
import {memeBoardThemes,memeRegistryQuestions,memeCurrentBoardThemes,memeArchiveBoardThemes,strictMemeQuota} from '../../supabase/functions/myday-svoyak/bank/meme-registry-bank.ts';
import {arenaDeck,arenaSetupError,tusnyaEditorial26Count} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules,editorialCanJoin} from '../../supabase/functions/myday-svoyak/rules.ts';
import {apply,create,view} from '../../supabase/functions/myday-svoyak/engine.ts';
import {catalog26,choices26,recencyThemes26,quota20} from '../src/games/local-editorial-26.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore,play} from '../src/games/svoyak.ts';
const norm=s=>s.normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const packs={party:'mix',memes:'stream',smart:'classic',holiday:'mix',adult:'dark',mix:'mix'};
const rules=(context,themes=[])=>({...parseArenaRules({size:3,pack:packs[context],context24:context,themes24:themes}),catalog:26,variety:true,twists:false,typed:false});
const key=q=>q.choices.map(norm).sort().join('|');
test('complete sourced media and verified meme board, old unchanged, no padded sparse quotas',()=>{
 assert.equal(tusnyaEditorial26Count,648);assert.equal(Object.keys(pool26).length,118);
 for(const n of Object.keys(pool25)){assert.equal(pool26[n],pool25[n]);assert.equal(contextByTheme26[n],contextByTheme25[n]);}
 assert.equal(memeRegistryQuestions.length,98);assert.equal(Object.values(memeBoardThemes).flat().length,94);assert.equal(Object.values(memeCurrentBoardThemes).flat().length,81);assert.equal(Object.values(memeArchiveBoardThemes).flat().length,13);
 assert.equal(Object.values(media27Batch2).flat().length,40);
 const all=Object.values(pool26).flat();assert.equal(new Set(all.map(({q})=>norm(q.prompt))).size,648);
 for(const [name,rows] of Object.entries(pool26)){
  assert.deepEqual([...new Set(rows.map(r=>r.tier))].sort(),[1,2,3,4,5]);
  assert.deepEqual(catalog26[name].map(({tier,q})=>{const{answer,...rest}=q;return {tier,q:rest}}),rows);
 }
 for(const c of Object.keys(packs)){assert.deepEqual(choices26(c),availableThemeNames26(c));assert.equal(arenaSetupError(rules(c)),undefined);}
 assert.deepEqual(quota20.missing,strictMemeQuota(20).missing);assert.equal(quota20.ok,false);assert.equal(strictMemeQuota(20).cards.length,0);
 assert.equal(availableThemeNames26('memes').includes('Свежая лента'),false);
});
test('archive explicit only; complete tier counts and strict theme selections preserved all three rounds',()=>{
 const oldNames=archiveThemes26;
 assert.ok(oldNames.length===2);assert.ok(oldNames.every(n=>!availableThemeNames26('memes').includes(n)&&!availableThemeNames26('mix',oldNames).includes(n)));
 assert.ok(oldNames.every(n=>availableThemeNames26('memes',oldNames).includes(n)));
 assert.ok(arenaSetupError(rules('mix',oldNames)));
 assert.ok(arenaSetupError(rules('memes',oldNames)));
 const explicit=[...oldNames,...Object.keys(memeCurrentBoardThemes)];
 assert.equal(arenaSetupError(rules('memes',explicit)),undefined);
 for(const context of Object.keys(packs))for(const seed of [0,1,61,2026]){
  const r=rules(context),boards=[0,1,2].map(n=>arenaDeck(seed,n,r));const all=boards.flatMap(b=>b.rounds.flatMap(r=>r.cells));
  assert.equal(all.length,45);assert.equal(new Set(all.map(q=>norm(q.prompt))).size,45);
  for(const round of boards.flatMap(b=>b.rounds)){
   assert.ok(availableThemeNames26(context).includes(round.name));assert.equal(round.cells.length,5);
   round.cells.forEach((q,i)=>assert.ok(pool26[round.name].some(row=>row.tier===i+1&&key(row.q)===key(q)),round.name+' tier '+(i+1)));
  }
 }
 const rounds=[0,1,2].flatMap(n=>arenaDeck(61,n,rules('memes',explicit)).rounds);assert.ok(rounds.every(r=>explicit.includes(r.name)));
 const year=Object.keys(recencyThemes26).filter(n=>recencyThemes26[n]==='year26');assert.equal(year.length,6);
 const g=newGame('solo',['Тест'],true,61,30,'party-inline-v14','stream',year);assert.ok(restore(g));assert.ok(localDeck(g).groups.every(r=>year.includes(r.title)));
 assert.equal(restore({...g,themes24:['Архив 2025']}),null);
 assert.equal(restore({...g,mood:'mix',themes24:[...year,'Архив 2025']}),null);
 const selected=[...oldNames,...year];assert.ok(restore({...g,themes24:selected}));assert.ok(localDeck({...g,themes24:selected}).groups.every(r=>selected.includes(r.title)));
});
test('old catalog24/25 and local v12/v13 exact published board byte hashes at 72 combinations',()=>{
 const fixtures=JSON.parse(readFileSync(new URL('./svoyak-v16-legacy-deck-hashes.json',import.meta.url)));const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
 for(const f of fixtures.samples){const r={...parseArenaRules({size:3,pack:packs[f.context],context24:f.context}),catalog:f.catalog,variety:true};assert.equal(hash([0,1,2].map(n=>arenaDeck(f.seed,n,r))),f.hash);}
 for(const f of fixtures.local){assert.equal(hash(localDeck(newGame('solo',['Тест'],true,f.seed,30,f.edition,f.mood))),f.hash);assert.ok(restore(newGame('solo',['Тест'],true,f.seed,30,f.edition,f.mood)));}
 assert.equal(editorialCanJoin(24,26),true);assert.equal(editorialCanJoin(25,26),true);assert.equal(editorialCanJoin(26,25),false);assert.equal(editorialCanJoin(27,26),false);
});
test('Hub catalog24 auction observer never computes bidMax on negative seat',()=>{
 const now=1000000,host='host',guest='guest',r={...parseArenaRules({size:3,pack:'mix',context24:'party'}),catalog:24,variety:true,twists:true};
 let s=create(host,'Ведущий',3,1,r,61),d=arenaDeck(61,0,r);
 s=apply(s,guest,{type:'join',name:'Гость'},d,now).room;s=apply(s,host,{type:'start'},d,now).room;
 let picked;for(let cell=0;cell<15;cell++){const p=apply(s,host,{type:'pick',round:0,cell},d,now);if(p.room.phase==='bid'){picked=p.room;break;}}
 assert.ok(picked,'expected real auction');
 const v=view(picked,d,'anonymous','ABC234',1,now);assert.equal(v.me,-1);assert.equal(v.clue.bidMax,undefined);assert.equal(v.clue.ownBid,undefined);assert.equal(v.question,null);
 assert.ok(view(picked,d,host,'ABC234',1,now).clue.bidMax>=0);
});
