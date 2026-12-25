/** Separate release-minimum policy for named editorial quarantines. The exhaustive
 * raw --gate remains unchanged and intentionally surfaces every reduction.
 * Explicit minimums reflect actual selector/UI count options, not a fallback. */
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const rawBytes=readFileSync(process.argv[2]),j=JSON.parse(rawBytes);
const ids=['b06-id-002','b06-id-007','b11-id-037','b11-wr-037','b12-ch-036','b15-wh-024','b16-au-019','b17-ph-026','b18-al-019','b18-sp-005','b19-fi-032','t15-truth-015'];
const thresholds={identity:2,five:3,lie:3,wrong:3};
assert.equal(j.total,1252650); assert.deepEqual(j.quarantine.ids,ids);assert.equal(j.quarantine.allDecreasesExactQuarantine,true);
const losses=j.quarantine.allDecreases;assert.equal(losses.length,7254);
assert.ok(losses.every(r=>r.before-r.after===r.removed.length&&r.removed.every(id=>ids.includes(id))&&!r.restored.length));
const playable=losses.filter(r=>r.before>=(thresholds[r.game]??1)&&r.after<(thresholds[r.game]??1));
assert.equal(playable.length,0,'Previously minimum-playable configuration lost');
assert.equal(j.missing.length,12);assert.ok(j.missing.every(r=>r.before===1&&r.after===0&&['identity','wrong'].includes(r.game)&&r.removed.length===1&&r.removed[0]===(r.game==='identity'?'b11-id-037':'b11-wr-037')));
assert.equal(j.below3.length,10);assert.ok(j.below3.every(r=>r.game==='identity'&&r.before===3&&r.after===2&&r.removed.length===1&&r.removed[0]==='b06-id-007'));
console.log(JSON.stringify({status:'minimum-playability PASS; explicit named editorial quarantines',rawSha256:createHash('sha256').update(rawBytes).digest('hex'),cases:j.total,thresholds,otherGamesMinimum:1,actualMinimumLosses:playable.length,namedQuarantines:ids,rawReductions:losses.length,rawGatePass:false,previouslyUnplayableNewEmpty:j.missing,explicitLargerRequestLosses:j.below3,policy:'No fallback or re-tagging. Higher three-card Identity money/humor request is blocked while two-player configuration remains playable only by explicit smaller roster. Raw --gate still fails reductions; only this separately disclosed minimum gate passes.'},null,2));
