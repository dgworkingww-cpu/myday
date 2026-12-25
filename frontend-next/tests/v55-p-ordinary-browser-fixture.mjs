import {ordinaryChangesV55P} from '../src/games/editorial-ordinary-v55-p.ts';
import {trendingDeck,wrongGroups,phoneGroups} from '../src/games/trending-data.ts';
import {freshDeck,syncGroups} from '../src/games/fresh-data.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
import {normalizeQuickHistory,quickCardId} from '../src/games/quick-deck-history.ts';
const out=[];
for(const x of ordinaryChangesV55P.filter(x=>x.game!=="spy")){
 const deck=x.game==='sync'?freshDeck(syncGroups,x.mood,()=>.99999):x.game==='phone'?trendingDeck(phoneGroups,x.mood,()=>.99999):x.game==='wrong'?trendingDeck(wrongGroups,x.mood,()=>.99999):['ranking','auction','court','story'].includes(x.game)?newPartyDeck(x.game,x.mood):moodPrompts(x.game,x.mood);
 const prompt=v=>x.game==='wrong'?v[0]:x.game==='sync'?v.prompt:x.game==='alias'?v.word:v,target=prompt(x.afterPayload),old=prompt(x.beforePayload);const others=deck.filter(v=>prompt(v)!==target).slice(0,2).map(prompt);const history=normalizeQuickHistory(deck.filter(v=>prompt(v)!==target).map(prompt).concat(old===target?[]:[old]));
 out.push({game:x.game,mood:x.mood,adult:x.adult,target,old,history,choices:x.afterPayload.choices,oldKey:normalizeQuickHistory([old])[0],newKey:normalizeQuickHistory([target])[0],word:x.game==='wrong'?x.afterPayload[1]:undefined,forbidden:x.game==='alias'?x.afterPayload.forbidden:undefined,ratings:Object.fromEntries(deck.filter(v=>![target,...others].includes(prompt(v))).map(v=>[quickCardId(prompt(v)),'repeat']))});
}
console.log(JSON.stringify(out));
