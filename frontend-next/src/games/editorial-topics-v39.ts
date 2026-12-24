/** Independent V39 gate: 9 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV39:readonly Change[]=[
  {
    "id": "b11-au-024",
    "before": {
      "prompt": "Сколько мелких вещей бывшие могут шуточно предъявить друг другу как доказательство прежней любви?"
    },
    "after": {
      "prompt": "Сколько бытовых улик выдадут бывшему, что у тебя кто-то ночевал?"
    }
  },
  {
    "id": "t15-dare-003",
    "before": {
      "prompt": "Сыграй человека, который впервые узнал, что его лицо стало мемным стикером."
    },
    "after": {
      "prompt": "Сыграй фейсконтрольщика, который пускает в клуб только тех, кто пчёлок уважает."
    }
  },
  {
    "id": "b18-li-027",
    "before": {
      "prompt": "Две странные истории знакомства из кино или жизни и одну придумай."
    },
    "after": {
      "prompt": "Две реальные попытки намекнуть крашу на ночёвку и одну выдуманную."
    }
  },
  {
    "id": "t15-lie-003",
    "before": {
      "prompt": "Три случая, когда я мог совершенно случайно произнести «Кто пчёлок уважает»."
    },
    "after": {
      "prompt": "Два места, где ты реально слышал «кто пчёлок уважает», и одно выдуманное."
    }
  },
  {
    "id": "b02-li-001",
    "before": {
      "prompt": "Три фразы, которые я якобы сказал на встрече с бывшими совершенно невпопад."
    },
    "after": {
      "prompt": "Две фразы, которые ты реально ляпнул при встрече с бывшими на людях, и одну выдуманную."
    }
  },
  {
    "id": "b10-ph-025",
    "before": {
      "prompt": "Кавалер ревнует спутницу к огромной плюшевой игрушке."
    },
    "after": {
      "prompt": "Парень выхватывает у девушки телефон с сердечком на экране."
    }
  },
  {
    "id": "b15-tr-041",
    "before": {
      "prompt": "Какую личную тему на взрослой вечеринке ты готов обсуждать только в теории?"
    },
    "after": {
      "prompt": "Какое пошлое сообщение, отправленное после полуночи, ты бы утром хотел удалить из чужой памяти?"
    }
  },
  {
    "id": "b10-wr-017",
    "before": {
      "prompt": "Как зовут мемную морскую свинку, которую можно изобразить у пустой праздничной коробки?",
      "answer": "Плаксик"
    },
    "after": {
      "prompt": "В «Могнуть Новый год» Долина играет ледяную злодейку из сказки. Кто это?",
      "answer": "Снежная королева"
    }
  },
  {
    "id": "b11-wr-019",
    "before": {
      "prompt": "Как называют обмен противоположными мнениями: спор или стрижка?",
      "answer": "Спор"
    },
    "after": {
      "prompt": "Какой звук вставляют вместо мата в цензурированной версии шоу?",
      "answer": "Писк, бип"
    }
  }
];
export function reviewV39Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV39.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
