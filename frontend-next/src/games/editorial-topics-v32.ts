/** Independent V32 gate: six approved constructor replacements, stable metadata. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV32:readonly Change[]=[
  {
    "id": "b03-da-005",
    "before": {
      "prompt": "Озвучь рекламу нового приложения, которое автоматически уважает пчёлок, если хозяин заснул."
    },
    "after": {
      "prompt": "На актёрских пробах из рилсов убеди режиссёра, почему именно ты должен сыграть лифт."
    }
  },
  {
    "id": "b06-ra-006",
    "before": {
      "prompt": "Насколько смешно отвечать «Верните 2016» на каждое обновление приложения?"
    },
    "after": {
      "prompt": "Насколько бесит друг, который на каждое обновление айфона отвечает «они что-то добавляют»?"
    }
  },
  {
    "id": "b10-sp-018",
    "before": {
      "prompt": "Новогодняя мемная фотобудка",
      "roles": [
        "Фотограф",
        "Гость",
        "Косплеер",
        "Администратор",
        "Печатник",
        "Организатор"
      ]
    },
    "after": {
      "prompt": "Новогодняя студия семейных нейрофото",
      "roles": [
        "Фотограф",
        "Ретушёр",
        "Модель",
        "Клиент",
        "Администратор",
        "Владелец студии"
      ]
    }
  },
  {
    "id": "b06-wr-006",
    "before": {
      "prompt": "Какие два числа образуют название мема «сикс-севен»?",
      "answer": "6 и 7"
    },
    "after": {
      "prompt": "Съел тупую фрукту. Что осталось от банана?",
      "answer": "Кожура"
    }
  },
  {
    "id": "b10-wr-016",
    "before": {
      "prompt": "Как называется мемный гибрид льва и зайца, которого можно нарисовать в шапке Деда Мороза?",
      "answer": "Черемша"
    },
    "after": {
      "prompt": "Фольговый Дед Мороз оказался шоколадным. Что с ним будет на батарее?",
      "answer": "Растает"
    }
  }
];
export function reviewV32Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV32.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
