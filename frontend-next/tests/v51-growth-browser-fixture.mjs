import {readFileSync} from 'node:fs';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const out=[];
const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v51-original-growth-a/ledger.json',import.meta.url)));
const selectedRows=[],games=new Set();
// Prefer actual 18+ scenario per game where one exists, then a playable exact count.
for(const r of [...ledger.rows].sort((a,b)=>Number(b.after.adult)-Number(a.after.adult))){
 const c=r.after,game=c.game;if(games.has(game))continue;const cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),count=['five','wrong','identity','lie'].includes(game)?3:1;
 const pool=eligibleCards(cards,{game,topics:c.topics,mode:'selected',match:'all',count,intensity:c.intensity,exactIntensity:true,audience:c.adult?'adult':'safe',adultConsent:c.adult,seed:'growth51',editorialPriority});
 if(pool.length>=count&&pool.some(x=>x.id===c.id)){selectedRows.push(r);games.add(game);}
}
if(games.size!==new Set(ledger.rows.map(r=>r.after.game)).size)throw Error('Missing playable game '+[...games]);
for(const r of selectedRows){
 const {game,id}=r.after,cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),target=cards.find(c=>c.id===id);
 const count=['five','wrong','identity','lie'].includes(game)?3:1,draft={topics:target.topics,exclude:[],weights:{},mode:'selected',match:'all',count,intensity:target.intensity,exactIntensity:true,audience:target.adult?'adult':'safe'},pool=eligibleCards(cards,{...draft,game,seed:'growth51',adultConsent:target.adult,editorialPriority});if(!pool.some(c=>c.id===id)||pool.length<count)throw Error(id);
 const selected=[target,...pool.filter(c=>c.id!==id).slice(0,count-1)],history=cards.filter(c=>!selected.some(s=>s.id===c.id)).map(c=>c.id);
 if(eligibleCards(cards,{...draft,game,seed:'growth51',adultConsent:target.adult,editorialPriority,history}).length!==count)throw Error('history mismatch');
 out.push({game,id,draft,target:target.prompt,history,poolSize:pool.length,selected:selected.map(c=>c.prompt),forbidden:target.forbidden,selectedCards:selected});
}
console.log(JSON.stringify(out,null,2))
