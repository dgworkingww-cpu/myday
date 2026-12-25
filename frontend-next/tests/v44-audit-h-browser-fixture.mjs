import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const out=[];
for(const [game,topic,intensity,audience,count,id] of [['who','intimateSecrets',5,'adult',1,'b19-wh-026'],['phone','dirtyHumor',5,'adult',1,'b12-ph-035'],['lie','badDate',4,'adult',3,'b18-li-038'],['lie','adultRedFlags',4,'adult',3,'b06-li-015']]){
 const cards=await activeTopicCatalog.load(game),weights=editorialPriorityFor(cards);const spec={game,topics:[topic],mode:'selected',match:'any',seed:'v44',count,intensity,audience,adultConsent:audience==='adult',editorialPriority:weights};
 const pool=eligibleCards(cards,spec),target=pool.find(c=>c.id===id);if(!target||pool.length<3)throw Error(game+' '+topic);
 const selected=[target,...pool.filter(c=>c.id!==target.id)].slice(0,count);
 const history=cards.filter(c=>!selected.includes(c)).map(c=>c.id);if(eligibleCards(cards,{...spec,history}).length!==count)throw Error('history mismatch');
 out.push({game,topic,intensity,audience,count,poolSize:pool.length,history,selected:selected.map(c=>c.prompt),target:target.prompt});
}
const cards=await activeTopicCatalog.load('lie'),weights=editorialPriorityFor(cards),adult=cards.filter(c=>['b18-li-038','b06-li-015'].includes(c.id)&&c.adult),safe=cards.filter(c=>!c.adult&&weights[c.id]!==0).slice(0,3);
const keep=new Set([...safe,...adult].map(c=>c.id)),history=cards.filter(c=>!keep.has(c.id)).map(c=>c.id);
const p={game:'lie',topics:[],mode:'random',match:'any',seed:'v44',count:3,intensity:5,audience:'safe',adultConsent:false,editorialPriority:weights,history};
const selected=eligibleCards(cards,p);if(selected.length!==3||selected.some(c=>c.adult))throw Error('safe mix fixture');
out.push({game:'lie',topic:null,intensity:5,audience:'safe',count:3,poolSize:3,history,selected:selected.map(c=>c.prompt),adultPrompts:adult.map(c=>c.prompt)});
console.log(JSON.stringify(out,null,2))
