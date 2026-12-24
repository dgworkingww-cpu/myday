import {reviewPartyV20} from "./editorial-party-v20.ts";
/** Independent V45 gate: 22 exact approved stock replacements; no added cards. */
import {reviewLatestStock as reviewV44Latest} from "./editorial-stock-v44.ts";
type Change={game:string;mood:string;before:unknown;after:unknown};
export const stockChangesV45:readonly Change[]=[
  {
    "game": "truth",
    "mood": "memes",
    "before": "Что самое кринжовое ты искал в чате по одному слову?",
    "after": "В какой ситуации ты в этом году чувствовал себя озадаченным бабуином — лицо всё выдало?"
  },
  {
    "game": "dare",
    "mood": "memes",
    "before": "Сделай серьёзное интервью с воображаемым комментатором из интернета.",
    "after": "Сыграй душнилу из GTA: ругай друга за бардак в игре, сам сидя среди грязной посуды."
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Видеокружок",
      "forbidden": [
        "Telegram",
        "сообщение",
        "круг"
      ]
    },
    "after": {
      "word": "Они что-то добавляют",
      "forbidden": [
        "вода",
        "Half-Life",
        "фраза"
      ]
    }
  },
  {
    "game": "auction",
    "mood": "smart",
    "before": "Столицы Европы",
    "after": "Вещи, которые можно использовать вместо штатива для телефона"
  },
  {
    "game": "story",
    "mood": "spicy",
    "before": "Ты репетировал уверенный взгляд, а лифт открылся.",
    "after": "После секса твой телефон подключился к колонке в соседней комнате. Что он включил?"
  },
  {
    "game": "phone",
    "mood": "memes",
    "before": "Парень в косплее рыцаря пытается пройти турникет.",
    "after": "Бабуин в деловом костюме молча смотрит на пустой кошелёк."
  },
  {
    "game": "phone",
    "mood": "smart",
    "before": "Смартфон просит пароль у другого смартфона.",
    "after": "Человек чинит ноутбук, нажимая на него утюгом."
  },
  {
    "game": "court",
    "mood": "smart",
    "before": "Попытался научить калькулятор сарказму.",
    "after": "Подсудимый настроил умную колонку так, что она приветствует гостей сообщением о его долгах."
  },
  {
    "game": "identity",
    "mood": "smart",
    "before": [
      "Блогер",
      "Профессия"
    ],
    "after": [
      "Робот-мойщик окон",
      "Техника"
    ]
  },
  {
    "game": "lie",
    "mood": "memes",
    "before": "Три сценария, в которых компания отправила бы меня в бэкрумс.",
    "after": "Расскажи два реальных случая, когда ты потерял ауру на глазах у всех, и один выдуманный."
  },
  {
    "game": "ranking",
    "mood": "memes",
    "before": "Как бесит слишком длинный рилс",
    "after": "Насколько жёсткий минус ауры — помахать человеку в ответ, когда он махал не тебе?"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Открыть пакет",
    "after": "Облиться супом"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Лабубу",
    "after": "Жест сикс-севен"
  },
  {
    "game": "lie",
    "mood": "smart",
    "before": "Два гаджета, которыми ты реально пользовался, и один фейк.",
    "after": "Два реальных раза, когда тебя подвела техника, и один выдуманный."
  },
  {
    "game": "story",
    "mood": "smart",
    "before": "Астроном увидел над Луной воздушный шар.",
    "after": "Ты продаёшь друзьям подписку на бесплатный Wi-Fi. Что входит в самый дорогой тариф?"
  },
  {
    "game": "identity",
    "mood": "spicy",
    "before": [
      "Ведущая скандального реалити",
      "Профессия"
    ],
    "after": [
      "Надувная секс-кукла",
      "Предмет"
    ]
  },
  {
    "game": "five",
    "mood": "party",
    "before": "Назови три вещи, которые плохо сочетаются с белой футболкой",
    "after": "Назови три вещи, которыми опасно закусывать в белой футболке."
  },
  {
    "game": "auction",
    "mood": "memes",
    "before": "Имена игровых персонажей",
    "after": "Предметы, которые в пустом бекрумсе заставят тебя развернуться"
  },
  {
    "game": "dare",
    "mood": "holiday",
    "before": "Придумай фирменную праздничную позу компании.",
    "after": "Изобрази новогоднее обращение человека, который случайно съел все роллы до прихода гостей."
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Шипперинг",
      "forbidden": [
        "пара",
        "фанаты",
        "отношения"
      ]
    },
    "after": {
      "word": "Озадаченный бабуин",
      "forbidden": [
        "обезьяна",
        "зубы",
        "оскал"
      ]
    }
  },
  {
    "game": "story",
    "mood": "party",
    "before": "На вечеринке все часы показали разное время.",
    "after": "На вписке кто-то принёс один бокал на десять человек. Как он объяснил это решение?"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Собеседование",
    "after": "Пожать себе руку"
  }
];
export function reviewV45Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV45.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}
export function reviewLatestStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewPartyV20(game,mood,reviewV45Stock(game,mood,reviewV44Latest(game,mood,cards)));}
