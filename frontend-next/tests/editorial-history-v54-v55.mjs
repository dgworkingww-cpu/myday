// Historical assertions must still prove original frozen edits exactly. Reverse only
// the newly approved exact supersession, after asserting actual current fields.
import assert from 'node:assert/strict';
import {constructorChangesV54V55} from '../src/games/editorial-topics-v54-v55.ts';
const by=new Map(constructorChangesV54V55.map(r=>[r.id,r]));
export function restoreV54V55HistoricalRow(c){
 const change=by.get(c.id);if(!change)return c;
 for(const [k,v] of Object.entries(change.after))assert.deepEqual(c[k],v,c.id+' exact V54/V55 current');
 return {...c,...change.before};
}
