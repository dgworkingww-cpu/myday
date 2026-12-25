/** Independent Protocol10 V56 re-gate: six exact approved replacements of previously held readability rows; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV56:readonly Change[]=[
  {
    "id": "b09-li-027",
    "before": {
      "prompt": "Два реальных случая, когда флирт по переписке едва не спалился, и один придуманный. Без имён."
    },
    "after": {
      "prompt": "Две отмазки за переписку на стороне, которые ты слышал или видел в кино, и одну выдумай."
    }
  },
  {
    "id": "b05-ch-035",
    "before": {
      "prompt": "Прячешь любовника"
    },
    "after": {
      "prompt": "Застукали в постели"
    }
  },
  {
    "id": "b03-fi-005",
    "before": {
      "prompt": "Назови три причины, почему партнёр честно скажет: «Мне нужен вечер без тебя»."
    },
    "after": {
      "prompt": "Назови три приятные вещи, которые партнёр сделает, пока ты спишь."
    }
  },
  {
    "id": "b04-ch-020",
    "before": {
      "prompt": "Распаковать вибратор"
    },
    "after": {
      "prompt": "Нюхать трусы"
    }
  },
  {
    "id": "b03-sy-020",
    "before": {
      "prompt": "В три утра в чужой спальне звонит будильник. Что неловче услышать?"
    },
    "after": {
      "prompt": "Ты ночуешь у любовника. Какое уведомление самое неловкое?"
    }
  },
  {
    "id": "b09-li-039",
    "before": {
      "prompt": "Две реальные пошлые клички, придуманные на ночной тусовке, и одну выдуманную. Без имён."
    },
    "after": {
      "prompt": "Два реальных пошлых подарка на тусовку и один выдумай."
    }
  }
];
export function reviewV56Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV56.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
