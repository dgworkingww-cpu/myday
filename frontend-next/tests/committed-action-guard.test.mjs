import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createCommittedActionGate} from '../src/games/committed-action-guard.ts';
test('one committed action even with mixed same-tick duplicate callbacks, no stale next-seat consumption',()=>{
 for(let n=3;n<=10;n++)for(let turn=0;turn<20;turn++){
  const first='vote:'+turn+':0',g=createCommittedActionGate(first);
  for(let seat=0;seat<n;seat++){
   const k='vote:'+turn+':'+seat;g.commit(k);
   if(seat>0)assert.equal(g.take('vote:'+turn+':'+(seat-1)),false);
   assert.equal(g.take(k),true);assert.equal(g.take(k),false);
   g.commit(k);assert.equal(g.take(k),false); // rerender/StrictMode same key must not reopen
   assert.equal(g.take('result:'+turn+':'+seat),false);
  }
  const done='result:'+turn+':'+(n-1);g.commit(done);assert.equal(g.take(done),true);assert.equal(g.take(done),false);
 }
});
import {voteLeaders} from '../src/games/party-data.ts';
test('Who local intentionally allows self-vote, counts all ties and no all-abstained award',()=>{
 assert.deepEqual(voteLeaders([0,1,2],3),{scores:[1,1,1],winners:[0,1,2]});
 assert.deepEqual(voteLeaders([-1,-1,-1],3),{scores:[0,0,0],winners:[]});
 assert.deepEqual(voteLeaders([0,0,1,2],4),{scores:[2,1,1,0],winners:[0]});
});
test('timed turn phase keys prevent same-tick double handoff, mixed result and stale expiry',()=>{
 for(const stages of [['ready','play','summary'],['ready','play','judge'],['handoff','play','round-result']]){
  for(let turn=0;turn<20;turn++){
   const keys=stages.map(phase=>phase+":"+turn),gate=createCommittedActionGate(keys[0]);
   assert.equal(gate.take(keys[0]),true);assert.equal(gate.take(keys[0]),false);
   gate.commit(keys[1]);assert.equal(gate.take(keys[0]),false);
   // Timer and a successful/ended turn are mutually exclusive single commits;
   // further action is allowed only after the actual judge/summary commit.
   assert.equal(gate.take(keys[1]),true);assert.equal(gate.take(keys[1]),false);
   gate.commit(keys[1]);assert.equal(gate.take(keys[1]),false);
   gate.commit(keys[2]);assert.equal(gate.take(keys[1]),false);
   assert.equal(gate.take(keys[2]),true);assert.equal(gate.take(keys[2]),false);
   const next=stages[0]+":"+(turn+1);gate.commit(next);assert.equal(gate.take(keys[2]),false);assert.equal(gate.take(next),true);
  }
 }
});
