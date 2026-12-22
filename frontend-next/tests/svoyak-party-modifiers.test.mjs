import assert from 'node:assert/strict'
import { partyModifiers as mods, partyModifierAt as draw, settlePartyModifier as settle } from '../../supabase/functions/myday-svoyak/party-modifiers.ts'
assert.ok(mods.length > 50)
assert.equal(new Set(mods.map(m => m.id)).size, mods.length)
assert.equal(new Set(mods.map(m => m.title)).size, mods.length)
function apply(id, score, more = {}) {
  const q = { players: score.map((points,i) => Object.freeze({id:String(i),points})), answererId:'0', questionValue:200, correct:true, baseDelta:200, ...more }
  Object.freeze(q.players)
  return settle(id, Object.freeze(q))
}
function got(id, scores, more) { return apply(id,scores,more).players.map(p=>p.points) }
assert.deepEqual(got('pick-pocket',[500,65],{opponentId:'1'}),[565,0])
assert.deepEqual(got('pick-pocket',[500,-65],{opponentId:'1'}),[500,-65])
assert.deepEqual(got('gift-from-me',[50,25,48],{opponentId:'2'}),[0,25,98])
assert.deepEqual(got('gift-pick',[450,700,252],{opponentId:'missing'}),[450,700,352])
assert.deepEqual(got('split-route',[350,130,410]),[350,30,510])
assert.deepEqual(got('equal-split',[30,45,22],{questionValue:100}),[64,78,55])
assert.deepEqual(got('gap-closer',[400,550]),[550,550])
assert.deepEqual(got('overtake',[400,250,300,500]),[520,250,300,500])
assert.deepEqual(got('swap-close',[400,380],{opponentId:'1'}),[380,400])
assert.deepEqual(got('swap-close',[400,200],{opponentId:'1'}),[400,200])
assert.deepEqual(got('toward-mean',[400,300]),[350,350])
assert.deepEqual(got('round-nearest',[-33,100]),[-50,100])
assert.deepEqual(got('mirror-debt',[-30,200]),[30,200])
assert.deepEqual(got('full-shield',[180,300],{baseDelta:-200,correct:false}),[380,300])
assert.deepEqual(got('half-share',[180,300],{baseDelta:-201,correct:false}),[280,401])
assert.deepEqual(got('full-shield',[180,300]),[180,300])
assert.deepEqual(got('last-second',[180,300],{remainingMs:1000}),[180,300])
assert.deepEqual(got('last-second',[180,300],{remainingMs:999}),[380,300])
assert.deepEqual(got('marathon',[180,300],{streakBefore:3}),[280,300])
assert.equal(apply('encore',[200,300],{eventId:'a',processedEventIds:['a']}).consumed,false)
assert.equal(apply('encore',[200,300],{eventId:'b',processedEventIds:['a']}).consumed,true)
assert.equal(apply('big-stage',[200,300]).consumed,true)
assert.equal(apply('big-stage',[200,300]).applied,false)

for (const n of [2,3,4]) {
  const eligible = mods.filter(m=>!m.minPlayers || m.minPlayers<=n).filter(m=>!m.needs)
  const ids = eligible.map((_,j)=>draw('round-12',j,n).id)
  assert.equal(new Set(ids).size,eligible.length)
  assert.deepEqual(ids,eligible.map((_,j)=>draw('round-12',j,n).id))
  assert.ok(ids.every(id=>eligible.some(m=>m.id===id)))
}
const states = []
for (const a of [-305,-100,0,50,175,398,600,820,1035])
 for (const b of [-100,0,50,275,500,1650])
  for (const d of [-33,0,50,600,1750]) {
    const v = [100, 200, 300, 400, 500][Math.abs(a+b+3*d)%5]
    const score = [a+v,b,d,450]
    states.push([score, {questionValue:v,baseDelta:v, remainingMs:Math.abs(a-d)*23%6000, streakBefore:Math.abs(a-b)%7, opponentId:'2'}])
  }
states.push([[200,0,0,0],{questionValue:200,baseDelta:200,remainingMs:400,streakBefore:0,opponentId:'1'}])
states.push([[450,200,70,450],{questionValue:200,baseDelta:200,remainingMs:5500,streakBefore:0,opponentId:'1'}])
const fingerprints = new Map()
const allWrong = new Set(mods.filter(m=>m.trigger==='wrong').map(m=>m.id))
for (const mod of mods) {
  let occurred = 0
  const ss = states.map(([sc,x])=>{
    const a=apply(mod.id, sc, x)
    const b=apply(mod.id, sc, {...x,correct:false,baseDelta:-x.baseDelta})
    if(!allWrong.has(mod.id)) assert.equal(b.applied,false)
    const c=allWrong.has(mod.id)? b:a
    if(c.applied) occurred++
    const diffs=c.players.map((p,i)=>p.points-sc[i])
    assert.deepEqual(c.effects,c.players.flatMap((p,i)=>diffs[i]===0?[]:[{id:p.id,delta:diffs[i]}]))
    return diffs.join(',')
  }).join('|')
  assert.ok(occurred>0,mod.id+' never triggered')
  assert.ok(!fingerprints.has(ss),'same observed scoring: '+mod.id+' vs '+fingerprints.get(ss))
  fingerprints.set(ss,mod.id)
}
console.log(mods.length, 'unique rules; distinct scoring across', states.length, 'scenarios; correct/wrong verification passed')
