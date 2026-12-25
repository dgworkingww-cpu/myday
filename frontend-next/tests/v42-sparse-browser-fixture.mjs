const root=new URL('../src/games/',import.meta.url).href;
const {activeTopicCatalog}=await import(root+'lazy-topic-catalog.ts');
const {editorialPriorityFor}=await import(root+'editorial-priority-v37.ts');
const {eligibleCards}=await import(root+'topics-v15/party-topic-engine.ts');
const out=[];
for(const [game,topic,intensity,audience] of [['who','couples',2,'safe'],['five','couples',1,'safe'],['sync','redFlags',2,'safe'],['story','doNotTell',5,'adult']]){
 const cards=await activeTopicCatalog.load(game),weights=editorialPriorityFor(cards);const spec={game,topics:[topic],mode:'selected',match:'any',seed:'v42',count:3,intensity,audience,adultConsent:audience==='adult',editorialPriority:weights};
 const pool=eligibleCards(cards,spec),selected=pool.filter(c=>c.id.startsWith('v42-')).slice(0,3);if(selected.length!==3){if(audience==='adult')continue;throw Error(game+' '+selected.length);}
 const history=cards.filter(c=>!selected.includes(c)).map(c=>c.id);if(eligibleCards(cards,{...spec,history}).length!==3)throw Error('history mismatch');
 out.push({game,topic,intensity,audience,history,selected:selected.map(c=>c.prompt)});
}
const cards=await activeTopicCatalog.load('story'),weights=editorialPriorityFor(cards);
const safe=cards.filter(c=>c.id.startsWith('v42-')&&!c.adult).slice(0,3),adult=cards.filter(c=>c.id.startsWith('v42-')&&c.adult).slice(0,3);
const keep=new Set([...safe,...adult].map(c=>c.id)),history=cards.filter(c=>!keep.has(c.id)).map(c=>c.id);
const p={game:'story',topics:[],mode:'random',match:'any',seed:'v42',count:3,intensity:5,audience:'safe',adultConsent:false,editorialPriority:weights,history};
const selected=eligibleCards(cards,p);if(selected.length!==3||selected.some(c=>c.adult))throw Error('safe mix fixture');
out.push({game:'story',topic:null,intensity:5,audience:'safe',history,selected:selected.map(c=>c.prompt),adultPrompts:adult.map(c=>c.prompt)});
console.log(JSON.stringify(out,null,2))
