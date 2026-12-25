import {partyEnginePreimageSHA} from './party-bank-history-preimage.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {ordinaryChangesV42,reviewOrdinaryV42} from '../src/games/editorial-ordinary-v42.ts';
import {trendingDeck,phoneGroups,wrongGroups} from '../src/games/trending-data.ts';
import {orderQuickDeck,appendQuickSeen} from '../src/games/quick-deck-history.ts';
import {currentPartyBankRevision,games,readCreate} from '../../supabase/functions/tusnya-party/engine.ts';
const key=JSON.stringify,sha=x=>createHash('sha256').update(x).digest('hex'),digest=x=>sha(key(x)),keep=()=>.999999;
const ledger=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v42-ordinary-f-local/ledger.json',import.meta.url)));
test('F two exact safe ordinary replacements, strict mood and Mix, independent source payload/digest/old history',()=>{
 assert.equal(ordinaryChangesV42.length,2);assert.equal(currentPartyBankRevision,26);assert.ok(!games.includes('phone')&&!games.includes('wrong'));
 for(const [name,hash] of Object.entries(ledger.sourceFiles))assert.equal(sha(readFileSync(new URL('../../docs/editorial-sources/iterations/v42-ordinary-f-local/'+name,import.meta.url))),hash);
 for(const r of ledger.sources){
  const bank=r.game==='phone'?phoneGroups:wrongGroups,deck=trendingDeck(bank,'memes',keep),mix=trendingDeck(bank,'mix',keep),prompt=x=>r.game==='phone'?x:x[0],oldPrompt=prompt(r.beforePayload);
  assert.equal(r.decision,'pass');assert.equal(r.adult,false);assert.equal(digest([r.beforePrompt,r.beforePayload,null,null]),r.beforeDigest);assert.equal(digest(r.afterPayload),r.afterPayloadDigest);assert.equal(digest([r.afterPrompt,r.afterPayload,null,null]),r.afterPromptDigest);
  assert.equal(deck.length,13);assert.equal(deck.filter(x=>key(x)===key(r.afterPayload)).length,1);assert.equal(deck.filter(x=>key(x)===key(r.beforePayload)).length,0);
  assert.equal(mix.length,39);assert.equal(mix.filter(x=>key(x)===key(r.afterPayload)).length,1);assert.equal(mix.filter(x=>key(x)===key(r.beforePayload)).length,0);
  for(const mood of ['party','smart','spicy','holiday'])assert.ok(!trendingDeck(bank,mood,keep).some(x=>key(x)===key(r.afterPayload)));
  assert.deepEqual(reviewOrdinaryV42(r.game,'memes',[r.beforePayload]),[r.afterPayload]);
  const history=deck.filter(x=>key(x)!==key(r.afterPayload)).map(prompt).concat(oldPrompt),ordered=orderQuickDeck(deck,history,prompt,keep);assert.deepEqual(ordered[0],r.afterPayload);const saved=appendQuickSeen(history,prompt(r.afterPayload));assert.deepEqual(saved.slice(-2),appendQuickSeen([oldPrompt],prompt(r.afterPayload)));
 }
 assert.equal(readCreate({game:'imposter',mood:'spicy',partyBankRevision:23,acceptedSpicy:true,ageConfirmed:true}).bankRevision,21);
});
test('F local ordinary change never alters backend bank/controller closure or pinned consent',()=>{
 const K=JSON.parse(readFileSync(new URL("../../docs/editorial-sources/iterations/v47-k-ordinary/ledger.json",import.meta.url)));const I=JSON.parse(readFileSync(new URL("../../docs/editorial-sources/iterations/v45-ordinary-i/ledger.json",import.meta.url)));
 const G=JSON.parse(readFileSync(new URL("../../docs/editorial-sources/iterations/v43-ordinary-g/ledger.json",import.meta.url)));
 for(const [path,hash] of Object.entries(ledger.backendClosureHashes).filter(([p])=>p.startsWith('supabase/functions/tusnya-party/')||p.endsWith('/tusnya-hub/phone-engine.ts'))){if(path===G.engineVersionTransition.path){assert.equal(hash,G.engineVersionTransition.before);assert.equal(G.engineVersionTransition.after,I.engineVersionTransition.before);assert.equal(I.engineVersionTransition.after,K.engineVersionTransition.before);assert.equal(partyEnginePreimageSHA(readFileSync(new URL('../../'+path,import.meta.url))),K.engineVersionTransition.after,path);}else assert.equal(sha(readFileSync(new URL('../../'+path,import.meta.url))),hash,path);}
 assert.equal(ledger.actualInventory.before,6125);assert.equal(ledger.actualInventory.after,6125);assert.equal(ledger.actualInventory.removed.length,2);assert.equal(ledger.actualInventory.added.length,2);assert.equal(ledger.actualInventory.commonChanged,0);
});
