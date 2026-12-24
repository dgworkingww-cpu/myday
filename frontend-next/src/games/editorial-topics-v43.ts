/** Independent V43 gate: 6 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV43:readonly Change[]=[
  {
    "id": "b02-wr-006",
    "before": {
      "prompt": "Какой из двух фруктов чаще ассоциируют с русским Новым годом: мандарин или ананас?",
      "answer": "Мандарин"
    },
    "after": {
      "prompt": "Какой фрукт чистит один человек за новогодним столом, а пахнет весь подъезд?",
      "answer": "Мандарин"
    }
  },
  {
    "id": "b11-sp-009",
    "before": {
      "prompt": "Площадка съёмок обзора посылок",
      "roles": [
        "Ведущий",
        "Оператор",
        "Гость",
        "Монтажёр",
        "Реквизитор",
        "Продюсер"
      ]
    },
    "after": {
      "prompt": "Съёмка рекламного рилса про туалетный ёршик",
      "roles": [
        "Ведущий",
        "Оператор",
        "Клиент",
        "Стилист",
        "Реквизитор",
        "Монтажёр"
      ]
    }
  },
  {
    "id": "b02-id-005",
    "before": {
      "prompt": "Инспектор по опозданиям"
    },
    "after": {
      "prompt": "Тамада на похоронах"
    }
  },
  {
    "id": "b16-co-012",
    "before": {
      "prompt": "Подсудимый диджей-чайник обвиняется в свисте поверх каждого торжественного тоста."
    },
    "after": {
      "prompt": "Подсудимый вызвал такси, ушёл танцевать и оставил друзьям оплачивать ожидание."
    }
  },
  {
    "id": "b06-ra-009",
    "before": {
      "prompt": "Насколько неприятно, когда союзник в игре подставляет тебя ради двух баллов?"
    },
    "after": {
      "prompt": "Друг слил твой ответ в игре, чтобы спасти новичка от проигрыша. Насколько это предательство?"
    }
  },
  {
    "id": "b15-da-024",
    "before": {
      "prompt": "Придумай максимально подозрительное, но невинное название пакета услуг для романтического отеля."
    },
    "after": {
      "prompt": "Озвучь, как герой оправдывается, когда секс-игрушка завибрировала в его рюкзаке в гостях."
    }
  }
];
export function reviewV43Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV43.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
