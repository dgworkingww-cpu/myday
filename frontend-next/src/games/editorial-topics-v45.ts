/** Independent V45 gate: 3 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV45:readonly Change[]=[
  {
    "id": "b18-al-007",
    "before": {
      "prompt": "Запасной ключ",
      "forbidden": [
        "Замок",
        "Дверь",
        "Открыть"
      ]
    },
    "after": {
      "prompt": "Третий лишний",
      "forbidden": [
        "пара",
        "свидание",
        "друзья"
      ]
    }
  },
  {
    "id": "b10-au-019",
    "before": {
      "prompt": "Сколько запахов у Нового года, кроме мандаринов, можешь назвать?"
    },
    "after": {
      "prompt": "Сколько запахов, по которым узнаёшь новогоднюю квартиру бабушки, назовёшь без мандаринов?"
    }
  },
  {
    "id": "b19-tr-025",
    "before": {
      "prompt": "Какой самый нелепый повод для ревности ты встречал в сериале или жизни, без имён?"
    },
    "after": {
      "prompt": "Из-за чего тебя ревновали настолько нелепо, что пришлось смеяться вместо оправданий?"
    }
  }
];
export function reviewV45Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV45.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
