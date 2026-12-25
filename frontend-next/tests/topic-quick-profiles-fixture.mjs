import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {initialTopicDraft,normalizeTopicDraft} from '../src/games/topic-constructor-model.ts';
import {quickTopicProfiles} from '../src/games/topic-quick-profiles.ts';
import {eligibleCards} from '../src/games/topics-v15/party-topic-engine.ts';
const f={};
for(const game of ['never','sync','identity']){
 const cards=await activeTopicCatalog.load(game),editorialPriority=editorialPriorityFor(cards),initial=normalizeTopicDraft(initialTopicDraft),select=(draft,history,adultConsent=false)=>({...draft,game,seed:'browser',history,adultConsent,editorialPriority});
 const profile=quickTopicProfiles(game,cards,initial,select(initial,[])).find(p=>p.id===(game==='sync'?'holiday':'memes'));
 const available=eligibleCards(cards,select(profile.draft,[]));const history=game==='sync'?available.slice(2).map(c=>c.id):available.slice(0,2).map(c=>c.id);
 const profiles=quickTopicProfiles(game,cards,initial,select(initial,history));
 f[game]={history,profiles:Object.fromEntries(profiles.map(p=>[p.id,{count:p.available,draft:p.draft,eligible:p.draft&&p.id!=='adult'?eligibleCards(cards,select(p.draft,history)).map(c=>({id:c.id,prompt:c.prompt})):[]}]))};
 if(game==='never'){
  const excluded=normalizeTopicDraft({...initial,exclude:['memes']});const x=quickTopicProfiles(game,cards,excluded,select(excluded,history));f[game].excluded=Object.fromEntries(x.map(p=>[p.id,{count:p.available,draft:p.draft,eligible:p.draft&&p.id!=='adult'?eligibleCards(cards,select(p.draft,history)).map(c=>({id:c.id,prompt:c.prompt})):[]}]));
  const adult=x.find(p=>p.id==='adult').draft;f[game].adultCount=eligibleCards(cards,select(adult,history,true)).length;
 }
}
console.log(JSON.stringify(f,null,2))
