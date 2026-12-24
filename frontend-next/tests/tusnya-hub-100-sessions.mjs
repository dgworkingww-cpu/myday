// Reproducible, real production Hub + child engines; no network, no mock game mechanics.
import assert from 'node:assert/strict';
import {createHub,readCreate,mutateHub,hubView} from '../../supabase/functions/tusnya-hub/engine.ts';
import {mutateAdapter,adapterView} from '../../supabase/functions/tusnya-hub/adapter.ts';
import {svoyakView,advanceSvoyak} from '../../supabase/functions/tusnya-hub/svoyak-adapter.ts';
import {arenaDeck} from '../../supabase/functions/myday-svoyak/arena.ts';
const base=0x5e5510a1,moods=['party','memes','smart','holiday','mix'],games=['flag','sync','who','spy','imposter','svoyak'];
const count=Number(process.env.SESSIONS??100);
function rng(seed){let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
const randint=(r,n)=>Math.floor(r()*n),fail=(f,code)=>assert.throws(f,e=>e.code===code,{message:code});
const observer='observer-private',outsider='outsider-private';
const noPrivate=(obj,actors)=>{const s=JSON.stringify(obj);for(const a of [...actors,observer,outsider])assert.ok(!s.includes(a),`PRIVATE_ID:${a}`);for(const key of ['actor','blocked','votes','ref','roles','deck','seed','tv','hash','token'])assert.ok(!s.includes('"'+key+'"'),`PRIVATE_KEY:${key}`);};
function setup(game,i,rand){
 const min=['flag','sync','svoyak'].includes(game)?2:3,n=min+randint(rand,(game==='svoyak'?4:10)-min+1),actors=Array.from({length:n},(_,j)=>`private-auth-${i}-${j}`),mood=moods[i%moods.length];let now=1_000_000+i*60_000;
 let room=createHub(actors[0],readCreate({name:'P1',max:n}));for(let j=1;j<n;j++)room=mutateHub(room,actors[j],{action:'join',name:'P'+(j+1)},now);
 room=mutateHub(room,observer,{action:'join',role:'observer'},now);
 // Reconnect same authenticated identity is idempotent even with forged name/role.
 for(const a of actors)assert.strictEqual(mutateHub(room,a,{action:'join',name:'Other',role:'observer'},now),room);
 fail(()=>mutateHub(room,outsider,{action:'join',name:'Outsider'},now),'ROOM_FULL');
 fail(()=>mutateHub(room,observer,{action:'ready',ready:true},now),'OBSERVER_ONLY');
 if(i%4===0)room=mutateHub(room,room.host,{action:'transfer',target:room.players.at(-1).seat},now);
 for(const a of actors)room=mutateHub(room,a,{action:'ready',ready:true},now);
 const other=game==='flag'?'sync':'flag';room=mutateHub(room,room.host,{action:'poll',games:[game,other]},now);const poll=room.poll.id;
 let voted=0;for(let j=0;j<n;j++){
  if(i%9===0&&j===n-1)continue;
  const a=actors[j];room=mutateHub(room,a,{action:'vote',poll,vote:game},now);voted++;assert.strictEqual(mutateHub(room,a,{action:'vote',poll,vote:game},now),room);
  fail(()=>mutateHub(room,a,{action:'vote',poll,vote:other},now),'ALREADY_VOTED');
  const tv=hubView(room,observer,'ABC234',0,now);assert.equal(tv.poll.ownVote,undefined);if(voted<n)assert.equal(tv.poll.counts,undefined);noPrivate(tv,actors);
 }
 if(voted<n){fail(()=>mutateHub(room,room.host,{action:'resolve',poll},now),'VOTING_OPEN');now=room.poll.deadline;}
 room=mutateHub(room,room.host,{action:'resolve',poll},now);assert.equal(room.selected.game,game);
 const total=3+randint(rand,8);fail(()=>mutateAdapter(room,room.host,'launch',{mood:'spicy',total},now,rand),'SPICY_CONSENT');
 room=mutateAdapter(room,room.host,'launch',{mood,total,rules:{size:3,answer:[10,15,20,30,45,60][i%6],buzz:[10,15,20,30][i%4],final:[25,40,60][i%3],penalty:i%2===0,review:i%3===0?'auto':'host',twists:i%5!==0,typed:true}},now,rand);
 return{room,actors,mood,now,total};
}
function party(game,i,rand,metrics){
 let {room,actors,mood,now,total}=setup(game,i,rand);const seats=room.players.map(p=>p.seat),scores=Array(actors.length).fill(0),prompts=new Set();
 const send=(actor,action,d={})=>{room=mutateAdapter(room,actor,action,{match:room.pollNumber,gameRound:room.active?.party?.round,...d},now,rand);};
 for(let round=1;round<=total;round++){
  let child=room.active.party;assert.equal(child.round,round);assert.equal(child.mood,mood);assert.equal(child.bankRevision,14);assert.deepEqual(child.players.map(p=>p.actor),actors);
  // Public views contain only own votes and own secret, never actor identities.
  const tv=adapterView(room,observer);assert.equal(tv.role,undefined);assert.equal(tv.ownVote,undefined);assert.equal(tv.result,undefined);noPrivate(tv,actors);
  if(game==='spy'||game==='imposter'){
   assert.equal(tv.choices,undefined);assert.equal(child.phase,'discuss');const secret=child.card;
   actors.forEach((a,j)=>{const player=adapterView(room,a);assert.equal(player.ownVote,null);assert.equal(player.result,undefined);noPrivate(player,actors);if(game==='spy'){assert.equal(player.role.kind,j===secret.roleSeat?'spy':'civilian');assert.equal(player.role.word,j===secret.roleSeat?undefined:secret.secret);}else assert.equal(player.role.word,j===secret.roleSeat?secret.otherSecret:secret.secret);});
   fail(()=>send(actors.find(a=>a!==room.host),'gameReveal'),'HOST_ONLY');if(i%3===0)now=child.deadline;send(room.host,'gameReveal');child=room.active.party;metrics.discussions++;
  }else{assert.ok(!prompts.has(child.deck[round-1]));prompts.add(child.deck[round-1]);}
  fail(()=>send(observer,'gameVote',{choice:0}),'OBSERVER_ONLY');fail(()=>send(actors[0],'gameVote',{choice:0,gameRound:round-1}),'STALE');
  if(i%7===0&&round===2){room=mutateHub(room,room.host,{action:'transfer',target:room.players.find(p=>p.actor!==room.host).seat},now);metrics.transfers++;}
  const votes=Array(actors.length).fill(null),counts=Array(child.card.choices.length).fill(0);
  for(let j=0;j<actors.length;j++){
   const a=actors[j];if((i+round)%6===0&&j===actors.length-1)continue;
   if(['who','spy','imposter'].includes(game))fail(()=>send(a,'gameVote',{choice:j}),'SELF_VOTE');
   let v=randint(rand,counts.length+1)-1;if(v===j&&['who','spy','imposter'].includes(game))v=(j+1)%actors.length;
   send(a,'gameVote',{choice:v});votes[j]=v;if(v>=0)counts[v]++;
   const before=room;send(a,'gameVote',{choice:v});assert.strictEqual(room,before);metrics.duplicateVotes++;
   assert.strictEqual(mutateHub(room,a,{action:'join',name:'Reconnect'},now),room);metrics.reconnects++;
   for(let k=0;k<actors.length;k++)assert.equal(adapterView(room,actors[k]).ownVote,votes[k]);assert.equal(adapterView(room,observer).ownVote,undefined);assert.equal(adapterView(room,observer).result,undefined);
  }
  if(votes.some(v=>v===null)){fail(()=>send(room.host,'gameReveal'),'VOTING_OPEN');now=room.active.party.deadline;fail(()=>send(actors[votes.indexOf(null)],'gameVote',{choice:-1}),'TIMEOUT');metrics.timeoutRounds++;}
  send(room.host,'gameReveal');const result=adapterView(room,observer).result;assert.deepEqual(result.counts,counts);
  const high=Math.max(0,...counts),leaders=high?counts.flatMap((v,j)=>v===high?[j]:[]):[],winner=leaders.length===1?leaders[0]:null;assert.equal(result.winner,winner);
  if(game==='sync')votes.forEach((v,j)=>{if(v!==null&&v>=0)scores[j]+=Math.max(0,counts[v]-1);});
  if(game==='who'&&winner!==null)scores[winner]++;
  if(game==='spy'||game==='imposter'){
   const target=child.card.roleSeat,caught=winner===target;assert.equal(result.caught,caught);assert.equal(result.roleSeat,seats[target]);if(high>0)scores.forEach((_,j)=>scores[j]+=caught?(j===target?0:1):(j===target?2:0));
  }
  assert.deepEqual(room.active.party.players.map(p=>p.points),scores);metrics.rounds++;
  if(round<total)send(room.host,'gameNext');else{send(room.host,'gameFinish',{awards:Object.fromEntries(seats.map(s=>[s,99999]))});assert.equal(room.phase,'lobby');assert.deepEqual(room.players.map(p=>p.score),scores);assert.equal(room.history.length,1);fail(()=>mutateAdapter(room,room.host,'gameFinish',{gameRound:round,match:room.pollNumber},now,rand),'BAD_PHASE');}
 }
}
function svoyak(i,rand,metrics){
 let {room,actors,now}=setup('svoyak',i,rand),guard=0,lastQuestion=-1,answered=new Set();
 const send=(actor,move,d={})=>{room=mutateAdapter(room,actor,'svoyakAction',{match:room.pollNumber,round:room.active.svoyak.arena.round,move,...d},now,rand);};
 const advance=()=>{room=advanceSvoyak(room,now);};
 const projection=()=>{const c=room.active.svoyak,v=svoyakView(room,observer,'ABC234',0,now);noPrivate(v,actors);assert.equal(v.ownWager,undefined);assert.equal(v.ownFinal,undefined);assert.equal(v.clue?.ownBid,undefined);assert.equal(v.clue?.bidMax,undefined);if(!['end','reveal'].includes(c.phase)){assert.equal(v.question?.correct,undefined);assert.equal(v.question?.answer,undefined);assert.equal(v.question?.explanation,undefined);assert.ok(v.players.every(x=>x.stake===undefined));}return v;};
 while(room.active.svoyak.phase!=='end'){
  assert.ok(++guard<1000,'Svoyak did not finish');let c=room.active.svoyak,clue=c.clue,d=arenaDeck(c.arena.seed,c.arena.round,c.rules),who=c.players[c.picker].id;
  // Test observer projection in every phase (including secret auction/wager).
  projection();noPrivate(hubView(room,observer,'ABC234',0,now),actors);
  if(guard%7===0){assert.strictEqual(mutateHub(room,actors[0],{action:'join',name:'Reconnect'},now),room);metrics.reconnects++;}
  if(c.reading){assert.equal(c.deadline,0);fail(()=>send(actors.find(a=>a!==room.host),'read-done',clue?{cell:clue.cell}:{}),'HOST_ONLY');send(room.host,'read-done',clue?{cell:clue.cell}:{});metrics.reads++;continue;}
  if(c.phase==='board'){
   const available=Array.from({length:d.rounds.length*5},(_,j)=>j).filter(j=>!c.seen.includes(j));assert.ok(available.length);const cell=available[randint(rand,available.length)];fail(()=>send(observer,'pick',{cell}),'OBSERVER_ONLY');send(who,'pick',{cell});lastQuestion=cell;metrics.questions++;continue;
  }
  if(c.phase==='gift'){metrics.gifts++;if(rand()<.25){now=c.deadline;advance();metrics.timeoutRounds++;}else send(who,'gift',{target:(c.picker+1)%c.players.length,cell:clue.cell});continue;}
  if(c.phase==='bid'){metrics.auctions++;const bidder=c.players.find(p=>clue.bids[c.players.indexOf(p)]===null);if(rand()<.15){now=c.deadline;advance();metrics.timeoutRounds++;}else{const j=c.players.indexOf(bidder),amt=rand()<.5?0:clue.value;send(bidder.id,'bid',{amount:amt,cell:clue.cell});if(room.active.svoyak.phase==='bid')for(const [k,p] of c.players.entries())assert.equal(svoyakView(room,p.id,'ABC234',0,now).clue.ownBid,k===j?amt:room.active.svoyak.clue.bids[k]);}continue;}
  if(c.phase==='buzz'){
   if(clue.dj&&!c.openAt){send(room.host,'dj-start',{cell:clue.cell});continue;}
   if(rand()<.10){now=c.deadline;advance();metrics.timeoutRounds++;continue;}
   if(c.openAt>now)now=c.openAt;const candidates=c.players.filter((p,j)=>!clue.tried.includes(j));assert.ok(candidates.length);const a=candidates[randint(rand,candidates.length)].id;send(a,'buzz',{cell:clue.cell,window:clue.window});const before=room;send(a,'buzz',{cell:clue.cell,window:clue.window});assert.strictEqual(room,before);metrics.duplicateVotes++;
   const next=room.active.svoyak;if(next.openAt>now){fail(()=>send(a,'answer',{cell:clue.cell,window:clue.window,choice:0,text:'test'}),'BAD_MOVE');metrics.antiSpam++;}continue;
  }
  if(c.phase==='answer'||c.phase==='race'){
   if(rand()<.09){now=c.deadline;advance();metrics.timeoutRounds++;continue;}
   const candidates=c.players.map((p,j)=>({p,j})).filter(({j})=>c.phase==='answer'?j===clue.winner:!clue.tried.includes(j));assert.ok(candidates.length);const {p,j}=candidates[randint(rand,candidates.length)];if(c.openAt>now)now=c.openAt;
   const q=d.rounds[Math.floor(clue.cell/5)].cells[clue.cell%5],right=rand()<.72,before=c.players.map(p=>p.points),key=c.arena.round+':'+clue.cell+':'+j;
   assert.ok(!answered.has(key));answered.add(key);const data={cell:clue.cell,window:clue.window,target:(j+1)%c.players.length,...(clue.typed?{text:right?q.choices[q.correct]:'totally-invalid-response-987'}:{choice:right?q.correct:(q.correct+1)%4})};
   send(p.id,'answer',data);const after=room.active.svoyak;metrics.answers++;if(right)metrics.correct++;
   // Independent base point accounting plus server-declared modifier effects.
   const penalty=clue.twist==='auction'||(c.rules.penalty!==false&&clue.twist!=='free'&&clue.twist!=='race');const expected=[...before];expected[j]+=right?clue.value:penalty?-clue.value:0;
   if(!clue.partySettled&&after.clue?.partySettled){for(const x of after.clue.partyEffects??[])expected[x.seat]+=x.delta;metrics.modifiers++;}
   assert.deepEqual(after.players.map(p=>p.points),expected);
   fail(()=>send(p.id,'answer',data),'BAD_MOVE');continue;
  }
  if(c.phase==='reveal'){assert.equal(clue.cell,lastQuestion);assert.ok(projection().question);if(c.deadline&&rand()<.5){now=c.deadline;advance();}else send(room.host,'next',{cell:clue.cell});metrics.rounds++;continue;}
  if(c.phase==='break'){assert.equal(c.seen.length,d.rounds.length*5);send(room.host,'round');continue;}
  if(c.phase==='wager'){
   const p=c.players.find(p=>p.wager===null);assert.ok(p);if(rand()<.10){now=c.deadline;advance();metrics.timeoutRounds++;}else{send(p.id,'wager',{amount:randint(rand,Math.max(0,p.points)+1)});const tv=projection();assert.equal(tv.ownWager,undefined);}continue;
  }
  if(c.phase==='final'){
   const p=c.players.find(p=>p.final===null);assert.ok(p);if(rand()<.15){now=c.deadline;advance();metrics.timeoutRounds++;}else{const before=c.players.map(p=>p.points);send(p.id,'final',{choice:rand()<.65?d.final.correct:(d.final.correct+1)%4});const next=room.active.svoyak;if(next.phase!=='end')assert.deepEqual(next.players.map(p=>p.points),before);else{next.players.forEach((p,j)=>assert.equal(p.points,before[j]+(p.final===d.final.correct?1:-1)*(p.wager??0)));} }continue;
  }
  throw Error('Unhandled phase '+c.phase);
 }
 const c=room.active.svoyak;assert.equal(projection().question.correct,arenaDeck(c.arena.seed,2,c.rules).final.correct);const ranking=room.players.map(p=>{const points=c.players.find(x=>x.id===p.actor).points;return Math.max(0,3-c.players.filter(x=>x.points>points).length);});room=mutateAdapter(room,room.host,'gameFinish',{match:room.pollNumber,awards:{p1:99999}},now,rand);assert.equal(room.phase,'lobby');assert.deepEqual(room.players.map(p=>p.score),ranking);assert.equal(room.history.length,1);metrics.finals++;
}
const results={};for(const [gix,game] of games.entries()){
 const metrics={rounds:0,questions:0,answers:0,correct:0,modifiers:0,reads:0,auctions:0,gifts:0,finals:0,discussions:0,timeoutRounds:0,duplicateVotes:0,reconnects:0,transfers:0,antiSpam:0};const failures=[];let passed=0;
 for(let i=0;i<count;i++){const seed=(base+gix*10000+i)>>>0;try{(game==='svoyak'?svoyak:(i,r,m)=>party(game,i,r,m))(i,rng(seed),metrics);passed++;}catch(e){failures.push({i,seed,message:e.message,stack:e.stack?.split('\n').slice(0,4).join('\n')});}}
 results[game]={passed,failed:count-passed,metrics,failures};console.log(game,passed+'/'+count,JSON.stringify(metrics),failures.slice(0,2));
}
console.log('RESULT_JSON:'+JSON.stringify(results));if(Object.values(results).some(r=>r.failed))process.exitCode=1;
