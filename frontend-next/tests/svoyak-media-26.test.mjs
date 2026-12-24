import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {media26,media26Contexts} from '../../supabase/functions/myday-svoyak/bank/media-26.ts';
const manifest=JSON.parse(readFileSync(new URL('../../docs/tusnya-v16-media-manifest.json',import.meta.url)));
const base=new URL('../public/svoyak/',import.meta.url);
test('genuine media pilot distinct real files, traceable licenses, balanced playable tiers',()=>{
 const entries=Object.entries(media26).flatMap(([theme,rows])=>rows.map(row=>({theme,...row})));assert.equal(entries.length,28);
 assert.equal(manifest.records.length,28);assert.equal(new Set(manifest.records.map(x=>x.sha256)).size,28);
 for(const [theme,rows] of Object.entries(media26)){
  assert.ok(media26Contexts[theme]);assert.deepEqual([...new Set(rows.map(r=>r.tier))].sort(),[1,2,3,4,5]);
 }
 for(const {theme,tier,q} of entries){
  const file=q.photo||q.media?.file;assert.ok(file?.startsWith('media/v16/'));const m=manifest.records.find(x=>x.file===file);assert.ok(m);assert.equal(m.theme,theme);assert.equal(m.tier,tier);assert.equal(m.clue,q.prompt);assert.equal(m.answer,q.choices[q.correct]);assert.equal(new Set(q.choices).size,4);assert.ok(q.credit&&q.source&&q.license&&q.alt);assert.match(q.source,/https:\/\/commons\.wikimedia\.org\//);assert.match(q.license,/https?:\/\/creativecommons\.org\//);
  const path=fileURLToPath(new URL(file,base));const buf=readFileSync(path);assert.equal(statSync(path).size,m.bytes);assert.equal(createHash('sha256').update(buf).digest('hex'),m.sha256);
  if(q.photo){assert.equal(buf.subarray(8,12).toString(),'WEBP');assert.ok(m.width&&m.height);}else {assert.ok(m.duration>0&&m.duration<11);assert.ok(q.media.kind==='audio'||q.media.kind==='video');}
 }
});
import {apply,create,view} from '../../supabase/functions/myday-svoyak/engine.ts';
test('online clue keeps media present and source, attribution, solution hidden until reveal',()=>{
 const host='100001',guest='100002',now=1600000;
 const rows=media26['Мемы без фотошопа']; const q=rows[0].q;
 const deck={rounds:[{name:'Мемы без фотошопа',cells:rows.map(r=>r.q)}],final:q};
 const go=(s,id,type,extra={},time=now)=>apply(s,id,{type,...extra},deck,time);
 let s=create(host,'Тест',3,1);s=go(s,guest,'join',{name:'Гость'}).room;s=go(s,host,'start').room;s=go(s,host,'pick',{cell:0}).room;
 let v=view(s,deck,guest,'ABC',1,now);assert.equal(v.question.photo,q.photo);assert.equal(v.question.source,undefined);assert.equal(v.question.credit,undefined);assert.equal(v.question.correct,undefined);assert.equal(v.question.reference,undefined);assert.equal(v.question.explanation,undefined);
 s=go(s,guest,'buzz',{cell:0,window:1},s.openAt).room;s=go(s,guest,'answer',{cell:0,window:1,choice:q.correct},s.openAt+5).room;
 v=view(s,deck,guest,'ABC',2,now);assert.equal(v.question.source,q.source);assert.equal(v.question.credit,q.credit);assert.equal(v.question.correct,q.correct);assert.equal(v.question.explanation,q.explanation);
});
import {pool24,contextByTheme24} from '../../supabase/functions/myday-svoyak/bank/editorial-24.ts';
import {pool25,contextByTheme25,availableThemeNames25} from '../../supabase/functions/myday-svoyak/bank/editorial-25.ts';
import {arenaDeck,arenaSetupError,tusnyaEditorial25Count} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules,editorialCanJoin} from '../../supabase/functions/myday-svoyak/rules.ts';
import {catalog25,choices25} from '../src/games/local-editorial-25.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore,play} from '../src/games/svoyak.ts';
test('catalog 25 add-only, local/server exact mirrors, strict mood eligibility and full board',()=>{
 assert.equal(tusnyaEditorial25Count,Object.values(pool24).flat().length+28);
 for(const name of Object.keys(pool24)){assert.equal(pool25[name],pool24[name]);assert.equal(contextByTheme25[name],contextByTheme24[name]);}
 for(const [name,rows] of Object.entries(pool25))assert.deepEqual(catalog25[name].map(({tier,q})=>{const {answer,...rest}=q;return {tier,q:rest};}),rows);
 for(const context of ['party','memes','smart','adult','holiday','mix']){
  const pack={party:'mix',memes:'stream',smart:'classic',adult:'dark',holiday:'mix',mix:'mix'}[context]; const rules={...parseArenaRules({size:3,pack,context24:context}),catalog:25,variety:true};
  assert.deepEqual(choices25(context),availableThemeNames25(context));assert.equal(arenaSetupError(rules),undefined);
  for(const seed of [0,1,7,111,2026]){const boards=[0,1,2].map(n=>arenaDeck(seed,n,rules));const questions=boards.flatMap(b=>b.rounds.flatMap(r=>r.cells));assert.equal(questions.length,45);assert.equal(new Set(questions.map(q=>q.prompt)).size,45);assert.ok(boards.every(b=>b.rounds.every(r=>availableThemeNames25(context).includes(r.name))));}
 }
 assert.equal(editorialCanJoin(24,25),true);assert.equal(editorialCanJoin(25,24),false);assert.equal(editorialCanJoin(25,25),true);assert.equal(editorialCanJoin(26,25),false);assert.equal(editorialCanJoin(26,26),true);assert.equal(editorialCanJoin(27,26),false);
 const mediaThemes=Object.keys(media26).filter(n=>contextByTheme25[n]==='party');const picks=[...mediaThemes,...availableThemeNames25('party').filter(n=>!mediaThemes.includes(n)).slice(0,5)];const rules={...parseArenaRules({size:3,pack:'mix',context24:'party',themes24:picks}),catalog:25,variety:true};
 assert.equal(arenaSetupError(rules),undefined);const all=[0,1,2].flatMap(n=>arenaDeck(7,n,rules).rounds);assert.ok(all.some(r=>r.cells.some(q=>(q.photo||q.media?.file)?.includes('media/v16'))));assert.ok(all.every(r=>picks.includes(r.name)));assert.ok(arenaSetupError({...rules,themes24:mediaThemes}));
 const g=newGame('solo',['Ты'],true,61,25,'party-inline-v13','party',picks);assert.ok(restore(g));const board=localDeck(g);assert.equal(board.groups.length,6);assert.ok(board.groups.every(r=>picks.includes(r.title)));assert.ok(board.groups.some(r=>r.clues.some(q=>(q.photo||q.media?.file)?.includes('media/v16'))));
 const legacy=newGame('solo',['Ты'],true,61,25,'party-inline-v12','party');assert.ok(restore(legacy));assert.ok(localDeck(legacy).groups.every(r=>r.clues.every(q=>!(q.photo||q.media?.file)?.includes('media/v16'))));
});
test('new pilot reading gate and authorized host skip leave scores unchanged',()=>{
 const host='100001',guest='100002',now=1600000;const mediaRows=media26['Настоящие видео'];const d={rounds:[{name:'Настоящие видео',cells:mediaRows.map(r=>r.q)}],final:mediaRows[0].q};
 const rules={...parseArenaRules({size:3,pack:'mix',context24:'party'}),catalog:25,twists:false,typed:false};
 const go=(s,id,type,extra={},time=now)=>apply(s,id,{type,round:0,...extra},d,time);
 let s=create(host,'Тест',3,1,rules);s=go(s,guest,'join',{name:'Гость'}).room;s=go(s,host,'start').room;s=go(s,host,'pick',{cell:0}).room;
 assert.equal(s.reading,true);assert.equal(view(s,d,guest,'ABC',1,now).deadline,0);assert.ok(go(s,guest,'buzz',{cell:0,window:1}).error);assert.ok(go(s,guest,'media-skip',{cell:0}).error);
 const skipped=go(s,host,'media-skip',{cell:0});assert.equal(skipped.room.phase,'reveal');assert.ok(!skipped.room.reading);assert.deepEqual(skipped.room.players.map(p=>p.points),[0,0]);
 const read=go(s,host,'read-done',{cell:0});assert.ok(read.room.deadline>now);assert.ok(!read.room.reading);
 const local=newGame('solo',['Ты'],true,61,25,'party-inline-v13','party');let picked=play(local,{type:'pick',id:0,now});if(picked.phase==='special')picked=play(picked,{type:'startClue',now});assert.equal(picked.turn.reading,true);assert.equal(picked.turn.deadline,0);assert.equal(play(picked,{type:'answer',id:0,player:0,selection:0,correct:0,now}).phase,'clue');assert.ok(play(picked,{type:'read',id:0,player:0,now}).turn.deadline>now);
});
