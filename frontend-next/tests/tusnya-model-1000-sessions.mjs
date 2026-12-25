// Full deterministic production-model sessions. No browser, network, real players,
// protected media playback, fabricated state machine, or timing benchmarks.
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const root=process.env.TUSNYA_SIM_SOURCE??fileURLToPath(new URL('../..',import.meta.url));
const load=p=>import(pathToFileURL(resolve(root,p)).href);
const P=await load('supabase/functions/tusnya-party/engine.ts'),B=await load('supabase/functions/tusnya-party/bank-history.ts');
const L=await load('supabase/functions/tusnya-hub/lie-engine.ts'),F=await load('supabase/functions/tusnya-hub/phone-engine.ts'),C=await load('supabase/functions/tusnya-hub/caption-engine.ts'),CV=await load('supabase/functions/tusnya-hub/caption-visual-engine.ts'),CP=await load('frontend-next/src/games/caption-visual-model.ts');
const V=await load('supabase/functions/myday-svoyak/engine.ts'),A=await load('supabase/functions/myday-svoyak/arena.ts'),R=await load('supabase/functions/myday-svoyak/rules.ts');
const SL=await load('frontend-next/src/games/svoyak.ts'),SD=await load('frontend-next/src/games/local-youth.ts');
// Explicit, fixed source versions. Default is the historical V54 seed report.
const args=process.argv.slice(2),profileArg=args.find(x=>x.startsWith('--profile='));
assert.ok(args.length===(profileArg?1:0),'only --profile=v54 or --profile=v56 is supported');
const profile=profileArg?.slice('--profile='.length)??'v54';
const revisions={v54:{party:26,catalog:53,local:'party-inline-v41'},v56:{party:27,catalog:54,local:'party-inline-v42'}};
assert.ok(Object.hasOwn(revisions,profile),'unknown profile; no fallback');const revisionConfig=revisions[profile];
assert.ok(P.strictPartyRevision(revisionConfig.party)&&B['bankV'+revisionConfig.party]&&B.bankV21,'requested immutable Party bank missing');
assert.ok(R.editorialCanJoin(revisionConfig.catalog,revisionConfig.catalog),'requested quiz catalog unavailable');
if(profile==='v56'){
 assert.equal(P.currentPartyBankRevision,27,'current Party revision drift; refusing to simulate a different bank');
 assert.equal(R.editorialCanJoin(54,53),false,'older quiz client must not claim new catalog capability');
 const e=await load('supabase/functions/myday-svoyak/bank/editorial-54.ts'),l=await load('frontend-next/src/games/local-editorial-54.ts');
 assert.ok(e.pool54&&l.catalog54,'exact catalog54 exports required');
 // Exact independent known board anchors prove new runtime selectors actually choose 54, not legacy fallback.
 for(const [seed,cell,localSeed,localCell,prompt,answer] of [[61,12,3,2,'Что нужно закрепить на свинье в Minecraft, чтобы сесть на неё?','Седло'],[86,11,0,11,'В 2026 комик дал получасовой стендап на высочайшей горе Африки. На какой?','Килиманджаро']]){
  const probeRules={...R.parseArenaRules({size:3}),pack:'mix',context24:'party',themes24:[],topics:[],catalog:54,artwork:true,variety:true,twists:false},d=A.arenaDeck(seed,0,probeRules),q=d.rounds[Math.floor(cell/5)].cells[cell%5];
  assert.equal(q.prompt,prompt);assert.equal(q.choices[q.correct],answer);
  const localState=SL.newGame('solo',[],true,localSeed,30,revisionConfig.local,'party',[]),local=SD.localDeck(localState).groups[Math.floor(localCell/5)].clues[localCell%5];
  assert.equal(localState.edition,revisionConfig.local);assert.equal(local.prompt,prompt);assert.equal(local.choices[local.answer],answer);
 }
}
console.log('PROFILE_JSON:'+JSON.stringify({profile,...revisionConfig,adultParty:21,caption:8,mediaSync:1}));
const seedBase=0x5e572026,count=Number(process.env.SESSIONS??1000),wanted=process.env.GAMES?.split(','),oneSeed=process.env.SEED===undefined?undefined:Number(process.env.SEED);assert.ok(Number.isInteger(count)&&count>0);
const rng=seed=>{seed=Math.imul(seed^(seed>>>16),0x45d9f3b)>>>0;seed=Math.imul(seed^(seed>>>16),0x45d9f3b)>>>0;seed=(seed^(seed>>>16))>>>0;return()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);},int=(r,n)=>Math.floor(r()*n),fail=(f,code)=>assert.throws(f,e=>e.code===code),copy=x=>JSON.parse(JSON.stringify(x));
const seats=(r,min,max)=>Array.from({length:min+int(r,max-min+1)},(_,i)=>'p'+(i+1));
const moods=['party','memes','smart','spicy','mix','holiday'];const record=(m,n,mood)=>{m['players'+n]++;if(mood)m['mood-'+mood]++;};
function party(game,i,r,m){
 const mood=moods[i%moods.length],players=seats(r,P.minPlayers(game),10),auth=players.map(x=>'private-'+x),revision=revisionConfig.party,opts={game,mood,total:3+int(r,8),name:'P1',max:players.length,partyBankRevision:revision,acceptedSpicy:true,ageConfirmed:true};let now=1000;
 record(m,players.length,mood);if(mood==='spicy')fail(()=>P.readCreate({...opts,ageConfirmed:false}),'SPICY_CONSENT');
 let state=P.createParty(auth[0],P.readCreate(opts),r);assert.equal(state.bankRevision,mood==='spicy'?21:revision);const bank=B['bankV'+state.bankRevision][game][mood],expected=auth.map(()=>0),seen=new Set();
 const send=(a,act,x={})=>state=P.applyParty(state,a,{action:act,...x},now,r);const view=a=>P.partyView(state,a,'ABC234',0,now);
 for(let j=1;j<auth.length;j++){if(mood==='spicy')fail(()=>send(auth[j],'join',{name:players[j],partyBankRevision:revision}),'SPICY_CONSENT');send(auth[j],'join',{name:players[j],partyBankRevision:revision,ageConfirmed:true,acceptedSpicy:true});send(auth[j],'ready',{ready:true});}send(auth[0],'start');
 for(let round=1;round<=state.total;round++){
  m.rounds++;assert.equal(state.round,round);const index=state.deck[round-1];assert.ok(!seen.has(index));seen.add(index);const item=bank[index],card=state.card;
  if(game==='flag'||game==='who')assert.equal(card.prompt,item);else if(game==='sync'){assert.equal(card.prompt,item.prompt);assert.deepEqual(card.choices,item.choices);}else if(game==='spy'){assert.equal(card.secret,item[0]);assert.ok(card.details.every((x,j)=>j===card.roleSeat?x==='':item.slice(1).includes(x)));}else assert.deepEqual(new Set([card.secret,card.otherSecret]),new Set(item));
  for(const [j,a] of auth.entries()){const v=view(a);assert.ok(!JSON.stringify(v).includes('private-'));assert.equal(v.result,undefined);assert.equal(v.votes,undefined);if(game==='spy')assert.equal(v.role.word,j===card.roleSeat?undefined:card.secret);if(game==='imposter')assert.equal(v.role.word,j===card.roleSeat?card.otherSecret:card.secret);}
  if(state.phase==='discuss'){fail(()=>send(auth[1],'reveal'),'HOST_ONLY');if(r()<.3)now=state.deadline;send(auth[0],'reveal');m.discussions++;}
  const votes=auth.map(()=>null),counts=card.choices.map(()=>0);fail(()=>send(auth[0],'vote',{round:round-1,choice:-1}),'STALE');
  for(const [j,a] of auth.entries()){
   if(r()<.15)continue;if(['who','spy','imposter'].includes(game))fail(()=>send(a,'vote',{round,choice:j}),'SELF_VOTE');let v=int(r,counts.length+1)-1;if(['who','spy','imposter'].includes(game)&&v===j)v=-1;send(a,'vote',{round,choice:v});votes[j]=v;if(v>=0)counts[v]++;else m.skips++;m.votes++;
   const before=state;send(a,'vote',{round,choice:v});assert.equal(state,before);m.duplicates++;assert.equal(P.applyParty(state,a,{action:'join',name:'spoof'},now,r),state);m.reconnects++;
   for(const [k,b] of auth.entries()){assert.equal(view(b).ownVote,votes[k]);assert.equal(view(b).result,undefined);}
  }
  if(votes.includes(null)){fail(()=>send(auth[0],'reveal'),'VOTING_OPEN');now=state.deadline;fail(()=>send(auth[votes.indexOf(null)],'vote',{round,choice:-1}),'TIMEOUT');m.timeouts++;}
  send(auth[0],'reveal');const result=view(auth[0]).result,max=Math.max(...counts),leaders=counts.flatMap((c,j)=>max>0&&c===max?[j]:[]),winner=leaders.length===1?leaders[0]:null;assert.deepEqual(result.counts,counts);assert.equal(result.winner,winner);if(leaders.length>1)m.ties++;
  if(game==='sync')votes.forEach((v,j)=>expected[j]+=v===null||v<0?0:counts[v]-1);if(game==='who'&&winner!==null)expected[winner]++;if(game==='spy'||game==='imposter'){assert.equal(result.correct,card.roleSeat);assert.equal(result.caught,winner===card.roleSeat);expected.forEach((_,j)=>expected[j]+=!max?0:winner===card.roleSeat?Number(j!==card.roleSeat):j===card.roleSeat?2:0);}
  assert.deepEqual(state.players.map(p=>p.points),expected);assert.equal(view(auth[0]).finished,round===state.total);fail(()=>send(auth[0],'reveal'),'BAD_PHASE');
  if(round<state.total){state=copy(state);send(auth[0],'next');}
 }
 fail(()=>send(auth[0],'next'),'FINISHED');send(auth[0],'close');assert.equal(state.phase,'closed');assert.equal(state.card,undefined);
}
function lie(i,r,m){
 const ss=seats(r,3,10),expected=Object.fromEntries(ss.map(s=>[s,0]));let now=1000,state=L.createLie(ss,now);record(m,ss.length);
 for(const [j,owner] of ss.entries()){
  m.rounds++;const answer=int(r,3);assert.equal(state.round,j+1);assert.equal(L.lieView(state,undefined,1).statements,undefined);assert.equal(L.lieView(state,undefined,1).lie,undefined);
  if(r()<.12){state=L.moveLie(state,owner,'lieSubmit',{statements:null},now);m.skips++;}else if(r()<.1){now=state.deadline;state=L.advanceLie(state,now);m.timeouts++;}else{
   state=L.moveLie(state,owner,'lieSubmit',{statements:['one','two','three'],lie:answer},now);for(const s of ss.filter(s=>s!==owner)){if(r()<.15)continue;const choice=int(r,4)-1;state=L.moveLie(state,s,'lieVote',{choice},now);m.votes++;if(choice===answer)expected[s]++;else if(choice!==-1)expected[owner]++;if(state.phase==='vote'){assert.equal(L.lieView(state,undefined,1).lie,undefined);assert.equal(L.lieView(state,undefined,1).ownVote,undefined);assert.equal(L.lieView(state,s,1).ownVote,choice);}}
   if(state.phase==='vote'){now=state.deadline;state=L.advanceLie(state,now);m.timeouts++;}assert.equal(L.lieView(state,undefined,1).lie,answer);
  }
  assert.equal(state.phase,'reveal');assert.deepEqual(state.points,expected);assert.equal(L.advanceLie(state,now),state);if(j+1<ss.length)state=L.moveLie(copy(state),owner,'lieNext',{},now);
 }assert.equal(L.lieView(state,undefined,1).finished,true);
}
function phone(i,r,m){
 const ss=seats(r,3,10),n=ss.length,expected=ss.map(()=>[]);let now=1000,state=F.createPhone(ss,now);record(m,ss.length);
 for(let step=0;step<3;step++){m.rounds++;assert.equal(state.step,step);assert.equal(F.phoneView(state,undefined,1).previous,undefined);assert.equal(F.phoneView(state,undefined,1).chains,undefined);assert.equal(new Set(ss.map(s=>F.phoneAssignment(state,s))).size,n);
  for(const [j,s] of ss.entries()){const idx=(j-step+n)%n,v=r();assert.equal(F.phoneAssignment(state,s),idx);assert.deepEqual(F.phoneView(state,s,1).previous,step?expected[idx][step-1]:undefined);if(v<.12)continue;const value=v<.25?null:step===1?[[[j*10,i%219],[j*10+2,i%219+2]]]:`sample-${i}-${step}-${j}`;expected[idx][step]=value===null?{kind:'pass'}:step===1?{kind:'draw',strokes:value}:{kind:'text',text:value};if(value===null)m.skips++;m.submissions++;const next=F.movePhone(state,s,value,now);if(next.step===step){assert.equal(F.phoneView(next,s,1).ownSubmitted,true);assert.equal(F.movePhone(next,s,value,now),next);m.duplicates++;assert.equal(F.phoneView(next,undefined,1).chains,undefined);}state=next;}
  for(const chain of expected)if(!chain[step])chain[step]={kind:'pass'};if(state.step===step){now=state.deadline;fail(()=>F.movePhone(state,ss[0],null,now),'TIMEOUT');state=F.advancePhone(state,now);m.timeouts++;}assert.equal(state.step,step+1);assert.deepEqual(state.chains,expected);state=copy(state);
 }const pub=F.phoneView(state,undefined,1);assert.equal(pub.finished,true);assert.deepEqual(pub.chains.map(c=>c.items),expected);assert.ok(pub.chains.every(c=>!('seat' in c)));assert.equal(pub.previous,undefined);assert.equal(F.advancePhone(state,now),state);
}
function caption(i,r,m){
 const ss=seats(r,3,10),mood=moods[i%6],visual=Math.floor(i/6)%2===0,cap=visual?Math.min(10,CP.captionPool(mood,[],8).length):10,total=3+int(r,cap-2),expected=Object.fromEntries(ss.map(s=>[s,0]));assert.ok(cap>=3);if(visual){assert.equal(CV.visualDeck(mood,cap,()=>.5,8).length,cap);if(cap<10)fail(()=>C.createVisualCaption(ss,mood,cap+1,1000,()=>.5,8),'BAD_INPUT');}let now=1000,state=visual?C.createVisualCaption(ss,mood,total,now,r,8):C.createCaption(ss,mood,total,now,r);record(m,ss.length,mood);m[visual?'visualSessions':'textSessions']++;assert.equal(new Set(visual?state.visual.ids:state.prompts).size,total);
 for(let round=1;round<=total;round++){
  m.rounds++;assert.equal(state.round,round);assert.equal(state.phase,'submit');assert.equal(C.captionView(state,undefined,1).entries,undefined);
  if(visual){const p=C.captionView(state,undefined,1).visual.photo.id;assert.equal(state.deadline,null);fail(()=>C.moveCaption(state,ss[0],'captionSubmit','private',now,r),'MEDIA_WAIT');for(const s of ss.slice(0,-1))state=C.moveCaption(state,s,'captionMediaReady',{photo:p,ready:true},now,r);assert.equal(state.deadline,null);
   if(r()<.12){state=C.moveCaption(state,ss.at(-1),'captionMediaReady',{photo:p,ready:false},now,r);if(r()<.5)state=C.moveCaption(state,ss[0],'captionMediaSkip',null,now,r);else{now=state.visual.loadDeadline;state=C.advanceCaption(state,now,r);m.timeouts++;}assert.equal(state.phase,'reveal');m.skips++;}
   else{state=C.moveCaption(state,ss.at(-1),'captionMediaReady',{photo:p,ready:true},now,r);assert.equal(state.deadline,now+60000);m.media++;}}
  if(state.phase==='submit')for(const [j,s] of ss.entries()){const v=r();if(v<.15)continue;const text=v<.30?null:`hidden-${i}-${round}-${j}`;state=C.moveCaption(state,s,'captionSubmit',text,now,r);m.submissions++;if(state.phase==='submit'){assert.equal(C.captionView(state,s,1).ownText,text);assert.equal(C.captionView(state,undefined,1).entries,undefined);assert.equal(C.moveCaption(state,s,'captionSubmit',text,now,r),state);m.duplicates++;}}
  if(state.phase==='submit'){now=state.deadline;state=C.advanceCaption(state,now,r);m.timeouts++;}
  const independent={};if(state.phase==='vote'){
   for(const e of state.entries)independent[e.id]=0;assert.equal(C.captionView(state,undefined,1).entries,undefined);
   for(const s of ss){if(state.phase!=='vote')break;const own=state.entries.find(e=>e.seat===s);if(own)fail(()=>C.moveCaption(state,s,'captionVote',own.id,now,r),'BAD_INPUT');assert.ok(C.captionView(state,s,1).entries.every(e=>!('seat' in e)));const choices=state.entries.filter(e=>e.seat!==s),v=r();if(v<.15)continue;const choice=v<.30?null:choices[int(r,choices.length)].id;if(choice!==null)independent[choice]++;state=C.moveCaption(state,s,'captionVote',choice,now,r);m.votes++;}
   if(state.phase==='vote'){now=state.deadline;state=C.advanceCaption(state,now,r);m.timeouts++;}
  }else for(const e of state.entries)independent[e.id]=0;
  assert.equal(state.phase,'reveal');assert.deepEqual(state.counts,independent);const high=Math.max(0,...Object.values(independent)),winners=state.entries.filter(e=>high>0&&independent[e.id]===high);if(winners.length>1)m.ties++;for(const e of winners)expected[e.seat]++;assert.deepEqual(state.points,expected);assert.equal(C.advanceCaption(state,now,r),state);const pub=C.captionView(state,undefined,1);assert.ok(pub.entries.every(e=>!('seat' in e)));assert.equal(pub.ownText,undefined);assert.equal(pub.finished,round===total);
  if(round<total){now++;state=C.moveCaption(copy(state),ss[0],'captionNext',null,now,r);assert.deepEqual(state.submissions,{});assert.deepEqual(state.votes,{});if(visual)assert.equal(state.visual.revision,8);}
 }
}
function svoyak(i,r,m){
 // Online arena production engine, explicit pinned catalog and media sync model.
 const ss=seats(r,2,4),context=['party','memes','smart','adult','mix','holiday'][i%6],pack={party:'mix',memes:'stream',smart:'classic',adult:'dark',mix:'mix',holiday:'mix'}[context],seed=int(r,4294967296),rules={...R.parseArenaRules({size:3,answer:15,buzz:10,final:25,penalty:i%2===0,review:'host',twists:i%5!==0,typed:true}),pack,context24:context,themes24:[],topics:[],catalog:revisionConfig.catalog,artwork:true,variety:true};let now=1000,state=V.create(ss[0],'P1',ss.length,0,rules,seed);assert.equal(state.rules?.catalog,revisionConfig.catalog);state.app='tusnya';state.mediaSync=1;record(m,ss.length,context==='adult'?'spicy':context);
 const decks=[0,1,2].map(n=>A.arenaDeck(seed,n,rules));const deck=()=>decks[state.arena.round];const score=()=>state.players.map(p=>p.points);const view=(s='observer')=>V.view(state,deck(),s,'ABC234',0,now);
 const send=(s,type,x={})=>{const out=V.apply(state,s,{type,round:state.arena.round,...x},deck(),now);assert.equal(out.error,undefined,`${type}: ${out.error}`);state=out.room;return out;};const reject=(s,type,x={})=>{const out=V.apply(state,s,{type,round:state.arena.round,...x},deck(),now);assert.ok(out.error,`${type} accepted unexpectedly`);};const expire=()=>{now=state.deadline;assert.ok(V.normalize(state,deck(),now));m.timeouts++;};
 for(const a of ss.slice(1))send(a,'join',{name:a});send(ss[0],'start');let guard=0;const actualSeen=new Set();
 while(state.phase!=='end'){
  assert.ok(++guard<1000,'nonterminating online board');const c=state.clue,d=deck(),v=view();assert.equal(v.ownWager,null);assert.equal(v.ownFinal,false);if(!['reveal','end'].includes(state.phase)){assert.equal(v.question?.correct,undefined);assert.equal(v.question?.explanation,undefined);}
  if(state.reading){assert.equal(v.deadline,0);reject(ss[1],'read-done',c?{cell:c.cell}:{});if(v.mediaGate){const g=v.mediaGate,old=score();reject(ss[0],'read-done',{cell:c.cell,mediaKey:g.key});for(const a of ss.slice(0,-1))send(a,'media-ready',{cell:c.cell,mediaKey:g.key,ready:true});assert.equal(view().deadline,0);if(r()<.06){if(r()<.5)send(ss[0],'media-skip',{cell:c.cell,mediaKey:g.key});else{now=g.expiresAt;assert.ok(V.normalize(state,d,now));m.timeouts++;}assert.deepEqual(score(),old);assert.equal(state.phase,'reveal');m.skips++;continue;}send(ss.at(-1),'media-ready',{cell:c.cell,mediaKey:g.key,ready:true});assert.equal(view().mediaGate.ready,ss.length);send(ss[0],'read-done',{cell:c.cell,mediaKey:g.key});m.media++;}else send(ss[0],'read-done',c?{cell:c.cell}:{});m.reads++;continue;}
  if(state.phase==='board'){const available=Array.from({length:d.rounds.length*5},(_,j)=>j).filter(j=>!state.seen.includes(j));const cell=available[int(r,available.length)],key=state.arena.round+':'+cell;assert.ok(!actualSeen.has(key));actualSeen.add(key);reject('outsider','pick',{cell});send(state.players[state.picker].id,'pick',{cell});m.questions++;continue;}
  if(state.phase==='gift'){m.modifiers++;if(r()<.15)expire();else send(state.players[state.picker].id,'gift',{target:(state.picker+1)%ss.length,cell:c.cell});continue;}
  if(state.phase==='bid'){m.modifiers++;const seat=c.bids.indexOf(null);if(r()<.10)expire();else send(ss[seat],'bid',{amount:r()<.5?0:c.value,cell:c.cell});continue;}
  if(state.phase==='buzz'){
   if(c.dj&&!state.openAt){send(ss[0],'dj-start',{cell:c.cell});continue;}if(r()<.10){expire();continue;}now=Math.max(now,state.openAt);const eligible=ss.filter((_,j)=>!c.tried.includes(j)),p=eligible[int(r,eligible.length)];send(p,'buzz',{cell:c.cell,window:c.window});const before=state;assert.equal(send(p,'buzz',{cell:c.cell,window:c.window}).changed,false);assert.deepEqual(state,before);m.duplicates++;if(state.openAt>now)reject(p,'answer',{cell:c.cell,window:c.window,choice:0,text:'test'});continue;
  }
  if(state.phase==='answer'||state.phase==='race'){
   if(r()<.08){expire();continue;}now=Math.max(now,state.openAt);const eligible=ss.map((p,j)=>({p,j})).filter(({j})=>state.phase==='answer'?j===c.winner:!c.tried.includes(j)),{p,j}=eligible[int(r,eligible.length)],q=d.rounds[Math.floor(c.cell/5)].cells[c.cell%5],right=r()<.72,before=score(),penalty=c.twist==='auction'||(rules.penalty!==false&&c.twist!=='free'&&c.twist!=='race');
   const action={cell:c.cell,window:c.window,target:(j+1)%ss.length,...(c.typed?{text:right?q.choices[q.correct]:'totally-invalid-response-987'}:{choice:right?q.correct:(q.correct+1)%4})};send(p,'answer',action);m.answers++;if(right)m.correct++;before[j]+=right?c.value:penalty?-c.value:0;
   if(!c.partySettled&&state.clue?.partySettled){for(const x of state.clue.partyEffects??[])before[x.seat]+=x.delta;m.modifiers++;}assert.deepEqual(score(),before);reject(p,'answer',action);continue;
  }
  if(state.phase==='reveal'){assert.ok(view().question);send(ss[0],'next',{cell:c.cell});m.rounds++;continue;}
  if(state.phase==='break'){assert.equal(state.seen.length,d.rounds.length*5);send(ss[0],'round');state=copy(state);continue;}
  if(state.phase==='wager'){const j=state.players.findIndex(p=>p.wager===null);if(r()<.1)expire();else{send(ss[j],'wager',{amount:int(r,Math.max(0,state.players[j].points)+1)});assert.equal(view().ownWager,null);}continue;}
  if(state.phase==='final'){const j=state.players.findIndex(p=>p.final===null),before=score();if(r()<.15)expire();else send(ss[j],'final',{choice:r()<.65?d.final.correct:(d.final.correct+1)%4});if(state.phase==='end')state.players.forEach((p,k)=>assert.equal(p.points,before[k]+(p.final===d.final.correct?1:-1)*(p.wager??0)));else assert.deepEqual(score(),before);continue;}
  throw Error('unhandled phase '+state.phase);
 }
 assert.equal(actualSeen.size,decks.reduce((n,d)=>n+d.rounds.length*5,0));assert.equal(view().question.correct,deck().final.correct);m.finals++;
}
function localSvoyak(i,r,m){
 const names=seats(r,2,4),timer=i%8!==0,seed=int(r,4294967296),mood=['party','stream','smart','hot','mix','holiday'][i%6];let now=1000,state=SL.newGame('party',names,timer,seed,15,revisionConfig.local,mood,[]);assert.equal(state.edition,revisionConfig.local);record(m,names.length,mood==='hot'?'spicy':mood==='stream'?'memes':mood);const board=SD.localDeck(state),questions=board.groups.flatMap(x=>x.clues);assert.equal(questions.length,SL.CLUE_COUNT);const expected=names.map(()=>0),seen=new Set();let rounds=0;
 for(let j=0;j<SL.CLUE_COUNT;j++){
  const available=questions.map((_,k)=>k).filter(k=>!seen.has(k)),id=available[int(r,available.length)];seen.add(id);state=SL.play(state,{type:'pick',id,now});assert.equal(state.turn.id,id);if(state.phase==='special'){state=SL.play(state,{type:'startClue',player:(state.active+1)%names.length,stake:SL.cellValue(id),now});m.modifiers++;}const t=state.turn;if(t.reading){assert.equal(t.deadline,0);assert.equal(SL.play(state,{type:'answer',id,player:t.player,selection:0,correct:0,now}),state);state=SL.play(state,{type:'read',id,player:t.player,now});m.reads++;}
  const q=questions[id],chance=r(),expired=timer&&chance<.12,skip=!expired&&chance<.22,correct=chance>.40;now=expired?state.turn.deadline:now+1;const answer={type:'answer',id,player:t.player,correct:q.answer,selection:skip?null:correct?q.answer:(q.answer+1)%4,skip,now};state=SL.play(state,answer);m.answers++;if(expired)m.timeouts++;else if(skip)m.skips++;else if(correct){m.correct++;expected[t.player]+=t.stake;}else expected[t.player]-=t.stake;assert.deepEqual(state.teams.map(x=>x.score),expected);assert.equal(SL.play(state,answer),state);m.duplicates++;state=SL.play(state,{type:'continue'});rounds++;m.rounds++;if(j%7===0){const restored=SL.restore(copy(state));assert.deepEqual(restored,state);state=restored;}
 }
 for(let j=0;j<names.length;j++){assert.equal(state.phase,'finalStake');state=SL.play(state,{type:'final',stake:Math.min(100,SL.finalMax(state)),now});const t=state.turn;if(t.reading)state=SL.play(state,{type:'read',id:SL.CLUE_COUNT,player:j,now});const correct=r()<.6;state=SL.play(state,{type:'answer',id:SL.CLUE_COUNT,player:j,selection:correct?board.final.answer:(board.final.answer+1)%4,correct:board.final.answer,now:now+1});expected[j]+=correct?t.stake:-t.stake;assert.deepEqual(state.teams.map(x=>x.score),expected);}
 assert.equal(state.phase,'end');assert.equal(rounds,SL.CLUE_COUNT);assert.equal(state.finalLog.length,names.length);m.finals++;
}
const cases=[...P.games.map(g=>[g,(i,r,m)=>party(g,i,r,m)]),['lie',lie],['phone',phone],['caption',caption],['svoyak',svoyak],['svoyak-local',localSvoyak]];
if(wanted)assert.ok(wanted.every(g=>cases.some(([id])=>id===g)),"unknown GAMES filter");
const result={};for(const [gix,[game,run]] of cases.entries()){
 if(wanted&&!wanted.includes(game))continue;const failures=[],metrics=Object.fromEntries(['rounds','questions','answers','correct','modifiers','reads','finals','discussions','timeouts','duplicates','reconnects','ties','skips','votes','submissions','media','visualSessions','textSessions',...Array.from({length:9},(_,i)=>'players'+(i+2)),...moods.map(x=>'mood-'+x)].map(k=>[k,0]));let passed=0;
 for(let i=0;i<count;i++){const seed=(seedBase+gix*10000+i)>>>0;if(oneSeed!==undefined&&seed!==oneSeed)continue;const per={...Object.fromEntries(Object.keys(metrics).map(k=>[k,0]))};try{run(i,rng(seed),per);passed++;for(const k of Object.keys(metrics))metrics[k]+=per[k];}catch(e){failures.push({i,seed,message:e.message,stack:e.stack?.split('\n').slice(0,12).join('\n')});}}
 result[game]={passed,failed:failures.length,metrics,failures};console.log(game,passed+'/'+(passed+failures.length),JSON.stringify(metrics),failures.slice(0,1));
}
assert.ok(Object.values(result).some(x=>x.passed+x.failed>0),'no session selected; check SEED, GAMES and SESSIONS');
console.log('RESULT_JSON:'+JSON.stringify(result));if(Object.values(result).some(x=>x.failed))process.exitCode=1;
