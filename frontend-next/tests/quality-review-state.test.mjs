import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewState} from '../scripts/quality-review-state.mjs';
const scores={reaction:9,category:9,originality:8,relevance:8,naturalness:9,clarity:9,replay:8};
const row={id:'svoyak:36:Тема:1:aaaaaaaaaa',scope:'quiz',game:'svoyak',mood:'memes',availability:'active',promptDigest:'exact'};
const prior={id:'svoyak:35:Тема:1:aaaaaaaaaa',promptDigest:'exact',decision:'pass',reason:'Independent source check.',scores,hardFailures:[],reviewContext:{scope:'quiz',game:'svoyak',mood:'memes',availability:'active'}};
test('same theme, tier, exact payload, category and availability retain a review across versions',()=>{
 const r=reviewState({rows:[row]},[[prior]]);assert.ok(r.ok);assert.equal(r.summary.pass,1);assert.equal(r.active[0].remapped,true);
});
test('new payload, mood or archive status, missing prior context never inherit approval',()=>{
 for(const r of [{...row,promptDigest:'changed'},{...row,mood:'party'},{...row,availability:'explicit-archive'}])assert.equal(reviewState({rows:[r]},[[prior]]).summary.unreviewed,1);
 const {reviewContext,...unknown}=prior;assert.equal(reviewState({rows:[row]},[[unknown]]).summary.unreviewed,1);
});
test('duplicate active review is flagged, not counted twice',()=>{
 const r=reviewState({rows:[row]},[[prior],[prior]]);assert.equal(r.ok,false);assert.equal(r.summary.pass,1);
});
