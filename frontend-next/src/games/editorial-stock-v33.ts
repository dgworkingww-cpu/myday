/** Independent V33 gate: 19 approved ordinary replacements, no added cards. */
import {reviewLatestStock as reviewV32Stock} from "./editorial-stock-v32.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV33:readonly Change[]=[
  {
    "game": "dare",
    "mood": "smart",
    "before": "Назови три бытовые проблемы, которые не стоит решать ИИ.",
    "after": "Убеди компанию, что умный дом не должен знать, во сколько ты приходишь домой."
  },
  {
    "game": "dare",
    "mood": "spicy",
    "before": "Прочти вымышленный отзыв на ужасное свидание голосом диктора.",
    "after": "Изобрази оправдания человека, который во время секса перепутал имя партнёра."
  },
  {
    "game": "who",
    "mood": "party",
    "before": "Кто займёт лучшее место, пока все разуваются?",
    "after": "Кто на общем фото попросит переснять, пока остальные выглядят как заложники?"
  },
  {
    "game": "who",
    "mood": "smart",
    "before": "Кто объяснит сложное, а потом споткнётся на простом?",
    "after": "Кто соберёт компьютер с нуля, а потом забудет вставить вилку в розетку?"
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Кататься на коньках",
    "after": "Поймать падающую ёлку"
  },
  {
    "game": "five",
    "mood": "party",
    "before": "Три дела, которыми отмазываются от уборки.",
    "after": "Три вещи, которые друг забудет у тебя после ночной тусовки."
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Сугроб",
      "forbidden": [
        "Снег",
        "Куча",
        "Зима"
      ]
    },
    "after": {
      "word": "Новогодний утренник",
      "forbidden": [
        "дети",
        "садик",
        "концерт"
      ]
    }
  },
  {
    "game": "lie",
    "mood": "smart",
    "before": "Что я однажды понял благодаря совершенно случайному эксперименту.",
    "after": "Два провальных домашних эксперимента, которые реально проводил, и один выдуманный."
  },
  {
    "game": "lie",
    "mood": "holiday",
    "before": "Три мема, которые ты пересылал в 2026-м.",
    "after": "Два новогодних обещания, которые ты реально нарушал, и одно выдуманное."
  },
  {
    "game": "spy",
    "mood": "smart",
    "before": [
      "Лаборатория безумного учёного",
      "Учёный",
      "Лаборант",
      "Подопытный",
      "Уборщик",
      "Стажёр",
      "Наблюдатель"
    ],
    "after": [
      "Мастерская ремонта роботов",
      "Инженер",
      "Механик",
      "Программист",
      "Приёмщик",
      "Клиент",
      "Тестировщик"
    ]
  },
  {
    "game": "spy",
    "mood": "holiday",
    "before": [
      "ТЦ в новогоднюю ночь",
      "Охранник",
      "Уборщик",
      "Продавец",
      "Покупатель",
      "Курьер",
      "Администратор"
    ],
    "after": [
      "Магазин подарков 31 декабря",
      "Продавец",
      "Кассир",
      "Покупатель",
      "Охранник",
      "Упаковщик",
      "Управляющий"
    ]
  },
  {
    "game": "flag",
    "mood": "spicy",
    "before": "Рассказывает общим друзьям про нюансы вашей интимной жизни без спроса.",
    "after": "После секса устраивает обсуждение, что получилось, как будто это разбор матча."
  },
  {
    "game": "sync",
    "mood": "holiday",
    "before": {
      "prompt": "На корпоративе можно заказать один хит из 2016-го. Что выбираем?",
      "choices": [
        "Тот, который пели все",
        "Тот, который стыдно любить",
        "Тот, под который танцевали"
      ]
    },
    "after": {
      "prompt": "Что закончится первым за новогодним столом?",
      "choices": [
        "Мандарины",
        "Шутки про прошлый год",
        "Терпение хозяина"
      ]
    }
  },
  {
    "game": "identity",
    "mood": "smart",
    "before": [
      "Интерактивная карта",
      "Устройство"
    ],
    "after": [
      "Детектор лжи",
      "Устройство"
    ]
  },
  {
    "game": "identity",
    "mood": "spicy",
    "before": [
      "Свадебный тамада",
      "Профессия"
    ],
    "after": [
      "Бармен в стрип-клубе",
      "Профессия"
    ]
  },
  {
    "game": "identity",
    "mood": "holiday",
    "before": [
      "Ёлочная игрушка",
      "Предмет"
    ],
    "after": [
      "Курьер с ёлкой",
      "Человек"
    ]
  },
  {
    "game": "auction",
    "mood": "party",
    "before": "Начинки для пиццы",
    "after": "Вещи, которые не хочется обнаружить в диване после тусовки"
  },
  {
    "game": "court",
    "mood": "holiday",
    "before": "Притворился Дедом Морозом ради конфеты.",
    "after": "Подсудимый на Тайном Санте подарил прошлогодний подарок тому, от кого сам его получил."
  },
  {
    "game": "story",
    "mood": "smart",
    "before": "В лаборатории нашли комнату без гравитации.",
    "after": "В общаге нейросеть стала старостой и генерирует отмазки за пропуски. Заведующая просит пароль. Что дальше?"
  }
];
export function reviewV33Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV33.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV33Stock(game,mood,reviewV32Stock(game,mood,cards));}
