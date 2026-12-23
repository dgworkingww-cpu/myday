import test from "node:test";
import assert from "node:assert/strict";
import {initialTopicDraft,normalizeTopicDraft,toggleTopic,topicSelection,wantsAdult} from "../src/games/topic-constructor-model.ts";
import {PARTY_TOPIC_PILOT} from "../../supabase/functions/_shared/party-topic-pilot.ts";
import {eligibleCards,selectTopicDeck} from "../../supabase/functions/_shared/party-topic-engine.ts";
test("included/excluded topics mutually exclusive, weights clipped and broad adult weight excluded",()=>{
 let d=toggleTopic(initialTopicDraft,"memes","include");d=toggleTopic(d,"memes","exclude");assert.deepEqual(d.topics,[]);assert.deepEqual(d.exclude,["memes"]);
 d=normalizeTopicDraft({...d,topics:["adult","badDate","badDate"],weights:{adult:3,badDate:5,memes:2}});
 assert.deepEqual(d.weights,{badDate:5});assert.equal(wantsAdult(d),true);
});
test("pilot exact topic, count and history cause true exhaustion without fallback",()=>{
 const d=normalizeTopicDraft({...initialTopicDraft,topics:["newYear"],mode:"selected",count:1});
 const filter=topicSelection("never",d,false,[],"test"),deck=selectTopicDeck(PARTY_TOPIC_PILOT,filter);
 assert.equal(deck.cards.length,1);assert.ok(deck.cards[0].topics.includes("newYear"));assert.equal(deck.cards[0].game,"never");
 assert.equal(eligibleCards(PARTY_TOPIC_PILOT,{...filter,history:deck.usedIds}).length,0);
 assert.throws(()=>selectTopicDeck(PARTY_TOPIC_PILOT,{...filter,history:deck.usedIds}),{code:"INSUFFICIENT_CARDS"});
});
test("adult consent is ephemeral and not part of presets",()=>{
 const draft=normalizeTopicDraft({...initialTopicDraft,audience:"adult",topics:["adultChats"],intensity:5,adultConsent:true,mode:"selected"});
 assert.ok(!("adultConsent" in draft));assert.throws(()=>eligibleCards(PARTY_TOPIC_PILOT,topicSelection("never",draft,false,[])),{code:"ADULT_CONSENT_REQUIRED"});
});
test("local public deck mirrors only Never cards from both catalog batches, no answer keys",async()=>{
 const {NEVER_TOPIC_V15}=await import("../src/games/never-topic-v15.ts");
 const {PARTY_TOPIC_BATCH_02}=await import("../../supabase/functions/_shared/party-topic-batch-02.ts");
 assert.deepEqual(NEVER_TOPIC_V15,[...PARTY_TOPIC_PILOT,...PARTY_TOPIC_BATCH_02].filter(c=>c.game==="never"));
 assert.equal(NEVER_TOPIC_V15.length,24);
 assert.ok(NEVER_TOPIC_V15.every(c=>!c.answer&&!c.roles&&!c.choices));
});
