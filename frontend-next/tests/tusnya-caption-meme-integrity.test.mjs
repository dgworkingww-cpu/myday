import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {captionPool} from '../src/games/caption-visual-model.ts';
import {localCaptionPool,localCaptionCount,drawLocalCaptionRounds,isVerifiedOriginalMeme,isQuarantinedCaption,localCaptionMoodAllowed,ORIGINAL_MEME_APPROVALS} from '../src/games/caption-meme-integrity.ts';
test('30 previous creative photos are not originals; exactly one verified historical event enters strict mode',()=>{
 const all=new Map(['mix','party','memes','smart','spicy','holiday'].flatMap(m=>captionPool(m)).map(r=>[r.scene.id,r]));assert.equal(all.size,30);assert.equal(ORIGINAL_MEME_APPROVALS.length,1);assert.ok([...all.values()].every(r=>!isVerifiedOriginalMeme(r)));
 const original=localCaptionPool('memes');assert.equal(original.length,1);const scene=original[0].scene;assert.equal(scene.id,'caption-original-2026-artemis-jar');assert.equal(scene.date,'2026-04-06');assert.ok(scene.relationship.includes('no claim of current December trend'));assert.ok(isVerifiedOriginalMeme(original[0]));assert.equal(scene.sha256,ORIGINAL_MEME_APPROVALS[0].sha256);const bytes=readFileSync(new URL('../public/svoyak/'+scene.file,import.meta.url));assert.equal(bytes.length,40870);assert.equal(createHash('sha256').update(bytes).digest('hex'),scene.sha256);
 for(const tags of [[],['animals'],['tech','food'],['holiday'],['absurd']])for(const repeat of [true,false]){const expected=tags.length===0||tags.includes('absurd')?1:0;assert.equal(localCaptionPool('memes',tags).length,expected);assert.deepEqual(localCaptionCount('memes',tags,[scene.id],repeat),{total:expected,fresh:0,available:repeat?expected:0});for(const rounds of [3,5,10])assert.deepEqual(drawLocalCaptionRounds('memes',tags,[],rounds,repeat,()=>.4),[]);assert.equal(drawLocalCaptionRounds('memes',tags,[scene.id],1,repeat,()=>.4).length,repeat?expected:0);}
 assert.deepEqual(drawLocalCaptionRounds('memes',[],[],1,false),original);
});
test('explicit creative photo alternative preserves old scenes/prompts except v5 smart update and v7 privacy crop',()=>{
 const old='Напиши презентацию продукта одной короткой фразой, не объясняя состав.',fresh='Два эксперта изучают этот аппарат. Придумай сенсационный заголовок их открытия.';
 const expected=r=>r.scene.id==='caption-photo-v21-mayonnaise'?{scene:{...r.scene,prompts:{...r.scene.prompts,smart:fresh}},prompt:r.prompt===old?fresh:r.prompt}:r;
 assert.equal(captionPool('smart').find(r=>r.scene.id==='caption-photo-v21-mayonnaise').prompt,old);
 assert.deepEqual(localCaptionPool('reactions',[],6),captionPool('memes').filter(r=>!isQuarantinedCaption(r)).map(expected));const cur=localCaptionPool('reactions',[],7);assert.deepEqual(cur.filter(r=>r.scene.id!=='caption-photo-v21-dogs'),localCaptionPool('reactions',[],6).filter(r=>r.scene.id!=='caption-photo-v21-dogs'));assert.equal(cur.find(r=>r.scene.id==='caption-photo-v21-dogs').scene.file,'media/v16/m-7ce879e6db0002.webp');assert.ok(localCaptionPool('reactions').length>0);
 for(const mood of ['mix','party','smart','spicy','holiday'])assert.deepEqual(localCaptionPool(mood,[],5),captionPool(mood).filter(r=>!isQuarantinedCaption(r)).map(expected));
 const drawn=drawLocalCaptionRounds('reactions',[],[],3,false,()=>.4);assert.equal(drawn.length,3);assert.equal(new Set(drawn.map(r=>r.scene.id)).size,3);assert.ok(drawn.every(r=>!isVerifiedOriginalMeme(r)));
});
test('locked adult and other moods do not change; explicit creative alternative is available only in memes evening',()=>{
 for(const mood of ['party','mix','smart','spicy','holiday']){assert.ok(localCaptionMoodAllowed(mood,mood));assert.equal(localCaptionMoodAllowed(mood,'reactions'),false);assert.equal(localCaptionMoodAllowed(mood,'memes'),false);}
 assert.ok(localCaptionMoodAllowed('memes','memes'));assert.ok(localCaptionMoodAllowed('memes','reactions'));assert.equal(localCaptionMoodAllowed('memes','party'),false);assert.equal(localCaptionMoodAllowed('memes','spicy'),false);
});

test('pending toy copyright scene quarantined in every NEW local pool, count and draw, all tags/history/repeat/seed; legacy bank untouched',()=>{
 const disputed='caption-photo-v21-punch';assert.ok(captionPool('memes',[],2).some(r=>r.scene.id===disputed));assert.ok(captionPool('memes',[],3).some(r=>r.scene.id===disputed));
 for(const mood of ['mix','party','memes','reactions','smart','spicy','holiday'])for(const tags of [[],['animals'],['tech','food'],['holiday']]){
  const pool=localCaptionPool(mood,tags);assert.ok(pool.every(r=>!isQuarantinedCaption(r)));const seen=pool.map(r=>r.scene.id);
  for(const repeat of [true,false]){const history=repeat?seen:[];const count=localCaptionCount(mood,tags,history,repeat);assert.equal(count.available,pool.length);
   for(let seed=0;seed<20;seed++){const rows=drawLocalCaptionRounds(mood,tags,history,Math.min(3,count.available),repeat,()=>seed/21);assert.ok(rows.every(r=>!isQuarantinedCaption(r)));if(count.available>=3)assert.equal(rows.length,3);}
  }
 }
 assert.equal(new Set(['mix','party','reactions','smart','spicy','holiday'].flatMap(m=>localCaptionPool(m)).map(r=>r.scene.id)).size,30);
});
