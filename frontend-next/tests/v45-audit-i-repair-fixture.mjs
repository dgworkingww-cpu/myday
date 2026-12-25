import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const out=[];
for(const [game,id] of [['alias','b18-al-038'],['imposter','b11-im-002'],['phone','b11-ph-037'],['spy','b10-sp-038']]){
 const cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),target=cards.find(c=>c.id===id);
 const draft={topics:target.topics,exclude:[],weights:{},mode:'selected',match:'all',count:1,intensity:target.intensity,exactIntensity:true,audience:target.adult?'adult':'safe'},pool=eligibleCards(cards,{...draft,game,seed:'audit-i-repair',adultConsent:target.adult,editorialPriority});if(!pool.some(c=>c.id===id))throw Error(id);
 const history=cards.filter(c=>c.id!==id).map(c=>c.id);
 if(eligibleCards(cards,{...draft,game,seed:'audit-i-repair',adultConsent:target.adult,editorialPriority,history}).length!==1)throw Error('history mismatch');
 out.push({game,id,draft,target:target.prompt,history,poolSize:pool.length,selected:[{id,prompt:target.prompt,forbidden:target.forbidden,roles:target.roles,pair:target.pair}]});
}
console.log(JSON.stringify(out,null,2))
