/** Independent V42 gate: 7 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV42:readonly Change[]=[
  {
    "id": "b10-id-031",
    "before": {
      "prompt": "Фокусник новогоднего кабаре для взрослых"
    },
    "after": {
      "prompt": "Дед Мороз ночного стрип-клуба"
    }
  },
  {
    "id": "b17-ch-016",
    "before": {
      "prompt": "Пищит телефон"
    },
    "after": {
      "prompt": "Записать голосовое локтем"
    }
  },
  {
    "id": "b16-im-033",
    "before": {
      "prompt": "Смелая реплика на сцене",
      "pair": [
        "Анекдот",
        "Монолог"
      ]
    },
    "after": {
      "prompt": "Грязная шутка",
      "pair": [
        "Пошлый тост",
        "Пошлый стендап"
      ]
    }
  },
  {
    "id": "b16-im-030",
    "before": {
      "prompt": "Ошибка отправителя",
      "pair": [
        "Удалённое сообщение",
        "Отредактированное сообщение"
      ]
    },
    "after": {
      "prompt": "Не в тот чат",
      "pair": [
        "Интимное фото",
        "Скрин интимной переписки"
      ]
    }
  },
  {
    "id": "b12-co-031",
    "before": {
      "prompt": "Подсудимый на новогоднем балу для взрослых попросил подписать его халат «победитель ночи»."
    },
    "after": {
      "prompt": "Подсудимый после полуночи подарил бывшей презервативы от Тайного Санты и потребовал благодарность."
    }
  },
  {
    "id": "b12-ph-004",
    "before": {
      "prompt": "Студент прячет тетрадь внутри огромного пирога."
    },
    "after": {
      "prompt": "Студент заснул на защите, обняв ноутбук."
    }
  },
  {
    "id": "b02-ra-002",
    "before": {
      "prompt": "Насколько серьёзный красный флаг — требование отчёта о каждом новом знакомом?"
    },
    "after": {
      "prompt": "Насколько нормально, если партнёр скрывает сторис от бывшего, но оставляет его в подписках?"
    }
  }
];
export function reviewV42Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV42.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
