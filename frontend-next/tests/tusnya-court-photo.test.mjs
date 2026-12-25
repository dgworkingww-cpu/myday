import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {COURT_PHOTOS,COURT_PHOTO_RULE,COURT_FICTION,drawCourtPhotos,remainingCourtPhotos,visibleCourtPhoto,courtPhotoCanStart,courtPhotoLicenseLabel} from '../src/games/court-photo-deck.ts';
const path=new URL('../src/games/court-photo-media/',import.meta.url);
test('exact six source/visual-approved files, credits manifest and no reserve',()=>{
 assert.equal(COURT_PHOTOS.length,6);
 assert.deepEqual(readdirSync(path).sort(),[...COURT_PHOTOS.map(x=>x.file),'credits.json'].sort());
 assert.deepEqual(JSON.parse(readFileSync(new URL('credits.json',path))),COURT_PHOTOS);
 for(const x of COURT_PHOTOS){
  assert.match(x.file,/^s-[a-f0-9]{14}\.webp$/);
  assert.equal(createHash('sha256').update(readFileSync(new URL(x.file,path))).digest('hex'),x.sha256);
  assert.match(x.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  assert.match(x.license,/^https:\/\/creativecommons.org\//);
  assert.ok(x.author&&x.date&&x.derivative&&x.alt&&x.evidencePrompt);
 }
 assert.equal(COURT_PHOTOS.find(x=>x.file==='s-2729cf06f6fd04.webp').author,'Kevin Payravi, Wikimedia Commons');
 assert.match(COURT_PHOTOS.find(x=>x.file==='s-2eb04cf7a50d64.webp').author,/Donald Trung Quoc Don \(Chữ Hán: 徵國單\)/);
 assert.ok(COURT_PHOTOS.every(x=>!x.source.includes('toilet')));
 assert.match(COURT_PHOTO_RULE,/видимую деталь/);assert.match(COURT_FICTION,/Вымышленное/);
 assert.equal(courtPhotoLicenseLabel('https://creativecommons.org/publicdomain/zero/1.0/'),'CC0 1.0');
 assert.equal(courtPhotoLicenseLabel('https://creativecommons.org/licenses/by-sa/3.0/'),'CC BY-SA 3.0');
 assert.equal(courtPhotoLicenseLabel('https://creativecommons.org/licenses/by-sa/4.0/'),'CC BY-SA 4.0');
});
test('deterministic 1000 seeds, no duplicate, no fallback on exhausted or invalid deck',()=>{
 for(let seed=1;seed<=1000;seed++){
  let n=seed;const rng=()=>{n=n*16807%2147483647;return n/2147483647};
  const first=drawCourtPhotos([],3,rng),seen=first.map(c=>c.id),second=drawCourtPhotos(seen,3,rng);
  assert.equal(new Set([...seen,...second.map(c=>c.id)]).size,6);
  assert.equal(remainingCourtPhotos(seen).length,3);assert.equal(drawCourtPhotos(seen,4,rng).length,0);
  assert.equal(drawCourtPhotos([...seen,...second.map(c=>c.id)],1,rng).length,0);
 }
 assert.equal(drawCourtPhotos([],0).length,0);assert.equal(drawCourtPhotos([],NaN).length,0);
});
test('image and metadata not returned before reveal or during private vote; timer gate requires decode',()=>{
 for(const scene of COURT_PHOTOS){
  for(const phase of ['setup','handoff','vote-handoff','vote','result','done','secret'])assert.equal(visibleCourtPhoto(scene,phase),null);
  for(const phase of ['evidence','defense'])assert.equal(visibleCourtPhoto(scene,phase),scene);
 }
 for(const phase of ['setup','handoff','defense','result','vote'])assert.equal(courtPhotoCanStart('ready',phase),false);
 for(const status of ['loading','error'])assert.equal(courtPhotoCanStart(status,'evidence'),false);
 assert.equal(courtPhotoCanStart('ready','evidence'),true);
});
