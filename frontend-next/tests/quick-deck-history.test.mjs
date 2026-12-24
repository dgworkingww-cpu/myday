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
