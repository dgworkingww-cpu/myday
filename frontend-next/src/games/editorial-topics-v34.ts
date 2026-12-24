/** Independent V34 gate: one approved constructor replacement; stable metadata. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV34:readonly Change[]=[
  {
    "id": "b11-id-022",
    "before": {
      "prompt": "Дизайнер чулок"
    },
    "after": {
      "prompt": "Фотограф на нудистском пляже"
    }
  }
];
export function reviewV34Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV34.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
