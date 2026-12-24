import test from 'node:test';
import assert from 'node:assert/strict';
import {blankPack,blankTopic,blankQuestion,packStorageKey,packErrors,createMini,miniPlay,normalizePack,parseLibrary,readLibrary,resetInvalidLibrary,writePack,deletePack,questionCount,MAX_TOPICS,MAX_QUESTIONS,MAX_PACKS,MAX_STORAGE_CHARS,validPhoto} from '../src/games/company-svoyak-pack.ts';
import {newGame,play,CLUE_COUNT,restore} from '../src/games/svoyak.ts';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
const question=(n=1)=>({...blankQuestion(),prompt:'Вопрос '+n,answer:'Ёлка '+n,aliases:['Ель '+n]});
function pack(n=1){return {...blankPack(),name:'Компания '+n,topics:[{...blankTopic(),title:'Мемы компании',questions:[question(n),question(n+100)]}]};}
const storageKey=packStorageKey(101);
test('strict data bounds, same normalized titles/questions/answers rejected and no external photo',()=>{
 const p=pack();assert.deepEqual(packErrors(p),[]);assert.equal(questionCount(p),2);
 assert.ok(packErrors({...p,name:' '}).length);assert.ok(packErrors({...p,topics:[]}).length);
 assert.ok(packErrors({...p,topics:Array.from({length:MAX_TOPICS+1},blankTopic)}).length);
 const t=p.topics[0];assert.ok(packErrors({...p,topics:[{...t,questions:Array.from({length:MAX_QUESTIONS+1},(_,i)=>question(i))}]}).length);
 assert.ok(packErrors({...p,topics:[t,{...blankTopic(),title:t.title.toUpperCase(),questions:[question(999)]}]}).length);
 assert.ok(packErrors({...p,topics:[{...t,questions:[t.questions[0],{...question(3),prompt:' ВОПРОС 1 '.trim()}]}]}).length);
 assert.ok(packErrors({...p,topics:[{...t,questions:[{...t.questions[0],aliases:['елка 1']}]}]}).length);
 assert.ok(packErrors({...p,topics:[{...t,questions:[{...t.questions[0],photo:'https://example.test/private.jpg'}]}]}).length);
 assert.equal(validPhoto('data:image/svg+xml;base64,PHN2Zy8+'),false);assert.equal(validPhoto('data:image/jpeg;base64,/9j/AAAA'),false);
});
test('persistence save restore edit delete, duplicate names, stale writes and profile partition',()=>{
 const s=storage(),p=pack();assert.equal(readLibrary(s,storageKey).status,'ok');
 const a=writePack(s,storageKey,0,p);assert.equal(a.ok,true);assert.equal(a.library.packs[0].revision,1);
 assert.deepEqual(readLibrary(s,storageKey),{status:'ok',library:a.library});
 assert.equal(readLibrary(s,packStorageKey(102)).library.packs.length,0);assert.equal(readLibrary(s,packStorageKey()).library.packs.length,0);
 assert.deepEqual(writePack(s,storageKey,0,p),{ok:false,reason:'stale'});
 const old=a.library.packs[0];assert.deepEqual(writePack(s,storageKey,1,{...pack(2),name:'КОМПАНИЯ 1'}),{ok:false,reason:'duplicate'});
 const b=writePack(s,storageKey,1,{...old,name:'Новая компания'});assert.equal(b.ok,true);assert.equal(b.library.packs[0].revision,2);assert.equal(b.library.packs[0].id,old.id);
 assert.deepEqual(deletePack(s,storageKey,1,old.id,old.revision),{ok:false,reason:'stale'});
 assert.equal(deletePack(s,storageKey,2,old.id,2).ok,true);assert.equal(readLibrary(s,storageKey).library.packs.length,0);
 assert.deepEqual(writePack(s,storageKey,3,old),{ok:false,reason:'stale'});
});
test('malformed storage/unknown fields/limits do not silently overwrite old bytes',()=>{
 const s=storage();s.setItem(storageKey,'{broken');assert.equal(readLibrary(s,storageKey).status,'invalid');assert.deepEqual(writePack(s,storageKey,0,pack()),{ok:false,reason:'invalid'});assert.equal(s.getItem(storageKey),'{broken');
 assert.equal(parseLibrary('x'.repeat(MAX_STORAGE_CHARS+1)).status,'invalid');assert.equal(parseLibrary('{"version":2,"revision":0,"packs":[]}').status,'invalid');
 const bad={getItem:()=>null,setItem:()=>{throw Error('quota')},removeItem:()=>{}};assert.deepEqual(writePack(bad,storageKey,0,pack()),{ok:false,reason:'unavailable'});
 const badRead={...bad,getItem:()=>{throw Error('blocked')}};assert.deepEqual(readLibrary(badRead,storageKey),{status:'unavailable'});
 const p=pack(),safe=parseLibrary(JSON.stringify({version:1,revision:1,packs:[{...p,revision:1,remote:'https://example.test/leak',topics:p.topics.map(t=>({...t,questions:t.questions.map(q=>({...q,unknown:'secret'}))}))}]}));assert.equal(safe.status,'ok');assert.equal(safe.library.packs[0].remote,undefined);assert.equal(safe.library.packs[0].topics[0].questions[0].unknown,undefined);
 const s2=storage();for(let i=0;i<MAX_PACKS;i++)assert.equal(writePack(s2,storageKey,i,pack(i)).ok,true);assert.deepEqual(writePack(s2,storageKey,MAX_PACKS,pack(99)),{ok:false,reason:'limit'});
});
test('mini complete loop: 1–4 players, original score semantics, duplicate clicks ignored, immutable pack snapshot',()=>{
 for(let run=0;run<100;run++){
 const p=pack(run),names=Array.from({length:1+run%4},(_,i)=>'Игрок '+(i+1));let g=createMini(p,names);assert.ok(g);
 const [q1,q2]=g.pack.topics[0].questions,t=g.pack.topics[0];p.topics[0].questions[0].answer='Changed';assert.notEqual(g.pack.topics[0].questions[0].answer,'Changed');
 const pick={type:'pick',topicId:t.id,questionId:q1.id};g=miniPlay(g,pick);assert.equal(g.phase,'clue');assert.equal(miniPlay(g,pick),g);
 const a={type:'answer',questionId:q1.id,typed:q1.aliases[0].toUpperCase()+'!'};g=miniPlay(g,a);assert.equal(g.players[0].score,100);assert.equal(g.turn.result,'correct');assert.equal(miniPlay(g,a),g);
 g=miniPlay(g,{type:'continue'});assert.equal(g.active,1%names.length);assert.equal(miniPlay(g,pick),g);
 g=miniPlay(g,{type:'pick',topicId:t.id,questionId:q2.id});
 assert.equal(miniPlay(g,{type:'answer',questionId:q1.id,typed:'bad'}),g);
 assert.equal(miniPlay(g,{type:'answer',questionId:q2.id,typed:'!!!'}),g);
 const skip=run%2===0;g=miniPlay(g,{type:'answer',questionId:q2.id,typed:'Неверно',skip});assert.equal(g.turn.result,skip?'skip':'wrong');assert.equal(g.players.reduce((n,p)=>n+p.score,0),skip?100:-100);
 g=miniPlay(g,{type:'continue'});assert.equal(g.phase,'end');assert.equal(g.seen.length,2);assert.equal(miniPlay(g,pick),g);
 }
 assert.equal(createMini(pack(),['А','а']),null);
});
test('normal local Svoyak edition still fixed 30 cells and restore; custom data not treated as normal game',()=>{
 for(const edition of ['party-inline-v25','party-inline-v26']){const g=newGame('solo',[],false,0,30,edition,'party',[]);assert.equal(restore(g)?.edition,edition);assert.equal(CLUE_COUNT,30);assert.equal(play(g,{type:'pick',id:30,now:0}),g);}assert.equal(restore(createMini(pack(),['A'])),null);
});

test('explicit corrupt recovery rechecks current data and cannot erase a newly repaired valid library',()=>{
 const s=storage();s.setItem(storageKey,'{broken');assert.equal(readLibrary(s,storageKey).status,'invalid');
 const repaired=storage();const a=writePack(repaired,storageKey,0,pack());assert.equal(a.ok,true);
 s.setItem(storageKey,repaired.getItem(storageKey));assert.deepEqual(resetInvalidLibrary(s,storageKey),{ok:false,reason:'stale'});assert.equal(readLibrary(s,storageKey).library.packs.length,1);
 s.setItem(storageKey,'{bad');s.setItem('unrelated','keep');assert.deepEqual(resetInvalidLibrary(s,storageKey),{ok:true,library:{version:1,revision:0,packs:[]}});assert.equal(s.getItem(storageKey),null);assert.equal(s.getItem('unrelated'),'keep');
});
