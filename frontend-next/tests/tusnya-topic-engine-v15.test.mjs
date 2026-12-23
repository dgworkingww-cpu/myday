import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PARTY_TOPIC_PILOT as bank} from '../../supabase/functions/_shared/party-topic-pilot.ts';
import {TOPICS,INTENSITY_LABELS,adultTopic,validateCatalog,eligibleCards,selectTopicDeck,TopicSelectionError} from '../../supabase/functions/_shared/party-topic-engine.ts';
const safe=(patch={})=>({game:'truth',count:1,seed:'test',topics:['humor','friendship'],intensity:3,audience:'safe',adultConsent:false,...patch});
const assertCode=(fn,code,extra)=>assert.throws(fn,e=>e instanceof TopicSelectionError&&e.code===code&&(!extra||extra(e)));
test('125 distinct authored pilot cards cover all 57 named topics, five levels; ratings validated',()=>{
 assert.equal(bank.length,125);assert.equal(Object.keys(TOPICS).length,57);assert.equal(new Set(bank.flatMap(c=>c.topics)).size,57);
 assert.deepEqual(Object.keys(INTENSITY_LABELS),['1','2','3','4','5']);validateCatalog(bank);
 assert.equal(new Set(bank.map(c=>c.id)).size,125);assert.equal(new Set(bank.map(c=>c.prompt)).size,125);
 assert.ok(bank.some(c=>c.intensity===5&&c.adult));assert.ok(bank.some(c=>c.intensity===1&&!c.adult));
 for(const c of bank)if(c.adult){assert.ok(c.topics.includes('adult'));assert.ok(c.topics.some(t=>t!=='adult'&&adultTopic(t)));assert.ok(!c.topics.includes('family'));}
});
test('any/all and exclusions are hard boundaries; random respects topics and excludes adult',()=>{
 const p=safe({topics:['humor','friendship'],match:'all'});assert.equal(selectTopicDeck(bank,p).cards[0].id,'t15-truth-001');
 const q=safe({topics:['humor','friendship'],exclude:['friendship']});assertCode(()=>selectTopicDeck(bank,q),'INVALID_FILTER');
 const x=safe({game:'who',mode:'random',topics:['whoAmong'],exclude:['money','reputation','memes'],count:3});
 for(const c of selectTopicDeck(bank,x).cards){assert.ok(c.topics.includes('whoAmong'));assert.ok(!c.adult);assert.ok(!c.topics.some(t=>x.exclude.includes(t)));}
 const rand=safe({mode:'random',topics:[],game:'truth',count:4,intensity:5});
 assert.equal(selectTopicDeck(bank,rand).cards.some(c=>c.adult),false);
});
test('adult requires explicit consent independently of intensity; broad adult gate never swamps named subtopics',()=>{
 assertCode(()=>selectTopicDeck(bank,safe({topics:['adult'],intensity:5,audience:'adult'})),'ADULT_CONSENT_REQUIRED');
 assertCode(()=>selectTopicDeck(bank,safe({topics:['bawdy'],intensity:5,adultConsent:true})),'INVALID_FILTER');
 assertCode(()=>selectTopicDeck(bank,safe({mode:'random',topics:[],audience:'mixed',intensity:5})),'ADULT_CONSENT_REQUIRED');
 const p=safe({topics:['adult','badDate'],intensity:5,audience:'adult',adultConsent:true});
 const c=selectTopicDeck(bank,p).cards[0];assert.ok(c.adult&&c.topics.includes('badDate'));
 const a=safe({topics:['adult','money'],intensity:5,audience:'adult',adultConsent:true});
 assertCode(()=>selectTopicDeck(bank,a),'INSUFFICIENT_CARDS',e=>e.available===0);
 const b=safe({topics:['adultFlirt','friendship'],intensity:5,audience:'mixed',adultConsent:true});
 const d=selectTopicDeck(bank,b).cards[0];assert.ok(d.adult&&d.topics.includes('adultFlirt'));
});
test('level ceiling and exact level, history, dislikes and moderated reports never silently lift constraints',()=>{
 const p=safe({game:'truth',topics:[],mode:'random',intensity:2,count:4});const d=selectTopicDeck(bank,p);
 assert.ok(d.cards.every(c=>c.intensity<=2));const e=selectTopicDeck(bank,{...p,exactIntensity:true});assert.ok(e.cards.every(c=>c.intensity===2));
 const one=safe({topics:['humor'],count:1});const card=selectTopicDeck(bank,one).cards[0];
 for(const patch of [{history:[card.id]},{current:[card.id]},{dislikedIds:[card.id]},{feedback:{[card.id]:{reported:1}}}]){
  assertCode(()=>selectTopicDeck(bank,{...one,...patch}),'INSUFFICIENT_CARDS',x=>x.available===0&&x.requested===1);
 }
 assertCode(()=>selectTopicDeck(bank,{...one,count:100}),'INSUFFICIENT_CARDS',x=>x.available===1);
});
test('seed reproducibility is independent of input order; no repeats between sessions',()=>{
 const p=safe({game:'truth',mode:'random',topics:[],count:3,intensity:3});const d=selectTopicDeck(bank,p);
 assert.deepEqual(selectTopicDeck([...bank].reverse(),p),d);
 const second=selectTopicDeck(bank,{...p,history:d.usedIds,seed:'next'});
 assert.equal(new Set([...d.usedIds,...second.usedIds]).size,6);
 assert.ok(new Set(Array.from({length:20},(_,i)=>selectTopicDeck(bank,{...p,seed:String(i)}).usedIds.join(', '))).size>10);
});
test('weighted topic mixture allocates only selected eligible cards and biases requested category',()=>{
 const p=safe({game:'truth',topics:['humor','memes'],weights:{humor:1,memes:10}});
 const picks=Array.from({length:200},(_,i)=>selectTopicDeck(bank,{...p,seed:'weight'+i}).cards[0]);
 assert.ok(picks.every(c=>c.topics.some(t=>p.topics.includes(t))));
 assert.ok(picks.filter(c=>c.topics.includes('memes')).length>145);
 assertCode(()=>selectTopicDeck(bank,{...p,weights:{work:9}}),'INVALID_FILTER');
 assertCode(()=>selectTopicDeck(bank,{...p,weights:{memes:NaN}}),'INVALID_FILTER');
});
test('quality threshold and feedback preferences cannot override exclusions; invalid catalog fails closed',()=>{
 const p=safe({game:'truth',mode:'random',topics:[],count:1,minimumQuality:5});assertCode(()=>selectTopicDeck(bank,p),'INSUFFICIENT_CARDS');
 const card=bank[0];assertCode(()=>selectTopicDeck([...bank,{...card,id:'duplicate'}],safe()),'INVALID_CATALOG');
 assertCode(()=>selectTopicDeck([{...card,adult:true}],safe()),'INVALID_CATALOG');
 assertCode(()=>selectTopicDeck(bank,safe({topics:[]})),'NO_TOPICS');
 assertCode(()=>selectTopicDeck(bank,safe({topics:['missing']})),'INVALID_FILTER');
});
