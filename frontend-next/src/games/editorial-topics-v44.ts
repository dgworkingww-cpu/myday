/** Independent V44 gate: 4 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV44:readonly Change[]=[
  {
    "id": "b06-wr-017",
    "before": {
      "prompt": "Как называется устное сообщение, которым пытаются заигрывать с человеком: подкат или поддон?",
      "answer": "Подкат"
    },
    "after": {
      "prompt": "Что первым выключают в видеочате, когда замечают, что в кадре ты голый?",
      "answer": "Камеру, камера"
    }
  },
  {
    "id": "t15-lie-007",
    "before": {
      "prompt": "Три воображаемых оправдания покупки странного нижнего белья."
    },
    "after": {
      "prompt": "Две реальные ситуации, когда ты прятал от гостей интимную вещь, и одну выдуманную."
    }
  },
  {
    "id": "b02-li-007",
    "before": {
      "prompt": "Три неловкие подписи, которые мой телефон якобы предлагал к романтическому фото."
    },
    "after": {
      "prompt": "Две реально отправленные фразы, за которые тебе было стыдно утром после секса, и одну выдуманную."
    }
  },
  {
    "id": "b05-ch-025",
    "before": {
      "prompt": "Два букета"
    },
    "after": {
      "prompt": "Прятать обручальное кольцо"
    }
  }
];
export function reviewV44Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV44.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
