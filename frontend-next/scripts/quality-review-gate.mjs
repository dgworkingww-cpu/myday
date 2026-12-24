/** Deterministic validation of an independent editor's judgments, not an AI
 * humor score. Input is an actual-selector inventory + reviewed rows with
 * matching promptDigest. Unreviewed content never becomes an editorial pass. */
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export const WEIGHTS=Object.freeze({reaction:25,category:20,originality:15,relevance:15,naturalness:10,clarity:10,replay:5});
export const MIN_SCORE=8;
export const HARD_REASONS=Object.freeze(['banal-childish','obvious-answer','theme-mismatch','age-mismatch','duplicate-concept','unplayable-mechanic','false-trend','missing-media-rights','missing-media','wrong-answer','privacy-or-consent','misleading-source']);
export function weightedScore(scores){
 if(!scores||typeof scores!=='object')throw Error('Missing component scores');
 let total=0;
 for(const [k,w] of Object.entries(WEIGHTS)){const v=scores[k];if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>10)throw Error('Invalid component '+k);total+=v*w;}
 return total/100;
}
export function checkReview(row,review){
 const issues=[];
 if(!row||!review||row.id!==review.id)return {pass:false,issues:['missing audit row']};
 if(row.promptDigest!==review.promptDigest)issues.push('stale prompt digest');
 if(!['pass','revise','retire'].includes(review.decision))issues.push('invalid or unreviewed decision');
 if(typeof review.reason!=='string'||review.reason.trim().length<12)issues.push('missing concrete rationale');
 if(typeof review.reviewer!=='string'||!review.reviewer.trim())issues.push('missing independent reviewer');
 if(typeof review.reviewedAt!=='string'||Number.isNaN(Date.parse(review.reviewedAt)))issues.push('missing review date');
 if(!Array.isArray(review.hardFailures)||review.hardFailures.some(x=>!HARD_REASONS.includes(x)))issues.push('invalid hard failure list');
 let score=null;try{score=weightedScore(review.scores);}catch(e){issues.push(e.message);}
 if(typeof review.claimsCurrentMeme!=='boolean')issues.push('missing trend classification');
 if(review.claimsCurrentMeme&&(!review.source||review.source.status!=='verified'||typeof review.source.url!=='string'||!/^https:\/\//.test(review.source.url)||!review.source.date))issues.push('unverified current meme');
 if(row.media&&(!review.media||!['verified-license','user-authorized','original-labelled'].includes(review.media.status)))issues.push('media rights not verified');
 if(row.mechanicalFlags?.some(flag=>['EMPTY_PROMPT','INVALID_QUIZ_ANSWER'].includes(flag)))issues.push('hard structural error');
 if(review.decision==='pass'){
  if(score===null||score<MIN_SCORE)issues.push('editorial score below 8');
  if(Array.isArray(review.hardFailures)&&review.hardFailures.length)issues.push('hard failure cannot pass');
 }
 return{pass:!issues.length&&review.decision==='pass',score,issues,decision:review.decision};
}
export function checkLedger(inventory,reviews,requiredIds=[]){
 const byId=new Map(inventory.rows.map(r=>[r.id,r])),reviewMap=new Map(),issues=[];
 for(const r of reviews){if(reviewMap.has(r.id))issues.push({id:r.id,issues:['duplicate review']});reviewMap.set(r.id,r);}
 const results=reviews.map(r=>({id:r.id,...checkReview(byId.get(r.id),r)}));
 for(const r of results)if(r.issues.length)issues.push({id:r.id,issues:r.issues});
 for(const id of new Set(requiredIds)){const result=results.find(r=>r.id===id);if(!result?.pass)issues.push({id,issues:['required changed row not accepted']});}
 return{ok:issues.length===0,summary:{inventory:inventory.rows.length,reviewed:results.filter(x=>!x.issues.length).length,accepted:results.filter(x=>x.pass).length,revise:results.filter(x=>x.decision==='revise').length,retire:results.filter(x=>x.decision==='retire').length,unreviewed:inventory.rows.filter(r=>!reviewMap.has(r.id)).length,required:requiredIds.length},issues,results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [inventory,ledger,required]=process.argv.slice(2);
 if(!inventory||!ledger)throw Error('Usage: quality-review-gate.mjs inventory.json reviews.json [required-ids.json]');
 const j=p=>JSON.parse(readFileSync(p,'utf8'));
 const result=checkLedger(j(inventory),j(ledger),required?j(required):[]);
 console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;
}
