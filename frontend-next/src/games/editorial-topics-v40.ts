/** Independent V40 gate: 1 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV40:readonly Change[]=[
  {
    "id": "b16-st-026",
    "before": {
      "prompt": "Взрослый комик купил очень изысканные семейники для вручения на церемонии «Лучший отпуск на диване». Кто неожиданно забрал трофей?"
    },
    "after": {
      "prompt": "Наутро после секса герой вышел к гостям в чужих кружевных трусах. Что сказал?"
    }
  }
];
export function reviewV40Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV40.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
