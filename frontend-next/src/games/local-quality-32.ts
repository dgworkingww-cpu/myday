import type {Clue} from "./svoyak.ts";
import type {Context24} from "./local-editorial-24.ts";
export const reservedQualityThemes32=[
  "Кино, которое при маме не включали",
  "Корзина в 3 ночи",
  "Утро без алиби",
  "Свадебный тамада плачет",
  "Netflix: ну и свидание",
  "Подарок бывшим",
  "Флирт по версии интернета",
  "Сериал на красном флаге",
  "Логика на вечеринке",
  "Дело об исчезнувшей пицце",
  "Нейминг: Шлакоблокунь после работы",
  "Дорожный абсурд",
  "Абсурд без табличек",
  "Криминалистика ленты",
  "Рунет, не словарь",
  "Геймер с нулевой аурой",
  "Кино и полнейший дурдом",
  "Маркетинг под градусом абсурда",
  "Нейрозоопарк без нейросети"
];
export const revisedQuality32:Record<string,{tier:number;q:Clue & {correct:number;aliases?:string[];typed?:boolean}}[]>={
  "Свидание: сценарист был пьян": [
    {
      "tier": 1,
      "q": {
        "prompt": "В шоу «Дикие ягодки» (2026) пару подбирали по чему?",
        "choices": [
          "По кредитной истории",
          "По результатам ЭКГ",
          "По истории такси",
          "По корзине Wildberries"
        ],
        "correct": 3,
        "explanation": "Участники подбирали четыре покупки, по которым потенциальные пары судили об их характере.",
        "typed": false,
        "reference": "https://premier.one/show/dikie-yagodki",
        "source": "https://premier.one/show/dikie-yagodki",
        "answer": 3
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В MOBILOVE звезде не показывали претендента на свидание. Что давали вместо этого?",
        "choices": [
          "Дневник из школы",
          "Паспорт",
          "Его мобильный телефон",
          "Резюме от мамы"
        ],
        "correct": 2,
        "explanation": "Выбор основывался на содержимом телефона, а не встрече с человеком.",
        "typed": false,
        "reference": "https://premier.one/show/mobilove",
        "source": "https://premier.one/show/mobilove",
        "answer": 2
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В российском шоу «Секрет» знакомство начиналось с чего?",
        "choices": [
          "С обмена подарками",
          "С откровенного признания",
          "С танца вслепую",
          "С семейного фото"
        ],
        "correct": 1,
        "explanation": "Кандидаты сначала рассказывали правду о себе; затем решали, продолжить ли знакомство.",
        "typed": false,
        "reference": "https://premier.one/show/sekret/season/1/episode/1",
        "source": "https://premier.one/show/sekret/season/1/episode/1",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В «Ставке на любовь» за что звёздные пары получали иммунитет?",
        "choices": [
          "За верный прогноз, справится ли партнёр",
          "За первый поцелуй",
          "За самую дорогую покупку",
          "За голосование зрителей"
        ],
        "correct": 0,
        "explanation": "Участник прогнозировал результат испытания партнёра; правильный прогноз защищал пару.",
        "typed": false,
        "reference": "https://premier.one/show/stavka-na-lyubov",
        "source": "https://premier.one/show/stavka-na-lyubov",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой опыт устроила Клава Кока одному финалисту «Сердца Клавы»?",
        "choices": [
          "Знакомство в полной тишине",
          "Переезд в общагу",
          "Свидание в лифте на сутки",
          "Всю жизнь за одно свидание"
        ],
        "correct": 3,
        "explanation": "В финальном выпуске один из форматов свидания имитировал совместную жизнь.",
        "typed": false,
        "reference": "https://premier.one/show/serdtse-klavy",
        "source": "https://premier.one/show/serdtse-klavy",
        "answer": 3
      }
    }
  ],
  "Кино 18+: дома это не обсуждают": [
    {
      "tier": 1,
      "q": {
        "prompt": "В «Новой тёще» (2026) Харламов сыграл Виктора и ещё кого?",
        "choices": [
          "Его брата-близнеца",
          "Его тёщу",
          "Его бывшую жену",
          "Его соседа по даче"
        ],
        "correct": 0,
        "explanation": "Виктор и Тоха — близнецы; обе роли у Харламова.",
        "typed": false,
        "reference": "https://premier.one/show/tescha-2",
        "source": "https://premier.one/show/tescha-2",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В сериале «Мэтч» (2026) героиню бросили перед свадьбой. Что она делала с новыми знакомствами?",
        "choices": [
          "Записывала подкаст с бывшим",
          "Выставляла оценки их мамам",
          "Проводила кадровые собеседования",
          "Писала обзоры на кавалеров"
        ],
        "correct": 3,
        "explanation": "Саша завела канал, где описывала мужчин, с которыми сходила на свидания.",
        "typed": false,
        "reference": "https://premier.one/show/metch",
        "source": "https://premier.one/show/metch",
        "answer": 3
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В фильме «40 свиданий, 40 ночей» (2026) бабушка обещала героине оплатить что, если та найдёт любовь?",
        "choices": [
          "Ипотеку на двоих",
          "Свадебное путешествие",
          "Год аренды жилья",
          "Пластическую операцию"
        ],
        "correct": 2,
        "explanation": "Леа соглашается на эксперимент ради оплаты аренды на год.",
        "typed": false,
        "reference": "https://wink.ru/movies/40-svidaniy-40-nochey-year-2026",
        "source": "https://wink.ru/movies/40-svidaniy-40-nochey-year-2026",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В фильме «Между нами, девочками» (2026) подруги сбежали в спа. Кто неожиданно появился там?",
        "choices": [
          "Бывший начальник",
          "Свекровь одной из них",
          "Бывший муж всех троих",
          "Сосед с собакой"
        ],
        "correct": 1,
        "explanation": "Их отдых нарушает Маргарита Павловна, свекровь Найки.",
        "typed": false,
        "reference": "https://premier.one/show/mezhdu-nami-devochkami-2026",
        "source": "https://premier.one/show/mezhdu-nami-devochkami-2026",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В ромкоме «Это всё она!» (2026) кто внезапно вернулся в жизнь 30-летней Васи и устроил ей план замужества?",
        "choices": [
          "Воображаемая подруга из детства",
          "Робот-сваха",
          "Дочь первого парня",
          "Двойник бывшей"
        ],
        "correct": 0,
        "explanation": "Мальвина напоминает Васе об обещании выйти замуж за первую любовь.",
        "typed": false,
        "reference": "https://premier.one/show/eto-vse-ona",
        "source": "https://premier.one/show/eto-vse-ona",
        "answer": 0
      }
    }
  ],
  "Онлайн-дейтинг 2026: готовь скрины": [
    {
      "tier": 1,
      "q": {
        "prompt": "В конце 2026-го VK Знакомства добавили в анкету «Мой трек». Что стало новым поводом для мэтча?",
        "choices": [
          "Марка машины",
          "Любимая песня",
          "Размер зарплаты",
          "Рейтинг таксиста"
        ],
        "correct": 1,
        "explanation": "Сервис учитывает близость музыкальных вкусов и даёт добавить композицию в профиль.",
        "typed": false,
        "reference": "https://vk.company.ru/ru/press/releases/12489/",
        "source": "https://vk.company.ru/ru/press/releases/12489/",
        "answer": 1
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В Tinder Double Date ваш дуэт получает мэтч с кем?",
        "choices": [
          "Другим дуэтом для свидания",
          "Психолога",
          "Бывшего своего мэтча",
          "Любимую знаменитость"
        ],
        "correct": 0,
        "explanation": "Пользователь объединяется с другом и знакомится с другими дуэтами. Функция запущена в 2025-м.",
        "typed": false,
        "reference": "https://www.tinderpressroom.com/2025-06-17-Tinder-Launches-Double-Date-The-New-Way-to-Make-Connections-with-Your-Bestie",
        "source": "https://www.tinderpressroom.com/2025-06-17-Tinder-Launches-Double-Date-The-New-Way-to-Make-Connections-with-Your-Bestie",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В декабре 2026-го Tinder впервые сделал персональные итоги года в приложении. Что изображало личные достижения?",
        "choices": [
          "Диплом свахи",
          "Квитанция за ужины",
          "Табель оценок бывших",
          "Брелок с символами"
        ],
        "correct": 3,
        "explanation": "Для каждого достижения был свой символ на виртуальной связке.",
        "typed": false,
        "reference": "https://www.tinderpressroom.com/2026-12-01-YOUR-YEAR%2C-YOUR-STORY-TINDER-MAKES-YEAR-IN-SWIPETM-2026-PERSONAL",
        "source": "https://www.tinderpressroom.com/2026-12-01-YOUR-YEAR%2C-YOUR-STORY-TINDER-MAKES-YEAR-IN-SWIPETM-2026-PERSONAL",
        "answer": 3
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В глобальном опросе Tinder 2026 почти половина опрошенных призналась: кого они брали на первое свидание?",
        "choices": [
          "Бывшего партнёра",
          "Начальника",
          "Друга с собой",
          "Свою маму"
        ],
        "correct": 2,
        "explanation": "В опубликованной сводке 48% респондентов сообщили, что за год брали друга на первое свидание. Не статистика всех россиян.",
        "typed": false,
        "reference": "https://mx.tinderpressroom.com/2026-11-30-TINDERS-YEAR-IN-SWIPE-TM-2026-PROOF-OVER-PROMISES",
        "source": "https://mx.tinderpressroom.com/2026-11-30-TINDERS-YEAR-IN-SWIPE-TM-2026-PROOF-OVER-PROMISES",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "По итогам глобального опроса Tinder 2026 какая доля сначала обсуждала мэтч с друзьями, а уже потом встречалась?",
        "choices": [
          "Один из десяти",
          "Трое из четырёх",
          "Треть",
          "Практически никто"
        ],
        "correct": 1,
        "explanation": "Tinder сообщил показатель около трёх четвертей участников опроса.",
        "typed": false,
        "reference": "https://www.tinderpressroom.com/2026-12-01-TINDERS-YEAR-IN-SWIPE-TM-2026",
        "source": "https://www.tinderpressroom.com/2026-12-01-TINDERS-YEAR-IN-SWIPE-TM-2026",
        "answer": 1
      }
    }
  ],
  "Природа без трусов: ухаживания": [
    {
      "tier": 1,
      "q": {
        "prompt": "После свидания у морских коньков беременность вынашивает кто?",
        "choices": [
          "Самка",
          "Оба по очереди в одну беременность",
          "Самец морского конька",
          "Никто, икру оставляют в песке"
        ],
        "correct": 2,
        "explanation": "Самка передаёт яйца в выводковую сумку, а самец вынашивает потомство.",
        "typed": false,
        "reference": "https://oceanservice.noaa.gov/facts/seahorse.html",
        "source": "https://oceanservice.noaa.gov/facts/seahorse.html",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "У некоторых глубоководных удильщиков парень после знакомства навсегда становится частью девушки. Что происходит?",
        "choices": [
          "Они меняют окраску вместе",
          "Их ткани срастаются",
          "Они строят дом из песка",
          "Он прячется в раковине"
        ],
        "correct": 1,
        "explanation": "У части видов крошечный самец прикрепляется к самке, и их ткани соединяются.",
        "typed": false,
        "reference": "https://www.montereybayaquarium.org/about-us/stories/deep-sea-creatures",
        "source": "https://www.montereybayaquarium.org/about-us/stories/deep-sea-creatures",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "У североамериканского дикобраза романтический жест перед спариванием — брызнуть на самку чем?",
        "choices": [
          "Мочой",
          "Мёдом",
          "Водой из ручья",
          "Соком ягод"
        ],
        "correct": 0,
        "explanation": "Самец использует мочу, содержащую сигнальные химические вещества.",
        "typed": false,
        "reference": "https://nationalzoo.si.edu/animals/news/11-fascinating-facts-about-north-american-porcupines",
        "source": "https://nationalzoo.si.edu/animals/news/11-fascinating-facts-about-north-american-porcupines",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Атласный шалашник декорирует площадку для свиданий. Какого цвета ищет прищепки и крышки?",
        "choices": [
          "Розовые",
          "Оранжевые",
          "Белые",
          "Ярко-синие"
        ],
        "correct": 3,
        "explanation": "Самец собирает синие предметы для украшения брачной площадки.",
        "typed": false,
        "reference": "https://australian.museum/learn/animals/birds/satin-bowerbird/",
        "source": "https://australian.museum/learn/animals/birds/satin-bowerbird/",
        "answer": 3
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Самцы проволокохвостой манакины не всегда ухаживают в одиночку. Что они делают вдвоём?",
        "choices": [
          "Делят одну раковину",
          "Добывают нектар парой",
          "Совместными танцами для привлечения самок",
          "Настраивают чужое гнездо"
        ],
        "correct": 2,
        "explanation": "Исследователи Smithsonian описывают партнёрские демонстрации двух самцов.",
        "typed": false,
        "reference": "https://nationalzoo.si.edu/migratory-birds/news/wire-tailed-manakin-expedition-blog",
        "source": "https://nationalzoo.si.edu/migratory-birds/news/wire-tailed-manakin-expedition-blog",
        "answer": 2
      }
    }
  ],
  "Музей, куда с бабушкой не ходят": [
    {
      "tier": 1,
      "q": {
        "prompt": "В Париже на Всемирный день борьбы со СПИДом в 1993-м обелиск украсили чем?",
        "choices": [
          "Кружевным бюстгальтером",
          "Тапком",
          "Свадебным платьем",
          "Гигантским презервативом"
        ],
        "correct": 3,
        "explanation": "На обелиске площади Согласия разместили презерватив высотой 21,94 м.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/largest-condom",
        "source": "https://www.guinnessworldrecords.com/world-records/largest-condom",
        "answer": 3
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "На выставке Museum of Sex в Нью-Йорке есть номер какого журнала, напечатанный шрифтом Брайля?",
        "choices": [
          "Forbes",
          "Vogue",
          "Playboy",
          "Cosmopolitan"
        ],
        "correct": 2,
        "explanation": "Выставка Artifact (XXX) включает издание Playboy со шрифтом Брайля.",
        "typed": false,
        "reference": "https://www.museumofsex.com/exhibitions/artifact-xxx-selections-from-secret-locations/",
        "source": "https://www.museumofsex.com/exhibitions/artifact-xxx-selections-from-secret-locations/",
        "answer": 2
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В выставке Rubbers есть арт-объект «жестокий презерватив». Из чего его сделали?",
        "choices": [
          "Из жвачки",
          "Из кольчуги с шипами",
          "Из дерева",
          "Из бумаги для выпечки"
        ],
        "correct": 1,
        "explanation": "Это концептуальный арт-объект, а не изделие для применения.",
        "typed": false,
        "reference": "https://www.museumofsex.com/exhibitions/rubbers-the-life-history-struggle-of-the-condom/",
        "source": "https://www.museumofsex.com/exhibitions/rubbers-the-life-history-struggle-of-the-condom/",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Как выглядел батут Jump for Joy на выставке эротической ярмарки Funland?",
        "choices": [
          "Как гигантские груди",
          "Как огромный язык",
          "Как два сердца",
          "Как горка из подушек"
        ],
        "correct": 0,
        "explanation": "Инсталляция Bompas & Parr использовала мягкие формы огромных грудей.",
        "typed": false,
        "reference": "https://www.museumofsex.com/exhibitions/funland-pleasures-perils-of-the-erotic-fairground/",
        "source": "https://www.museumofsex.com/exhibitions/funland-pleasures-perils-of-the-erotic-fairground/",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой модный дом в 2018-м показал в Токио 12-метрового «сексуального робота» художника Сораяма?",
        "choices": [
          "Gucci",
          "Prada",
          "Versace",
          "Dior Homme"
        ],
        "correct": 3,
        "explanation": "Музей подтвердил коллаборацию Сораяма с мужской линией Dior.",
        "typed": false,
        "reference": "https://www.museumofsex.com/exhibitions/hajime-sorayama-desire-machines/",
        "source": "https://www.museumofsex.com/exhibitions/hajime-sorayama-desire-machines/",
        "answer": 3
      }
    }
  ],
  "Голливуд: свидание пошло не по плану": [
    {
      "tier": 1,
      "q": {
        "prompt": "В комедии «Без обид» богатые родители нанимают героиню Дженнифер Лоуренс для чего?",
        "choices": [
          "Ходить на свидания с их взрослым сыном",
          "Найти ему квартиру",
          "Изобразить его адвоката",
          "Подделать аттестат"
        ],
        "correct": 0,
        "explanation": "Мэдди отвечает на необычное объявление: помочь 19-летнему Перси социализироваться через свидания.",
        "typed": false,
        "reference": "https://www.sonypictures.com/movies/nohardfeelings",
        "source": "https://www.sonypictures.com/movies/nohardfeelings",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В «Кто угодно, кроме тебя» Сидни Суини и Глен Пауэлл после ссоры притворяются парой где?",
        "choices": [
          "На корпоративе в Лондоне",
          "На похоронах во Флориде",
          "На фестивале в Японии",
          "На свадьбе в Австралии"
        ],
        "correct": 3,
        "explanation": "Герои вынуждены пересечься на свадьбе и играть в отношения.",
        "typed": false,
        "reference": "https://www.sonypictures.com/movies/anyonebutyou",
        "source": "https://www.sonypictures.com/movies/anyonebutyou",
        "answer": 3
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Героиня Энн Хэтэуэй из «Мысль о тебе» случайно встречает молодого певца. Где?",
        "choices": [
          "На парковке аэропорта",
          "На своей свадьбе",
          "На фестивале Coachella",
          "В студии звукозаписи"
        ],
        "correct": 2,
        "explanation": "Она сопровождает дочь на фестиваль и там встречает Хейса.",
        "typed": false,
        "reference": "https://www.aboutamazon.com/news/entertainment/idea-of-you-anne-hathaway-prime-video",
        "source": "https://www.aboutamazon.com/news/entertainment/idea-of-you-anne-hathaway-prime-video",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В «Вот это драма!» (2026) с Зендеей и Паттинсоном что стало началом катастрофы перед свадьбой?",
        "choices": [
          "Поиски потерянного кольца",
          "Игра «признайся в худшем поступке»",
          "Драка за букет",
          "Перепутанные паспорта"
        ],
        "correct": 1,
        "explanation": "По описанию Wink, за неделю до свадьбы застольная игра раскрывает неприятный факт.",
        "typed": false,
        "reference": "https://wink.ru/blog/ot-svadebnoy-katastrofy-do-vremennoy-petli-10-romkomov-kotorye-perevernut-predstavlenie-o-lyubvi",
        "source": "https://wink.ru/blog/ot-svadebnoy-katastrofy-do-vremennoy-petli-10-romkomov-kotorye-perevernut-predstavlenie-o-lyubvi",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "С чего начинается история принца Генри и сына президента в «Красном, белом и королевском синем»?",
        "choices": [
          "С разбитого свадебного торта",
          "С сорванного концерта",
          "С перепутанного кольца",
          "С разбитого окна дворца"
        ],
        "correct": 0,
        "explanation": "Amazon в интервью с актёрами описывает сцену с испорченным тортом как начало их пути.",
        "typed": false,
        "reference": "https://www.aboutamazon.com/news/entertainment/red-white-and-royal-blue-prime-video-rom-com",
        "source": "https://www.aboutamazon.com/news/entertainment/red-white-and-royal-blue-prime-video-rom-com",
        "answer": 0
      }
    }
  ],
  "Любовь дороже здравого смысла": [
    {
      "tier": 1,
      "q": {
        "prompt": "Рекордсмен Джованни Вильотто заключил 104 или 105 браков. Что он ни разу не сделал?",
        "choices": [
          "Не произнёс свадебную клятву",
          "Не оформил развод",
          "Не снял обручальное кольцо",
          "Не покинул Италию"
        ],
        "correct": 1,
        "explanation": "Guinness описывает многочисленные браки, заключённые без расторжения предыдущих.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2023/4/worlds-biggest-bigamist-the-sordid-scammer-who-married-105-women-743520",
        "source": "https://www.guinnessworldrecords.com/news/2023/4/worlds-biggest-bigamist-the-sordid-scammer-who-married-105-women-743520",
        "answer": 1
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Японец Яссан уволился и полгода ездил по стране ради предложения. Как он изобразил «Marry me»?",
        "choices": [
          "Нарисовал фразу GPS-маршрутом",
          "Собрал её из чеков",
          "Выжег текст на пляже",
          "Разослал две тысячи открыток"
        ],
        "correct": 0,
        "explanation": "Поездка создала гигантский GPS-рисунок с предложением и сердцем.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2024/6/inside-viral-marriage-proposal-that-saw-japanese-artist-create-largest-gps-drawin-769475",
        "source": "https://www.guinnessworldrecords.com/news/2024/6/inside-viral-marriage-proposal-that-saw-japanese-artist-create-largest-gps-drawin-769475",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В 2023-м 465 пар в одном рекорде одновременно ели что?",
        "choices": [
          "Вафлю с двух сторон",
          "Один кусок торта",
          "Один огромный пельмень",
          "Одну длинную спагеттину на пару"
        ],
        "correct": 3,
        "explanation": "Vapiano устроил массовую имитацию «итальянского поцелуя».",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/commercial/2023/10/sealed-with-a-kiss-465-pairs-break-most-couples-eating-spaghetti-record-760041",
        "source": "https://www.guinnessworldrecords.com/news/commercial/2023/10/sealed-with-a-kiss-465-pairs-break-most-couples-eating-spaghetti-record-760041",
        "answer": 3
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Guinness в июле 2026-го рассказал о бразильской паре, установившей рекорд за 30 секунд. Что Ренато сделал 195 раз?",
        "choices": [
          "Обнялись",
          "Сказали «люблю»",
          "Поцеловал девушку в щёку",
          "Поменялись кольцами"
        ],
        "correct": 2,
        "explanation": "Ренато быстро целовал Найару в щёку; за 30 секунд оценили 195 поцелуев.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/7/brazilian-couple-attempt-to-prove-theyre-best-in-the-world-with-kissing-record",
        "source": "https://www.guinnessworldrecords.com/news/2026/7/brazilian-couple-attempt-to-prove-theyre-best-in-the-world-with-kissing-record",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В феврале 2026-го индийская супружеская пара пробежала марафон. В чём необычность рекорда?",
        "choices": [
          "Оба в свадебных фатах",
          "В традиционных индийских нарядах",
          "Одновременно в одной куртке",
          "Оба босиком с букетами"
        ],
        "correct": 1,
        "explanation": "Рекорд измерял сумму времени супругов, бежавших в традиционной одежде.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/784655-fastest-marathon-dressed-in-traditional-indian-dress-by-a-married-couple",
        "source": "https://www.guinnessworldrecords.com/world-records/784655-fastest-marathon-dressed-in-traditional-indian-dress-by-a-married-couple",
        "answer": 1
      }
    }
  ],
  "Факты, от которых неудобно даже ведущему": [
    {
      "tier": 1,
      "q": {
        "prompt": "В рекордном поцелуе участникам нельзя было делать перерыв на туалет. Как некоторые решали проблему?",
        "choices": [
          "Пили только лёд",
          "Целовались возле туалета",
          "Надевали взрослые подгузники",
          "Менялись местами"
        ],
        "correct": 2,
        "explanation": "Guinness прямо описывает использование подгузников.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "source": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Чем японский комик Mr Cherry открыл просекко в офисе Guinness?",
        "choices": [
          "Локтями",
          "Ягодицами",
          "Ухом",
          "Подбородком"
        ],
        "correct": 1,
        "explanation": "Guinness описал демонстрацию в офисе в июне 2026.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/6/inside-the-hilariously-wild-record-breaking-world-of-mr-cherry",
        "source": "https://www.guinnessworldrecords.com/news/2026/6/inside-the-hilariously-wild-record-breaking-world-of-mr-cherry",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой странный рекорд Guinness существует для команды из двух человек: за минуту они садятся на что?",
        "choices": [
          "Пердящие подушки",
          "Тостеры",
          "Барабаны",
          "Ведра"
        ],
        "correct": 0,
        "explanation": "В официальном списке есть most whoopee cushions sat on за минуту командой из двух.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/records/find-your-record/what-record-are-you-going-to-break",
        "source": "https://www.guinnessworldrecords.com/records/find-your-record/what-record-are-you-going-to-break",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "На аукционе Sotheby’s в ноябре 2025-го скульптуру «America» продали за $12,11 млн. Что это было?",
        "choices": [
          "Золотой унитаз",
          "Серебряная ванна",
          "Бриллиантовая зубная щётка",
          "Мраморная раковина"
        ],
        "correct": 0,
        "explanation": "Полностью рабочая скульптура Маурицио Каттелана из 18-каратного золота.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/world-records/780847-most-expensive-toilet-sold-at-auction",
        "source": "https://www.guinnessworldrecords.com/world-records/780847-most-expensive-toilet-sold-at-auction",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В музейном рекорде Guinness самый длинный известный копролит хищника — окаменевшие экскременты. Какова длина?",
        "choices": [
          "12,2 см",
          "28,1 см",
          "67,5 см",
          "2,4 м"
        ],
        "correct": 2,
        "explanation": "Guinness указывает длину 67,5 см.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "source": "https://www.guinnessworldrecords.com/news/2026/3/whats-the-world-record-for-answering-your-most-googled-questions",
        "answer": 2
      }
    }
  ],
  "Бармен не виноват": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какое название реально есть в официальной карте IBA, хотя в личке звучало бы неприлично?",
        "choices": [
          "Flirt at the Bus Stop",
          "Date in the Elevator",
          "Kiss Behind the Fridge",
          "Sex on the Beach"
        ],
        "correct": 3,
        "explanation": "Sex on the Beach есть в официальном списке коктейлей IBA.",
        "reference": "https://iba-world.com/cocktails/all-cocktails/page/5/",
        "answer": 3
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какой из этих «спальных» коктейлей действительно есть в списке IBA?",
        "choices": [
          "Between the Sheets",
          "Inside the Wardrobe",
          "Under the Pillow",
          "Next to the Slippers"
        ],
        "correct": 0,
        "explanation": "Between the Sheets («между простынями») — официальное название коктейля.",
        "reference": "https://iba-world.com/cocktails/all-cocktails/",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какое из этих дерзких названий реально в официальной карте IBA?",
        "choices": [
          "Naked and Famous",
          "Shy and Wealthy",
          "Single and Dangerous",
          "Hot and Online"
        ],
        "correct": 0,
        "explanation": "Naked and Famous входит в список IBA.",
        "reference": "https://iba-world.com/cocktails/all-cocktails/page/3/",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какое из названий, похожих на анатомию, есть в официальном списке IBA?",
        "choices": [
          "Tiger Tonsil",
          "Penguin Liver",
          "Monkey Gland",
          "Hamster Kidney"
        ],
        "correct": 2,
        "explanation": "Monkey Gland («железа обезьяны») — название классического коктейля.",
        "reference": "https://iba-world.com/cocktails/all-cocktails/page/3/",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой из коктейлей с названием из чёрной комедии действительно признан IBA?",
        "choices": [
          "Zombie Alarm №5",
          "Corpse Reviver №2",
          "Dead Man's Pillow",
          "Graveyard Coffee"
        ],
        "correct": 1,
        "explanation": "В каталоге IBA есть Corpse Reviver #2 — дословно «оживитель мертвеца». Это название, не лечебное средство.",
        "reference": "https://iba-world.com/cocktails/all-cocktails/",
        "answer": 1
      }
    }
  ],
  "Реалити без здравого смысла": [
    {
      "tier": 1,
      "q": {
        "prompt": "В Love Is Blind участники сначала разговаривают и влюбляются через что?",
        "choices": [
          "Телеграм-бота",
          "Маску для сна",
          "Тонированное такси",
          "Стену"
        ],
        "correct": 3,
        "explanation": "На первых свиданиях участники не видят друг друга. Встречаются лично после помолвки.",
        "reference": "https://www.netflix.com/tudum/articles/best-dating-shows",
        "answer": 3
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Что в Too Hot to Handle уменьшает коллективный приз?",
        "choices": [
          "Съеденный десерт",
          "Запрещённая программой интимная близость",
          "Ненадетый микрофон",
          "Опоздание к бассейну"
        ],
        "correct": 1,
        "explanation": "Шоу специально ограничивает поцелуи и интимную близость. Нарушение ведёт к уменьшению приза.",
        "reference": "https://www.netflix.com/tudum/articles/best-dating-shows",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В дейтинг-шоу Age of Attraction 2026 участники могут встречаться, не зная одного важного параметра. Какого?",
        "choices": [
          "Профессии",
          "Точного возраста",
          "Семейной кухни",
          "Любимого жанра кино"
        ],
        "correct": 1,
        "explanation": "В эксперименте участники общаются, не зная возраста друг друга.",
        "typed": false,
        "reference": "https://www.netflix.com/tudum/articles/nick-vanessa-lachey-nick-natalie-joy-viall-interview",
        "source": "https://www.netflix.com/tudum/articles/nick-vanessa-lachey-nick-natalie-joy-viall-interview",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В Dated and Related участники ищут пару на французской вилле, привезя с собой кого?",
        "choices": [
          "Своего любимого барбера",
          "Брата, сестру или другого близкого родственника",
          "Случайного таксиста",
          "Бывшего начальника"
        ],
        "correct": 1,
        "explanation": "Фишка шоу — родственники помогают друг другу искать романтические связи и могут встретить партнёра сами.",
        "reference": "https://www.netflix.com/tudum/articles/best-dating-shows",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В The Ultimatum пары временно расходятся. Что предлагают им устроить вместо привычного свидания?",
        "choices": [
          "Обмен телефонами на неделю",
          "Ремонт в общей квартире",
          "Встречу с бывшими родителями",
          "Пробный брак с другим участником"
        ],
        "correct": 3,
        "explanation": "Идея проекта — испытать разные отношения, а потом решить, вступать ли в брак.",
        "reference": "https://www.netflix.com/tudum/articles/best-dating-shows",
        "answer": 3
      }
    }
  ]
};
export const revisedQualityContexts32:Record<string,Context24>={
  "Свидание: сценарист был пьян": "adult",
  "Кино 18+: дома это не обсуждают": "adult",
  "Онлайн-дейтинг 2026: готовь скрины": "adult",
  "Природа без трусов: ухаживания": "adult",
  "Музей, куда с бабушкой не ходят": "adult",
  "Голливуд: свидание пошло не по плану": "adult",
  "Любовь дороже здравого смысла": "adult",
  "Факты, от которых неудобно даже ведущему": "adult",
  "Бармен не виноват": "adult",
  "Реалити без здравого смысла": "adult"
};
