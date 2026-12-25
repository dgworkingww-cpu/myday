import assert from 'node:assert/strict';
import {test} from 'node:test';
import {quickTopicProfiles,topicPreview,fittingTopicCount} from '../src/games/topic-quick-profiles.ts';
import {initialTopicDraft,normalizeTopicDraft} from '../src/games/topic-constructor-model.ts';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {editorialPriorityFor} from '../src/games/editorial-priority-v37.ts';
import {eligibleCards,GAME_IDS,adultTopic} from '../src/games/topics-v15/party-topic-engine.ts';
const catalog=(await Promise.all(GAME_IDS.map(g=>activeTopicCatalog.load(g)))).flat();
const selection=(game,draft,more={})=>({...draft,game,seed:'profiles',adultConsent:false,...more});
test('all real constructor game catalogs: counts equal strict selector; no hidden adult consent or exclusions removed',()=>{
 let checked=0;
 for(const game of GAME_IDS){
  const cards=catalog.filter(c=>c.game===game),priority=editorialPriorityFor(cards);
  for(const exclude of [[],['memes'],['newYear','adult'],['humor','friendship','parties','absurd','cringe']]){
   const draft=normalizeTopicDraft({...initialTopicDraft,exclude,count:3});
   const history=cards.slice(0,2).map(c=>c.id),dislikedIds=cards.slice(2,4).map(c=>c.id),p=selection(game,draft,{history,dislikedIds,editorialPriority:priority});
   const profiles=quickTopicProfiles(game,cards,draft,p);assert.equal(profiles.length,5);
   for(const profile of profiles){
    if(!profile.draft){assert.equal(profile.available,0);assert.equal(profile.active,false);continue;}
    const d=profile.draft;assert.deepEqual(d.exclude,draft.exclude);assert.equal(d.count,draft.count);
    assert.ok(!d.topics.some(t=>exclude.includes(t)));assert.ok(!d.exactIntensity);
    if(profile.id==='adult'){assert.equal(profile.available,null);assert.equal(profile.requiresConsent,true);assert.equal(d.audience,'adult');assert.deepEqual(d.topics,['adult']);continue;}
    const allowed=eligibleCards(cards,{...p,...d,adultConsent:false});assert.equal(profile.available,allowed.length);assert.ok(allowed.every(c=>!c.adult&&!c.topics.some(t=>exclude.includes(t))&&!history.includes(c.id)&&!dislikedIds.includes(c.id)&&priority[c.id]!==0));
    if(profile.id==='memes')assert.ok(allowed.every(c=>c.topics.includes('memes')));
    if(profile.id==='holiday')assert.ok(allowed.every(c=>c.topics.includes('newYear')));
    if(d.mode==='selected')assert.ok(d.topics.length>0&&allowed.every(c=>c.topics.some(t=>d.topics.includes(t))));
    checked++;
   }
  }
 }
 assert.ok(checked>=200,checked);
});
test('adult count only on exact current adult profile and actual separate consent; switching from mixed does not borrow it',()=>{
 const cards=catalog.filter(c=>c.game==='never'),draft=normalizeTopicDraft({...initialTopicDraft,topics:['adult'],mode:'selected',audience:'adult',intensity:5});
 const p=selection('never',draft,{adultConsent:true,editorialPriority:editorialPriorityFor(cards)});
 const adult=quickTopicProfiles('never',cards,draft,p).find(x=>x.id==='adult');assert.ok(adult.active);assert.equal(adult.requiresConsent,false);
 assert.equal(adult.available,eligibleCards(cards,p).length);
 const mixed={...draft,audience:'mixed'};const next=quickTopicProfiles('never',cards,mixed,{...p,audience:'mixed'}).find(x=>x.id==='adult');
 assert.equal(next.requiresConsent,true);assert.equal(next.available,null);
});
test('public prompt-only preview, no secret game or answer/role/choices, fit count uses exact legal count options',()=>{
 for(const g of GAME_IDS){
  const c=catalog.find(c=>c.game===g&&c.prompt.length<=100);if(!c)continue;
  const preview=topicPreview(g,[c]);
  if(['truth','dare','never','who','five','flag','sync','auction','court','ranking','story'].includes(g))assert.equal(preview,c.prompt);
  else assert.equal(preview,null,g);
 }
 assert.equal(topicPreview('sync',[{game:'sync',prompt:'x'.repeat(101),choices:['secret','a','b']}]),null);
 assert.equal(fittingTopicCount(5,6,[3,6,9]),3);assert.equal(fittingTopicCount(2,3,[3,6]),null);
 assert.equal(fittingTopicCount(1,3,[1,2,3]),1);assert.equal(fittingTopicCount(3,3,[1,2,3]),null);
 assert.equal(fittingTopicCount(4,5,[0,-1,10,2.5]),null);
});
