const root=new URL('../src/games/',import.meta.url).href;
const {activeTopicCatalog}=await import(root+'lazy-topic-catalog.ts');
const {editorialPriorityFor}=await import(root+'editorial-priority-v37.ts');
const {eligibleCards}=await import(root+'topics-v15/party-topic-engine.ts');
const cards=await activeTopicCatalog.load('wrong'),weights=editorialPriorityFor(cards),out=[];
for(const [id,topics,intensity,audience] of [['b10-wr-013',['roast','stupid'],2,'safe'],['b10-wr-024',['adultChats','adultCrush'],4,'adult']]){
 const spec={game:'wrong',topics,mode:'selected',match:'any',seed:'v42-f',count:3,intensity,audience,adultConsent:audience==='adult',editorialPriority:weights};
 const pool=eligibleCards(cards,spec),target=pool.find(c=>c.id===id);if(!target||pool.length<3)throw Error(id);
 const selected=[target,...pool.filter(c=>c.id!==id).slice(0,2)],history=cards.filter(c=>!selected.includes(c)).map(c=>c.id);if(eligibleCards(cards,{...spec,history}).length!==3)throw Error('history mismatch');
 out.push({id,topics,intensity,audience,history,selected:selected.map(c=>({id:c.id,prompt:c.prompt,answer:c.answer}))});
}
console.log(JSON.stringify(out,null,2))
