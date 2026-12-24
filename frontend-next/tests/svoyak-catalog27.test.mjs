import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pool26,contextByTheme26} from '../../supabase/functions/myday-svoyak/bank/editorial-26.ts';
import {pool27,contextByTheme27,availableThemeNames27,archiveThemes27,recencyThemes27} from '../../supabase/functions/myday-svoyak/bank/editorial-27.ts';
import {media28Batch3} from '../../supabase/functions/myday-svoyak/bank/media-28-batch3.ts';
import {media29Batch4} from '../../supabase/functions/myday-svoyak/bank/media-29-batch4.ts';
import {memeExtension02Questions,memeExtension02Themes} from '../../supabase/functions/myday-svoyak/bank/meme-registry-extension02.ts';
import {memeRegistryQuestions} from '../../supabase/functions/myday-svoyak/bank/meme-registry-bank.ts';
import {fusionRebus27} from '../../supabase/functions/myday-svoyak/bank/fusion-rebus-27.ts';
import {arenaDeck,arenaSetupError,tusnyaEditorial27Count,tusnyaEditorial27Counts} from '../../supabase/functions/myday-svoyak/arena.ts';
import {parseArenaRules,editorialCanJoin} from '../../supabase/functions/myday-svoyak/rules.ts';
import {apply,create,view} from '../../supabase/functions/myday-svoyak/engine.ts';
import {catalog27,choices27,recencyThemes27 as localRecency,registryCounts27,quota27For20} from '../src/games/local-editorial-27.ts';
import {localDeck} from '../src/games/local-youth.ts';
import {newGame,restore,play} from '../src/games/svoyak.ts';
import {pilotMedia} from '../src/games/multimedia-v16-model.ts';
const norm=s=>s.normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const packs={party:'mix',memes:'stream',smart:'classic',holiday:'mix',adult:'dark',mix:'mix'};
const moods={party:'party',memes:'stream',smart:'smart',holiday:'holiday',adult:'hot',mix:'mix'};
const rules=(context,themes=[])=>({...parseArenaRules({size:3,pack:packs[context],context24:context,themes24:themes}),catalog:27,variety:true,twists:false,typed:false});
const key=q=>q.choices.map(norm).sort().join('|');
const h=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
test('add-only 788 complete cards / 142 themes, exact mirrors, unique normalized prompts, no wrong context',()=>{
 assert.equal(tusnyaEditorial27Count,788);assert.equal(Object.keys(pool27).length,142);assert.deepEqual(tusnyaEditorial27Counts,{tracks:39,video:40,photo:173,text:536});
 for(const n of Object.keys(pool26)){assert.equal(pool27[n],pool26[n]);assert.equal(contextByTheme27[n],contextByTheme26[n]);}
 const all=Object.values(pool27).flat();assert.equal(new Set(all.map(({q})=>norm(q.prompt))).size,788);assert.equal(new Set(all.map(({q})=>q.photo??q.media?.file).filter(Boolean)).size,246);
 for(const [name,rows] of Object.entries(pool27)){
  assert.deepEqual([...new Set(rows.map(r=>r.tier))].sort(),[1,2,3,4,5]);
  assert.deepEqual(catalog27[name].map(({tier,q})=>{const{answer,...rest}=q;return {tier,q:rest}}),rows);
 }
 assert.deepEqual(localRecency,recencyThemes27);
 for(const c of Object.keys(packs)){assert.deepEqual(choices27(c),availableThemeNames27(c));assert.equal(arenaSetupError(rules(c)),undefined);}
});
test('verified meme extension only complete themes, explicit archives, unpadded recency and no disguised generated memes',()=>{
 assert.equal(memeExtension02Questions.length,18);assert.equal(Object.values(memeExtension02Themes).flat().length,12);
 const counts={fresh14:0,recent30:0,quarter26:0,year26:0,year25:0,legend:0};for(const c of [...memeRegistryQuestions,...memeExtension02Questions])counts[c.recency]++;
 assert.deepEqual(registryCounts27,counts);assert.equal(Object.values(counts).reduce((a,b)=>a+b),116);
 assert.deepEqual(quota27For20.missing,{fresh14:5,recent30:0,quarter26:0,year26:0});assert.equal(quota27For20.ok,false);
 assert.ok(Object.keys(memeExtension02Themes).every(n=>availableThemeNames27('memes').includes(n)&&recencyThemes27[n]==='quarter26'));
 assert.ok(!availableThemeNames27('memes').includes('Декабрь: свежая лента'));assert.ok(!availableThemeNames27('memes').includes('Свежая лента'));
 for(const n of archiveThemes27){assert.ok(!availableThemeNames27('memes').includes(n));assert.ok(!availableThemeNames27('mix',[n]).includes(n));assert.ok(availableThemeNames27('memes',[n]).includes(n));}
 for(const n of Object.keys(fusionRebus27)){assert.equal(contextByTheme27[n],'party');assert.ok(!Object.hasOwn(recencyThemes27,n));assert.ok(!availableThemeNames27('memes').includes(n));}
 const reserve=memeExtension02Questions.filter(q=>!Object.hasOwn(memeExtension02Themes,q.theme));assert.equal(reserve.length,6);assert.ok(reserve.every(q=>!Object.values(pool27).flat().some(r=>norm(r.q.prompt)===norm(q.question))));
});
test('all 128 new media bytes from recorded manifests, distinct paths/checksums, no answer/path leak, exact licensed or original AI attribution',()=>{
 const paths=new Set,sha=new Set;const records=['tusnya-v16-media-batch3-manifest.json','tusnya-v16-media-batch4-manifest.json','tusnya-v18-original-rebus-manifest.json'].flatMap(n=>JSON.parse(readFileSync(new URL('../../docs/'+n,import.meta.url))).records);
 assert.equal(records.length,128);const fresh={...media28Batch3,...media29Batch4,...fusionRebus27};const questions=Object.values(fresh).flat().map(x=>x.q);assert.equal(questions.length,128);
 for(const m of records){assert.match(m.file,/^media\/v16\/m-[a-f0-9]{14}\.(webp|mp4|mp3)$/);assert.ok(!paths.has(m.file)&&!sha.has(m.sha256));paths.add(m.file);sha.add(m.sha256);const b=readFileSync(new URL('../public/svoyak/'+m.file,import.meta.url));assert.equal(b.length,m.bytes);assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);const q=questions.find(x=>(x.photo??x.media?.file)===m.file);assert.ok(q);const p=pilotMedia(q);assert.ok(p);assert.ok(!('correct'in p)&&!('source'in p)&&!('credit'in p)&&!('title'in p));if(m.batch){assert.equal(q.typed,false);assert.match(q.credit,/ИИ-иллюстрация/);assert.equal(q.source,undefined);assert.equal(q.license,undefined);}else{assert.match(q.source,/https:\/\/commons\.wikimedia\.org\//);assert.match(q.license,/https?:\/\/creativecommons\.org\//);assert.ok(q.credit);}}
});
test('strict exact tiers 3 rounds and local 6, no-repeat, old 26 and v14 byte hashes retained',()=>{
 for(const c of Object.keys(packs))for(const seed of [0,1,61,2026]){let r=rules(c),rounds=[0,1,2].flatMap(n=>arenaDeck(seed,n,r).rounds),questions=rounds.flatMap(r=>r.cells);assert.equal(questions.length,45);assert.equal(new Set(questions.map(q=>norm(q.prompt))).size,45);for(const rd of rounds){assert.ok(availableThemeNames27(c).includes(rd.name));rd.cells.forEach((q,i)=>assert.ok(pool27[rd.name].some(row=>row.tier===i+1&&key(row.q)===key(q))));}const g=newGame('solo',['Тест'],true,seed,30,'party-inline-v15',moods[c]);assert.ok(restore(g));const b=localDeck(g);assert.equal(b.groups.length,6);assert.ok(b.groups.every(r=>choices27(c).includes(r.title)));}
 const fixtures=JSON.parse(readFileSync(new URL('./svoyak-v17-legacy-deck-hashes.json',import.meta.url)));
 for(const f of fixtures.samples){const r={...parseArenaRules({size:3,pack:packs[f.context],context24:f.context}),catalog:f.catalog,variety:true};assert.equal(h([0,1,2].map(n=>arenaDeck(f.seed,n,r))),f.hash);}
 for(const f of fixtures.local){assert.equal(h(localDeck(newGame('solo',['Тест'],true,f.seed,30,f.edition,f.mood))),f.hash);assert.ok(restore(newGame('solo',['Тест'],true,f.seed,30,f.edition,f.mood)));}
 assert.equal(editorialCanJoin(24,27),true);assert.equal(editorialCanJoin(25,27),true);assert.equal(editorialCanJoin(26,27),true);assert.equal(editorialCanJoin(27,26),false);assert.equal(editorialCanJoin(27,27),true);assert.equal(editorialCanJoin(27,28),false);
});
test('catalog27 generated clue uses actual locked media gate, no attribution/alt leakage before reveal, MCQ, host-only safe skip',()=>{
 const host='100001',guest='100002',now=1600000;const theme=Object.keys(fusionRebus27)[0],rows=fusionRebus27[theme],q=rows[0].q;const d={rounds:[{name:theme,cells:rows.slice(0,5).map(r=>r.q)}],final:q};const r=rules('party');const go=(s,id,type,extra={},time=now)=>apply(s,id,{type,round:0,...extra},d,time);
 let s=create(host,'Тест',3,1,r);s=go(s,guest,'join',{name:'Гость'}).room;s=go(s,host,'start').room;s=go(s,host,'pick',{cell:0}).room;let v=view(s,d,guest,'ABC',1,now);
 assert.equal(s.reading,true);assert.equal(v.deadline,0);assert.equal(v.question.photo,q.photo);assert.equal(v.question.alt,undefined);assert.equal(v.question.credit,undefined);assert.equal(v.question.correct,undefined);assert.equal(v.question.explanation,undefined);assert.equal(v.clue.typed,false);assert.ok(go(s,guest,'buzz',{cell:0,window:1}).error);assert.ok(go(s,guest,'media-skip',{cell:0}).error);
 const skipped=go(s,host,'media-skip',{cell:0});assert.equal(skipped.room.phase,'reveal');assert.deepEqual(skipped.room.players.map(p=>p.points),[0,0]);s=go(s,host,'read-done',{cell:0}).room;s=go(s,guest,'buzz',{cell:0,window:1},s.openAt).room;s=go(s,guest,'answer',{cell:0,window:1,choice:q.correct},s.openAt+10).room;v=view(s,d,guest,'ABC',2,now);assert.equal(v.question.credit,q.credit);assert.equal(v.question.correct,q.correct);assert.equal(v.question.explanation,q.explanation);assert.equal(v.question.alt,q.alt);
});
