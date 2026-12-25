/** Deterministic stress of the actual local constructor selector; not human
 * testing and not full online game sessions. Caption/Svoyak use other engines. */
import assert from'node:assert/strict';
import{activeTopicCatalog}from'../src/games/lazy-topic-catalog.ts';
import{GAME_IDS,TOPICS,adultTopic,eligibleCards,selectTopicDeck,TopicSelectionError}from'../src/games/topics-v15/party-topic-engine.ts';
const games=GAME_IDS.filter(g=>g!=='caption'&&g!=='svoyak');const iterations=Number(process.argv[2]??1000);
const out=[];
for(const game of games){
 const catalog=await activeTopicCatalog.load(game);const topics=[...new Set(catalog.flatMap(c=>c.topics))];let drawn=0,shortage=0,consentStops=0,checks=0;
 for(let i=0;i<iterations;i++){
  const mode=i%7,adult=mode===4||mode===5,consent=mode!==5;
  const eligibleTopics=topics.filter(t=>adult?adultTopic(t):!adultTopic(t));
  let chosen=mode===0?[]:[eligibleTopics[i%Math.max(1,eligibleTopics.length)]].filter(Boolean);
  if(mode===2&&eligibleTopics.length>1)chosen=[...new Set([...chosen,eligibleTopics[(i+7)%eligibleTopics.length]])];
  if(mode===5&&topics.includes('adult'))chosen=['adult'];
  const excluded=mode===3?eligibleTopics.filter(t=>!chosen.includes(t)).slice(0,1):[];
  const history=mode===6?catalog.filter((_,k)=>k%9===0).map(x=>x.id):[];
  const p={game,count:(i%4)+1,seed:game+':stress-v2:'+i,topics:chosen,exclude:excluded,match:'any',mode:chosen.length?'selected':'random',intensity:(i%5)+1,exactIntensity:mode===1,audience:adult?'adult':'safe',adultConsent:consent,history,weights:chosen.length>1?{[chosen[0]]:3}:{}};
  let available;
  try{available=eligibleCards(catalog,p);let d=selectTopicDeck(catalog,p);assert.equal(d.available,available.length);assert.equal(d.cards.length,p.count);assert.equal(new Set(d.cards.map(x=>x.id)).size,p.count);for(const x of d.cards){assert.equal(x.game,game);assert.ok(available.some(y=>y.id===x.id));assert.ok(!history.includes(x.id));assert.ok(!x.topics.some(t=>excluded.includes(t)));assert.ok(!chosen.length||chosen.some(t=>x.topics.includes(t)));assert.ok(!x.adult||consent&&adult);assert.ok(p.exactIntensity?x.intensity===p.intensity:x.intensity<=p.intensity);checks++;}drawn++;}
  catch(e){if(!(e instanceof TopicSelectionError))throw e;if(e.code==='ADULT_CONSENT_REQUIRED'){assert.ok(!consent);consentStops++;}else if(e.code==='INSUFFICIENT_CARDS'){assert.ok(available&&available.length<p.count);shortage++;}else throw e;}
 }
 out.push({game,iterations,validSelections:drawn,strictShortages:shortage,consentStops,cardChecks:checks});console.error(game,drawn,shortage,consentStops);
}
console.log(JSON.stringify({kind:'actual local constructor selector stress; includes deliberate strict shortage/age-stop, no online or real player claim',iterationsPerMechanic:iterations,mechanics:out.length,results:out},null,2));
