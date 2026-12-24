/** Independent V33 gate: five approved constructor replacements, stable metadata. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:Partial<TopicCard>;after:Partial<TopicCard>};
export const constructorChangesV33:readonly Change[]=[
  {
    "id": "b15-ne-019",
    "before": {
      "prompt": "Я никогда не выбирал самый безопасный заказ на свидании исключительно из страха облиться."
    },
    "after": {
      "prompt": "Я никогда не уходил со свидания, придумав срочный повод, потому что человек уже строил планы на ночь."
    }
  },
  {
    "id": "b06-sp-003",
    "before": {
      "prompt": "Автомойка с самообслуживанием",
      "roles": [
        "Автомойщик",
        "Кассир",
        "Клиент",
        "Уборщик",
        "Техник",
        "Владелец"
      ]
    },
    "after": {
      "prompt": "Автомойка, где забыли закрыть окно",
      "roles": [
        "Водитель",
        "Пассажир",
        "Администратор",
        "Техник",
        "Сосед по боксу",
        "Уборщик"
      ]
    }
  },
  {
    "id": "b15-fl-022",
    "before": {
      "prompt": "Не получает ответ на флирт, принимает это спокойно и не требует объяснений."
    },
    "after": {
      "prompt": "После ночёвки присылает тебе отзыв как на маркетплейсе и предлагает оставить взаимный."
    }
  },
  {
    "id": "b08-sy-010",
    "before": {
      "prompt": "Какой комплимент хочется услышать чаще?",
      "choices": [
        "С тобой спокойно",
        "Ты смешно рассказываешь",
        "У тебя уютно"
      ]
    },
    "after": {
      "prompt": "Краш впервые пишет в два ночи. Что выдаст симпатию?",
      "choices": [
        "Отвечу за секунду",
        "Буду печатать и стирать",
        "Сделаю вид, что сплю"
      ]
    }
  },
  {
    "id": "b16-im-008",
    "before": {
      "prompt": "Вечер дома с друзьями",
      "pair": [
        "Пазл",
        "Мозаика"
      ]
    },
    "after": {
      "prompt": "Вечеринка друзей",
      "pair": [
        "Незваный гость",
        "Друг друга"
      ]
    }
  }
];
export function reviewV33Topics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV33.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);if(!r)return c;return Object.entries(r.before).every(([k,v])=>JSON.stringify(c[k as keyof TopicCard])===JSON.stringify(v))?{...c,...r.after}:c;});
}
