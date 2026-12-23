import {test} from 'node:test';
import assert from 'node:assert/strict';
import {NIGHT_CATALOG,createEvening,currentStep,finishStep,lowerCeiling,allowedIntensity} from '../src/games/evening-plan.ts';
const opts={players:5,minutes:60,transport:'local',vibe:'party',ceiling:3,adultConsent:false,ramp:true,seed:77};
test('catalog covers all 20 real game ids; deterministic bounded plans',()=>{
 assert.equal(NIGHT_CATALOG.length,20);
 for(let players=2;players<=10;players++)for(let ceiling=1;ceiling<=3;ceiling++)for(const transport of ['online','local','either']){
  const o={...opts,players,ceiling,transport};const s=createEvening(o);assert.deepEqual(s,createEvening(o));
  assert.equal(new Set(s.steps.map(x=>x.game)).size,s.steps.length);
  let elapsed=0;
  for(const x of s.steps){const g=NIGHT_CATALOG.find(g=>g.id===x.game);assert.ok(g.min<=players&&g.max>=players);assert.ok(transport!=='online'||g.online);assert.ok(x.intensity<=allowedIntensity(o,elapsed));elapsed+=x.minutes;}
  assert.ok(elapsed<=opts.minutes);
 }
});
test('spicy cannot be inferred by pace and requires explicit consent; clean mix stays clean',()=>{
 assert.equal(createEvening({...opts,vibe:'spicy'}).options.vibe,'party');
 assert.ok(createEvening({...opts,vibe:'spicy',adultConsent:true}).steps.every(x=>x.vibe==='spicy'));
 for(const vibe of ['mix','party','smart','memes','holiday'])assert.ok(createEvening({...opts,vibe,adultConsent:true}).steps.every(x=>x.vibe===vibe));
});
test('bored/skip chooses a different compatible title, consumes zero by default, excludes skipped forever',()=>{
 const s=createEvening(opts),first=currentStep(s);
 const b=finishStep(s,'boring');assert.equal(b.consumedMinutes,0);assert.ok(b.excluded.includes(first.game));assert.notEqual(currentStep(b)?.game,first.game);assert.ok(b.steps.slice(b.cursor).every(x=>x.game!==first.game));
 assert.deepEqual(s.feedback,[]);
});
test('pace can be lowered but not increased automatically; too-much lowers and future plan stays below',()=>{
 const s=createEvening(opts),l=lowerCeiling(s,1);assert.ok(l.steps.every(x=>x.intensity<=1));
 assert.throws(()=>lowerCeiling(l,2));
 const b=finishStep(s,'too-much',2);assert.equal(b.options.ceiling,2);assert.equal(b.consumedMinutes,2);assert.ok(b.steps.slice(b.cursor).every(x=>x.intensity<=2));
});
test('strict exclusion and completed plan remain terminal, never spill over duration',()=>{
 let s=createEvening({...opts,minutes:20,exclude:['sync','flag']});
 while(currentStep(s))s=finishStep(s,'good');
 assert.ok(s.consumedMinutes<=20);assert.equal(currentStep(s),undefined);assert.equal(finishStep(s,'good'),s);assert.ok(s.feedback.every(x=>!['sync','flag'].includes(x.game)));
 assert.throws(()=>createEvening({...opts,players:11}));assert.throws(()=>createEvening({...opts,minutes:-1}));
});
