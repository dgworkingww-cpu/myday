import {readFileSync} from 'node:fs';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const out=[];
const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v53-original-growth-c/ledger.json',import.meta.url)));
for(const r of ledger.rows){
 const {game,id}=r.after,cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),target=cards.find(c=>c.id===id);
 const count=['five','wrong','identity','lie'].includes(game)?3:1,draft={topics:target.topics,exclude:[],weights:{},mode:'selected',match:'all',count,intensity:target.intensity,exactIntensity:true,audience:target.adult?'adult':'safe'},pool=eligibleCards(cards,{...draft,game,seed:'growth53c',adultConsent:target.adult,editorialPriority});if(pool.length<count&&['five','wrong','identity','lie'].includes(game)){draft.match='any';pool.splice(0,pool.length,...eligibleCards(cards,{...draft,game,seed:'growth53c',adultConsent:target.adult,editorialPriority}));}if(pool.length<count&&['five','wrong','identity','lie'].includes(game)){draft.exactIntensity=false;draft.intensity=5;pool.splice(0,pool.length,...eligibleCards(cards,{...draft,game,seed:'growth53c',adultConsent:target.adult,editorialPriority}));}if(pool.length<count&&['five','wrong','identity','lie'].includes(game)){draft.topics=[...new Set([...draft.topics,'parties','humor'])];draft.match='any';draft.exactIntensity=false;draft.intensity=5;pool.splice(0,pool.length,...eligibleCards(cards,{...draft,game,seed:'growth53c',adultConsent:target.adult,editorialPriority}));}if(!pool.some(c=>c.id===id)||pool.length<count)throw Error(id);
 const selected=[target,...pool.filter(c=>c.id!==id).slice(0,count-1)],history=cards.filter(c=>!selected.some(s=>s.id===c.id)).map(c=>c.id);
 if(eligibleCards(cards,{...draft,game,seed:'growth53c',adultConsent:target.adult,editorialPriority,history}).length!==count)throw Error('history mismatch');
 out.push({game,id,draft,target:target.prompt,history,poolSize:pool.length,selected:selected.map(c=>c.prompt),forbidden:target.forbidden,selectedCards:selected});
}
console.log(JSON.stringify(out,null,2))
