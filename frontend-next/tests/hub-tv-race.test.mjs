import test from 'node:test';
import assert from 'node:assert/strict';
import {tvPairRetryRoom,tvPairInvalidated} from '../src/games/hub-tv-conflict.ts';
const room={code:'ABC234',rev:1,role:'player',me:'p1',host:'p1',phase:'lobby',players:[{seat:'p1'},{seat:'p2'}]};
test('retry only confirmed STALE, same room and same active host, strictly newer revision and no token',()=>{
 const next={...room,rev:2,players:[...room.players,{seat:'p3'}]};
 assert.equal(tvPairRetryRoom(room,{code:'STALE',room:next}),next);
 for(const reply of [{code:'HOST_ONLY',room:next},{code:'STALE'},{code:'STALE',room:next,tvPair:{code:'ABC234',token:'secret'}},{code:'STALE',room:{...next,code:'DEF234'}},{code:'STALE',room:{...next,rev:1}},{code:'STALE',room:{...next,role:'observer'}},{code:'STALE',room:{...next,host:'p2'}},{code:'STALE',room:{...next,phase:'closed'}},{room:next}]) assert.equal(tvPairRetryRoom(room,reply),undefined);
 assert.equal(tvPairRetryRoom({...room,me:'p2'},{code:'STALE',room:next}),undefined);
});
test('existing TV capability only cleared on inferred server invalidation, not general revisions or joins',()=>{
 assert.equal(tvPairInvalidated(room,{...room,rev:2}),false);
 assert.equal(tvPairInvalidated(room,{...room,rev:2,players:[...room.players,{seat:'p3'}]}),false);
 assert.equal(tvPairInvalidated(room,{...room,rev:2,players:[room.players[0]]}),true);
 assert.equal(tvPairInvalidated(room,{...room,rev:3,players:[room.players[0],{seat:"p3"}]}),true);
 assert.equal(tvPairInvalidated(room,{...room,rev:2,host:'p2'}),true);
 assert.equal(tvPairInvalidated(room,{...room,rev:2,phase:'closed'}),true);
 assert.equal(tvPairInvalidated(room,{...room,rev:2,code:'DEF234'}),true);
 assert.equal(tvPairInvalidated(null,room),false);
});
