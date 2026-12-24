import type {Clue} from "./svoyak.ts";
import type {Context24} from "./local-editorial-24.ts";
export const reservedQualityThemes34=[
  "Оливье без паспорта",
  "Подарок не по ТЗ",
  "Мандарины и наука",
  "Время пошло",
  "Новогодние мульты",
  "Корпоратив 2026",
  "Зимние баги",
  "Мемный музей"
];
export const revisedQuality34:Record<string,{tier:number;q:Clue & {correct:number;aliases?:string[];typed?:boolean}}[]>={
  "Новогодний стол: мы переборщили": [
    {
      "tier": 1,
      "q": {
        "prompt": "В Италии на новогодний стол кладут бобовые на удачу с деньгами. Какие?",
        "choices": [
          "Горох",
          "Чечевицу",
          "Фасоль",
          "Нут"
        ],
        "correct": 1,
        "explanation": "Официальный туристический портал Италии объясняет обычай сходством чечевицы с монетами.",
        "typed": false,
        "reference": "https://www.italia.it/en/italy/things-to-do/new-year-traditions-in-italy",
        "source": "https://www.italia.it/en/italy/things-to-do/new-year-traditions-in-italy",
        "answer": 1
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В Японии новогоднее украшение из двух рисовых лепёшек венчает какой фрукт?",
        "choices": [
          "Яблоко",
          "Хурма",
          "Груша",
          "Горький апельсин"
        ],
        "correct": 3,
        "explanation": "Традиционный kagami mochi украшают цитрусом daidai.",
        "typed": false,
        "reference": "https://www.japan.travel/en/uk/inspiration/japanese-new-year/",
        "source": "https://www.japan.travel/en/uk/inspiration/japanese-new-year/",
        "answer": 3
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В Исландии за ужином прячут в рисовый пудинг одну штуку. Какую?",
        "choices": [
          "Фундук",
          "Цельный миндаль",
          "Сушёный инжир",
          "Кусочек имбиря"
        ],
        "correct": 1,
        "explanation": "Исландский рождественский обычай — найти единственный миндальный орех в порции.",
        "typed": false,
        "reference": "https://www.visiticeland.com/article/christmas-food/",
        "source": "https://www.visiticeland.com/article/christmas-food/",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "На Рождество британцы сделали пудинг весом 3,28 тонны. В чём мешали тесто?",
        "choices": [
          "В тракторном прицепе",
          "В промышленной стиралке",
          "В бетономешалке",
          "В бассейне с насосом"
        ],
        "correct": 2,
        "explanation": "Guinness описывает приготовление в 1992 году: огромную массу перемешивали в бетономешалке около 30 часов.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2025/12/festive-records-to-warm-your-heart-this-christmas-oldest-choir-to-gigantic-pudding?ck_subscriber_id=3131160737",
        "source": "https://www.guinnessworldrecords.com/news/2025/12/festive-records-to-warm-your-heart-this-christmas-oldest-choir-to-gigantic-pudding?ck_subscriber_id=3131160737",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какая сеть в Норвегии испекла в 2009-м пряничного человечка на 651 кг?",
        "choices": [
          "IKEA",
          "Lidl",
          "Tesco",
          "Carrefour"
        ],
        "correct": 0,
        "explanation": "Рекорд Guinness принадлежит магазину IKEA Furuset в Осло, печенье сделали целиком.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/largest-gingerbread-man",
        "source": "https://www.guinnessworldrecords.com/world-records/largest-gingerbread-man",
        "answer": 0
      }
    }
  ],
  "Подарок с подвохом": [
    {
      "tier": 1,
      "q": {
        "prompt": "Исландский рождественский тролль за плохое поведение оставляет в ботинке что?",
        "choices": [
          "Картофелину",
          "Морковку",
          "Свёклу",
          "Луковицу"
        ],
        "correct": 0,
        "explanation": "Visit Iceland описывает традицию: непослушному ребёнку может достаться картофелина вместо подарка.",
        "typed": false,
        "reference": "https://www.visiticeland.com/article/meet-the-icelandic-yule-troll-family/",
        "source": "https://www.visiticeland.com/article/meet-the-icelandic-yule-troll-family/",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "По исландской легенде рождественский кот ищет тех, кому не подарили что?",
        "choices": [
          "Книгу",
          "Новую одежду",
          "Сладости",
          "Чашку"
        ],
        "correct": 1,
        "explanation": "Йольский кот в фольклоре преследует тех, у кого к празднику нет новой вещи из одежды.",
        "typed": false,
        "reference": "https://www.visiticeland.com/article/meet-the-icelandic-yule-troll-family/",
        "source": "https://www.visiticeland.com/article/meet-the-icelandic-yule-troll-family/",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В декабре 2026-го 431 участник в японской Нагое обменялись чем ради рекорда?",
        "choices": [
          "Новогодними открытками",
          "Шоколадными яйцами",
          "Ёлочными украшениями",
          "Шарфами"
        ],
        "correct": 2,
        "explanation": "Guinness зарегистрировал обмен украшениями 19 декабря 2026 года; их заранее изготовили участники мастер-классов.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/773237-largest-christmas-ornament-exchange",
        "source": "https://www.guinnessworldrecords.com/world-records/773237-largest-christmas-ornament-exchange",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В 2023-м Джоэл Страссер разместил 187 леденцов-тростей где?",
        "choices": [
          "На шапке",
          "В бороде",
          "На ёлочных ветвях",
          "На рукавах свитера"
        ],
        "correct": 1,
        "explanation": "Рекордсмен собрал леденцы в собственной бороде; Guinness зарегистрировал результат.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2023/12/american-man-breaks-christmas-record-with-187-candy-canes-in-his-beard-762256",
        "source": "https://www.guinnessworldrecords.com/news/2023/12/american-man-breaks-christmas-record-with-187-candy-canes-in-his-beard-762256",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В Норвегии в 2008-м волонтёры три месяца шили вещь длиной больше 15 метров. Какую?",
        "choices": [
          "Рождественский чулок",
          "Шарф снеговика",
          "Красный плащ",
          "Шапку Санты"
        ],
        "correct": 3,
        "explanation": "Guinness: длина самой большой шапки Санты составляла 15,47 м.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/largest-santa-hat",
        "source": "https://www.guinnessworldrecords.com/world-records/largest-santa-hat",
        "answer": 3
      }
    }
  ],
  "Ёлка была не по ГОСТу": [
    {
      "tier": 1,
      "q": {
        "prompt": "В декабре 2025-го Disney+ и Hulu воспроизвели дом из какого рождественского фильма из пряников?",
        "choices": [
          "Гринч",
          "Реальная любовь",
          "Один дома",
          "Плохой Санта"
        ],
        "correct": 2,
        "explanation": "Guinness зарегистрировал пряничную копию дома Маккалистеров к 35-летию фильма.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/largest-gingerbread-house",
        "source": "https://www.guinnessworldrecords.com/world-records/largest-gingerbread-house",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В Индии в 2015-м больше четырёх тысяч участников выстроились в форме чего?",
        "choices": [
          "Снежинки",
          "Рождественской ёлки",
          "Санта-Клауса",
          "Подарочной коробки"
        ],
        "correct": 1,
        "explanation": "Guinness зарегистрировал человеческую ёлку из 4030 человек.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/largest-human-christmas-tree",
        "source": "https://www.guinnessworldrecords.com/world-records/largest-human-christmas-tree",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В Бразилии в 2025-м сделали Санту ростом 27 метров. На что он больше похож по высоте?",
        "choices": [
          "На одноэтажный дом",
          "На трёхэтажку",
          "На девятиэтажку",
          "На 30-этажный небоскрёб"
        ],
        "correct": 2,
        "explanation": "27 м — примерно девять этажей по три метра; Guinness зафиксировал высоту фигуры.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/67135-largest-santa",
        "source": "https://www.guinnessworldrecords.com/world-records/67135-largest-santa",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В Абу-Даби в 2010-м нарядили ёлку. Примерно во сколько оценили украшения?",
        "choices": [
          "$110 тысяч",
          "$1,1 миллиона",
          "$11 миллионов",
          "$110 миллионов"
        ],
        "correct": 2,
        "explanation": "Guinness указывает оценку свыше 11 млн долларов США.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/most-expensive-christmas-tree-decorated",
        "source": "https://www.guinnessworldrecords.com/world-records/most-expensive-christmas-tree-decorated",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В 1950-м в Сиэтле ради 3600 ламп на ёлке поставили что отдельно?",
        "choices": [
          "Кондиционер",
          "Отдельный холодильник",
          "Электрогенератор",
          "Водяную башню"
        ],
        "correct": 2,
        "explanation": "По Guinness, отдельный генератор обеспечивал питание ламп, установленных на срубленной 64,6-метровой пихте.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/77271-tallest-christmas-tree",
        "source": "https://www.guinnessworldrecords.com/world-records/77271-tallest-christmas-tree",
        "answer": 2
      }
    }
  ],
  "Куранты: у них всё иначе": [
    {
      "tier": 1,
      "q": {
        "prompt": "Датчане в полночь буквально прыгают в Новый год. С чего?",
        "choices": [
          "С подоконника",
          "С лестницы",
          "Со стула или дивана",
          "С табуретки в воду"
        ],
        "correct": 2,
        "explanation": "VisitDenmark описывает прыжок с мебели в полночь как символ удачи.",
        "typed": false,
        "reference": "https://www.visitdenmark.com/denmark/inspiration/seasons/new-years-eve",
        "source": "https://www.visitdenmark.com/denmark/inspiration/seasons/new-years-eve",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В Италии на Новый год особенно ценится нижнее бельё какого цвета?",
        "choices": [
          "Зелёного",
          "Красного",
          "Белого",
          "Синего"
        ],
        "correct": 1,
        "explanation": "Итальянский турпортал связывает красное бельё с пожеланием удачи на Новый год.",
        "typed": false,
        "reference": "https://www.italia.it/en/italy/things-to-do/new-year-traditions-in-italy",
        "source": "https://www.italia.it/en/italy/things-to-do/new-year-traditions-in-italy",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В Японии вместо 12 ударов курантов в храмах совершают сколько ударов колокола?",
        "choices": [
          "24",
          "60",
          "108",
          "365"
        ],
        "correct": 2,
        "explanation": "Японская туристическая организация объясняет Joya no Kane как 108 ударов, связанных с мирскими желаниями.",
        "typed": false,
        "reference": "https://www.japan.travel/en/au/news-blog/how-to-celebrate-new-year-like-a-tokyo-local-5-japanese-customs-not-to-miss/",
        "source": "https://www.japan.travel/en/au/news-blog/how-to-celebrate-new-year-like-a-tokyo-local-5-japanese-customs-not-to-miss/",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В Мадриде 30 декабря репетируют встречу Нового года. Как называют предварительную традицию с виноградом?",
        "choices": [
          "Preuvas",
          "Nochebuena",
          "Reyes",
          "Siesta"
        ],
        "correct": 0,
        "explanation": "Spain.info сообщает о репетиции Preuvas 30 декабря возле Puerta del Sol.",
        "typed": false,
        "reference": "https://www.spain.info/en/calendar/new-years-eve/",
        "source": "https://www.spain.info/en/calendar/new-years-eve/",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В Дании к полуночи подают kransekage. Из чего сделана основа этого праздничного торта?",
        "choices": [
          "Слоёного теста",
          "Песочного теста с шоколадом",
          "Миндального теста",
          "Бисквита с заварным кремом"
        ],
        "correct": 2,
        "explanation": "Национальный турпортал описывает традиционный kransekage: миндальные кольца образуют башню.",
        "typed": false,
        "reference": "https://www.visitdenmark.com/denmark/things-to-do/eat-drink/pastries-cakes-biscuits",
        "source": "https://www.visitdenmark.com/denmark/things-to-do/eat-drink/pastries-cakes-biscuits",
        "answer": 2
      }
    }
  ],
  "Рождество в кино пошло не так": [
    {
      "tier": 1,
      "q": {
        "prompt": "В «Клаусе» главный герой Джеспер по профессии кто?",
        "choices": [
          "Почтальон",
          "Игрушечный мастер",
          "Лесник",
          "Часовщик"
        ],
        "correct": 0,
        "explanation": "Официальное описание Netflix: Джеспер работает почтальоном на северном острове.",
        "typed": false,
        "reference": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "source": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В «Рождественских хрониках» дети случайно ломают что у Санты?",
        "choices": [
          "Посох",
          "Сани",
          "Список подарков",
          "Снежный шар"
        ],
        "correct": 1,
        "explanation": "Официальная подборка Netflix: после аварии с санями им приходится помогать с доставкой подарков.",
        "typed": false,
        "reference": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "source": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В Family Switch (2023) перед Рождеством семья получает неожиданный подарок. Какой?",
        "choices": [
          "Возможность читать мысли",
          "Обмен телами",
          "Невидимость",
          "Заморозку времени"
        ],
        "correct": 1,
        "explanation": "Родители и дети оказываются в телах друг друга, согласно Netflix.",
        "typed": false,
        "reference": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "source": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В комедии Love Hard героиня прилетает за романтикой. Какой подвох оказался у мэтча?",
        "choices": [
          "Он забыл её имя",
          "Он оказался её соседом",
          "Он использовал чужие фото",
          "Он не умел говорить по-английски"
        ],
        "correct": 2,
        "explanation": "Описание Netflix раскрывает обман: Джош использовал фотографии другого мужчины.",
        "typed": false,
        "reference": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "source": "https://www.netflix.com/tudum/features/holiday-movies-2026",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В вышедшем в 2026-м In a Holidaze после романтической ошибки героиню запирает что?",
        "choices": [
          "Проклятие двойника",
          "Рождественская временная петля",
          "Пропавший паспорт",
          "Закрытый на каникулы отель"
        ],
        "correct": 1,
        "explanation": "Netflix описывает повторяющиеся семейные каникулы до решения романтического кризиса.",
        "typed": false,
        "reference": "https://www.netflix.com/title/81901411",
        "source": "https://www.netflix.com/title/81901411",
        "answer": 1
      }
    }
  ],
  "Русское кино: ёлки снова горят": [
    {
      "tier": 1,
      "q": {
        "prompt": "В «Разыскивается Дед Мороз» (2026) вор ожидал драгоценности. Чем был заполнен особняк?",
        "choices": [
          "Детскими игрушками",
          "Антиквариатом",
          "Автозапчастями",
          "Картинами"
        ],
        "correct": 0,
        "explanation": "Wink: герой Миша планирует ограбление особняка, а внутри видит множество детских игрушек.",
        "typed": false,
        "reference": "https://wink.ru/movies/razyskivaetsya-ded-moroz-year-2026",
        "source": "https://wink.ru/movies/razyskivaetsya-ded-moroz-year-2026",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В «Ёлках 13» (2026) бизнесмену необходимо помириться с кем, чтобы снять проклятие?",
        "choices": [
          "С бывшим владельцем фирмы",
          "С сестрой",
          "С дочерью",
          "С бывшим школьным другом"
        ],
        "correct": 2,
        "explanation": "По официальному синопсису Wink, Игорь должен восстановить давно потерянные отношения с дочерью.",
        "typed": false,
        "reference": "https://wink.ru/movies/elki-13-year-2026",
        "source": "https://wink.ru/movies/elki-13-year-2026",
        "answer": 2
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В «Ёлках 11» охранник дядя Юра встретил Новый год с необычным питомцем. Каким?",
        "choices": [
          "Минипигом",
          "Енотом",
          "Капибарой",
          "Домашней уткой"
        ],
        "correct": 0,
        "explanation": "PREMIER указывает среди героев минипига Костю.",
        "typed": false,
        "reference": "https://premier.one/show/elki-11",
        "source": "https://premier.one/show/elki-11",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В «Ёлках 12» девятилетний Ваня поехал в Великий Устюг. Зачем?",
        "choices": [
          "Победить в конкурсе костюмов",
          "Помирить родителей",
          "Вернуть потерянного питомца",
          "Найти волшебную книгу"
        ],
        "correct": 1,
        "explanation": "Официальный сюжет PREMIER: мальчик после известия о расставании родителей хочет попросить Деда Мороза о чуде.",
        "typed": false,
        "reference": "https://premier.one/show/elki-12",
        "source": "https://premier.one/show/elki-12",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В анонсе «На ход ноги» (2026) кто внезапно оказался в костюме Деда Мороза?",
        "choices": [
          "Ангел-хранитель",
          "Бывший директор школы",
          "Смерть",
          "Злой двойник Мороза"
        ],
        "correct": 2,
        "explanation": "Wink анонсирует: Смерть оказывается на утреннике в костюме Деда Мороза; онлайн-премьера заявлена на 4 января 2027, не выдаём её за состоявшуюся.",
        "typed": false,
        "reference": "https://wink.ru/movies/na-khod-nogi-year-2026",
        "source": "https://wink.ru/movies/na-khod-nogi-year-2026",
        "answer": 2
      }
    }
  ],
  "Каникулы 2026: что вы искали?": [
    {
      "tier": 1,
      "q": {
        "prompt": "По отчёту Яндекса за январь 2026 какой предмет для машин покупали в 2,8 раза чаще?",
        "choices": [
          "Ароматизаторы",
          "Щётки и скребки",
          "Зарядки для телефона",
          "Автоковрики"
        ],
        "correct": 1,
        "explanation": "Яндекс Маркет сравнил продажи каникул 2026 с тем же периодом прошлого года.",
        "typed": false,
        "reference": "https://yandex.ru/company/news/16-01-2026-01",
        "source": "https://yandex.ru/company/news/16-01-2026-01",
        "answer": 1
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Январские запросы про катание на чём выросли втрое против 2024 года?",
        "choices": [
          "Лыжах",
          "Коньках",
          "Ватрушках",
          "Сноубордах"
        ],
        "correct": 2,
        "explanation": "Яндекс отчитался о росте интереса к тюбингу на 200%; речь о поисковых запросах.",
        "typed": false,
        "reference": "https://yandex.ru/company/news/16-01-2026-01",
        "source": "https://yandex.ru/company/news/16-01-2026-01",
        "answer": 2
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В январе 2026 просили гирлянды по мотивам какого сериала?",
        "choices": [
          "Уэнсдэй",
          "Игра в кальмара",
          "Очень странные дела",
          "Эйфория"
        ],
        "correct": 2,
        "explanation": "Яндекс Маркет отметил конкретный стилевой запрос про декор по сериалу.",
        "typed": false,
        "reference": "https://yandex.ru/company/news/16-01-2026-01",
        "source": "https://yandex.ru/company/news/16-01-2026-01",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "На цифровую ёлку Яндекса за каникулы повесили примерно сколько игрушек?",
        "choices": [
          "195 тыс.",
          "1,95 млн",
          "19,5 млн",
          "195 млн"
        ],
        "correct": 2,
        "explanation": "По отчёту от 16 января 2026 было размещено 19,5 млн виртуальных украшений.",
        "typed": false,
        "reference": "https://yandex.ru/company/news/16-01-2026-01",
        "source": "https://yandex.ru/company/news/16-01-2026-01",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой запрос на оживление фотографий чаще всего смотрели на Промптхабе в каникулы 2026?",
        "choices": [
          "Селфи с Дедом Морозом",
          "Встреча с другом детства",
          "Танцы на кухне",
          "Кот наряжает ёлку"
        ],
        "correct": 1,
        "explanation": "Яндекс назвал конкретным лидером просмотра промпт про встречу давних друзей.",
        "typed": false,
        "reference": "https://yandex.ru/company/news/16-01-2026-01",
        "source": "https://yandex.ru/company/news/16-01-2026-01",
        "answer": 1
      }
    }
  ],
  "Мемный музей: 2026 в архиве": [
    {
      "tier": 1,
      "q": {
        "prompt": "Мемный воздухан два часа обещает запустить бизнес. Какой прибор стал его символом?",
        "choices": [
          "Увлажнитель",
          "Микроволновка",
          "Вентилятор",
          "Робот-пылесос"
        ],
        "correct": 2,
        "explanation": "Медиалогия описывает вентиляторы и кондиционеры как визуальную метафору воздуханов.",
        "typed": false,
        "reference": "https://www.mlg.ru/blog/viral_smm/medialogiya-opredelila-samye-populyarnye-memy-pervoy-poloviny-2026-goda/",
        "source": "https://www.mlg.ru/blog/viral_smm/medialogiya-opredelila-samye-populyarnye-memy-pervoy-poloviny-2026-goda/",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В какой кинокомедии появилась морская свинка, которую интернет прозвал Плаксиком?",
        "choices": [
          "Мышиная охота",
          "Сказки на ночь",
          "Доктор Дулиттл",
          "Бетховен"
        ],
        "correct": 1,
        "explanation": "Медиалогия в итогах 2026 связывает мем со свинкой из комедии «Сказки на ночь».",
        "typed": false,
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "source": "https://www.mlg.ru/ratings/research/15270/",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Друг арендовал дорогую машину для фото и выдаёт за свою. Какой термин из ролевых игр стал мемом про это?",
        "choices": [
          "Ларп",
          "Докс",
          "Флекс",
          "Рофл"
        ],
        "correct": 0,
        "explanation": "Медиалогия описывает новое употребление термина LARP: демонстративное разыгрывание чужого образа жизни.",
        "typed": false,
        "reference": "https://www.mlg.ru/blog/viral_smm/medialogiya-opredelila-samye-populyarnye-memy-pervoy-poloviny-2026-goda/",
        "source": "https://www.mlg.ru/blog/viral_smm/medialogiya-opredelila-samye-populyarnye-memy-pervoy-poloviny-2026-goda/",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Среди мемов первого полугодия 2026 странные индивидуальные вкусы вместо массовых трендов называли как?",
        "choices": [
          "Формальность",
          "Нишевость",
          "Обыденность",
          "Каноничность"
        ],
        "correct": 1,
        "explanation": "Медиалогия отмечает тренд индивидуальных, небанальных увлечений, музыки и стиля.",
        "typed": false,
        "reference": "https://www.mlg.ru/blog/viral_smm/medialogiya-opredelila-samye-populyarnye-memy-pervoy-poloviny-2026-goda/",
        "source": "https://www.mlg.ru/blog/viral_smm/medialogiya-opredelila-samye-populyarnye-memy-pervoy-poloviny-2026-goda/",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В Зазеркалье зачем, по мемной мифологии, пацаноиды существуют парами?",
        "choices": [
          "Чтобы пропускать друг друга в лабиринте",
          "Чтобы делить зарплату",
          "Чтобы сохранять равновесие",
          "Чтобы перемещаться во времени"
        ],
        "correct": 2,
        "explanation": "Brand Analytics описывает это как правило вымышленного мира, не факт о реальности.",
        "typed": false,
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "answer": 2
      }
    }
  ],
  "Футбол с комментариями дивана": [
    {
      "tier": 1,
      "q": {
        "prompt": "На известной благотворительной фотосессии Месси купает ребёнка, а интернет сочиняет передачу таланта. Кто ребёнок?",
        "choices": [
          "Эрлинг Холанд",
          "Ламин Ямаль",
          "Килиан Мбаппе",
          "Джуд Беллингем"
        ],
        "correct": 1,
        "explanation": "Снимок сделан в 2007 году для благотворительного проекта «Барселоны».",
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "answer": 1
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кого фанаты превратили в мемного диктатора футбольного мира с орденами и портретами?",
        "choices": [
          "Модрича",
          "Салаха",
          "Мбаппе",
          "Холанда"
        ],
        "correct": 2,
        "explanation": "Это шутка о влиянии звезды, а не реальный политический статус.",
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "answer": 2
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Нападающий стоит за линией второго с конца соперника. Получил мяч прямо с углового. Офсайд?",
        "choices": [
          "Да, всегда",
          "Нет, прямой приём с углового",
          "Да, если забьёт",
          "Только если судья пересмотрит VAR"
        ],
        "correct": 1,
        "explanation": "IFAB: получение мяча непосредственно после углового не считается нарушением офсайда.",
        "typed": false,
        "reference": "https://theifab.com/laws/latest/offside/",
        "source": "https://theifab.com/laws/latest/offside/",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Вратарь из своей штрафной забрасывает мяч руками прямо в чужие ворота. Что назначат?",
        "choices": [
          "Засчитают гол",
          "Угловой",
          "Пенальти",
          "Удар от ворот"
        ],
        "correct": 3,
        "explanation": "IFAB Law 10: прямой бросок в чужие ворота не считается голом.",
        "typed": false,
        "reference": "https://theifab.com/laws/2025-26/determining-the-outcome-of-a-match/",
        "source": "https://theifab.com/laws/2025-26/determining-the-outcome-of-a-match/",
        "answer": 3
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Вратарь прижал мяч руками и держит 9 секунд. Что получит соперник по правилу IFAB 2026/27?",
        "choices": [
          "Угловой",
          "Пенальти",
          "Вбрасывание из-за боковой",
          "Свободный удар в штрафной"
        ],
        "correct": 0,
        "explanation": "IFAB: за удержание мяча руками вратарём более восьми секунд назначают угловой.",
        "typed": false,
        "reference": "https://theifab.com/laws/latest/fouls-and-misconduct/",
        "source": "https://theifab.com/laws/latest/fouls-and-misconduct/",
        "answer": 0
      }
    }
  ],
  "Доказательства против ночного алиби": [
    {
      "tier": 1,
      "q": {
        "prompt": "На зеркальном селфи ты держишь левую руку друга. Какая рука у него реально?",
        "choices": [
          "Левая",
          "Правая",
          "Обе",
          "Зависит от стороны камеры"
        ],
        "correct": 0,
        "explanation": "Зеркальное отражение меняет видимую сторону изображения, но не саму анатомическую руку.",
        "typed": false,
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Ты третий в очереди. Первый ушёл, следующий пропустил перед тобой двух друзей. Какое место теперь твоё?",
        "choices": [
          "Первое",
          "Второе",
          "Третье",
          "Четвёртое"
        ],
        "correct": 3,
        "explanation": "После ухода первого ты второй, ещё двое встают перед тобой — четвёртый.",
        "typed": false,
        "answer": 3
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Три коробки: деньги, ключи, носки. Надписи все ложные. В «деньгах» ключи. Где лежат деньги?",
        "choices": [
          "В коробке «носки»",
          "В коробке «деньги»",
          "В коробке «ключи»",
          "Невозможно определить"
        ],
        "correct": 0,
        "explanation": "В коробке «деньги» ключи. «Носки» не могут содержать носки, значит там деньги.",
        "typed": false,
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Кто-то из троих украл пиццу. Аня: «Дима». Дима: «Коля». Коля: «Не я». Ровно одна реплика верна. Кого можно исключить?",
        "choices": [
          "Аню",
          "Диму",
          "Колю",
          "Никого"
        ],
        "correct": 1,
        "explanation": "Дима и Коля отрицают друг друга, ровно одна их реплика истинна. Значит Аня не права; Дима не мог быть виновником.",
        "typed": false,
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Четверо идут по мосту за 1, 2, 7 и 10 мин. Один фонарь, максимум двое, скорость медленного. Минимум времени?",
        "choices": [
          "15 минут",
          "17 минут",
          "19 минут",
          "20 минут"
        ],
        "correct": 1,
        "explanation": "1 и 2 идут (2), 1 возвращается (1), 7 и 10 идут (10), 2 возвращается (2), 1 и 2 идут (2). Сумма 17.",
        "typed": false,
        "answer": 1
      }
    }
  ],
  "Интернет 2026: шоу и вирусные кадры": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какое шоу VK Видео в 2026 году посвящено астрологии и гостям?",
        "choices": [
          "Звёзды",
          "Стрелец-Молодец",
          "Минаев Live",
          "Натальная карта"
        ],
        "correct": 3,
        "explanation": "Название входит в ежегодный список популярных шоу VK Видео.",
        "reference": "https://vk.company.ru/ru/press/releases/12594/",
        "source": "https://vk.company.ru/ru/press/releases/12594/",
        "aliases": [
          "Натальная карта"
        ],
        "typed": false,
        "answer": 3
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В мемах Сырный Михаил — сосед шотландского блогера. Что автор кладёт на дверную ручку?",
        "choices": [
          "Лимон",
          "Яйцо",
          "Ключ",
          "Кусок сыра"
        ],
        "correct": 1,
        "explanation": "Brand Analytics описывает исходную шутку с яйцом у двери Cheesy Michael.",
        "typed": false,
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В мемном «Ремонте с Зусом» ролики советов склеивают с чем?",
        "choices": [
          "С прогнозами погоды",
          "С настоящими неудачными ремонтами",
          "С рекламой игры",
          "С уроками танцев"
        ],
        "correct": 1,
        "explanation": "Brand Analytics объясняет популярность контраста между уверенным советом и странным результатом.",
        "typed": false,
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Чей полёт случайно сняли из иллюминатора пассажирского самолёта в самом залайканном TikTok года в США?",
        "choices": [
          "New Shepard",
          "Crew-10",
          "Artemis II",
          "Starship HLS"
        ],
        "correct": 2,
        "explanation": "В годовом отчёте американского TikTok отмечена съёмка запуска Artemis II.",
        "reference": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "aliases": [
          "Artemis II",
          "Артемида 2"
        ],
        "typed": false,
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какому актёру «Универа» в декабре 2026 досталась шуточная номинация «Зондбе года» от ВКонтакте?",
        "choices": [
          "Виталию Гогунскому",
          "Алексею Гаврилову",
          "Арарату Кещяну",
          "Стасу Ярушину"
        ],
        "correct": 3,
        "explanation": "Номинация связана с его вирусным музыкальным выступлением.",
        "reference": "https://brandanalytics.ru/blog/the-top-of-the-top-2026-vkontakte",
        "source": "https://brandanalytics.ru/blog/the-top-of-the-top-2026-vkontakte",
        "aliases": [
          "Стасу Ярушину",
          "Стас Ярушин"
        ],
        "typed": false,
        "answer": 3
      }
    }
  ]
};
export const qualityContexts34:Record<string,Context24>={
  "Новогодний стол: мы переборщили": "holiday",
  "Подарок с подвохом": "holiday",
  "Ёлка была не по ГОСТу": "holiday",
  "Куранты: у них всё иначе": "holiday",
  "Рождество в кино пошло не так": "holiday",
  "Русское кино: ёлки снова горят": "holiday",
  "Каникулы 2026: что вы искали?": "holiday",
  "Мемный музей: 2026 в архиве": "holiday",
  "Футбол с комментариями дивана": "party",
  "Доказательства против ночного алиби": "smart",
  "Интернет 2026: шоу и вирусные кадры": "memes"
};
