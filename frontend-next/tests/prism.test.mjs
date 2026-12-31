import { test } from "node:test";
import assert from "node:assert/strict";
import {getPrismPrefs,prismColors,prismContrast,readPrismThemeFile,rebasePrismPrefs} from "../src/domain/prism.ts";
import {layoutPrismWeekBlocks,prismFreeSlots,prismMinuteAt,prismSlotOverlaps,readPrismSlot,weekRange} from "../src/domain/prismSchedule.ts";

test("Prism validates imported values and preserves the tools tab",()=>{
  const data=readPrismThemeFile({format:"myday-appearance",version:1,scheme:"dark",appearance:{accent:"javascript:fake",tabs:["study","study","bad"],start:"tasks",material:"broken",tasks:[{id:"shadow"}]}});
  assert.equal(data.prefs.accent,""); assert.equal(data.prefs.material,"glass");
  assert.deepEqual(data.prefs.tabs,["study","more"]);assert.equal(data.prefs.start,"study");
  assert.equal("tasks" in data.prefs,false);assert.equal(data.scheme,"dark");
  assert.throws(()=>readPrismThemeFile({tasks:[],hw:[]}));
});
test("custom accents preserve legibility on both schemes",()=>{
  for (const preset of ["prism","ink","paper","peach"]) for (const dark of [true,false]) for(const color of ["#ffffff","#000000","#ae32af","#ff965f","#777777","#ffccee"]){
    const c=prismColors(getPrismPrefs({preset,accent:color}),dark);
    for(const surface of [c.bg,c.surface,c.raised,c.soft]){
      assert.ok(prismContrast(c.accent,surface)>=4.5,[preset,dark,color,surface]);
      assert.ok(prismContrast(c.muted,surface)>=4.5,[preset,dark,color,surface]);
    }
    for(const fill of [c.gridEvent,c.gridStudy,c.gridWork,c.soft])
      assert.ok(prismContrast(c.ink,fill)>=4.5,[preset,dark,color,fill]);
    assert.ok(prismContrast(c.onAction,c.action)>=4.5,[preset,dark,color]);
  }
});
test("candidate blocks do not overwrite existing events or go overnight",()=>{
  const entries=[{start:"09:00",end:"10:45"},{start:"11:07",end:"13:00"},{start:"21:30",end:"04:00"}];
  const options=prismFreeSlots(entries,9*60,25);
  assert.deepEqual(options,[{start:780,end:805,free:510}]);
  assert.deepEqual(prismFreeSlots(entries,21*60+32,25),[]);
  assert.equal(readPrismSlot({date:"2026-12-21",start:"22:00",end:"21:00"}),null);
});
test("week range includes late events and overnight continuations",()=>{
  const r=weekRange([{start:"23:00",end:"02:00",carriedOver:true},{start:"23:00",end:"02:00"}]);
  assert.equal(r.start,0); assert.equal(r.end,1440); assert.equal(r.ticks.at(-1),1440);
});

test("weekly grid converts a tap to local quarter-hour, clamped within visible day",()=>{
  assert.equal(prismMinuteAt(-7,384,540,1260),540);
  assert.equal(prismMinuteAt(100,300,540,1260),780);
  assert.equal(prismMinuteAt(300,300,0,1440),1425);
  assert.equal(prismMinuteAt(300,300,540,1260),1245);
  assert.equal(prismMinuteAt(99,0,540,1260),540);
});
test("manual task placement permits adjacent slots and blocks overnight collisions",()=>{
  const entries=[{start:"23:00",end:"02:00",carriedOver:true},{start:"09:00",end:"10:00"},{start:"15:00"}];
  assert.equal(prismSlotOverlaps(entries,60,90),true);
  assert.equal(prismSlotOverlaps(entries,120,150),false);
  assert.equal(prismSlotOverlaps(entries,555,585),true);
  assert.equal(prismSlotOverlaps(entries,600,630),false);
  assert.equal(prismSlotOverlaps(entries,915,960),true);
});

test("short adjacent hits share a cluster only where their visible boxes intersect",()=>{
  const blocks=layoutPrismWeekBlocks([
    {id:"a",start:"00:00",end:"00:15"},
    {id:"b",start:"00:15",end:"00:30"},
    {id:"c",start:"12:00",end:"12:30"},
    {id:"d",start:"23:55",end:"23:58"},
  ],0,1440);
  assert.deepEqual(blocks.map(({e,lane,lanes})=>[e.id,lane,lanes]),[["a",0,2],["b",1,2],["c",0,1],["d",0,1]]);
  assert.ok(blocks[0].b>blocks[1].a,"single-column minimum-size blocks would intercept taps");
  assert.equal(blocks.at(-1).b,1440);
  assert.ok(blocks.at(-1).b-blocks.at(-1).a>=34);
});

test("Russian settings search recognizes real control wording and not empty punctuation",async()=>{
  const {matchesSettingsSearch} = await import("../src/domain/settingsSearch.ts");
  const controls = "порядок вкладки крупный текст движение анимации выключить";
  assert.equal(matchesSettingsSearch("отключить анимацию",controls),true);
  assert.equal(matchesSettingsSearch("порядок вкладок",controls),true);
  assert.equal(matchesSettingsSearch("большой текст",controls),true);
  assert.equal(matchesSettingsSearch("  ТЁМНУЮ  ", "светлая темная"),true);
  assert.equal(matchesSettingsSearch("-----",controls),false);
  assert.equal(matchesSettingsSearch("мелодия звонка",controls),false);
});

test("appearance rebase keeps unsaved local edits and pulls untouched remote fields",()=>{
  const base=getPrismPrefs({density:"normal",material:"glass",accent:"#5556d8"});
  const draft=getPrismPrefs({...base,density:"compact",tabs:["today","plan","more"]});
  const remote=getPrismPrefs({...base,material:"matte",accent:"#ff9f20"});
  const merged=rebasePrismPrefs(base,draft,remote);
  assert.equal(merged.density,"compact");
  assert.equal(merged.material,"matte");
  assert.equal(merged.accent,"#ff9f20");
  assert.deepEqual(merged.tabs,["today","plan","more"]);
  assert.deepEqual(rebasePrismPrefs(base,base,remote),remote);
});

test("planner preserves the real estimate and includes only intervals big enough",()=>{
  assert.deepEqual(prismFreeSlots([{start:"12:00",end:"13:00"}],9*60,240),[
    {start:13*60,end:17*60,free:9*60},
  ]);
  assert.deepEqual(prismFreeSlots([],8*60,841),[]);
  assert.equal(prismFreeSlots([],8*60,2)[0].end,8*60+2);
});

test("planner respects carried-over shifts, contained overlaps and exact edges",()=>{
  const entries=[{start:"23:00",end:"09:00",carriedOver:true},{start:"09:30",end:"10:30"},
    {start:"09:45",end:"09:59"},{start:"11:00",end:"11:01"},{start:"12:00"}];
  const options=prismFreeSlots(entries,8*60,30);
  assert.deepEqual(options.slice(0,2).map(o=>[o.start,o.end]),[[540,570],[630,660]]);
  assert.ok(options.every(o=>!prismSlotOverlaps(entries,o.start,o.end)));
  assert.equal(prismFreeSlots(entries,11*60+5,30)[0].start,665);
});

test("day load unions overlapping/adjacent intervals and explains un-timed estimates",async()=>{
  const {summarizePrismWindow}=await import("../src/domain/prismSchedule.ts");
  const result=summarizePrismWindow([{start:"09:00",end:"11:00"},{start:"10:00",end:"12:00"},{start:"12:00",end:"12:30"},{start:"09:00",end:"11:00"},{start:"15:00"},{title:"Без времени"}],480,1320);
  assert.equal(result.busy,240);assert.equal(result.free,600);
  assert.equal(result.estimated,1);assert.equal(result.untimed,1);
  assert.deepEqual(result.busyRanges,[{start:540,end:750},{start:900,end:930}]);
  assert.deepEqual(result.gaps,[{start:480,end:540},{start:750,end:900},{start:930,end:1320}]);
  assert.equal(result.busy+result.free,result.end-result.start);
});
test("remaining window respects night shifts, passed time and exact boundaries",async()=>{
  const {summarizePrismWindow}=await import("../src/domain/prismSchedule.ts");
  const entries=[{start:"23:00",end:"09:00",carriedOver:true},{start:"21:30",end:"02:00"}];
  const full=summarizePrismWindow(entries,480,1320);
  assert.equal(full.busy,90);assert.equal(full.free,750);
  assert.deepEqual(full.gaps,[{start:540,end:1290}]);
  const after=summarizePrismWindow(entries,1319,1320);assert.equal(after.busy,1);assert.equal(after.free,0);
  assert.equal(summarizePrismWindow(entries,1380,1320).free,0);
  assert.equal(summarizePrismWindow(entries,540,1320).busy,30);
  assert.equal(summarizePrismWindow([{start:"10:00",end:"nope"}],480,1320).estimated,1);
});
test("priority recommendations are deterministic, capped and do not duplicate IDs or invent deadlines",async()=>{
  const {dayPriorities}=await import("../src/domain/prismSchedule.ts");
  const date="2026-12-31";
  const tasks=[{id:"overdue",title:"A",due:"2026-12-30",prio:1},{id:"today",title:"B",due:date,prio:2,prismSlot:{date,start:"12:00",end:"13:00"}},{id:"today",title:"duplicate",due:date,prio:2},{id:"next",title:"C",due:"2027-01-01",prio:2},{id:"undated",title:"D",prio:2},{id:"done",title:"E",due:date,status:2},{id:"planned",title:"F",prismSlot:{date,start:"15:00",end:"16:00"}}];
  const hw=[{id:"hw",title:"Лаба",due:date},{id:"completed",due:date,status:2}];
  const snapshot=JSON.stringify(tasks);
  assert.deepEqual(dayPriorities(tasks,hw,date).map(p=>`${p.kind}:${p.id}`),["task:overdue","task:today","homework:hw"]);
  assert.deepEqual(dayPriorities(tasks,hw,date,false).map(p=>p.id),["today","hw","planned"]);
  assert.deepEqual(dayPriorities([tasks[4]],[],date).map(p=>p.id),["undated"]);
  assert.equal(JSON.stringify(tasks),snapshot);
});

test("day load agrees with a minute-by-minute oracle across 150 overlapping cases",async()=>{
  const {summarizePrismWindow,timeFromMinute}=await import("../src/domain/prismSchedule.ts");
  let seed=20261231;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
  for(let trial=0;trial<150;trial++){
    const from=480+random(840),to=1320;
    const intervals=Array.from({length:1+random(12)},()=>{const a=random(1440),b=random(1440);return {a,b};});
    const entries=intervals.map(({a,b})=>({start:timeFromMinute(a),end:timeFromMinute(b)}));
    const result=summarizePrismWindow(entries,from,to);
    let oracle=0;for(let minute=from;minute<to;minute++)if(intervals.some(({a,b})=>minute>=a&&minute<(b<a?1440:Math.max(a+1,b))))oracle++;
    assert.equal(result.busy,oracle,`trial ${trial}`);assert.equal(result.free+result.busy,to-from);
    assert.equal(result.gaps.reduce((sum,g)=>sum+g.end-g.start,0),result.free);
  }
});
