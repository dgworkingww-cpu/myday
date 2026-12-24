import test from 'node:test';
import assert from 'node:assert/strict';
import {orderQuickDeck,appendQuickSeen,normalizeQuickHistory,quickDeck,recordQuickSeen,readQuickHistory,neverPromptBody} from '../src/games/quick-deck-history.ts';
const rng=()=>0.5;
test('fresh cards are first, same spelling variations collapse, no cross-mood filling',()=>{
 const out=orderQuickDeck(['Ёлка!','елка','Кот','Мандарин'],['елка','МанДарин'],x=>x,rng);
 assert.deepEqual(out,['Кот','Ёлка!','Мандарин']);
});

test('when pool is exhausted, oldest card is recycled before the most recent',()=>{
 assert.deepEqual(orderQuickDeck(['A','B','C'],['b','c','a'],x=>x,rng),['B','C','A']);
});
test('no cards are marked seen merely by ordering; seen moves to end',()=>{
 const seen=['a','b'];orderQuickDeck(['C','A'],seen,x=>x,rng);assert.deepEqual(seen,['a','b']);assert.deepEqual(appendQuickSeen(seen,'A!'),['b','a']);
});
test('read tolerates malformed data, duplicate keys and weird punctuation',()=>{
 assert.deepEqual(normalizeQuickHistory(['A',null,42,'B','A!']),['b','a']);assert.deepEqual(normalizeQuickHistory({bad:1}),[]);
});
test('typed cards keep payloads and deduplicate by word',()=>{
 const a={word:'Флирт',forbidden:['a','b','c']},b={word:'Кринж',forbidden:['d','e','f']};assert.deepEqual(orderQuickDeck([a,b],['флирт'],c=>c.word,rng),[b,a]);
});
test('a second local party prioritizes unseen while retaining exact category pool',()=>{
 const deck=['a','b','c','d'];const first=quickDeck('truth',deck,x=>x,rng);recordQuickSeen('truth',first[0]);recordQuickSeen('truth',first[1]);const second=quickDeck('truth',deck,x=>x,rng);assert.equal(new Set(second.slice(0,2).filter(x=>first.slice(0,2).includes(x))).size,0);assert.deepEqual(new Set(second),new Set(deck));assert.equal(readQuickHistory('dare').length,0);
});

test('Never prefix rendered by UI only once',()=>{assert.equal(neverPromptBody('Я никогда не планировал свидание.'),'планировал свидание.');assert.equal(neverPromptBody('…объявлял это вслух.'),'объявлял это вслух.');assert.equal(neverPromptBody('Терял ключи.'),'Терял ключи.');});

test('ratings apply only to next deck, repeat excluded, boring last, great prioritizes among seen without jumping ahead of unseen',async()=>{
 const {quickCardId,quickFeedbackStats}=await import('../src/games/quick-deck-history.ts');
 const items=['Already liked','Old normal','Fresh neutral','Old boring','Fresh boring','Skip me','Fresh liked','Skip me!'];
 const feedback=Object.fromEntries([['Already liked','great'],['Old boring','boring'],['Fresh boring','boring'],['Skip me','repeat'],['Fresh liked','great']].map(([p,r])=>[quickCardId(p),r]));
 const current=items.slice();const next=orderQuickDeck(items,['Old normal','Already liked','Old boring'],x=>x,()=>0,feedback);
 assert.deepEqual(next,['Fresh liked','Fresh neutral','Already liked','Old normal','Fresh boring','Old boring']);assert.deepEqual(current,items);
 assert.deepEqual(quickFeedbackStats(items,feedback),{total:7,available:6,excluded:1,boring:2,liked:2});
 assert.equal(quickCardId('Ёлка!'),quickCardId('елка'));assert.notEqual(quickCardId('Ёлка'),quickCardId('кот'));
 assert.deepEqual(orderQuickDeck(['Skip me'],[],x=>x,rng,feedback),[]);assert.ok(!next.includes('Skip me'));
});
test('local quick rating stores only opaque IDs and choices, scoped by user/game, toggles, restores current deck only',async()=>{
 const {quickCardId,normalizeQuickFeedback,readQuickFeedback,setQuickRating,restoreQuickExcluded,quickDeckStats}=await import('../src/games/quick-deck-history.ts');
 const local=new Map(),session=new Map(),store=map=>({getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)});
 const oldWindow=globalThis.window,oldLocal=globalThis.localStorage,oldSession=globalThis.sessionStorage;
 try{
  globalThis.window={Telegram:{WebApp:{initDataUnsafe:{user:{id:12345}}}},dispatchEvent(){}};
  globalThis.localStorage=store(local);globalThis.sessionStorage=store(session);
  setQuickRating('never','Catalog prompt only','repeat');setQuickRating('never','other mood','repeat');setQuickRating('never','funny','great');
  const raw=local.get('tusnya:quick-rating:v1:never:user:12345');assert.ok(raw);assert.ok(!raw.includes('Catalog prompt only')&&!raw.includes('other mood'));assert.deepEqual(Object.keys(JSON.parse(raw)).sort(),['Catalog prompt only','other mood','funny'].map(quickCardId).sort());
  assert.equal(quickDeck('never',['Catalog prompt only','fresh'],x=>x,rng).length,1);assert.equal(quickDeckStats('never',['Catalog prompt only']).available,0);
  restoreQuickExcluded('never',['Catalog prompt only']);assert.equal(quickDeckStats('never',['Catalog prompt only']).available,1);assert.equal(readQuickFeedback('never')[quickCardId('other mood')],'repeat');assert.equal(readQuickFeedback('never')[quickCardId('funny')],'great');
  setQuickRating('never','funny','great');assert.equal(readQuickFeedback('never')[quickCardId('funny')],undefined);
  assert.equal(Object.keys(readQuickFeedback('truth')).length,0);
  globalThis.window.Telegram.WebApp.initDataUnsafe.user.id=12346;assert.equal(Object.keys(readQuickFeedback('never')).length,0);
  globalThis.window.Telegram.WebApp.initDataUnsafe.user={};setQuickRating('never','preview','boring');assert.ok(session.has('tusnya:quick-rating:v1:never:preview'));assert.equal(local.has('tusnya:quick-rating:v1:never:preview'),false);
  assert.equal(Object.keys(normalizeQuickFeedback({'bad id':'great',[quickCardId('x')]:'private answer'})).length,0);
 }finally{if(oldWindow===undefined)delete globalThis.window;else globalThis.window=oldWindow;if(oldLocal===undefined)delete globalThis.localStorage;else globalThis.localStorage=oldLocal;if(oldSession===undefined)delete globalThis.sessionStorage;else globalThis.sessionStorage=oldSession;}
});
