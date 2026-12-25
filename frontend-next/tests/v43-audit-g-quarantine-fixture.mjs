import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const cards=await activeTopicCatalog.load('wrong'),id='b10-wr-020',history=cards.filter(c=>c.id!==id).map(c=>c.id),editorialPriority=editorialPriorityFor(cards);
const spec={game:'wrong',topics:['memes','newYear'],exclude:[],weights:{},mode:'selected',match:'all',count:3,intensity:2,exactIntensity:true,audience:'safe',adultConsent:false,seed:'audit-g-quarantine'};
if(editorialPriority[id]!==0||eligibleCards(cards,{...spec,history,editorialPriority}).length!==0||eligibleCards(cards,{...spec,history}).length!==1)throw Error('quarantine fixture');
console.log(JSON.stringify({id,history,draft:{topics:spec.topics,exclude:spec.exclude,weights:spec.weights,mode:spec.mode,match:spec.match,count:spec.count,intensity:spec.intensity,exactIntensity:spec.exactIntensity,audience:spec.audience}}));
