import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {ordinaryChangesV44,reviewOrdinaryV44} from '../src/games/editorial-ordinary-v44.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {newPartyDeck} from '../src/games/new-party-data.ts';
import {trendingDeck,wrongGroups,imposterGroups} from '../src/games/trending-data.ts';
import {currentPartyBankRevision,readCreate,games} from '../../supabase/functions/tusnya-party/engine.ts';
const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v44-ordinary-h/ledger.json',import.meta.url)));const key=JSON.stringify,sha=x=>createHash('sha256').update(x).digest('hex'),digest=x=>sha(key(x));const deck=(g,m)=>g==='wrong'?trendingDeck(wrongGroups,m,()=>.999999):['auction','ranking'].includes(g)?newPartyDeck(g,m):moodPrompts(g,m);
test('seven exact locally accepted H replacements, six adult selected only, Wrong memes+Mix, no shared adult changes',()=>{
 assert.equal(ordinaryChangesV44.length,7);assert.equal(ordinaryChangesV44.filter(x=>x.adult).length,6);assert.equal(currentPartyBankRevision,24);
 for(const c of ordinaryChangesV44){assert.ok(!games.includes(c.game));const source=ledger.sources.find(r=>r.id===c.id);assert.equal(source.decision,'pass');assert.equal(digest(c.afterPayload),source.afterPayloadDigest);assert.equal(digest([source.afterPrompt,c.afterPayload,undefined,undefined]),source.afterPromptDigest);assert.deepEqual(reviewOrdinaryV44(c.game,c.mood,[c.beforePayload]),[c.afterPayload]);for(const m of ['party','memes','smart','spicy','holiday','mix']){const cards=deck(c.game,m).map(key);const expected=m===c.mood||!c.adult&&m==='mix';assert.equal(cards.filter(x=>x===key(c.afterPayload)).length,expected?1:0,c.id+' '+m);assert.ok(!expected||!cards.includes(key(c.beforePayload)));if(c.adult&&m!=='spicy')assert.deepEqual(reviewOrdinaryV44(c.game,m,[c.beforePayload]),[c.beforePayload]);}}
 const shared=ledger.heldSharedAdult[0];assert.equal(shared.game,'imposter');assert.equal(shared.adult,true);const spicy=trendingDeck(imposterGroups,'spicy',()=>.99999).map(key);assert.ok(spicy.includes(key(shared.beforePayload)));assert.ok(!spicy.includes(key(shared.afterPayload)));assert.equal(readCreate({game:'imposter',mood:'spicy',partyBankRevision:24,acceptedSpicy:true,ageConfirmed:true}).bankRevision,21);assert.throws(()=>readCreate({game:'imposter',mood:'spicy',partyBankRevision:24,acceptedSpicy:true}),{code:'SPICY_CONSENT'});
});
test('Party backend byte identical, count-neutral inventory exact scope; no new revision',()=>{for(const [path,hash] of Object.entries(ledger.backendClosureHashes).filter(([p])=>p.startsWith('supabase/functions/tusnya-party/')))assert.equal(sha(readFileSync(new URL('../../'+path,import.meta.url))),hash,path);assert.equal(ledger.actualInventory.before,6213);assert.equal(ledger.actualInventory.after,6213);assert.equal(ledger.actualInventory.removed.length,7);assert.equal(ledger.actualInventory.added.length,7);assert.equal(ledger.actualInventory.commonChanged,0);});
