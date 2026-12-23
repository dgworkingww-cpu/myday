import {test} from 'node:test';
import assert from 'node:assert/strict';
import {NIGHT_MODIFIERS,applyEveningModifier,recordNomination,eventSummary,pickMission} from '../src/games/evening-events.ts';
import {createEvening,currentStep} from '../src/games/evening-plan.ts';
const opts={players:5,minutes:60,transport:'local',vibe:'party',ceiling:3,adultConsent:false,ramp:true,seed:77};
test('50 explicit unique modifier specs, only eight marked implemented and each performs actual state changes',()=>{
 assert.equal(NIGHT_MODIFIERS.length,50);assert.equal(new Set(NIGHT_MODIFIERS.map(x=>x.id)).size,50);
 const live=NIGHT_MODIFIERS.filter(x=>x.implemented);assert.equal(live.length,8);
 for(const m of live){const s={night:createEvening(opts),missionsEnabled:true};const r=applyEveningModifier(s,m.id);assert.notDeepEqual(r,s,m.id);if(m.id==='nomissions')assert.equal(r.missionsEnabled,false);if(m.id==='calm')assert.equal(r.night.options.ceiling,2);if(m.id==='short')assert.equal(r.night.options.minutes,55);if(m.id==='switch'||m.id==='pass')assert.notEqual(currentStep(r.night)?.game,currentStep(s.night)?.game);}
 assert.throws(()=>applyEveningModifier({night:createEvening(opts),missionsEnabled:true},'future'));
});
test('nominations require actual explicit recorded play and valid roster; never invent winners',()=>{
 const roster=['А','Б'],x={kind:'nomination',game:'flag',player:'А',category:'winner',explicit:true};
 assert.deepEqual(eventSummary([],roster).tally.map(p=>p.wins),[0,0]);
 assert.deepEqual(recordNomination([],x,roster),[]);
 const played=[{kind:'played',game:'flag',minutes:4}],e=recordNomination(played,x,roster);
 assert.equal(e.length,2);assert.deepEqual(recordNomination(e,x,roster),e);assert.deepEqual(recordNomination(played,{...x,player:'В'},roster),played);
 assert.deepEqual(eventSummary(e,roster).tally.map(p=>p.wins),[1,0]);
});
test('missions deterministic, never repeat and explicit 18+ consent',()=>{
 const roster=['А','Б'];
 assert.deepEqual(pickMission('spicy',false,roster,[],0),pickMission('party',false,roster,[],0));
 const seen=[];for(let i=0;i<4;i++){const m=pickMission('memes',false,roster,seen,i);assert.ok(m);seen.push(m.mission);}
 assert.equal(new Set(seen).size,4);assert.equal(pickMission('memes',false,roster,seen,1),undefined);
 assert.equal(pickMission('party',false,[],[],0),undefined);
});
