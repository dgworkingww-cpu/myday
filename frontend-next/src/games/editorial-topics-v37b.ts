/** Independent V37b gate: 2 previously held topic revisions; no additions. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV37b:readonly Change[]=[
  {
    "id": "b09-ch-040",
    "before": {
      "prompt": "Кавалер с цветами"
    },
    "after": {
      "prompt": "Подкат в стрингах"
    }
  },
  {
    "id": "b09-al-017",
    "before": {
      "prompt": "Подстава",
      "forbidden": [
        "обман",
        "ловушка",
        "подсунуть"
      ]
    },
    "after": {
      "prompt": "Хомяк-предатель",
      "forbidden": [
        "грызун",
        "предательство",
        "клетка"
      ]
    }
  }
];
export function reviewV37bTopics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV37b.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
