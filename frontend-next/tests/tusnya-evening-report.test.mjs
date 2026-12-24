import {test} from 'node:test';
import assert from 'node:assert/strict';
import {eveningReport,postcardLabels} from '../src/games/evening-report.ts';
const roster=['Ника секрет','Макс секрет','Третий'];
const played={kind:'played',game:'who',minutes:4}, skipped={kind:'skipped',game:'flag',minutes:1};
const victory={kind:'nomination',game:'who',player:roster[0],category:'winner',explicit:true};
const mission={kind:'mission',player:roster[1],mission:'ПРИВАТНАЯ МИССИЯ',completed:true};
test('empty evening invents no winner or played game, aggregate postcard numeric only',()=>{
 const report=eveningReport([],roster,[]);assert.deepEqual(report.leaders,[]);assert.deepEqual(report.timeline,[]);assert.deepEqual(report.postcard,{played:0,skipped:0,minutes:0,players:3});
});
test('only host marks, unique confirmed wins and completed missions; skipped/invalid votes do not count',()=>{
 const report=eveningReport([played,played,skipped,victory,victory,{...victory,game:'flag'},{...victory,player:'Чужак'},{...victory,explicit:false},mission,mission],roster,[{game:'who',result:'good'},{game:'flag',result:'boring'}]);
 assert.deepEqual(report.postcard,{played:1,skipped:1,minutes:5,players:3});assert.deepEqual(report.leaders,[roster[0]]);assert.equal(report.tally[0].wins,1);assert.equal(report.tally[1].missions,1);assert.equal(report.timeline[1].reason,'boring');
 const text=JSON.stringify(report.postcard)+JSON.stringify(postcardLabels(report.postcard));for(const secret of [...roster,'ПРИВАТНАЯ МИССИЯ','who','flag','boring'])assert.ok(!text.includes(secret));
});
test('ties honest, personal marks absent after aggregate resume',()=>{
 const second={kind:'played',game:'sync',minutes:8};const a=eveningReport([played,second,victory,{...victory,game:'sync',player:roster[1]}],roster,[]);
 assert.deepEqual(a.leaders,roster.slice(0,2));const restored=eveningReport([played,second],roster,[]);assert.deepEqual(restored.leaders,[]);assert.deepEqual(restored.postcard,a.postcard);assert.ok(restored.tally.every(x=>x.wins===0&&x.missions===0));
});
