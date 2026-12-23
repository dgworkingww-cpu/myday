import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fusionWord,illustratedFishLevels,illustratedFishKey} from '../src/games/fish-data.ts';
const assets=new URL('../public/svoyak/',import.meta.url);
test('each of 34 illustrated fusions has a valid overlap, unique asset, accessible description and original reveal',()=>{
 assert.ok(illustratedFishLevels.length>=20);
 assert.equal(new Set(illustratedFishLevels.map(level=>level.photo)).size,illustratedFishLevels.length);
 assert.equal(new Set(illustratedFishLevels.map(level=>level.answer)).size,illustratedFishLevels.length);
 for(const level of illustratedFishLevels){
  assert.equal(fusionWord(...level.from),level.answer);
  assert.notEqual(level.answer,level.from.join('').toUpperCase());
  assert.ok(level.alt.length>12&&!level.alt.toUpperCase().includes(level.answer));
  assert.ok(level.detail.trim());
  const file=readFileSync(new URL(level.photo,assets));
  assert.equal(file.subarray(0,4).toString(),'RIFF');assert.equal(file.subarray(8,12).toString(),'WEBP');
  assert.ok(file.length>10000);
 }
 assert.equal(fusionWord('слово','рыба'),null);
});
test('photo deck uses all reviewed numbered and QA17/19/20 assets and distinct storage from legacy',()=>{
 const expected=[...Array.from({length:15},(_,i)=>String(i+1).padStart(2,'0')),...Array.from({length:9},(_,i)=>'qa17-'+String(i+1).padStart(2,'0')),...Array.from({length:5},(_,i)=>'qa19-'+String(i+1).padStart(2,'0')),...Array.from({length:5},(_,i)=>'qa20-'+String(i+1).padStart(2,'0'))].map(id=>'hybrid/'+id+'.webp');
 assert.deepEqual(illustratedFishLevels.map(level=>level.photo),expected);
 assert.notEqual(illustratedFishKey,'myday-word-fusion-v1');
});
