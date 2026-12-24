/** Independent V36 supplemental gate: one approved constructor replacement; no added cards. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV36b:readonly Change[]=[
  {
    "id": "b10-ph-034",
    "before": {
      "prompt": "Двое бывших держат одну ёлочную звезду."
    },
    "after": {
      "prompt": "Бывшая рвёт под ёлкой свадебное фото парня с новой невестой."
    }
  }
];
export function reviewV36bTopics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV36b.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
