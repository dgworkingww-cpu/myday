import {ordinaryChangesV55P} from "../src/games/editorial-ordinary-v55-p.ts";
import assert from 'node:assert/strict';
import {partyChangesV20} from '../src/games/editorial-party-v20.ts';
import {stockChangesV46} from '../src/games/editorial-stock-v46.ts';
import {constructorChangesV49} from '../src/games/editorial-topics-v49.ts';
import {moodPrompts} from '../src/games/party-data.ts';
import {imposterGroups,trendingDeck} from '../src/games/trending-data.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
const key=JSON.stringify,norm=s=>s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim(),pair=p=>p.map(norm).sort().join(' | ');
export const removedHistoricalOverlaps=['alias|кликбейт','imposter|магазин белья | секс шоп','imposter|комплимент | подкат','alias|презерватив'];
export function inverseHistoricalAlias(game,mood,c){
 const r=stockChangesV46.find(r=>r.game==='alias'&&r.mood==='memes'&&r.before.word==='Кликбейт');assert.ok(r);
 if(game==='alias'&&mood==='memes'&&key(c)===key(r.after))return r.before;
 const p=partyChangesV20.find(x=>x.game==='imposter'&&x.mood==='spicy'&&pair(x.before)==='комплимент | подкат');assert.ok(p);
 return game==='imposter'&&mood==='spicy'&&key(c)===key(p.after)?p.before:c;
}
export async function restoreAuditedHistoricalOverlaps(current){
 const s=stockChangesV46.find(r=>r.game==='alias'&&r.mood==='memes'&&r.before.word==='Кликбейт');assert.ok(s);const words=moodPrompts('alias','memes');assert.equal(words.filter(x=>key(x)===key(s.after)).length,1);assert.ok(!words.some(x=>key(x)===key(s.before)));assert.ok((await topicCatalog.load('alias')).some(x=>norm(x.prompt)===norm(s.before.word)));
 const t=constructorChangesV49.find(x=>x.id==='b11-im-034');assert.ok(t);const card=(await topicCatalog.load('imposter')).find(x=>x.id===t.id);assert.deepEqual(card.pair,t.after.pair);assert.ok(trendingDeck(imposterGroups,'spicy',()=>.999999).some(x=>pair(x)===pair(t.before.pair)));assert.ok(!trendingDeck(imposterGroups,'spicy',()=>.999999).some(x=>pair(x)===pair(t.after.pair)));
 const p=partyChangesV20.find(x=>x.game==='imposter'&&x.mood==='spicy'&&pair(x.before)==='комплимент | подкат');assert.ok(p);const spicy=trendingDeck(imposterGroups,'spicy',()=>.999999);assert.equal(spicy.filter(x=>key(x)===key(p.after)).length,1);assert.ok(!spicy.some(x=>key(x)===key(p.before)));assert.ok((await topicCatalog.load('imposter')).some(x=>pair(x.pair)===pair(p.before)));
 const p55=ordinaryChangesV55P.find(x=>x.game==='alias'&&x.mood==='spicy');assert.ok(p55);const live=moodPrompts('alias','spicy');assert.equal(live.filter(x=>key(x)===key(p55.afterPayload)).length,1);assert.ok(!live.some(x=>key(x)===key(p55.beforePayload)));assert.ok((await topicCatalog.load('alias')).some(x=>norm(x.prompt)===norm(p55.beforePayload.word)));const restored=['alias|'+norm(s.before.word),'imposter|'+pair(t.before.pair),'imposter|'+pair(p.before),'alias|'+norm(p55.beforePayload.word)];assert.deepEqual(restored,removedHistoricalOverlaps);assert.ok(restored.every(x=>!current.includes(x)),'duplicate was reintroduced');return [...current,...restored];
}
