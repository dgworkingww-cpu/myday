/** Exact full-payload match; no ID-only carry-over or score mutation.
 * Static audited public question records are loaded with the local constructor.
 */
import type {TopicCard,Selection} from "./topics-v15/party-topic-engine.ts";
import {editorialPriorityRows} from "./editorial-priority-data-v37.ts";
const by=new Map(editorialPriorityRows.map(([id,payload,weight])=>[id,{payload,weight}]));
export function editorialPriorityFor(catalog:readonly TopicCard[]):NonNullable<Selection["editorialPriority"]>{
 const out:Record<string,0|0.55|1.2>=Object.create(null);
 for(const card of catalog){const row=by.get(card.id);if(row&&JSON.stringify(card)===row.payload)out[card.id]=row.weight;}
 return out;
}
