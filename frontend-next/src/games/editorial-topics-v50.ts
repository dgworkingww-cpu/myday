/** Independent V50 gate: 8 exact approved stable constructor replacements; metadata unchanged. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV50:readonly Change[]=[
  {
    "id": "b09-li-027",
    "before": {
      "prompt": "Две реальные комедии о неверности, которые ты смотрел, и одну сочини сам как вымышленный фильм."
    },
    "after": {
      "prompt": "Два реальных случая, когда флирт по переписке едва не спалился, и один придуманный. Без имён."
    }
  },
  {
    "id": "b16-st-029",
    "before": {
      "prompt": "В ночной забег диковинных модных нарядов для взрослых внезапно записался человек в роскошном пижамном костюме. Как его представил ведущий?"
    },
    "after": {
      "prompt": "В три ночи бывший пишет «ты спишь?», а ты на свидании. Какой ответ всё испортил?"
    }
  },
  {
    "id": "b05-ch-035",
    "before": {
      "prompt": "Халат на улице"
    },
    "after": {
      "prompt": "Прячешь любовника"
    }
  },
  {
    "id": "b06-ra-007",
    "before": {
      "prompt": "Насколько сильно пожалеешь о покупке, если надо платить за её хранение?"
    },
    "after": {
      "prompt": "Насколько жалко купить кресло-мешок, которое не влезло в квартиру, а теперь платить за его хранение?"
    }
  },
  {
    "id": "b08-fl-015",
    "before": {
      "prompt": "Устраивает романтический спор с игрушечным медведем, потому что тот получил слишком много внимания."
    },
    "after": {
      "prompt": "Просит показать переписку с бывшим, но предлагает первым показать свою."
    }
  },
  {
    "id": "b16-co-004",
    "before": {
      "prompt": "Подсудимый указатель аудитории обвиняется в систематическом отправлении студентов на факультет рыбоводства."
    },
    "after": {
      "prompt": "Подсудимый положил телефон на чужую парту, чтобы препод решил, что шпаргалка не его."
    }
  },
  {
    "id": "b12-co-021",
    "before": {
      "prompt": "Подсудимый на свидании попытался оплатить комплимент накопительной картой."
    },
    "after": {
      "prompt": "Подсудимый отправил человеку со свидания скриншот, где друзья оценивали его подкат."
    }
  },
  {
    "id": "b03-fi-005",
    "before": {
      "prompt": "Назови три вещи, которые в паре лучше обсуждать заранее, а не угадывать."
    },
    "after": {
      "prompt": "Назови три причины, почему партнёр честно скажет: «Мне нужен вечер без тебя»."
    }
  }
];
export function reviewV50Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV50.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
