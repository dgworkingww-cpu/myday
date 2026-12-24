import {test} from 'node:test';
import assert from 'node:assert/strict';
import {springProgress,captureArtwork,animateArtwork,tusnyaHaptic} from '../src/games/tusnya-navigation-motion.ts';
test('critically damped artwork settle is finite, monotone, zero overshoot and clamps endpoints',()=>{
 assert.equal(springProgress(-1),0);assert.equal(springProgress(0),0);assert.equal(springProgress(1),1);assert.equal(springProgress(2),1);
 let previous=0;for(let i=1;i<=200;i++){const value=springProgress(i/200);assert.ok(Number.isFinite(value)&&value>=previous&&value<=1);previous=value;}
 assert.ok(springProgress(.8)>.97&&springProgress(.2)<.5);
});
test('native haptic only runs explicitly and unavailable clients do not crash',()=>{
 const original=globalThis.window;
 try{const calls=[];globalThis.window={Telegram:{WebApp:{HapticFeedback:{impactOccurred:s=>calls.push(s),selectionChanged:()=>calls.push('selection')}}}};
 tusnyaHaptic('impact');tusnyaHaptic('selection');assert.deepEqual(calls,['soft','selection']);
 globalThis.window={Telegram:{WebApp:{}}};assert.doesNotThrow(()=>tusnyaHaptic('impact'));assert.doesNotThrow(()=>tusnyaHaptic('selection'));
 globalThis.window={Telegram:{WebApp:{HapticFeedback:{impactOccurred(){throw Error('old client')}}}}};assert.doesNotThrow(()=>tusnyaHaptic('impact'));
 }finally{if(original===undefined)delete globalThis.window;else globalThis.window=original}
});
test('no source or destination means no artwork flight, no DOM required',()=>{
 assert.equal(captureArtwork(null),undefined);assert.doesNotThrow(()=>animateArtwork(undefined,null)());
});
