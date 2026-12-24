import {test} from 'node:test';
import assert from 'node:assert/strict';
import {addCaption,addCaptionVote,validCaption,captionOutcome} from '../src/games/caption-pair-model.ts';
const entries=[{owner:2,text:'Обычное 2',alternate:'Альтернатива 2'},{owner:0,text:'Обычное 0',alternate:'Альтернатива 0'},{owner:1,text:'Обычное 1',alternate:'Альтернатива 1'}];
test('alternate requires two different nonempty short captions, classic unchanged',()=>{
 assert.equal(validCaption('alternate','Тест','  тЕст '),false);assert.equal(validCaption('alternate','Тест',''),false);assert.equal(validCaption('alternate',' x '.repeat(121),'other'),false);
 assert.equal(validCaption('classic','Тест',''),true);assert.deepEqual(addCaption([],3,0,'classic',' Обычная ','hidden'),[{owner:0,text:'Обычная'}]);
 assert.deepEqual(addCaption([],3,1,'alternate',' Обычная ',' Другая '),[{owner:1,text:'Обычная',alternate:'Другая'}]);
 assert.equal(addCaption(entries.slice(0,1),3,2,'alternate','one','two'),null);
});
test('a voter cannot vote before all participants publish, for self or twice; indexes map anonymous ordered pairs correctly',()=>{
 assert.equal(addCaptionVote([],entries.slice(0,2),3,0,0),null);assert.equal(addCaptionVote([],entries,3,0,1),null);assert.equal(addCaptionVote([],entries,3,0,3),null);
 const a=addCaptionVote([],entries,3,0,0);assert.equal(addCaptionVote(a,entries,3,0,2),null);assert.equal(captionOutcome(a,entries,3),null);
 const b=addCaptionVote(a,entries,3,1,0);const c=addCaptionVote(b,entries,3,2,1);assert.deepEqual(captionOutcome(c,entries,3),{totals:[2,1,0],winners:[2]});
});
test('fair ties award all tied owners once, abstentions award nobody',()=>{
 assert.deepEqual(captionOutcome([{voter:0,choice:0},{voter:1,choice:1},{voter:2,choice:-1}],entries,3),{totals:[1,1,0],winners:[2,0]});
 assert.deepEqual(captionOutcome([0,1,2].map(voter=>({voter,choice:-1})),entries,3),{totals:[0,0,0],winners:[]});
});
