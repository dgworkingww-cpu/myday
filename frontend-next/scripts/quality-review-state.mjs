/** Carry independent review history across releases only when the exact actual
 * payload and context are unchanged. Revisions are never approved by similarity.
 * Usage: node scripts/quality-review-state.mjs inventory.json ledger1.json ... */
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {weightedScore,MIN_SCORE} from './quality-review-gate.mjs';
function quizKey(id){
 const m=/^svoyak:\d+:(.+):(\d+):[a-f0-9]+$/.exec(id);
 return m?m[1]+':'+m[2]:null;
}
export function reviewState(inventory,ledgers){
 const by=new Map(inventory.rows.map(r=>[r.id,r]));
 const quizBy=new Map();
 for(const r of inventory.rows){if(r.scope==='quiz'){const k=quizKey(r.id)+'|'+r.promptDigest;const x=quizBy.get(k)??[];x.push(r);quizBy.set(k,x);}}
 const active=new Map(),history=[],issues=[];
 for(const ledger of ledgers)for(const review of ledger){
  let row=by.get(review.id);let remapped=false;
  // A new catalog revision may use a different ID for the identical quiz.
  // Never remap between topics, tiers, actual payloads or source provenance.
  if(!row&&quizKey(review.id)){const matches=quizBy.get(quizKey(review.id)+'|'+review.promptDigest)??[];if(matches.length===1&&review.reviewContext&&Object.entries(review.reviewContext).every(([k,v])=>matches[0][k]===v)){row=matches[0];remapped=true;}}
  if(!row||row.promptDigest!==review.promptDigest||review.reviewContext&&!Object.entries(review.reviewContext).every(([k,v])=>row[k]===v)){history.push({review,status:'superseded_or_absent'});continue;}
  const decision=review.decision??review.status;let score;
  try{score=weightedScore(review.scores);}catch(e){issues.push({id:row.id,reason:e.message});continue;}
  if(!['pass','revise','retire'].includes(decision)||decision==='pass'&&(score<MIN_SCORE||review.hardFailures?.length)){issues.push({id:row.id,reason:'Invalid editorial decision'});continue;}
  if(active.has(row.id)){issues.push({id:row.id,reason:'Duplicate active review; independently resolve before counting'});continue;}
  active.set(row.id,{id:row.id,promptDigest:row.promptDigest,scope:row.scope,game:row.game,decision,score,reason:review.reason,reviewedAt:review.reviewedAt??review.checkedDate??null,remapped,sourceReviewId:review.id});
 }
 const counts={pass:0,revise:0,retire:0,unreviewed:0};const byGame={};
 for(const r of inventory.rows){const d=active.get(r.id)?.decision??'unreviewed';counts[d]++;const g=byGame[r.game]??={pass:0,revise:0,retire:0,unreviewed:0};g[d]++;}
 return{ok:issues.length===0,summary:{total:inventory.rows.length,...counts,history:history.length},byGame,active:[...active.values()],history,issues};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [inv,...ledgers]=process.argv.slice(2);if(!inv||!ledgers.length)throw Error('Missing inventory or ledger');
 const read=p=>JSON.parse(readFileSync(p,'utf8'));
 const result=reviewState(read(inv),ledgers.map(read));console.log(JSON.stringify(result,null,2));
 if(!result.ok)process.exitCode=1;
}
