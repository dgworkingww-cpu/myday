import type {Clue} from "./svoyak.ts";
import type {Context24} from "./local-editorial-24.ts";
export const reservedQualityThemes35=[
  "Геймдев без сна",
  "Плейлист из другой жизни",
  "Старые вещи в новой ленте",
  "Что обсуждали в 2026",
  "Новый год в ленте",
  "Телевизор 31-го",
  "Ёлка и игры",
  "Интернет 2026: авторы и необычные форматы"
];
export const revisedQuality35:Record<string,{tier:number;q:Clue & {correct:number;aliases?:string[];typed?:boolean}}[]>={
  "Декабрь 2026: лента сгорела": [
    {
      "tier": 1,
      "q": {
        "prompt": "Деревенский TikTok: питбайк, газява и хрумки. Что в этом мемном наборе «хрумки»?",
        "choices": [
          "Хрустящие снеки",
          "Бензин",
          "Кепки",
          "Наушники"
        ],
        "correct": 0,
        "explanation": "Декабрьская карточка Memepedia объясняет хрумки как чипсы и другие снеки.",
        "typed": false,
        "reference": "https://memepedia.world/gazyava/",
        "source": "https://memepedia.world/gazyava/",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Декабрьский мем «тупая фрукта»: что, по логике шутки, думает подвешенный банан?",
        "choices": [
          "Что его купили",
          "Что ещё висит на пальме",
          "Что он стал огурцом",
          "Что его забыли в такси"
        ],
        "correct": 1,
        "explanation": "6 декабря бразильский пост о хранении бананов породил эту историю.",
        "typed": false,
        "reference": "https://memepedia.world/tupaya-frukta/",
        "source": "https://memepedia.world/tupaya-frukta/",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Дуров 3 декабря ответил Джо Рогану на дипфейк с гантелями. Как он объяснил вес?",
        "choices": [
          "Это вес для разминки",
          "Это реквизит из пластика",
          "Их держит дублёр",
          "Это гантели подписчика"
        ],
        "correct": 0,
        "explanation": "Цитируемый Memepedia ответ Дурова от 3 декабря шутит про разминочный вес.",
        "typed": false,
        "reference": "https://memepedia.world/durov-v-majke-prezentoval-novostnuyu-lentu-i-vse-zabyli-o-novostyax/",
        "source": "https://memepedia.world/durov-v-majke-prezentoval-novostnuyu-lentu-i-vse-zabyli-o-novostyax/",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Как в ноябрьском TikTok высмеивали парня, который осуждает клубных девушек, но сам в четыре утра едет за такой?",
        "choices": [
          "Мем про бобылей",
          "Мем про нишевых",
          "Мем про грязнулек",
          "Мем про воздуханов"
        ],
        "correct": 2,
        "explanation": "Разбор от 30 ноября: это ирония над противоречивым поведением, не характеристика реальных девушек.",
        "typed": false,
        "reference": "https://memepedia.world/gryaznulki/",
        "source": "https://memepedia.world/gryaznulki/",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой строительный предмет упоминается перед декабрьским танцем под мем «газява»?",
        "choices": [
          "Кирпич",
          "Арматура",
          "Шуруп",
          "Цемент"
        ],
        "correct": 1,
        "explanation": "Memepedia 19 декабря прямо описывает начало ремикса с упоминанием арматуры.",
        "typed": false,
        "reference": "https://memepedia.world/gazyava/",
        "source": "https://memepedia.world/gazyava/",
        "answer": 1
      }
    }
  ],
  "Музыка, из которой выросли мемы 2026": [
    {
      "tier": 1,
      "q": {
        "prompt": "Рэпер Ганвест явился со своим словарём в 2026. Какое слово из настоящего набора?",
        "choices": [
          "Шнейне",
          "Паприка",
          "Шмякси",
          "Грумби"
        ],
        "correct": 0,
        "explanation": "Т—Ж описывает фразы Ганвеста, ставшие самостоятельными интернет-шутками.",
        "typed": false,
        "reference": "https://t-j.ru/best-memes-2026/",
        "source": "https://t-j.ru/best-memes-2026/",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Странные фигурки из обёртки шоколадного Санты пугали TikTok. Как называется одноимённая песня KVINKA?",
        "choices": [
          "Гугу Гага",
          "Сам решу",
          "Пепе",
          "Нишевый"
        ],
        "correct": 0,
        "explanation": "Hi-Tech Mail 20 февраля описывает мем с фольгой; обзор Halva подтверждает песню KVINKA.",
        "typed": false,
        "reference": "https://media.halvacard.ru/entertainment/gugu-gaga-mem",
        "source": "https://media.halvacard.ru/entertainment/gugu-gaga-mem",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто из артистов подстегнул русский ренессанс 6–7 собственным треком весной 2026?",
        "choices": [
          "Gazan",
          "Токсис",
          "Хаски",
          "DJ Бутылыч"
        ],
        "correct": 0,
        "explanation": "Т—Ж связывает весенний тренд с релизом Gazan. Только метаданные.",
        "typed": false,
        "reference": "https://t-j.ru/best-memes-2026/",
        "source": "https://t-j.ru/best-memes-2026/",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Из какого трека Toxi$ разошёлся мем «Возьми телефон, детка»?",
        "choices": [
          "Nobody",
          "Dynasty",
          "Bandana",
          "Суета"
        ],
        "correct": 0,
        "explanation": "Медиалогия 14 декабря связывает мем с фрагментом видео Nobody. Только название композиции.",
        "typed": false,
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "source": "https://www.mlg.ru/ratings/research/15270/",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В мемах про ипотечную жизнь, китайскую машину и аэрогриль какую нейропесню иронично назначили любимой?",
        "choices": [
          "Ты не бойся ночи",
          "Сигма бой",
          "Династия",
          "Малиновая лада"
        ],
        "correct": 0,
        "explanation": "Т—Ж 14 декабря приводит именно эту песню как часть интернет-стереотипа.",
        "typed": false,
        "reference": "https://t-j.ru/best-memes-2026/",
        "source": "https://t-j.ru/best-memes-2026/",
        "answer": 0
      }
    }
  ],
  "Рилсы без контекста: осень 2026": [
    {
      "tier": 1,
      "q": {
        "prompt": "На вирусном ноябрьском фото бабуин скалится так, будто только что услышал что-то неприятное. Это кадр из фильма или…?",
        "choices": [
          "Фотография из зоопарка",
          "Кукла для кино",
          "Грим актёра",
          "Рекламный ИИ-ролик"
        ],
        "correct": 0,
        "explanation": "Фотограф Анастасовски рассказал, что снимок сделан примерно десять лет назад в Скопье.",
        "typed": false,
        "reference": "https://memepedia.world/ozadachennyj-babuin/",
        "source": "https://memepedia.world/ozadachennyj-babuin/",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Мемный Кодзима задумался: почему сериал «Сопрано» называется так, хотя в нём никто не делает что?",
        "choices": [
          "Не поёт",
          "Не готовит",
          "Не водит машину",
          "Не читает газеты"
        ],
        "correct": 0,
        "explanation": "Memepedia приводит именно этот псевдофилософский парадокс с названием сериала.",
        "typed": false,
        "reference": "https://memepedia.world/kodzima-dumaet/",
        "source": "https://memepedia.world/kodzima-dumaet/",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какая осенняя нейросказка обманула зрителей так, что те искали название старого фильма?",
        "choices": [
          "Русалка на автобусе",
          "Кот в панельке",
          "Румпельштильцхен на сеновале",
          "Баба-яга в супермаркете"
        ],
        "correct": 2,
        "explanation": "В августе создательницы НейроФермы опубликовали ИИ-сцену в Instagram; осенью TikTok сделал её танцевальным мемом.",
        "typed": false,
        "reference": "https://memepedia.world/rumpelshtilcxen-tancuyushhij-karlik/",
        "source": "https://memepedia.world/rumpelshtilcxen-tancuyushhij-karlik/",
        "answer": 2
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В осенних мемах «Они что-то добавляют» на картинке сначала был кот, а затем кто?",
        "choices": [
          "Киану Ривз",
          "Джейсон Стейтем",
          "Сильвестр Сталлоне",
          "Джим Керри"
        ],
        "correct": 2,
        "explanation": "Ноябрьская подборка Memepedia описывает переход к фотографии Сталлоне.",
        "typed": false,
        "reference": "https://memepedia.world/glavnye-memy-noyabrya-2026/",
        "source": "https://memepedia.world/glavnye-memy-noyabrya-2026/",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В TikTok-вселенной Зазеркалья сокращение ПВЗ означает необычный вход. Как его расшифровывают?",
        "choices": [
          "Пункт выдачи зарплаты",
          "Портал в Зазеркалье",
          "Путь во дворец зеркал",
          "Переход в зону"
        ],
        "correct": 1,
        "explanation": "Memepedia описывает ПВЗ как порталы в Зазеркалье, через которые попадают в вымышленный мир.",
        "typed": false,
        "reference": "https://memepedia.world/zazerkale/",
        "source": "https://memepedia.world/zazerkale/",
        "answer": 1
      }
    }
  ],
  "Мемы года: не просто слова": [
    {
      "tier": 1,
      "q": {
        "prompt": "Друг пишет «на бизиках». В трендовом сленге 2026 он сообщает что?",
        "choices": [
          "Весь в делах",
          "Снова проспал",
          "Едет в такси",
          "Отключил телефон"
        ],
        "correct": 0,
        "explanation": "РБК 18 декабря приводит значение из годового исследования Яндекса.",
        "typed": false,
        "reference": "https://www.rbc.ru/society/18/12/2026/6b2557ba41c4c2b2a7b16c54?from=main_lines_12",
        "source": "https://www.rbc.ru/society/18/12/2026/6b2557ba41c4c2b2a7b16c54?from=main_lines_12",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "На видео пиббл абсолютно доволен жизнью, хотя вокруг хаос. На чём он катается в весеннем ролике?",
        "choices": [
          "На доске для сёрфинга",
          "На скейте",
          "На чемодане",
          "На мотороллере"
        ],
        "correct": 0,
        "explanation": "Весенний ИИ-ролик с бульдогом на серфе стал мемом о невозмутимости.",
        "typed": false,
        "reference": "https://t-j.ru/best-memes-2026/",
        "source": "https://t-j.ru/best-memes-2026/",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "По итогам поисковых запросов Яндекса за 2026 какой предмет рядом с кроватью попал в десятку мемов?",
        "choices": [
          "Пуфик",
          "Стул",
          "Тумба",
          "Пылесос"
        ],
        "correct": 1,
        "explanation": "РБК 18 декабря цитирует десятку мемов исследования Яндекса.",
        "typed": false,
        "reference": "https://www.rbc.ru/society/18/12/2026/6b2557ba41c4c2b2a7b16c54?from=main_lines_12",
        "source": "https://www.rbc.ru/society/18/12/2026/6b2557ba41c4c2b2a7b16c54?from=main_lines_12",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "С какого языка автоперевод превратил банан в «тупую фрукту»?",
        "choices": [
          "Испанского",
          "Португальского",
          "Английского",
          "Итальянского"
        ],
        "correct": 1,
        "explanation": "Бразильский пост от 6 декабря; ошибка автоперевода с португальского.",
        "typed": false,
        "reference": "https://memepedia.world/tupaya-frukta/",
        "source": "https://memepedia.world/tupaya-frukta/",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какую игру 2004 года в ноябре 2026 снова вспомнили из-за фразы про добавки в воде?",
        "choices": [
          "Portal",
          "Fallout 3",
          "Half-Life 2",
          "Max Payne"
        ],
        "correct": 2,
        "explanation": "Ноябрьский мем основан на реплике начала Half-Life 2; не новый игровой релиз.",
        "typed": false,
        "reference": "https://memepedia.world/glavnye-memy-noyabrya-2026/",
        "source": "https://memepedia.world/glavnye-memy-noyabrya-2026/",
        "answer": 2
      }
    }
  ],
  "Декабрь в ленте: что вообще происходит": [
    {
      "tier": 1,
      "q": {
        "prompt": "На детском фестивале в Химках 22 декабря соцсети обсуждали танец кого?",
        "choices": [
          "Аниматора-ёлки",
          "Снегурочки",
          "Ростового снеговика",
          "Деда Мороза"
        ],
        "correct": 0,
        "explanation": "Москва 24 сообщила 22 декабря 2026 о смешном танце ёлки.",
        "typed": false,
        "reference": "https://www.m24.ru/videos/22122026/978610",
        "source": "https://www.m24.ru/videos/22122026/978610",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Коллега с Севера получил книгу о выращивании культуры, которой нужен тёплый климат. О чём подарок?",
        "choices": [
          "Клюкву",
          "Виноград",
          "Бруснику",
          "Морошку"
        ],
        "correct": 1,
        "explanation": "Леди Mail 7 декабря приводит ответ про книгу по выращиванию винограда для жителя северного региона.",
        "typed": false,
        "reference": "https://vk.company.ru/ru/press/releases/12577/",
        "source": "https://vk.company.ru/ru/press/releases/12577/",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В конце 2026 гигантскую шапку Санты надели на статую какого животного в аквариуме Брансона?",
        "choices": [
          "Акулы",
          "Осьминога",
          "Черепахи",
          "Тюленя"
        ],
        "correct": 1,
        "explanation": "Guinness 2026: праздничная шапка украсила статую осьминога.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/commercial/2026/11/tis-the-record-breaking-season-largest-ever-santa-hat-tops-octopus-at-us-aquarium",
        "source": "https://www.guinnessworldrecords.com/news/commercial/2026/11/tis-the-record-breaking-season-largest-ever-santa-hat-tops-octopus-at-us-aquarium",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В декабре 2026 сладкую фабрику Вилли Вонки воссоздали почти из миллиона чего?",
        "choices": [
          "Сахарных кубиков",
          "Воздушных шаров",
          "Кирпичиков LEGO",
          "Картонных коробок"
        ],
        "correct": 1,
        "explanation": "Guinness 2026: инсталляция из 945321 воздушного шара.",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/12/take-a-tour-of-willy-wonkas-chocolate-factory-recreated-with-almost-one-million-balloons",
        "source": "https://www.guinnessworldrecords.com/news/2026/12/take-a-tour-of-willy-wonkas-chocolate-factory-recreated-with-almost-one-million-balloons",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Киноклассика: почему в рождественских фильмах отказались от белых кукурузных хлопьев вместо снега?",
        "choices": [
          "Пахли ванилью",
          "Слишком громко хрустели",
          "Прилипали к камере",
          "Таяли слишком быстро"
        ],
        "correct": 1,
        "explanation": "Guinness 21 декабря 2026 описывает проблему звука от хлопьев в фильме «Эта прекрасная жизнь».",
        "typed": false,
        "reference": "https://www.guinnessworldrecords.com/news/2026/12/cornflakes-fake-snow-and-its-a-wonderful-life-how-the-holiday-classic-broke-a-record",
        "source": "https://www.guinnessworldrecords.com/news/2026/12/cornflakes-fake-snow-and-its-a-wonderful-life-how-the-holiday-classic-broke-a-record",
        "answer": 1
      }
    }
  ],
  "Новогодний игровой патч 2026": [
    {
      "tier": 1,
      "q": {
        "prompt": "В Winterfest 2026 в Fortnite какой герой «Гриффинов» получил образ Санты?",
        "choices": [
          "Брайан",
          "Стьюи",
          "Питер",
          "Куагмайр"
        ],
        "correct": 2,
        "explanation": "Официальная новость Epic: образ Питера-Санты появился 20 декабря.",
        "typed": false,
        "reference": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "source": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "answer": 2
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "На острове Fortnite в Winterfest 2026 вдвоём можно ездить на каком праздничном транспорте?",
        "choices": [
          "Ледяном скейте",
          "Игрушечной машинке",
          "Летающем чулке",
          "Снеговике"
        ],
        "correct": 1,
        "explanation": "В декабрьском анонсе Epic указан двухместный праздничный Toy Car.",
        "typed": false,
        "reference": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "source": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В обновлении Fortnite Winterfest 2026 гирлянда внезапно стала игровым предметом. Что ею можно сделать?",
        "choices": [
          "Подтянуть соперника",
          "Открыть сундук подарков",
          "Разморозить озеро",
          "Окрасить машину"
        ],
        "correct": 0,
        "explanation": "Epic 17 декабря описывает Chomping Treelights, которые цепляют и подтягивают персонажа.",
        "typed": false,
        "reference": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "source": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой необычный компаньон среди подарков Fortnite Winterfest 2026 называется Snowbud?",
        "choices": [
          "Белый медведь",
          "Снеговичок",
          "Олень",
          "Пингвин"
        ],
        "correct": 1,
        "explanation": "Официальный анонс Epic перечисляет Snowbud, снеговика-спрайта.",
        "typed": false,
        "reference": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "source": "https://www.fortnite.com/news/fortnite-winterfest-2026-theres-snow-place-like-home",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какую игровую награду обещали команде-победителю снежного турнира Minecraft 2026?",
        "choices": [
          "Корону из льда",
          "Плащ чемпиона",
          "Меч из алмаза",
          "Ледяного питомца"
        ],
        "correct": 1,
        "explanation": "Mojang анонсировала Champions Cape для победившей команды.",
        "typed": false,
        "reference": "https://www.minecraft.net/en-us/article/snowball-showdown",
        "source": "https://www.minecraft.net/en-us/article/snowball-showdown",
        "answer": 1
      }
    }
  ],
  "Интернет-абсурд 2026: от осени к декабрю": [
    {
      "tier": 1,
      "q": {
        "prompt": "В нейромеме после парижских интервью какой титул придумали Игорю Синяку?",
        "choices": [
          "Граф",
          "Баронесса",
          "Император",
          "Маркиз"
        ],
        "correct": 1,
        "explanation": "Metro описывает осенний TikTok-мем с альтер эго Баронессы де Синяк.",
        "typed": false,
        "reference": "https://www.metronews.ru/lifestyle/reviews/ot-bluti-fruti-do-kapisko-glavnye-memy-tiktok-oseni-2026-goda-2193691/",
        "source": "https://www.metronews.ru/lifestyle/reviews/ot-bluti-fruti-do-kapisko-glavnye-memy-tiktok-oseni-2026-goda-2193691/",
        "answer": 1
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Из-за какого нелепого объявления времени пользователи пародировали ответное видео блогера Сергея осенью 2026?",
        "choices": [
          "Полночь по Москве",
          "Пять часов по Парижу",
          "Четыре утра по Лондону",
          "Десять вечера по Минску"
        ],
        "correct": 1,
        "explanation": "Metro описывает мемную формулировку времени в пародиях на видео Сергея Григорьева-Апполонова.",
        "typed": false,
        "reference": "https://www.metronews.ru/lifestyle/reviews/ot-bluti-fruti-do-kapisko-glavnye-memy-tiktok-oseni-2026-goda-2193691/",
        "source": "https://www.metronews.ru/lifestyle/reviews/ot-bluti-fruti-do-kapisko-glavnye-memy-tiktok-oseni-2026-goda-2193691/",
        "answer": 1
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Что делает снежный барс с мордой кошки Мэй-Мэй в ноябрьском меме, чтобы привлечь внимание?",
        "choices": [
          "Показывает клыки",
          "Тянет лапу к стеклу",
          "Прячется за хвостом",
          "Машет двумя лапами"
        ],
        "correct": 1,
        "explanation": "В основе гибридной фотографии реальный ирбис Химмель, прижавший лапу к стеклу; Мэй-Мэй — кошка, чьи черты добавили.",
        "typed": false,
        "reference": "https://memepedia.world/snezhnyj-bars-trogaet-lapkoj/",
        "source": "https://memepedia.world/snezhnyj-bars-trogaet-lapkoj/",
        "answer": 1
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В какую ритм-игру по мемным роликам отправили оцифрованную муху в сентябре 2026?",
        "choices": [
          "Just Dance",
          "Dance Central",
          "Beat Saber",
          "Guitar Hero"
        ],
        "correct": 2,
        "explanation": "Memepedia описывает абсурдные игры, в том числе Beat Saber.",
        "typed": false,
        "reference": "https://memepedia.world/mozg-muxi-ocifrovali-i-zastavili-igrat-v-doom-teper-nad-drozofiloj-izdevaetsya-ves-internet/",
        "source": "https://memepedia.world/mozg-muxi-ocifrovali-i-zastavili-igrat-v-doom-teper-nad-drozofiloj-izdevaetsya-ves-internet/",
        "answer": 2
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В Зазеркалье кто знает, где собирать грибы — будто главный навигатор для потерявшихся?",
        "choices": [
          "Сатор Арепыч",
          "Акакий Куролесов",
          "Летописный Артём",
          "Дядюшка Фантасмагор"
        ],
        "correct": 1,
        "explanation": "В описании TikTok-вселенной Memepedia именно Акакий Куролесов знает, где собирать грибы.",
        "typed": false,
        "reference": "https://memepedia.world/zazerkale/",
        "source": "https://memepedia.world/zazerkale/",
        "answer": 1
      }
    }
  ],
  "Мемы без фотошопа": [
    {
      "tier": 1,
      "q": {
        "prompt": "Панч из японского зоопарка прославился с игрушкой. Какой?",
        "choices": [
          "Плюшевый орангутан",
          "Плюшевый медведь",
          "Плюшевый енот",
          "Плюшевый шимпанзе"
        ],
        "correct": 0,
        "explanation": "Панч стал вирусным благодаря плюшевому орангутану, который помогал ему адаптироваться. Это настоящий Панч.",
        "alt": "Обезьянка с игрушкой в зоопарке.",
        "credit": "Punch the Monkey Ichikawa City Zoo 2026 9.png — Daiei Onoguchi | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Punch_the_Monkey_Ichikawa_City_Zoo_2026_9.png",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://riamo.ru/articles/istorii/fa-vatafa-panch-i-mognu-glavnye-memy-2026-goda-kotorye-zapolonili-lentu/",
        "photo": "media/v16/m-496f9e9cd5413a.webp",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Это иллюстрация мема, не сам ролик. Кого в 2026 призывали уважать?",
        "choices": [
          "Пчёлок",
          "Ос",
          "Шмелей",
          "Бабочек"
        ],
        "correct": 0,
        "explanation": "«Кто пчёлок уважает» — мем осени 2026. Снимок пчёл только иллюстрирует фразу, а не взят из ролика.",
        "alt": "Два насекомых на цветке.",
        "credit": "Two bees absorbing pollen from an Iceland poppy in the flower garden of Gyeongju South Korea.jpg — Basile Morin | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Two_bees_absorbing_pollen_from_an_Iceland_poppy_in_the_flower_garden_of_Gyeongju_South_Korea.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "photo": "media/v16/m-d60221032aa0f8.webp",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Как называют интернет-хоррор про такие пустые коридоры?",
        "choices": [
          "Бэкрумс",
          "Лост-медиа",
          "Дримкор",
          "ARG"
        ],
        "correct": 0,
        "explanation": "Бэкрумс — вселенная пустых лиминальных помещений. Это реальный коридор гостиницы, а не кадр из фильма или исходный мем.",
        "alt": "Пустой коридор гостиницы.",
        "credit": "AC Hotel Santiago Costanera Center, liminal.jpg — Basilicofresco | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:AC_Hotel_Santiago_Costanera_Center,_liminal.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "photo": "media/v16/m-be278d495af675.webp",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "На фото игроки Pokémon GO летом 2016-го. Против чего TikTok-пользователи выступали, когда в 2026 запустили Great Meme Reset?",
        "choices": [
          "Коротких вертикальных видео",
          "Нейросетевого брейнрота",
          "Игровых стримов",
          "Школьных мемов"
        ],
        "correct": 1,
        "explanation": "РБК 2026: Great Meme Reset ностальгировал по интернету до брейнрота; фотография 2016 года дана как историческая иллюстрация.",
        "alt": "Люди смотрят в телефоны в парке.",
        "credit": "Pokémon Go Players in Central Park (28355534986).jpg — oinonio from New York City, USA | CC BY-SA 2.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Pok%C3%A9mon_Go_Players_in_Central_Park_(28355534986).jpg",
        "license": "https://creativecommons.org/licenses/by-sa/2.0",
        "reference": "https://www.rbc.ru/life/news/696e33569a7947d8410d4308",
        "photo": "media/v16/m-de17b5a767a8c3.webp",
        "answer": 1
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Фото — не тот самый мем. Какую собачью фразу отметили Brand Analytics в III квартале 2026?",
        "choices": [
          "Вот такие дела, собачка",
          "Собака улыбается",
          "Кто хороший мальчик?",
          "Собакен в шоке"
        ],
        "correct": 0,
        "explanation": "«Вот такие дела, собачка» — мем из рейтинга Brand Analytics за III квартал 2026. Снимок от 20 августа 2026 иллюстрирует его, а не является оригиналом.",
        "alt": "Две собаки выглядывают из багажника.",
        "credit": "Funny dogs in a car's trunk (2026-08-20).jpg — Olgierd Rudak | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Funny_dogs_in_a_car%27s_trunk_(2026-08-20).jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "photo": "media/v16/m-35436c7ee2b6fe.webp",
        "answer": 0
      }
    }
  ],
  "Лица, разлетевшиеся в 2026": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кого Рунет в 2026-м принял за новую версию Курта Кобейна?",
        "choices": [
          "Юру Борисова",
          "Ивана Янковского",
          "Александра Петрова",
          "Данилу Козловского"
        ],
        "correct": 0,
        "explanation": "Юре Борисову фанаты пририсовали волосы Кобейна, а актёр обыграл сравнение. Здесь настоящая фотография с фестиваля в Нью-Йорке, не мемный монтаж.",
        "alt": "Портрет актёра на фестивале.",
        "credit": "Yura Borisov at the 2026 New York Film Festival-37.jpg — Bryan Berlin | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Yura_Borisov_at_the_2026_New_York_Film_Festival-37.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://vkusvill.ru/media/journal/moti-chizkeyk-babuin-i-kola-chem-zapomnilsya-internet-v-2026-godu-chast-2.html",
        "photo": "media/v16/m-f7d82435a2399b.webp",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Про этого актёра шутили, что работу у людей отберёт не ИИ, а он. Кто это?",
        "choices": [
          "Роберт Паттинсон",
          "Том Хиддлстон",
          "Генри Кавилл",
          "Райан Гослинг"
        ],
        "correct": 0,
        "explanation": "Именно Паттинсон стал поводом для шуток о его вездесущности после множества громких премьер. Реальное фото с Венецианского фестиваля в сентябре 2026.",
        "alt": "Актёр на красной дорожке.",
        "credit": "Robert Pattinson Venice Film Festival (3x4 cropped).jpg — Colleen Sturtevant | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Robert_Pattinson_Venice_Film_Festival_(3x4_cropped).jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://www.kommersant.ru/doc/9168735",
        "photo": "media/v16/m-7589e64e4a785f.webp",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кого по версии «Медиалогии» вспоминали по мему с телефонным звонком?",
        "choices": [
          "Toxi$",
          "MACAN",
          "Big Baby Tape",
          "OG Buda"
        ],
        "correct": 0,
        "explanation": "Вирусная фраза связана с исполнением Nobody рэпером Toxi$. Здесь лицензированный кадр интервью Forbes, не исходное видео и без звука песни.",
        "alt": "Молодой артист на интервью.",
        "credit": "Toxis (2026-06-16) (cropped).jpg — Forbes | CC BY 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Toxis_(2026-06-16)_(cropped).jpg",
        "license": "https://creativecommons.org/licenses/by/4.0",
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "photo": "media/v16/m-575b0b8e6d8a53.webp",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Чьё выступление в Далласе в 2026 снято на огромной сцене-шаре, пока в Рунете обсуждали возможный концерт в России?",
        "choices": [
          "Канье Уэста",
          "Дрейка",
          "Трэвиса Скотта",
          "The Weeknd"
        ],
        "correct": 0,
        "explanation": "Реальная фотография выступления Ye в Далласе 7 ноября 2026. Обсуждение его возможного концерта в России — отдельная новостная история; это не кадр из России.",
        "alt": "Фигура артиста на круглой сцене.",
        "credit": "Ye Live in Dallas - General 9.jpg — RTSthestardust | CC0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Ye_Live_in_Dallas_-_General_9.jpg",
        "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "reference": "https://www.rbc.ru/society/14/12/2026/6b200ee46e3d5be97506b035",
        "photo": "media/v16/m-90b79ee0db0565.webp",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Джаафар Джексон в апрельском ролике с попкорном повторил образ дяди из какого клипа?",
        "choices": [
          "Bad",
          "Smooth Criminal",
          "Thriller",
          "Beat It"
        ],
        "correct": 2,
        "explanation": "Апрельская публикация Lux описывает красно-чёрную кожанку из Thriller. Фото — другая фотография актёра.",
        "alt": "Мужчина на публичном мероприятии.",
        "credit": "Jaafar Jackson en 2026 (cropped).jpg — Nicoleon | CC0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Jaafar_Jackson_en_2026_(cropped).jpg",
        "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "reference": "https://lux.fm/ru/kino/plemyannik-dzheksona-povtoril-legendarnyj-mem-s-popkornom-v-to-vremya-kak-bajopik-majkl-bet-rekordy_n222323",
        "photo": "media/v16/m-ac2511900c7704.webp",
        "answer": 2
      }
    }
  ],
  "Интернет 2026: шоу и вирусные кадры": [
    {
      "tier": 1,
      "q": {
        "prompt": "В ноябрьском мемном обзоре вспоминают «Смешариков» и Новый год. Какую реплику Кар-Карыча вернули в ленту?",
        "choices": [
          "Не трогай ёлку",
          "Не сиди на снегу",
          "Не жди подарков",
          "Не открывай окно"
        ],
        "correct": 1,
        "explanation": "Сцена «Куда уходит старый год» с этой репликой есть в старой расшифровке; обзор UCH от 28 ноября 2026 прямо называет её вновь мемной.",
        "typed": false,
        "reference": "https://www.youtube.com/watch?v=BNPHH2QVmK4",
        "source": "https://www.youtube.com/watch?v=BNPHH2QVmK4",
        "answer": 1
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
        "prompt": "В осенних мемах «Делай!» Литвина и Равшана актёров заменяли нейросетью. Где происходит исходная сцена?",
        "choices": [
          "В лифте",
          "На парковке",
          "На стадионе",
          "В метро"
        ],
        "correct": 1,
        "explanation": "Memepedia сентябрьская подборка: Равшан танцует на стоянке, Литвин снимает, Адель выходит из машины.",
        "typed": false,
        "reference": "https://memepedia.world/glavnye-memy-sentyabrya-2026/",
        "source": "https://memepedia.world/glavnye-memy-sentyabrya-2026/",
        "answer": 1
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
export const qualityContexts35:Record<string,Context24>={
  "Декабрь 2026: лента сгорела": "memes",
  "Музыка, из которой выросли мемы 2026": "memes",
  "Рилсы без контекста: осень 2026": "memes",
  "Мемы года: не просто слова": "memes",
  "Декабрь в ленте: что вообще происходит": "holiday",
  "Новогодний игровой патч 2026": "holiday",
  "Интернет-абсурд 2026: от осени к декабрю": "memes",
  "Мемы без фотошопа": "memes",
  "Лица, разлетевшиеся в 2026": "memes",
  "Интернет 2026: шоу и вирусные кадры": "memes"
};
