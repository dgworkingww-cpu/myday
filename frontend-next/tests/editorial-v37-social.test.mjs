import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {constructorChangesV37Social,reviewV37SocialTopics} from '../src/games/editorial-topics-v37-social.ts';
import {topicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {validateCatalog,eligibleCards,GAME_IDS} from '../src/games/topics-v15/party-topic-engine.ts';
const accepted=JSON.parse(readFileSync(new URL('../../docs/editorial-sources/iterations/v37-social-recovery/accepted-only.json',import.meta.url)));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
test('V37 independent exact 14 stable local constructor substitutions; metadata, topic counts and age consent preserved',async()=>{
 const all=(await Promise.all(GAME_IDS.map(g=>topicCatalog.load(g)))).flat();assert.equal(all.length,3335);assert.equal(all.filter(c=>c.adult).length,1676);validateCatalog(all);assert.equal(constructorChangesV37Social.length,14);
 for(const r of accepted){const c=all.find(x=>x.id===r.afterPayload.id);assert.deepEqual(c,r.afterPayload);assert.equal(digest(c),r.afterPayloadDigest);assert.deepEqual(reviewV37SocialTopics([r.beforePayload]),[r.afterPayload]);const stale={...r.beforePayload,prompt:'Stale unrelated revision'};assert.deepEqual(reviewV37SocialTopics([stale]),[stale]);
 const same=all.filter(x=>x.game===c.game);if(c.adult)assert.throws(()=>eligibleCards(same,{game:c.game,count:1,topics:c.topics,mode:'selected',seed:'V37social',intensity:5,audience:'safe',adultConsent:false}),{code:'ADULT_CONSENT_REQUIRED'});
 for(const topic of c.topics){const q={game:c.game,count:1,topics:[topic],mode:'selected',seed:'V37social',intensity:5,audience:c.adult?'adult':'safe',adultConsent:c.adult};assert.ok(eligibleCards(same,q).some(x=>x.id===c.id),c.id+' '+topic);}
 }
});
