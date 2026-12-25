/** TUSNYA review protocol 2: equal-weight editorial decisions, not generated
 * scores. Legacy seven-axis assessments remain historical; never convert
 * them or treat unreviewed content as accepted. Exact actual selector input. */
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {HARD_REASONS as LEGACY_HARD_REASONS} from './quality-review-gate.mjs';
export const DIMENSIONS=Object.freeze(['originality','humor','clarity','reaction','category','mechanic','relevance','discussion','naturalness','replay']);
export const MIN_SCORE=8;
export const HARD_REASONS=Object.freeze([...LEGACY_HARD_REASONS,'readability-compound','unfair-answer','obscure-low-tier','unrecognizable-meme','unsafe-pressure','wrong-context']);
const text=(v,min=1)=>typeof v==='string'&&v.trim().length>=min;
function https(v){try{return new URL(v).protocol==='https:';}catch{return false;}}
function validDate(v){return text(v)&&!Number.isNaN(Date.parse(v));}
export function meanScore(review,row){
 const s=review?.scores10;if(!s||typeof s!=='object'||Array.isArray(s))throw Error('Missing ten independent scores');
 if(Object.keys(s).length!==DIMENSIONS.length||DIMENSIONS.some(k=>!Object.hasOwn(s,k)))throw Error('Expected exactly ten dimension keys');
 let sum=0,count=0;
 for(const k of DIMENSIONS){
  const n=s[k];
  if(k==='humor'&&n===null){
   if(row?.scope!=='quiz'||review.humorApplicability?.status!=='not-applicable-objective-fact'||!text(review.humorApplicability.reason,12))throw Error('Humor only N/A for justified objective factual quiz');
   continue;
  }
  if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>10)throw Error('Invalid score '+k);
  sum+=n;count++;
 }
 return{mean:sum/count,applicable:count};
}
export function checkReviewV2(row,review){
 const issues=[];
 if(!row||!review||row.id!==review.id)return{pass:false,issues:['missing actual audit row']};
 if(row.promptDigest!==review.promptDigest)issues.push('stale prompt digest');
 if(!['pass','revise','retire'].includes(review.decision))issues.push('invalid or unreviewed decision');
 if(!text(review.author)||!text(review.reviewer)||review.author.trim().toLowerCase()===review.reviewer.trim().toLowerCase())issues.push('independent reviewer distinct from author required');
 if(!text(review.reason,12))issues.push('missing concrete editorial reason');
 if(!validDate(review.reviewedAt))issues.push('missing review date');
 if(!Array.isArray(review.hardFailures)||review.hardFailures.some(x=>!HARD_REASONS.includes(x)))issues.push('invalid hard failure list');
 let result=null;try{result=meanScore(review,row);}catch(e){issues.push(e.message);}
 if(typeof review.claimsCurrentMeme!=='boolean')issues.push('missing actual trend classification');
 if(review.claimsCurrentMeme&&(!review.source||review.source.status!=='verified'||!https(review.source.url)||!validDate(review.source.date)))issues.push('unverified current meme');
 if(row.media&&(!review.media||!['verified-license','user-authorized','original-labelled'].includes(review.media.status)||!text(review.media.evidence,12)))issues.push('media rights not verified');
 if(row.mechanicalFlags?.some(f=>['EMPTY_PROMPT','INVALID_QUIZ_ANSWER'].includes(f)))issues.push('hard structural error');
 if(review.decision==='pass'){
  if(!result||result.mean<MIN_SCORE)issues.push('editorial mean below 8');
  if(Array.isArray(review.hardFailures)&&review.hardFailures.length)issues.push('hard failure cannot pass');
  if(review.readability?.oneRead!==true||!text(review.readability.reason,12))issues.push('first-hearing readability required');
  // User specified an equal mean >=8. Category/mechanic are hard fit gates;
  // clarity and naturalness additionally require the concrete one-read review
  // and a minimum 7 (not an invented requirement for every dimension >=8).
  for(const k of ['category','mechanic'])if(!(review.scores10?.[k]>=8))issues.push(k+' must independently pass');
  for(const k of ['clarity','naturalness'])if(!(review.scores10?.[k]>=7))issues.push(k+' must be playable on first hearing');
  if(!Array.isArray(review.semanticDuplicateIds)||review.semanticDuplicateIds.length)issues.push('semantic duplication must be checked and empty');
  if(row.scope==='quiz'&&(!review.fact||!['verified-source','original-visual-rule'].includes(review.fact.status)||!text(review.fact.evidence,12)))issues.push('quiz answer needs source or original visual-rule proof');
 }
 return{pass:!issues.length&&review.decision==='pass',mean:result?.mean??null,applicable:result?.applicable??null,issues,decision:review.decision};
}
export function checkLedgerV2(inventory,reviews,requiredIds=[]){
 const byId=new Map(inventory.rows.map(r=>[r.id,r])),seen=new Set(),issues=[];
 const results=[];
 for(const r of reviews){if(seen.has(r.id))issues.push({id:r.id,issues:['duplicate review']});seen.add(r.id);const v=checkReviewV2(byId.get(r.id),r);results.push({id:r.id,...v});if(v.issues.length)issues.push({id:r.id,issues:v.issues});}
 for(const id of new Set(requiredIds)){if(!results.find(x=>x.id===id)?.pass)issues.push({id,issues:['required changed row not accepted in protocol 2']});}
 return{protocol:2,ok:issues.length===0,summary:{inventory:inventory.rows.length,reviewed:results.filter(x=>!x.issues.length).length,accepted:results.filter(x=>x.pass).length,revise:results.filter(x=>x.decision==='revise').length,retire:results.filter(x=>x.decision==='retire').length,unreviewedV2:inventory.rows.filter(r=>!seen.has(r.id)).length,required:requiredIds.length},issues,results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [inventory,ledger,required]=process.argv.slice(2);
 if(!inventory||!ledger)throw Error('Usage: quality-review-v2.mjs inventory.json reviews.json [required-ids.json]');
 const j=p=>JSON.parse(readFileSync(p,'utf8'));const result=checkLedgerV2(j(inventory),j(ledger),required?j(required):[]);
 console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;
}
