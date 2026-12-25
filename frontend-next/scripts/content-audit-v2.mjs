/** Exact-selector content census; an editorial aid, not a claim that a
 * normalized duplicate key proves semantic duplication or humor quality. */
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {NIGHT_CATALOG} from '../src/games/evening-plan.ts';
import {TOPICS} from '../src/games/topics-v15/party-topic-engine.ts';
const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const groupId=g=>g==='dare'?'truth':g;
const STOP=new Set(['кто','что','как','когда','который','которая','которые','тебе','твой','твоя','подсудимый','герой','назови','представь','всех','если','однажды','кстати']);
const wordSet=s=>new Set(norm(s).split(' ').filter(x=>x.length>2&&!STOP.has(x)).map(x=>x.length>=6?x.slice(0,-2):x));
const mechanicKey=x=>x.game==='imposter'?(Array.isArray(x.payload)?x.payload:x.payload?.pair??[]).map(norm).sort().join(' | '):norm(x.prompt);
function jaccard(a,b){let n=0;for(const x of a)if(b.has(x))n++;return n/(a.size+b.size-n||1);}
const typeOf=p=>/\.(?:webp|png|jpe?g|avif|gif)$/i.test(p)?'image':/\.(?:mp4|webm|mov)$/i.test(p)?'video':/\.(?:mp3|wav|m4a|ogg|flac)$/i.test(p)?'audio':'other';
export function auditContent(inventory,reviewState){
 const rows=inventory.rows.filter(r=>r.availability==='active'),byReview=new Map((reviewState?.active??[]).map(r=>[r.id,r]));
 const games=[];const near=[];const topicUnion=new Map();
 for(const g of NIGHT_CATALOG){
  const cards=rows.filter(x=>groupId(x.game)===g.id),byPrompt=new Map(),byMechanic=new Map(),types={image:new Set(),video:new Set(),audio:new Set(),other:new Set()},topics=new Map(),moods=new Map(),themes=new Set(),review={pass:0,revise:0,retire:0,unreviewed:0};let readingFlags=0;
  for(const x of cards){
   const key=norm(x.prompt),arr=byPrompt.get(key)??[];arr.push(x);byPrompt.set(key,arr);const mk=mechanicKey(x),mr=byMechanic.get(mk)??[];mr.push(x.id);byMechanic.set(mk,mr);
   if(x.media)types[typeOf(x.media)].add(x.media);
   for(const t of x.topics??[]){topics.set(t,(topics.get(t)??0)+1);topicUnion.set(t,(topicUnion.get(t)??0)+1);}
   if(x.mood)moods.set(x.mood,(moods.get(x.mood)??0)+1);
   if(x.theme)themes.add(x.theme);
   const v=byReview.get(x.id);review[v&&v.promptDigest===x.promptDigest&&Object.hasOwn(review,v.decision)?v.decision:'unreviewed']++;
   if(x.mechanicalFlags?.some(f=>f.startsWith('REVIEW_READALOUD')||f==='REVIEW_SHORT_MIME'||f==='REVIEW_MULTIPLE_QUESTIONS'))readingFlags++;
  }
  const exact=[...byPrompt.values()].filter(a=>a.length>1).map(a=>a.map(x=>({id:x.id,prompt:x.prompt,mood:x.mood,topics:x.topics??[]})));
  // High textual overlap as a *review lead*, not an automatic duplicate. Ignore
  // short prompts and different normalized exact prompts are examined only
  // within the same game, never across distinct mechanics.
  const uniq=[...byPrompt.values()].map(a=>({r:a[0],s:wordSet(a[0].prompt)})).filter(x=>x.s.size>=4);
  let candidates=0;const top=[];
  for(let i=0;i<uniq.length;i++)for(let j=i+1;j<uniq.length;j++){
    if(Math.abs(uniq[i].s.size-uniq[j].s.size)>4)continue;const similarity=jaccard(uniq[i].s,uniq[j].s);
    if(similarity>=.56){candidates++;if(top.length<12)top.push({idA:uniq[i].r.id,idB:uniq[j].r.id,promptA:uniq[i].r.prompt,promptB:uniq[j].r.prompt,jaccard:Math.round(similarity*100)/100});}
  }
  near.push({game:g.id,leads:candidates,examples:top});
  const roleMode=g.id==='spy'?inventory.roleMediaModes?.spyPhotoLocations:null;
  games.push({id:g.id,name:g.title,activeSelectorRows:cards.length,uniqueNormalizedPrompts:byPrompt.size,exactRepeatExcess:cards.length-byPrompt.size,identicalMechanicKeyExcess:cards.length-byMechanic.size,identicalMechanicKeyGroups:[...byMechanic.values()].filter(x=>x.length>1),exactRepeatGroups:exact.length,exactRepeats:exact,nearDuplicateLeads:candidates,reviewedStatus:review,activeConstructorTopics:topics.size,constructorTopicCounts:Object.fromEntries(topics),ordinaryMoodCounts:Object.fromEntries(moods),quizThemes:themes.size,uniqueMediaFilePaths:Object.fromEntries(Object.entries(types).map(([k,v])=>[k,v.size])),separateRoleMode:roleMode?{scenes:roleMode.sceneCount,roles:roleMode.roleCount,cues:roleMode.cueCount}:null,readabilityLeads:readingFlags});
 }
 const supported=[...topicUnion].map(([id,count])=>({id,label:TOPICS[id]?.label??id,count})).sort((a,b)=>a.count-b.count);
 return {scope:'20 actual game tiles; Truth/Dare combined; only active non-Mix selector rows; distinct normalized text and simple mechanic key (unordered Imposter pair) not proof of semantic uniqueness; high token-overlap leads after Russian stopword/suffix approximation are triage only; media path not proof of unique underlying event; role scenes separate.',catalog:inventory.version,totalActive:rows.length,games,allConstructorTopics:supported,topicMinimum50:supported.filter(x=>x.count>=50).length,topicMinimum100:supported.filter(x=>x.count>=100).length,nearDuplicateReviewLeads:near};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){const [i,r]=process.argv.slice(2);if(!i)throw Error('Usage: content-audit-v2.mjs inventory.json [review-state.json]');const read=p=>JSON.parse(readFileSync(p,'utf8'));console.log(JSON.stringify(auditContent(read(i),r?read(r):null),null,2));}
