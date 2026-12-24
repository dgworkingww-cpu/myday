import {test} from 'node:test';
import assert from 'node:assert/strict';
import {captionPhotoAttribution} from '../src/games/caption-photo-attribution.ts';
import {captionScenesV26Extra} from '../src/games/caption-visual-extra-v26.ts';
import {captionScenes} from '../src/games/caption-visual-data.ts';
import {readFileSync} from 'node:fs';
test('attribution is exactly requested only for pumpkin and preserves all other credit text',()=>{
 const all=[...captionScenes,...captionScenesV26Extra],pumpkin=all.find(p=>p.id==='caption-photo-v26-pumpkin');
 assert.ok(pumpkin);assert.equal(captionPhotoAttribution(pumpkin),'© Freak-Line-Community / Wikimedia Commons / CC BY-SA 4.0 · '+pumpkin.credit);assert.ok(pumpkin.edit.includes('WebP'));assert.match(pumpkin.license,/by-sa/);
 for(const a of all.filter(p=>p.id!==pumpkin.id))assert.equal(captionPhotoAttribution(a),a.credit);
 assert.equal(captionPhotoAttribution({...pumpkin,source:'unrelated'}),pumpkin.credit);
 for(const name of ['CaptionVisualGame','HubCaptionPhoto']){const code=readFileSync(new URL('../src/games/'+name+'.tsx',import.meta.url),'utf8');assert.match(code,/captionPhotoAttribution\((scene|p)\)/);assert.match(code,/\.edit}/);assert.match(code,/href=\{(scene|p)\.source}/);assert.match(code,/href=\{(scene|p)\.license}/);}
});
