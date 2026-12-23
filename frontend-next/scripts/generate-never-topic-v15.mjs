import {writeFileSync} from "node:fs";
import {PARTY_TOPIC_PILOT} from "../../supabase/functions/_shared/party-topic-pilot.ts";
import {PARTY_TOPIC_BATCH_02} from "../../supabase/functions/_shared/party-topic-batch-02.ts";
import {validateCatalog} from "../../supabase/functions/_shared/party-topic-engine.ts";
const all=[...PARTY_TOPIC_PILOT,...PARTY_TOPIC_BATCH_02];
validateCatalog(all);
const deck=all.filter(card=>card.game==="never");
writeFileSync(new URL("../src/games/never-topic-v15.ts",import.meta.url),`// Generated from server editorial catalog; only never prompt cards are public.\nimport type {TopicCard} from "../../../supabase/functions/_shared/party-topic-engine.ts";\nexport const NEVER_TOPIC_V15:readonly TopicCard[]=${JSON.stringify(deck,null,2)};\n`);
console.log("Never pilot deck size",deck.length);
