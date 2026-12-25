import test from 'node:test';
import assert from 'node:assert/strict';
import {createMediaAttemptGate,MEDIA_LOAD_TIMEOUT_MS} from '../src/games/media-load-watchdog.ts';
test('exact 12 second timeout and one terminal outcome per actual committed attempt',()=>{
 assert.equal(MEDIA_LOAD_TIMEOUT_MS,12000);
 for(let i=0;i<100;i++){
  const g=createMediaAttemptGate(null),a='scene:'+i+':attempt:0',b='scene:'+i+':attempt:1';
  assert.equal(g.claim(null),false);g.commit(a);assert.equal(g.claim(a),true);assert.equal(g.claim(a),false);
  g.commit(a);assert.equal(g.claim(a),false); // rerender cannot reopen terminal attempt
  g.commit(b);assert.equal(g.claim(a),false);assert.equal(g.claim(b),true);assert.equal(g.claim(b),false);
  g.commit(null);assert.equal(g.claim(b),false);g.commit(a);assert.equal(g.claim(a),true);
 }
});
