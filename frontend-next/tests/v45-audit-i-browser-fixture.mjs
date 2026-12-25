import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const out=[];
for(const [game,id] of [['who','b15-wh-028'],['story','b18-st-029'],['flag','b04-fl-013'],['sync','b03-sy-015'],['never','b03-ne-024']]){
 const cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),target=cards.find(c=>c.id===id);
 const draft={topics:target.topics,exclude:[],weights:{},mode:'selected',match:'all',count:1,intensity:target.intensity,exactIntensity:true,audience:'adult'},pool=eligibleCards(cards,{...draft,game,seed:'audit-i',adultConsent:true,editorialPriority});if(!pool.some(c=>c.id===id))throw Error(id);
 const history=cards.filter(c=>c.id!==id).map(c=>c.id);
 if(eligibleCards(cards,{...draft,game,seed:'audit-i',adultConsent:true,editorialPriority,history}).length!==1)throw Error('history mismatch');
 out.push({game,id,draft,target:target.prompt,history,poolSize:pool.length});
}
console.log(JSON.stringify(out,null,2))
