import assert from 'node:assert/strict';
import {constructorChangesV56} from '../src/games/editorial-topics-v56.ts';
const by=new Map(constructorChangesV56.map(r=>[r.id,r]));
export function restoreV56HistoricalRow(c){
 const change=by.get(c.id);if(!change)return c;
 for(const [k,v] of Object.entries(change.after))assert.deepEqual(c[k],v,c.id+' exact V56 current');
 return {...c,...change.before};
}
