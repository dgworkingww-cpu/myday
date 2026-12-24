import test from "node:test";
import assert from "node:assert/strict";
import {initialTopicDraft,normalizeTopicDraft,toggleTopic,topicSelection,wantsAdult} from "../src/games/topic-constructor-model.ts";
import {PARTY_TOPIC_PILOT} from "../src/games/topics-v15/party-topic-pilot.ts";
import {eligibleCards,selectTopicDeck} from "../src/games/topics-v15/party-topic-engine.ts";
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
test("local public deck mirrors only Never cards from all ten catalog batches (only approved candidates), no answer keys",async()=>{
 const {NEVER_TOPIC_V15}=await import("../src/games/never-topic-v15.ts");
 const {PARTY_TOPIC_BATCH_02}=await import("../src/games/topics-v15/party-topic-batch-02.ts");
 const {PARTY_TOPIC_BATCH_03}=await import("../src/games/topics-v15/party-topic-batch-03.ts");
 const {PARTY_TOPIC_BATCH_04}=await import("../src/games/topics-v15/party-topic-batch-04.ts");
 const {PARTY_TOPIC_BATCH_05_CANDIDATES}=await import("../src/games/topics-v15/party-topic-batch-05.ts");
 const {PARTY_TOPIC_BATCH_06_CANDIDATES}=await import("../src/games/topics-v15/party-topic-batch-06.ts");
 const {PARTY_TOPIC_BATCH_07_CANDIDATES}=await import("../src/games/topics-v15/party-topic-batch-07.ts");
 const {PARTY_TOPIC_BATCH_08_CANDIDATES}=await import("../src/games/topics-v15/party-topic-batch-08.ts");
 const {PARTY_TOPIC_BATCH_09_CANDIDATES}=await import("../src/games/topics-v15/party-topic-batch-09.ts");
 const {PARTY_TOPIC_BATCH_10_CANDIDATES}=await import("../src/games/topics-v15/party-topic-batch-10.ts");
 assert.deepEqual(NEVER_TOPIC_V15,[...PARTY_TOPIC_PILOT,...PARTY_TOPIC_BATCH_02,...PARTY_TOPIC_BATCH_03,...PARTY_TOPIC_BATCH_04,...PARTY_TOPIC_BATCH_05_CANDIDATES,...PARTY_TOPIC_BATCH_06_CANDIDATES,...PARTY_TOPIC_BATCH_07_CANDIDATES,...PARTY_TOPIC_BATCH_08_CANDIDATES,...PARTY_TOPIC_BATCH_09_CANDIDATES,...PARTY_TOPIC_BATCH_10_CANDIDATES].filter(c=>c.game==="never").map(({id,game,prompt,topics,intensity,adult,quality})=>({id,game,prompt,topics,intensity,adult,quality})));
 assert.equal(NEVER_TOPIC_V15.length,164);
 assert.ok(NEVER_TOPIC_V15.every(c=>!c.answer&&!c.roles&&!c.choices));
});
