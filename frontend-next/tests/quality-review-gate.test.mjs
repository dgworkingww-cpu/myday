import {test} from 'node:test';
import assert from 'node:assert/strict';
import {weightedScore,checkReview,checkLedger} from '../scripts/quality-review-gate.mjs';
const row={id:'constructor:test',promptDigest:'exact1',mechanicalFlags:[]};
const base={id:row.id,promptDigest:row.promptDigest,decision:'pass',reason:'Concrete party interaction, fair and short.',reviewer:'independent editor',reviewedAt:'2026-12-24T12:00:00Z',hardFailures:[],claimsCurrentMeme:false,scores:{reaction:8,category:8,originality:8,relevance:8,naturalness:8,clarity:8,replay:8}};
test('weighted rubric exact: 25/20/15/15/10/10/5; genuine 8 passes and weak score or a hard fail cannot',()=>{
 assert.equal(weightedScore(base.scores),8);assert.equal(checkReview(row,base).pass,true);
 assert.equal(checkReview(row,{...base,scores:{...base.scores,reaction:7}}).pass,false);
 assert.equal(checkReview(row,{...base,hardFailures:['banal-childish']}).pass,false);
 assert.equal(checkReview(row,{...base,decision:'revise'}).pass,false);
});
test('stale digest, invalid source, missing media rights and missing required rows cannot be approved',()=>{
 assert.equal(checkReview({...row,promptDigest:'changed'},base).pass,false);
 assert.equal(checkReview(row,{...base,claimsCurrentMeme:true}).pass,false);
 assert.equal(checkReview({...row,media:'asset.webp'},base).pass,false);
 const inventory={rows:[row,{...row,id:'unreviewed'}]};let r=checkLedger(inventory,[base],['unreviewed']);
 assert.equal(r.ok,false);assert.equal(r.summary.unreviewed,1);
 r=checkLedger(inventory,[base],[row.id]);assert.equal(r.ok,true);assert.equal(r.summary.accepted,1);
});
test('actual sourced meme and rights-labelled original media can pass without claiming viral origin',()=>{
 let r={...base,claimsCurrentMeme:true,source:{status:'verified',url:'https://example.test/dated-source',date:'2026-12-22'}};
 assert.equal(checkReview(row,r).pass,true);
 assert.equal(checkReview({...row,media:'original.webp'},{...base,media:{status:'original-labelled'}}).pass,true);
});
