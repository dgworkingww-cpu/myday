/** Enumerate the ACTUAL current selectors, not a counted archive.
 * Usage: node --experimental-strip-types scripts/quality-inventory.mjs [--catalog=35]
 * This only records deterministic structural flags and unreviewed editorial status.
 * No subjective scores are generated, no user/session/answer data are read. */
import {createHash} from 'node:crypto';
import {existsSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {moodPrompts,moodSpyPlaces} from '../src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from '../src/games/fresh-data.ts';
import {imposterGroups,phoneGroups,wrongGroups,trendingDeck} from '../src/games/trending-data.ts';
import {newPartyMeta,newPartyDeck} from '../src/games/new-party-data.ts';
import {activeTopicCatalog} from '../src/games/lazy-topic-catalog.ts';
import {localCaptionPool,localCaptionMoods} from '../src/games/caption-meme-integrity.ts';
import {SPY_PHOTOS} from '../src/games/spy-photo-deck.ts';
const moods=['party','memes','smart','spicy','holiday'];
const groups={};
for(const g of ['truth','dare','never','lie','who','five','charades','alias'])groups[g]=m=>moodPrompts(g,m);
groups.spy=moodSpyPlaces;
for(const [g,v] of Object.entries({flag:flagGroups,sync:syncGroups,identity:identityGroups}))groups[g]=m=>freshDeck(v,m,()=>.999999);
for(const [g,v] of Object.entries({imposter:imposterGroups,phone:phoneGroups,wrong:wrongGroups}))groups[g]=m=>trendingDeck(v,m,()=>.999999);
for(const g of Object.keys(newPartyMeta))if(g!=='caption')groups[g]=m=>newPartyDeck(g,m);
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const questionText=(g,c)=>g==='alias'?c.word:g==='sync'?c.prompt:g==='imposter'?c.join(' / '):['spy','identity','wrong'].includes(g)?c[0]:c;
const rows=[];
const add=(r)=>{
 const flags=[];
 // Read-aloud review LEADS, not automatic quality or runtime exclusion. A
 // social prompt is meant to be understood on first hearing; more detail in
 // story/court can be useful. Quiz tier affects answer, not sentence complexity.
 const words=String(r.prompt??'').trim().split(/\s+/).filter(Boolean).length;
 const caps={truth:90,dare:90,never:90,who:90,lie:90,flag:90,sync:85,phone:90,caption:85,ranking:95,auction:85,wrong:80,five:80,story:120,court:110};
 const cap=r.scope==='quiz'?(r.tier<=2?90:115):caps[r.game];
 if(cap!==undefined&&String(r.prompt).length>cap)flags.push('REVIEW_READALOUD_LENGTH');
 if(r.game==='charades'&&words>3)flags.push('REVIEW_SHORT_MIME');
 if(String(r.prompt).split('?').length>2)flags.push('REVIEW_MULTIPLE_QUESTIONS');
 if(!norm(r.prompt))flags.push('EMPTY_PROMPT');
 if(r.game==='charades'&&String(r.prompt).trim().split(/\s+/).length>4)flags.push('REVIEW_MIME_LENGTH');
 if(['five','wrong'].includes(r.game)&&String(r.prompt).length>140)flags.push('REVIEW_TIMED_LENGTH');
 if(r.scope==='quiz'){
  if(!Array.isArray(r.payload.choices)||r.payload.choices.length!==4||!Number.isInteger(r.payload.correct)||r.payload.correct<0||r.payload.correct>=4)flags.push('INVALID_QUIZ_ANSWER');
  else{const answer=norm(r.payload.choices[r.payload.correct]);if(answer.length>=6&&norm(r.prompt).includes(answer))flags.push('REVIEW_POSSIBLE_ANSWER_ECHO');}
  if(r.media&&!r.source)flags.push('REVIEW_MEDIA_SOURCE_MISSING');
 }
 rows.push({...r,promptDigest:digest([r.prompt,r.payload,r.media,r.source]),mechanicalFlags:flags,editorial:{status:'unreviewed',score:null,reviewedAt:null,reason:null}});
};
for(const [game,selector] of Object.entries(groups))for(const mood of moods)for(const card of selector(mood)){
 add({id:'ordinary:'+game+':'+mood+':'+digest(card).slice(0,20),scope:'ordinary',game,mood,prompt:questionText(game,card),payload:card,adult:mood==='spicy',availability:'active'});
}
for(const g of Object.keys(groups)){for(const card of await activeTopicCatalog.load(g)){
 add({id:'constructor:'+card.id,scope:'constructor',game:g,mood:null,prompt:card.prompt,payload:card,topics:card.topics,adult:card.adult,availability:'active'});
}}
for(const {id:mood} of localCaptionMoods.filter(m=>m.id!=='mix'))for(const {scene,prompt} of localCaptionPool(mood,[])){
 add({id:'caption:'+scene.id+':'+mood,scope:'caption',game:'caption',mood,prompt,payload:{sceneId:scene.id,tag:scene.tag},adult:mood==='spicy',media:scene.file,source:scene.source,license:scene.license,availability:'active'});
}
let version=Number(process.argv.find(x=>x.startsWith('--catalog='))?.split('=')[1]??0);
const bdir=new URL('../../supabase/functions/myday-svoyak/bank/',import.meta.url);
if(!version){for(let i=100;i>=34;i--)if(existsSync(fileURLToPath(new URL('editorial-'+i+'.ts',bdir)))){version=i;break;}}
if(!Number.isInteger(version)||version<34||version>100)throw Error('catalog revision unavailable');
const mod=await import(new URL('editorial-'+version+'.ts',bdir));
const pool=mod['pool'+version],contexts=mod['contextByTheme'+version],archive=new Set(mod['archiveThemes'+version]??[]);
for(const [theme,cards] of Object.entries(pool))for(const {tier,q} of cards){
 add({id:'svoyak:'+version+':'+theme+':'+tier+':'+digest(q.prompt).slice(0,20),scope:'quiz',game:'svoyak',catalog:version,theme,tier,mood:contexts[theme],prompt:q.prompt,payload:{choices:q.choices,correct:q.correct,explanation:q.explanation},adult:contexts[theme]==='adult',media:q.photo??q.media?.file??null,source:q.source??q.media?.source??q.reference??null,license:q.license??q.media?.license??null,...(q.revealMedia?{revealMedia:q.revealMedia,revealAwareDigest:digest([q.prompt,{choices:q.choices,correct:q.correct,explanation:q.explanation},q.photo??q.media?.file??null,q.source??q.media?.source??q.reference??null,{file:q.revealMedia.file,kind:q.revealMedia.kind,variant:q.revealMedia.variant}])}:{}),availability:archive.has(theme)?'explicit-archive':'active'});
}
const ids=new Set(rows.map(r=>r.id));if(ids.size!==rows.length)throw Error('duplicate audit identity');
const count=(f)=>Object.fromEntries([...new Set(rows.map(f))].map(k=>[k,rows.filter(r=>f(r)===k).length]));
const ignoredCaption={ordinary:moods.reduce((n,m)=>n+newPartyDeck('caption',m).length,0),constructor:(await activeTopicCatalog.load('caption')).length,reason:'Inactive local text archive: current playable Meme-battle uses visual Caption pool'};
const roleMediaModes={spyPhotoLocations:{scope:'optional-local-visual-role-mode',classification:'real location photography; not a viral meme category; counted separately from question rows',sceneCount:SPY_PHOTOS.length,roleCount:SPY_PHOTOS.reduce((n,x)=>n+x.roles.length,0),cueCount:SPY_PHOTOS.reduce((n,x)=>n+x.cues.length,0),scenes:SPY_PHOTOS.map(x=>{
 const f=new URL('../public/tusnya/spy-locations/'+x.file,import.meta.url),b=readFileSync(f);
 const sha256=createHash('sha256').update(b).digest('hex');
 if(sha256!==x.sha256)throw Error('Spy source hash mismatch '+x.id);
 return{id:x.id,label:x.label,file:'tusnya/spy-locations/'+x.file,source:x.source,license:x.license,author:x.author,date:x.date,sha256,roleCount:x.roles.length,cueCount:x.cues.length,sourceStatus:'independently rights/visual reviewed',editorialStatus:'mechanic-reviewed; not counted in seven-axis question coverage'};
 })}};
console.log(JSON.stringify({version,roleMediaModes,method:'Actual non-Mix selectors + actual lazy game constructor + actual local caption selectors (verified originals and separate creative reactions) + current quiz catalog with explicit archived themes marked. Each row is an audit unit; not a claim of unique simultaneous questions. Mechanical flags are review leads only.',summary:{auditRows:rows.length,active:rows.filter(r=>r.availability==='active').length,byScope:count(r=>r.scope),byGame:count(r=>r.game),byAvailability:count(r=>r.availability),readabilityLeadsByGame:Object.fromEntries([...new Set(rows.map(r=>r.game))].map(g=>[g,rows.filter(r=>r.game===g&&r.availability==='active'&&r.mechanicalFlags.some(f=>['REVIEW_READALOUD_LENGTH','REVIEW_SHORT_MIME','REVIEW_MULTIPLE_QUESTIONS'].includes(f))).length])),ignoredCaption,unreviewed:rows.length},rows},null,2));
