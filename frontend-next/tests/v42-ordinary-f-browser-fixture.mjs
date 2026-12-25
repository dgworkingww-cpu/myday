import {ordinaryChangesV42} from '../src/games/editorial-ordinary-v42.ts';
import {trendingDeck,phoneGroups,wrongGroups} from '../src/games/trending-data.ts';
import {normalizeQuickHistory,quickCardId} from '../src/games/quick-deck-history.ts';
const out={};
for(const x of ordinaryChangesV42){
 const deck=trendingDeck(x.game==='phone'?phoneGroups:wrongGroups,'memes',()=>.99999),prompt=v=>x.game==='phone'?v:v[0],target=prompt(x.afterPayload),old=prompt(x.beforePayload);
 const index=deck.findIndex(v=>prompt(v)===target);if(index<0)throw Error('missing target');
 const other=deck.filter((v,i)=>i!==index).slice(0,2).map(prompt);
 const base=deck.filter(v=>prompt(v)!==target).map(prompt).concat(old);
 out[x.game]={target,old,oldKey:normalizeQuickHistory([old])[0],newKey:normalizeQuickHistory([target])[0],history:normalizeQuickHistory(base),drawHistory:normalizeQuickHistory(base.filter(p=>p!==other[0])),dummy:other[0],drawDummyKey:normalizeQuickHistory([other[0]])[0],ratings:Object.fromEntries(deck.filter(v=>![target,...other].includes(prompt(v))).map(v=>[quickCardId(prompt(v)),'repeat'])),selected:deck.filter(v=>[target,...other].includes(prompt(v)))};
}
console.log(JSON.stringify(out,null,2))
