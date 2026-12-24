/** Independent V35 supplemental gate: 1 approved topics replacements; no added cards. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV35b:readonly Change[]=[
  {
    "id": "b18-al-004",
    "before": {
      "prompt": "Ёлочная мишура",
      "forbidden": [
        "Гирлянда",
        "Блестеть",
        "Украшение"
      ]
    },
    "after": {
      "prompt": "Оливье в подарочном пакете",
      "forbidden": [
        "Салат",
        "Майонез",
        "Подарок"
      ]
    }
  }
];
export function reviewV35bTopics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV35b.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
