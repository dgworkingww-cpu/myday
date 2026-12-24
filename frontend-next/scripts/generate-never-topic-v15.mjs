import {writeFileSync} from "node:fs";
import {PARTY_TOPIC_PILOT} from "../src/games/topics-v15/party-topic-pilot.ts";
import {PARTY_TOPIC_BATCH_02} from "../src/games/topics-v15/party-topic-batch-02.ts";
import {PARTY_TOPIC_BATCH_03} from "../src/games/topics-v15/party-topic-batch-03.ts";
import {validateCatalog} from "../src/games/topics-v15/party-topic-engine.ts";
import {PARTY_TOPIC_BATCH_04} from "../src/games/topics-v15/party-topic-batch-04.ts";
import {PARTY_TOPIC_BATCH_05_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-05.ts";
import {PARTY_TOPIC_BATCH_06_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-06.ts";
import {PARTY_TOPIC_BATCH_07_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-07.ts";
import {PARTY_TOPIC_BATCH_08_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-08.ts";
import {PARTY_TOPIC_BATCH_09_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-09.ts";
import {PARTY_TOPIC_BATCH_10_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-10.ts";
import {PARTY_TOPIC_BATCH_11_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-11.ts";
import {PARTY_TOPIC_BATCH_12_CANDIDATES} from "../src/games/topics-v15/party-topic-batch-12.ts";
const all=[...PARTY_TOPIC_PILOT,...PARTY_TOPIC_BATCH_02,...PARTY_TOPIC_BATCH_03,...PARTY_TOPIC_BATCH_04,...PARTY_TOPIC_BATCH_05_CANDIDATES,...PARTY_TOPIC_BATCH_06_CANDIDATES,...PARTY_TOPIC_BATCH_07_CANDIDATES,...PARTY_TOPIC_BATCH_08_CANDIDATES,...PARTY_TOPIC_BATCH_09_CANDIDATES,...PARTY_TOPIC_BATCH_10_CANDIDATES,...PARTY_TOPIC_BATCH_11_CANDIDATES,...PARTY_TOPIC_BATCH_12_CANDIDATES];
validateCatalog(all);
const deck=all.filter(card=>card.game==="never").map(({id,game,prompt,topics,intensity,adult,quality})=>({id,game,prompt,topics,intensity,adult,quality}));
writeFileSync(new URL("../src/games/never-topic-v15.ts",import.meta.url),`// Generated from neutral editorial source catalog; only never prompt cards are public.\nimport type {TopicCard} from "./topics-v15/party-topic-engine.ts";\nexport const NEVER_TOPIC_V15:readonly TopicCard[]=${JSON.stringify(deck,null,2)};\n`);
console.log("Never pilot deck size",deck.length);

const games=["truth","dare","who","charades","five","alias","lie","spy","flag","sync","identity","imposter","phone","wrong","auction","court","caption","ranking","story"];
const publicCards=all.filter(card=>games.includes(card.game)).map(({id,game,prompt,topics,intensity,adult,quality,forbidden,choices,answer,pair,roles})=>({id,game,prompt,topics,intensity,adult,quality,...(game==="alias"?{forbidden}:{}),...(game==="sync"?{choices}:{}),...(game==="wrong"?{answer}:{}),...(game==="imposter"?{pair}:{}),...(game==="spy"?{roles}:{})}));
// Separately context-type chunks to avoid TypeScript TS2590 on a large single literal.
const chunks=Array.from({length:Math.ceil(publicCards.length/200)},(_,i)=>publicCards.slice(i*200,(i+1)*200));
const declarations=chunks.map((part,i)=>`const chunk${i}:readonly TopicCard[]=${JSON.stringify(part,null,2)};\n`).join("");
writeFileSync(new URL("../src/games/local-topic-v16.ts",import.meta.url),`// Generated public local prompt payloads, only supported games.\nimport type {TopicCard} from "./topics-v15/party-topic-engine.ts";\n${declarations}export const LOCAL_TOPIC_V16:readonly TopicCard[]=[${chunks.map((_,i)=>"...chunk"+i).join(",")}];\n`);
console.log("Local additional card count",publicCards.length);
