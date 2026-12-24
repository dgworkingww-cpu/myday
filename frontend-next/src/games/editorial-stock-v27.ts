import {reviewV26Stock} from "./editorial-stock-v26.ts";
/** V24 exact data-only editorial replacements; no deck count, IDs or mechanic changes. */
type StockChange={game:string;mood:string;before:unknown;after:unknown;reason:string};
export const stockChangesV27:readonly StockChange[]=[
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три мема 2026 года",
    "after": "Три подарка, которые Дед Мороз забрал бы обратно.",
    "reason": "weak holiday stock doesn't mention holiday"
  },
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три блюда новогоднего стола",
    "after": "Три блюда, которые не переживут бой курантов.",
    "reason": "specific playable party thought"
  },
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три неудачные подписи к семейному фото",
    "after": "Три подписи к провальному селфи у ёлки.",
    "reason": "precise holiday cue"
  },
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три причины потерять праздничную ауру",
    "after": "Три причины, почему тебя выгнали с корпоратива.",
    "reason": "concrete holiday event"
  },
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три причины снять гирлянду",
    "after": "Три вещи, которые вешают на ёлку вместо игрушек.",
    "reason": "clearer holiday prompt"
  },
  {
    "game": "five",
    "mood": "holiday",
    "before": "Три причины не выкладывать сторис утром",
    "after": "Три детали на фото первого января, которые лучше обрезать.",
    "reason": "explicit holiday setting"
  },
  {
    "game": "five",
    "mood": "party",
    "before": "Назови три профессии, которым мешает внезапная икота",
    "after": "Три фразы, за которые тебя выгонят из караоке.",
    "reason": "three accessible answers vs artificial niche constraint"
  },
  {
    "game": "five",
    "mood": "party",
    "before": "Назови три вещи, которые не пролезут в маленький лифт",
    "after": "Три вещи, с которыми стыдно зайти в лифт к соседям.",
    "reason": "concrete embarrassment"
  },
  {
    "game": "five",
    "mood": "memes",
    "before": "Назови три места, где Плаксик выглядел бы максимально уместно",
    "after": "Три подписи к мему с неудачной стрижкой.",
    "reason": "user supplies punchline, no obscure proper noun"
  },
  {
    "game": "five",
    "mood": "memes",
    "before": "Три предмета, которые можно превратить в мем.",
    "after": "Три ситуации для мема «ожидание — реальность».",
    "reason": "specific established meme format"
  },
  {
    "game": "five",
    "mood": "memes",
    "before": "Назови три звука, которые мешают записать голосовуху",
    "after": "Три причины остановить стрим посреди эфира.",
    "reason": "actual internet category"
  },
  {
    "game": "five",
    "mood": "smart",
    "before": "Три полезные вещи, работающие без розетки.",
    "after": "Три вещи, которые лучше работают в авиарежиме.",
    "reason": "think quickly, no generic school fact"
  },
  {
    "game": "five",
    "mood": "smart",
    "before": "Три вещи, которые притянет магнит.",
    "after": "Три вещи, которые бесполезно искать через GPS.",
    "reason": "everyday tech, many answers"
  },
  {
    "game": "five",
    "mood": "spicy",
    "before": "Три фразы, которые убивают поцелуй",
    "after": "Три слова, после которых в постели наступает тишина.",
    "reason": "adult specificity"
  },
  {
    "game": "five",
    "mood": "spicy",
    "before": "Три подписи к фото после провального свидания.",
    "after": "Три отмазки за чужое бельё в спальне.",
    "reason": "closer adult tone"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Мимо рта ложка",
    "after": "Пить из бутылки",
    "reason": "immediately demonstrable action"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Ловить хвост",
    "after": "Ловить муху",
    "reason": "recognizable physical action"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Ночной поиск тапка",
    "after": "Наступить на лего",
    "reason": "specific familiar reaction"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Поймать тапок",
    "after": "Поймать такси",
    "reason": "common mime"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Лотерея",
    "after": "Чешется спина",
    "reason": "visible action rather than abstract noun"
  },
  {
    "game": "charades",
    "mood": "party",
    "before": "Выключить свет",
    "after": "Заклинило замок",
    "reason": "mime has recognizable arc"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Кот с бантом",
    "after": "Капибара в ванне",
    "reason": "recognizable internet animal format"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Зевающий кот",
    "after": "Удивлённый Пикачу",
    "reason": "established recognizable reaction meme; no claim of current trend"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Стример",
    "after": "Стример ловит бан",
    "reason": "short internet situation"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Робот",
    "after": "NPC завис",
    "reason": "specific meme format"
  },
  {
    "game": "charades",
    "mood": "memes",
    "before": "Лицо в стикере",
    "after": "Сигма-фейс",
    "reason": "established recognizable expression"
  },
  {
    "game": "charades",
    "mood": "smart",
    "before": "Завязать шнурки",
    "after": "Распознавание лица",
    "reason": "technology-specific mime"
  },
  {
    "game": "charades",
    "mood": "smart",
    "before": "Робот-пылесос",
    "after": "Робот моет пол",
    "reason": "visible technical action"
  },
  {
    "game": "charades",
    "mood": "smart",
    "before": "Парящий человек",
    "after": "Виртуальные очки",
    "reason": "concrete tech object"
  },
  {
    "game": "charades",
    "mood": "spicy",
    "before": "Проснулся с похмельем",
    "after": "Проснулся у бывших",
    "reason": "adult relationship, no alcohol requirement"
  },
  {
    "game": "charades",
    "mood": "spicy",
    "before": "Закрытый туалет",
    "after": "Застегнуть лифчик",
    "reason": "clear adult subject mime, voluntary"
  },
  {
    "game": "charades",
    "mood": "spicy",
    "before": "Неловкий стриптиз манекена",
    "after": "Засос под воротником",
    "reason": "concrete adult situation, no required contact"
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Пчёлка",
    "after": "Застрявший Дед Мороз",
    "reason": "explicit holiday, funny mime"
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Танцующий пингвин",
    "after": "Распаковать подарок",
    "reason": "explicit holiday action"
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Примерять шапку",
    "after": "Примерять мишуру",
    "reason": "seasonal object"
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Мёрзнуть на остановке",
    "after": "Нести ёлку",
    "reason": "explicit holiday action"
  },
  {
    "game": "charades",
    "mood": "holiday",
    "before": "Танец Деда Мороза",
    "after": "Дед Мороз уснул",
    "reason": "removes duplicate dancing"
  },
  {
    "game": "alias",
    "mood": "party",
    "before": {
      "word": "Тейблтент",
      "forbidden": [
        "меню",
        "стол",
        "реклама"
      ]
    },
    "after": {
      "word": "Пункт выдачи",
      "forbidden": [
        "посылка",
        "заказ",
        "забрать"
      ]
    },
    "reason": "replace technical retail jargon with familiar object and meaningful taboos"
  },
  {
    "game": "alias",
    "mood": "party",
    "before": {
      "word": "Антипрокрастинация",
      "forbidden": [
        "откладывать",
        "дела",
        "мотивация"
      ]
    },
    "after": {
      "word": "Прокрастинация",
      "forbidden": [
        "откладывать",
        "лень",
        "дела"
      ]
    },
    "reason": "natural word, no artificial prefix"
  },
  {
    "game": "alias",
    "mood": "party",
    "before": {
      "word": "Моктейль",
      "forbidden": [
        "напиток",
        "коктейль",
        "безалкогольный"
      ]
    },
    "after": {
      "word": "Шумные соседи",
      "forbidden": [
        "стена",
        "музыка",
        "жаловаться"
      ]
    },
    "reason": "replace unfamiliar cocktail jargon"
  },
  {
    "game": "alias",
    "mood": "party",
    "before": {
      "word": "Сторителлинг",
      "forbidden": [
        "история",
        "рассказ",
        "сюжет"
      ]
    },
    "after": {
      "word": "Фотошоп",
      "forbidden": [
        "фото",
        "редактор",
        "картинка"
      ]
    },
    "reason": "familiar vocabulary"
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Реакционер",
      "forbidden": [
        "реакция",
        "видео",
        "смотреть"
      ]
    },
    "after": {
      "word": "Реакция на мем",
      "forbidden": [
        "смешно",
        "ролик",
        "лицо"
      ]
    },
    "reason": "awkward pseudo-word removed"
  },
  {
    "game": "alias",
    "mood": "memes",
    "before": {
      "word": "Саунд из тренда",
      "forbidden": [
        "звук",
        "ролик",
        "музыка"
      ]
    },
    "after": {
      "word": "Вирусный ролик",
      "forbidden": [
        "просмотры",
        "популярный",
        "видео"
      ]
    },
    "reason": "natural recognizable internet term"
  },
  {
    "game": "alias",
    "mood": "spicy",
    "before": {
      "word": "Помада",
      "forbidden": [
        "губы",
        "косметика",
        "след"
      ]
    },
    "after": {
      "word": "Номер бывших",
      "forbidden": [
        "позвонить",
        "телефон",
        "контакт"
      ]
    },
    "reason": "adult relevance vs ordinary makeup"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Сикс-севен",
      "forbidden": [
        "Шесть",
        "Семь",
        "Жест"
      ]
    },
    "after": {
      "word": "Новогодний огонёк",
      "forbidden": [
        "телевизор",
        "концерт",
        "праздник"
      ]
    },
    "reason": "holiday instead of unrelated meme"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Черемша",
      "forbidden": [
        "Заяц",
        "Лев",
        "Мем"
      ]
    },
    "after": {
      "word": "Письмо Морозу",
      "forbidden": [
        "желание",
        "ребёнок",
        "отправить"
      ]
    },
    "reason": "holiday instead of unrelated meme"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Плаксик",
      "forbidden": [
        "Грустный",
        "Морская свинка",
        "Глаза"
      ]
    },
    "after": {
      "word": "Ёлочный базар",
      "forbidden": [
        "дерево",
        "продажа",
        "декабрь"
      ]
    },
    "reason": "holiday instead of unrelated meme"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Пчеловод",
      "forbidden": [
        "Пчела",
        "Мёд",
        "Улей"
      ]
    },
    "after": {
      "word": "Новогодний тост",
      "forbidden": [
        "бокал",
        "пожелание",
        "речь"
      ]
    },
    "reason": "holiday instead of unrelated profession"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Бэкрумс",
      "forbidden": [
        "Комната",
        "Пустой",
        "Коридор"
      ]
    },
    "after": {
      "word": "Новогодняя открытка",
      "forbidden": [
        "поздравление",
        "картинка",
        "послать"
      ]
    },
    "reason": "holiday instead of unrelated horror meme"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Могнуть",
      "forbidden": [
        "Превзойти",
        "Лучше",
        "Внешность"
      ]
    },
    "after": {
      "word": "Праздничный стол",
      "forbidden": [
        "еда",
        "гости",
        "накрыть"
      ]
    },
    "reason": "holiday instead of unrelated slang"
  },
  {
    "game": "alias",
    "mood": "holiday",
    "before": {
      "word": "Пельмени",
      "forbidden": [
        "Мясо",
        "Тесто",
        "Варить"
      ]
    },
    "after": {
      "word": "Холодец",
      "forbidden": [
        "бульон",
        "мясо",
        "застывает"
      ]
    },
    "reason": "holiday dish instead of generic food"
  },
  {
    "game": "wrong",
    "mood": "party",
    "before": [
      "Что капает на одежду из разваливающейся шаурмы?",
      "Соус, начинка"
    ],
    "after": [
      "Что обычно оставляют официанту сверх счёта?",
      "Чаевые"
    ],
    "reason": "single obvious reflex answer, avoids ambiguous filling"
  },
  {
    "game": "wrong",
    "mood": "party",
    "before": [
      "Что отключают, когда соседи ругаются на шумную музыку?",
      "Колонки, музыку"
    ],
    "after": [
      "Что просит таксист назвать в начале поездки?",
      "Адрес, пункт назначения"
    ],
    "reason": "clear everyday answer"
  },
  {
    "game": "wrong",
    "mood": "party",
    "before": [
      "Чем ловят падающий телефон?",
      "Руками"
    ],
    "after": [
      "Сколько колёс у обычного такси?",
      "Четыре"
    ],
    "reason": "deliberate obvious reflex answer appropriate for wrong game"
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Что происходит с роликом при паузе?",
      "Останавливается"
    ],
    "after": [
      "Что нажимают, чтобы поделиться рилсом?",
      "Поделиться, отправить"
    ],
    "reason": "internet-specific not generic video pause"
  },
  {
    "game": "wrong",
    "mood": "memes",
    "before": [
      "Что появляется у блогера после нажатия «Подписаться»?",
      "Подписчик"
    ],
    "after": [
      "Как называется картинка перед открытием ролика на YouTube?",
      "Превью, обложка, миниатюра"
    ],
    "reason": "clear creator context"
  },
  {
    "game": "wrong",
    "mood": "smart",
    "before": [
      "Что делают с будильником утром?",
      "Выключают, откладывают"
    ],
    "after": [
      "Что показывает значок батареи на телефоне?",
      "Заряд, уровень заряда"
    ],
    "reason": "single technical reflex"
  },
  {
    "game": "wrong",
    "mood": "spicy",
    "before": [
      "Как называется длинная одежда, которую надевают после душа?",
      "Халат"
    ],
    "after": [
      "Как называют приложение, где ищут пару по анкетам?",
      "Дейтинг, приложение знакомств"
    ],
    "reason": "adult context not generic clothing"
  },
  {
    "game": "wrong",
    "mood": "spicy",
    "before": [
      "Как называют кровать для двоих?",
      "Двуспальная"
    ],
    "after": [
      "Как называют встречу двух людей, которые хотят завести роман?",
      "Свидание, дейт"
    ],
    "reason": "adult context but distinct question"
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Что делают пчёлы из нектара?",
      "Мёд"
    ],
    "after": [
      "Чем бенгальский огонь сыплет, пока горит?",
      "Искрами"
    ],
    "reason": "wrong category replaced explicit holiday object"
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Какое число в меме идёт сразу после шести?",
      "Семь"
    ],
    "after": [
      "Что обычно ставят на макушку ёлки?",
      "Звезду, верхушку"
    ],
    "reason": "wrong category replaced"
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Как называется время года, когда выпадает снег?",
      "Зима"
    ],
    "after": [
      "Как называют обмен подарками с секретным дарителем?",
      "Тайный Санта"
    ],
    "reason": "holiday-specific, obvious"
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Сколько минут в последнем часе 2026-го?",
      "Шестьдесят"
    ],
    "after": [
      "Как называется речь перед тем, как чокнуться за Новый год?",
      "Тост"
    ],
    "reason": "clear holiday reflex"
  },
  {
    "game": "wrong",
    "mood": "holiday",
    "before": [
      "Что надевают на руки зимой?",
      "Варежки, перчатки"
    ],
    "after": [
      "Что обычно пьют под бой курантов?",
      "Шампанское, игристое, сок"
    ],
    "reason": "holiday context not generic winter"
  },
  {
    "game": "truth",
    "mood": "party",
    "before": "Какое блюдо ты любишь, но в гостях его заказывать стыдно?",
    "after": "Какое блюдо ты тайком доедал, хотя перед этим назвал его отвратительным?",
    "reason": "specific self-contradiction"
  },
  {
    "game": "truth",
    "mood": "holiday",
    "before": "Кому ты весь год обещал встретиться и так и не встретился?",
    "after": "Кого ты поздравляешь в Новый год из вежливости, а потом весь год игнорируешь?",
    "reason": "holiday exact, opens conversation"
  },
  {
    "game": "truth",
    "mood": "holiday",
    "before": "Какой тост ты так и не решился произнести?",
    "after": "Какой тост за новогодним столом ты пожалел, что начал?",
    "reason": "specific holiday"
  },
  {
    "game": "truth",
    "mood": "holiday",
    "before": "Какой самый дикий праздник ты пережил?",
    "after": "Какой Новый год ты бы запретил друзьям вспоминать?",
    "reason": "strong holiday setting"
  },
  {
    "game": "dare",
    "mood": "party",
    "before": "Сыграй человека, который сел не в своё такси и продолжает разговор.",
    "after": "Сыграй спор с голосовым помощником, который всё понял неправильно.",
    "reason": "duplicate taxi premise removed, doable"
  },
  {
    "game": "dare",
    "mood": "party",
    "before": "Произнеси «нет сдачи» как последнюю реплику героя фильма.",
    "after": "Объяви экстренную эвакуацию: кто-то занял любимое место на диване.",
    "reason": "performable, funny stakes"
  },
  {
    "game": "dare",
    "mood": "memes",
    "before": "Устрой воображаемое собеседование на должность «пчёлок уважать».",
    "after": "Сыграй блогера, оправдывающего минус ауру после провальной распаковки.",
    "reason": "specific recognizable format, less forced meme reference"
  },
  {
    "game": "who",
    "mood": "party",
    "before": "Кто поедет за другом в три ночи без вопросов?",
    "after": "Кто притащит на День рождения подарок, который именинник сам ему подарил?",
    "reason": "not generic praise but discussion"
  },
  {
    "game": "who",
    "mood": "holiday",
    "before": "Кто из компании организует тусу, а потом уйдёт домой первым?",
    "after": "Кто организует Новый год и выключит телефон сразу после курантов?",
    "reason": "explicit holiday"
  },
  {
    "game": "who",
    "mood": "holiday",
    "before": "Кто первым отберёт у ведущего микрофон?",
    "after": "Кто перехватит микрофон на корпоративе и превратит тост в подкаст?",
    "reason": "explicit holiday"
  },
  {
    "game": "never",
    "mood": "holiday",
    "before": "Убеждал родню, что одно видео точно последнее, а потом показывал ещё десять.",
    "after": "Обещал показать родне один мем после курантов, а показал ещё десять.",
    "reason": "holiday exact and no prefix duplication"
  },
  {
    "game": "never",
    "mood": "holiday",
    "before": "…приходил на Новый год с собственным пледом.",
    "after": "Приносил на Новый год свой плед и устраивал личный лежачий VIP.",
    "reason": "strong personal confession"
  },
  {
    "game": "never",
    "mood": "smart",
    "before": "Пытался научить ИИ собственному сленгу.",
    "after": "Просил ИИ решить бытовую проблему, а потом понял, что сам не так объяснил.",
    "reason": "actual situation"
  },
  {
    "game": "lie",
    "mood": "party",
    "before": "Необычный предмет, который я притащил домой совершенно бесплатно.",
    "after": "Два странных предмета, которые тебе подарили, и один выдуманный.",
    "reason": "explicit two true and one false structure"
  },
  {
    "game": "lie",
    "mood": "party",
    "before": "Подарок, который я никак не ожидал получить.",
    "after": "Два реальных случая, когда тебя приняли за другого, и один фейк.",
    "reason": "explicit three facts"
  },
  {
    "game": "lie",
    "mood": "party",
    "before": "Самая нелепая вещь, которую я потерял.",
    "after": "Две вещи, которые реально потерял в поездке, и одна выдумка.",
    "reason": "explicit three facts"
  },
  {
    "game": "lie",
    "mood": "memes",
    "before": "Момент, когда я выглядел как герой дешёвого эдита.",
    "after": "Два странных ролика, в которых ты реально снимался, и один фейк.",
    "reason": "explicit internet theme and game mechanic"
  },
  {
    "game": "lie",
    "mood": "smart",
    "before": "Невероятно глупая ошибка в работе с телефоном.",
    "after": "Две глупые ошибки с техникой, которые совершал, и одна выдумка.",
    "reason": "explicit game mechanic"
  },
  {
    "game": "lie",
    "mood": "smart",
    "before": "Какой лайфхак я проверил на деле и удивился.",
    "after": "Два лайфхака, которые проверил лично, и один фейк.",
    "reason": "explicit game mechanic"
  },
  {
    "game": "lie",
    "mood": "spicy",
    "before": "Три нелепых предмета, которые я якобы находил в чужой спальне.",
    "after": "Два предмета, которые реально удивили тебя в чужой спальне, и один фейк.",
    "reason": "adult three-fact mechanics"
  },
  {
    "game": "lie",
    "mood": "spicy",
    "before": "Три причины, почему я однажды прятался в туалете на тусовке.",
    "after": "Два случая, когда после близости тебя накрывал кринж, и один фейк.",
    "reason": "adult rather than generic restroom"
  },
  {
    "game": "lie",
    "mood": "holiday",
    "before": "Три детские зимние привычки.",
    "after": "Две новогодние привычки из детства, которые у тебя были, и одна выдумка.",
    "reason": "precise holiday and two truths"
  },
  {
    "game": "lie",
    "mood": "holiday",
    "before": "Три странных блюда, которые ты пробовал.",
    "after": "Два блюда, которые ты реально ел за новогодним столом, и одно выдуманное.",
    "reason": "precise holiday and two truths"
  },
  {
    "game": "flag",
    "mood": "holiday",
    "before": "Заказывает общее такси только до своего подъезда.",
    "after": "Заказывает общее такси после курантов только до своего подъезда.",
    "reason": "explicit holiday"
  },
  {
    "game": "flag",
    "mood": "holiday",
    "before": "Притащил собственный плейлист и заблокировал колонку паролем.",
    "after": "На Новый год ставит свой плейлист с паролем и выключает любую другую музыку.",
    "reason": "explicit holiday"
  },
  {
    "game": "flag",
    "mood": "holiday",
    "before": "Купил одинаковые варежки всей компании, чтобы никто не потерялся.",
    "after": "Дарит всей компании одинаковые варежки, но путает размеры и предлагает обменяться.",
    "reason": "holiday gift, debate instead of control"
  },
  {
    "game": "sync",
    "mood": "holiday",
    "before": {
      "prompt": "Выпал билет в 2016, что берём обратно?",
      "choices": [
        "Плейлист",
        "Переписки",
        "Цены"
      ]
    },
    "after": {
      "prompt": "На корпоративе можно заказать один хит из 2016-го. Что выбираем?",
      "choices": [
        "Тот, который пели все",
        "Тот, который стыдно любить",
        "Тот, под который танцевали"
      ]
    },
    "reason": "seasonal nostalgia made concrete without protected song"
  },
  {
    "game": "sync",
    "mood": "spicy",
    "before": {
      "prompt": "Что хуже найти в кармане куртки, взятой у мамы?",
      "choices": [
        "Чужие трусы",
        "Чек секс-шопа",
        "Записку от бывших"
      ]
    },
    "after": {
      "prompt": "Утром после ночёвки тебе вручили пакет с твоими вещами. Что забыть стыднее?",
      "choices": [
        "Трусы",
        "Пачку презервативов",
        "Письмо бывшим"
      ]
    },
    "reason": "coherent adult situation and balanced choices"
  },
  {
    "game": "identity",
    "mood": "holiday",
    "before": [
      "Сикс-севен",
      "Мем"
    ],
    "after": [
      "Новогодний ведущий",
      "Профессия"
    ],
    "reason": "holiday instead of bare unrelated meme"
  },
  {
    "game": "identity",
    "mood": "holiday",
    "before": [
      "Черемша в шапке Мороза",
      "Вымышленный образ"
    ],
    "after": [
      "Щелкунчик",
      "Персонаж"
    ],
    "reason": "recognizable seasonal role"
  },
  {
    "game": "imposter",
    "mood": "smart",
    "before": [
      "Фейковый отзыв",
      "Заказной отзыв"
    ],
    "after": [
      "Платный отзыв",
      "Честный отзыв"
    ],
    "reason": "distinguishable pairs vs near synonyms"
  },
  {
    "game": "imposter",
    "mood": "holiday",
    "before": [
      "Тайный Санта",
      "Обмен подарками"
    ],
    "after": [
      "Коробка с бантом",
      "Пакет с подарком"
    ],
    "reason": "distinguishable vs synonym pair"
  },
  {
    "game": "imposter",
    "mood": "holiday",
    "before": [
      "Новогодний мем",
      "Новогодний стикер"
    ],
    "after": [
      "Новогодняя открытка",
      "Новогодний стикер"
    ],
    "reason": "clear distinction rather than overlapping categories"
  },
  {
    "game": "spy",
    "mood": "party",
    "before": [
      "Магазин праздничных шаров",
      "Продавец",
      "Покупатель букета шаров",
      "Родитель именинника",
      "Курьер",
      "Оформитель",
      "Кассир"
    ],
    "after": [
      "Костюмерная караоке-клуба",
      "Костюмер",
      "Певец",
      "Ведущий",
      "Гость в парике",
      "Фотограф",
      "Администратор"
    ],
    "reason": "specific social location, roles discussable"
  },
  {
    "game": "spy",
    "mood": "holiday",
    "before": [
      "Горнолыжный склон",
      "Инструктор",
      "Новичок",
      "Сноубордист",
      "Спасатель",
      "Фотограф",
      "Турист"
    ],
    "after": [
      "Новогодняя фотостудия",
      "Фотограф",
      "Модель",
      "Дед Мороз",
      "Гример",
      "Администратор",
      "Ретушер"
    ],
    "reason": "explicit holiday instead of generic sport"
  },
  {
    "game": "phone",
    "mood": "memes",
    "before": "Пчёлы стоят в очереди за одним цветком.",
    "after": "Пчела с табличкой «уважать» стоит у огромной двери.",
    "reason": "draw recognizable meme context without inventing trend"
  },
  {
    "game": "phone",
    "mood": "memes",
    "before": "Клоун засасывает свой парик пылесосом.",
    "after": "Кот с лицом судьи ставит минус ауру человеку.",
    "reason": "draw clear meme format"
  },
  {
    "game": "phone",
    "mood": "holiday",
    "before": "В холодильнике танцуют двое пельменей.",
    "after": "Два пельменя танцуют вокруг ёлки в холодильнике.",
    "reason": "explicit holiday"
  },
  {
    "game": "phone",
    "mood": "holiday",
    "before": "Официант наливает чай снеговику в кафе.",
    "after": "Официант в колпаке подаёт чай Деду Морозу.",
    "reason": "explicit holiday"
  },
  {
    "game": "auction",
    "mood": "holiday",
    "before": "Зимние виды спорта",
    "after": "Причины сбежать с новогоднего корпоратива",
    "reason": "holiday theme and open diverse answers"
  },
  {
    "game": "auction",
    "mood": "holiday",
    "before": "Новогодние фильмы, которые смотрели в детстве",
    "after": "Фразы, которые нельзя говорить в новогоднем тосте",
    "reason": "duplicate New Year films removed"
  },
  {
    "game": "auction",
    "mood": "holiday",
    "before": "Зимняя одежда",
    "after": "Неудачные подарки от Тайного Санты",
    "reason": "holiday specificity"
  },
  {
    "game": "court",
    "mood": "memes",
    "before": "Утверждает, что Муся была свидетелем.",
    "after": "Подсудимый выдал фото с чужим котом за доказательство своей минус ауры.",
    "reason": "complete fictional charge, no unsupported literal fact"
  },
  {
    "game": "court",
    "mood": "smart",
    "before": "Измерил температуру рулеткой.",
    "after": "Подсудимый засунул в калькулятор общий счёт и объявил чаевые научной ошибкой.",
    "reason": "arguable fictional charge rooted in everyday reasoning"
  },
  {
    "game": "court",
    "mood": "spicy",
    "before": "Обещал романтику, принёс шаурму.",
    "after": "Подсудимый показал бывшим фотографию новой постели и заявил, что это реклама мебели.",
    "reason": "adult absurd charge with defense opportunity"
  },
  {
    "game": "ranking",
    "mood": "party",
    "before": "Насколько легко выбрать фильм с друзьями",
    "after": "Насколько бесит друг, который сам выбрал фильм и заснул до титров?",
    "reason": "duplicate movie choice removed"
  },
  {
    "game": "ranking",
    "mood": "holiday",
    "before": "Насколько хочется вернуть Новый год 2016?",
    "after": "Насколько стыдно, если на Новый год включат твоё видео с ёлкой из 2016-го?",
    "reason": "duplicate nostalgia removed"
  },
  {
    "game": "ranking",
    "mood": "holiday",
    "before": "Насколько бесит выкапывать машину после снегопада?",
    "after": "Насколько бесит утром первого января откапывать чужую машину?",
    "reason": "explicit holiday"
  },
  {
    "game": "story",
    "mood": "memes",
    "before": "Весь подъезд внезапно стал NPC и повторял одну фразу.",
    "after": "На подъезде висит объявление: за минус ауру штраф, а вахтёр ведёт таблицу.",
    "reason": "fictional prompt with story hook"
  },
  {
    "game": "story",
    "mood": "smart",
    "before": "Умный холодильник заблокировал дверцу после midnight-перекуса.",
    "after": "Умный холодильник заблокировал дверцу в полночь и потребовал пароль.",
    "reason": "natural Russian and unresolved story hook"
  },
  {
    "game": "story",
    "mood": "holiday",
    "before": "Плаксик подарил кому-то полотенце.",
    "after": "На Тайном Санте кто-то получил ключ с биркой «не открывать до 2027-го».",
    "reason": "clear holiday, genuine story hook"
  }
];
export function reviewV27Stock<T>(game:string,mood:string,cards:readonly T[]):T[]{
 const relevant=stockChangesV27.filter(c=>c.game===game&&(c.mood===mood||(mood==="mix"&&["party","memes","smart"].includes(c.mood))));
 return cards.map(card=>{const key=JSON.stringify(card);const patch=relevant.find(c=>JSON.stringify(c.before)===key);return patch?patch.after as T:card;});
}

export function reviewCurrentStock<T>(game:string,mood:string,cards:readonly T[]):T[]{return reviewV27Stock(game,mood,reviewV26Stock(game,mood,cards));}
