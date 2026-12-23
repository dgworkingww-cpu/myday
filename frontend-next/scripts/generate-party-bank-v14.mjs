// One-time release generator. Snapshot the refined live local decks into the
// online bank. Never regenerate an already published revision.
import {writeFileSync} from "node:fs";
import {holidayDecks} from "../src/games/holiday-data.ts";
import {flagGroups,syncGroups} from "../src/games/fresh-data.ts";
import {imposterGroups} from "../src/games/trending-data.ts";
import {moodPrompts,moodSpyPlaces} from "../src/games/party-data.ts";
const games=["flag","sync","who","imposter","spy"];
const moods=["party","memes","smart","spicy","mix","holiday"];
const unique=deck=>[...new Map(deck.map(item=>[JSON.stringify(item),item])).values()];
function local(game,mood){
 if(mood==="holiday")return holidayDecks[game];
 if(game==="who")return moodPrompts("who",mood);
 if(game==="spy")return moodSpyPlaces(mood);
 const groups={flag:flagGroups,sync:syncGroups,imposter:imposterGroups}[game];
 return mood==="mix"?["party","memes","smart"].flatMap(m=>groups[m]):groups[mood];
}
const bank={};
for(const game of games){
 bank[game]={};
 for(const mood of moods){
  const deck=unique(local(game,mood));
  if(deck.length<10)throw Error(game+" "+mood+" has insufficient cards");
  if(game==="spy"&&deck.some(card=>!Array.isArray(card)||card.length<3))throw Error("spy roles");
  if(game==="imposter"&&deck.some(card=>!Array.isArray(card)||card.length!==2||card[0]===card[1]))throw Error("invalid imposter pair");
  if(game==="sync"&&deck.some(card=>typeof card.prompt!=="string"||!Array.isArray(card.choices)||!card.choices.length||new Set(card.choices).size!==card.choices.length))throw Error("invalid sync question");
  bank[game][mood]=deck;
 }
 console.log(game,bank[game].holiday.length);
}
const code='// Immutable revision 14 — strictly curated contexts, separate New Year category. Never reinterpret prior room indices.\nexport const bankV14='+JSON.stringify(bank,null,2)+';\n';
writeFileSync(new URL("../../supabase/functions/tusnya-party/bank-v14.ts",import.meta.url),code);
