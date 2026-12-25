import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const out=[];
for(const [game,id,count] of [['court','b12-co-024',1],['lie','b09-li-021',3]]){
 const cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),target=cards.find(c=>c.id===id);
 const draft={topics:target.topics,exclude:[],weights:{},mode:'selected',match:'all',count,intensity:target.intensity,exactIntensity:true,audience:'adult'},pool=eligibleCards(cards,{...draft,game,seed:'audit-i-final',adultConsent:true,editorialPriority});if(!pool.some(c=>c.id===id)||pool.length<count)throw Error(id);
 const selected=[target,...pool.filter(c=>c.id!==id)].slice(0,count),history=cards.filter(c=>!selected.includes(c)).map(c=>c.id);
 if(eligibleCards(cards,{...draft,game,seed:'audit-i-final',adultConsent:true,editorialPriority,history}).length!==count)throw Error('history mismatch');
 out.push({game,id,draft,target:target.prompt,history,poolSize:pool.length,selected:selected.map(c=>c.prompt)});
}
console.log(JSON.stringify(out,null,2))
