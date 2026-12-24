import {test} from 'node:test';
import assert from 'node:assert/strict';
import {NIGHT_CATALOG,createEvening,currentStep,finishStep,lowerCeiling,eveningRecommendations,chooseEveningNext,allowedIntensity} from '../src/games/evening-plan.ts';
import {snapshotEveningRatings,eveningRatingDelta} from '../src/games/evening-feedback.ts';
import {makeEveningResume,normalizeEveningResume,readEveningResume,saveEveningResume,clearEveningResume} from '../src/games/evening-resume.ts';
const opts={players:5,minutes:60,transport:'local',vibe:'party',ceiling:3,adultConsent:false,ramp:true,seed:77};
const by=id=>NIGHT_CATALOG.find(g=>g.id===id);
test('adaptive recommendations use only new per-game ratings, no stale data or other game stores',()=>{
 const stores={truth:{a:'great',b:'boring'},dare:{x:'repeat'},flag:{y:'boring'}};
 const read=g=>stores[g]??{};const start=snapshotEveningRatings('truth',read);stores.truth.b='great';stores.truth.c='boring';stores.dare.z='repeat';stores.flag.other='great';
 assert.deepEqual(eveningRatingDelta(start,snapshotEveningRatings('truth',read)),{great:1,boring:1,repeat:1});
 assert.deepEqual(eveningRatingDelta(start,start),{great:0,boring:0,repeat:0});
 assert.deepEqual(Object.keys(snapshotEveningRatings('truth',read)).sort(),['dare','truth']);
});
test('feedback switches family when possible, stays in consent and tempo bounds, alternatives have no side effects until start',()=>{
 const s=createEvening(opts),first=currentStep(s);
 const b=finishStep(s,'boring',2,{great:0,boring:4,repeat:1});const r=eveningRecommendations(b);
 assert.equal(b.consumedMinutes,2);assert.equal(b.feedback.length,1);assert.deepEqual(b.feedback[0].ratings,{great:0,boring:4,repeat:1});
 assert.notEqual(by(r[0].step.game).family,by(first.game).family);
 assert.match(r[0].reason,/меняем формат/);
 assert.equal(b.options.vibe,'party');assert.equal(b.options.adultConsent,false);assert.equal(b.options.ceiling,3);
 assert.equal(new Set(r.map(x=>x.step.game)).size,r.length);assert.equal(r.length,3);
 const choice=chooseEveningNext(b,r[1].step.game);assert.equal(currentStep(choice).game,r[1].step.game);assert.equal(choice.consumedMinutes,b.consumedMinutes);assert.deepEqual(choice.feedback,b.feedback);assert.deepEqual(choice.excluded,b.excluded);
 assert.equal(new Set(choice.steps.map(x=>x.game)).size,choice.steps.length);
 assert.equal(chooseEveningNext(choice,first.game),choice);
 assert.deepEqual(eveningRecommendations(choice)[0].step,currentStep(choice));
});
test('determinism, exhaustion, player and transport filters, consent unchanged even after feedback or alternative',()=>{
 for(const vibe of ['spicy','mix','memes','holiday','party','smart'])for(const players of [2,3,5,10])for(const transport of ['local','online','either'])for(const ceiling of [1,2,3]){
  const o={...opts,vibe,players,transport,minutes:20,ceiling,adultConsent:vibe==='spicy'};
  let s=createEvening(o);assert.deepEqual(s,createEvening(o));let rounds=0;
  while(currentStep(s)){assert.ok(++rounds<=20);const choices=eveningRecommendations(s);assert.ok(choices.length&&choices.length<=3);for(const {step} of choices){const g=by(step.game);assert.ok(g.min<=players&&g.max>=players);assert.ok(transport!=='online'||g.online);assert.ok(step.minutes<=o.minutes-s.consumedMinutes);assert.ok(step.intensity<=allowedIntensity(s.options,s.consumedMinutes));assert.equal(step.vibe,vibe);}
   if(choices[1])s=chooseEveningNext(s,choices[1].step.game);
   s=finishStep(s,'skip',0,{great:0,boring:2,repeat:1});assert.equal(s.options.adultConsent,o.adultConsent);assert.equal(s.options.vibe,vibe);
  }
  assert.deepEqual(eveningRecommendations(s),[]);assert.ok(s.consumedMinutes<=20);
 }
});
test('too much lowers ceiling; negative card feedback alone cannot raise or lower consent/ceiling',()=>{
 const s=createEvening({...opts,vibe:'spicy',adultConsent:true,ceiling:2,ramp:false});
 const rated=finishStep(s,'good',2,{great:0,boring:5,repeat:0});assert.equal(rated.options.ceiling,2);assert.equal(rated.options.vibe,'spicy');
 const b=finishStep(s,'too-much',2);assert.equal(b.options.ceiling,1);assert.equal(b.options.adultConsent,true);assert.ok(b.steps.slice(b.cursor).every(x=>x.intensity===1&&x.vibe==='spicy'));
});
test('resume persists aggregate only, deterministic corrections and explicit adult gate preserved',()=>{
 const s=createEvening({...opts,vibe:'spicy',adultConsent:true}),first=currentStep(s),n=finishStep(s,'good',3,{great:2,boring:0,repeat:0});
 const saved=makeEveningResume(n,[{kind:'played',game:first.game,minutes:3},{kind:'nomination',game:first.game,player:'SECRET_NAME',category:'winner',explicit:true},{kind:'mission',player:'SECRET_NAME',mission:'SECRET_ANSWER',completed:true}],false,true);
 assert.ok(saved);assert.equal(saved.wasPlaying,true);assert.equal(saved.events.length,1);assert.ok(!JSON.stringify(saved).includes('SECRET'));
 assert.deepEqual(normalizeEveningResume(JSON.parse(JSON.stringify(saved))),saved);
 assert.equal(saved.night.options.vibe,'spicy');assert.equal(saved.night.options.adultConsent,true);
 assert.equal(normalizeEveningResume({...saved,night:{...saved.night,options:{...saved.night.options,adultConsent:false}}}),null);
 assert.equal(normalizeEveningResume({...saved,night:{...saved.night,steps:[...saved.night.steps,saved.night.steps[0]]}}),null);
 assert.equal(normalizeEveningResume({...saved,events:[{kind:'played',game:first.game,minutes:99}]}),null);
 const extra={...saved,night:{...saved.night,options:{...saved.night.options,privateAnswer:'SECRET_EXTRA'}}};assert.ok(!JSON.stringify(normalizeEveningResume(extra)).includes('SECRET'));
 saveEveningResume(saved);assert.deepEqual(readEveningResume(),saved);clearEveningResume();assert.equal(readEveningResume(),null);
});
