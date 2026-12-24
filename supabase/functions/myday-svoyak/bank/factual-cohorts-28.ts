// Isolated add-only candidate catalog; does not change older catalogs. Music is metadata only.
import type {Question} from "../engine.ts";
import type {Context24} from "./editorial-24.ts";
export const factualCohorts28:Record<string,{tier:number;q:Question}[]>={
  "Мемы года: ускользающий контекст": [
    {
      "tier": 1,
      "q": {
        "prompt": "Что на самом деле сравнивается в роликах, породивших фразу «И Владу»?",
        "choices": [
          "Размеры порций еды",
          "Размеры квартир",
          "Скорости интернета",
          "Расход бензина"
        ],
        "correct": 0,
        "explanation": "Контраст обычной и огромной порций стал шуткой.",
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "aliases": [
          "Размеры порций еды"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто разговаривает с собакой на мемной картинке, где подводят грустные итоги?",
        "choices": [
          "Медведь",
          "Тигр",
          "Лев",
          "Крокодил"
        ],
        "correct": 1,
        "explanation": "На кадре тигр у борта небольшого бассейна и овчарка.",
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "aliases": [
          "Тигр",
          "Тигр в бассейне"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Из какой песни взялось звучание осеннего мема «хоа хоа хоа»?",
        "choices": [
          "Decode",
          "A Thousand Years",
          "Eyes on Fire",
          "Supermassive Black Hole"
        ],
        "correct": 2,
        "explanation": "В исследовании указан трек Blue Foundation.",
        "reference": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
        "aliases": [
          "Eyes on Fire"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой инструмент изобразил Токсис пальцами вместо ответа на вопрос в вирусном выступлении?",
        "choices": [
          "Барабаны",
          "Гитару",
          "Скрипку",
          "Пианино"
        ],
        "correct": 3,
        "explanation": "Отдельная разновидность мема обыгрывала движение пальцев, будто музыкант играет клавиши.",
        "reference": "https://t-j.ru/best-memes-2026/",
        "source": "https://t-j.ru/best-memes-2026/",
        "aliases": [
          "Пианино",
          "Фортепиано"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какое выдуманное направление присоединяют к «лево» и «право» в меме про третий вариант?",
        "choices": [
          "Блирво",
          "Триан",
          "Порд",
          "Сикнорп"
        ],
        "correct": 0,
        "explanation": "В этой серии блирво означает третье направление и не является настоящим словом.",
        "reference": "https://t-j.ru/pord-verpno-meme/",
        "source": "https://t-j.ru/pord-verpno-meme/",
        "aliases": [
          "Блирво",
          "блирво"
        ],
        "typed": false
      }
    }
  ],
  "Чарты 2026: имена и релизы": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кого VK Музыка назвала артистом 2026 года?",
        "choices": [
          "MACAN",
          "Баста",
          "OG Buda",
          "MAYOT"
        ],
        "correct": 1,
        "explanation": "В итогах VK за период до 29 ноября лидером назван Баста.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "Баста",
          "Василий Вакуленко"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какая артистка записала The Fate of Ophelia?",
        "choices": [
          "Billie Eilish",
          "Lady Gaga",
          "Taylor Swift",
          "Dua Lipa"
        ],
        "correct": 2,
        "explanation": "Трек Taylor Swift попал в десятку Spotify Wrapped 2026.",
        "reference": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "aliases": [
          "Taylor Swift",
          "Тейлор Свифт"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто записал альбом DINASTÍA вместе с Peso Pluma?",
        "choices": [
          "Rauw Alejandro",
          "Bad Bunny",
          "J Balvin",
          "Tito Double P"
        ],
        "correct": 3,
        "explanation": "Это отдельный испаноязычный альбом, не одноимённый русский трек.",
        "reference": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "aliases": [
          "Tito Double P",
          "Тито Дабл Пи"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "С чьим хитом начала 2010-х снова связан тренд о возвращении 2016-го: в мировую десятку TikTok вошла The One That Got Away?",
        "choices": [
          "Katy Perry",
          "Rihanna",
          "Adele",
          "Miley Cyrus"
        ],
        "correct": 0,
        "explanation": "Трек Katy Perry вновь вошёл в мировой список TikTok, хотя вышел задолго до 2026.",
        "reference": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "aliases": [
          "Katy Perry",
          "Кэти Перри"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой трек редакция Spotify, а не статистика стримов, поставила первым в списке лучших песен 2026?",
        "choices": [
          "National Treasures",
          "linknb",
          "brand new chanel$",
          "the cure"
        ],
        "correct": 1,
        "explanation": "Редакционный список от 9 декабря возглавляет Kelela с linknb.",
        "reference": "https://newsroom.spotify.com/2026-12-09/best-songs-of-the-year/",
        "source": "https://newsroom.spotify.com/2026-12-09/best-songs-of-the-year/",
        "aliases": [
          "linknb"
        ],
        "typed": false
      }
    }
  ],
  "Музыкальный 2026: вирусные фиты": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто выпустил End of Beginning, глобальный лидер песен Spotify Wrapped 2026?",
        "choices": [
          "sombr",
          "Noah Kahan",
          "Djo",
          "Dominic Fike"
        ],
        "correct": 2,
        "explanation": "Djo возглавил глобальный список песен Spotify; это не российский чарт.",
        "reference": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "aliases": [
          "Djo",
          "Джо"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто записал вирусную «Династию» вместе с VILLIAN?",
        "choices": [
          "Jakone",
          "MAYOT",
          "Toxi$",
          "madk1d"
        ],
        "correct": 3,
        "explanation": "Оба исполнителя получили награду за трек в итогах VK.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "madk1d",
          "мэдкид",
          "madkid"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой совместный трек Zivert и ICEGERGERT стал фитом года VK?",
        "choices": [
          "Банк",
          "Кредит",
          "Сейф",
          "Кошелёк"
        ],
        "correct": 0,
        "explanation": "Эта композиция победила в номинации совместных треков.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "Банк"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой из треков Ariana Grande возглавил мировой музыкальный рейтинг TikTok 2026?",
        "choices": [
          "we can't be friends",
          "hate that i made you love me",
          "yes, and?",
          "positions"
        ],
        "correct": 1,
        "explanation": "TikTok поставил эту песню первой в своём глобальном и американском списках.",
        "reference": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "aliases": [
          "hate that i made you love me"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как назывался альбом Aarne и Toxi$, получивший «альбом года» именно на премии «Распаковка 2026» Яндекс Музыки?",
        "choices": [
          "ANABIOS",
          "AMEN",
          "SLAANG",
          "MILITANTUM"
        ],
        "correct": 2,
        "explanation": "Эту награду получила их совместная пластинка, не путать с итогами VK Музыки.",
        "reference": "https://www.rbc.ru/life/news/6b01990552f4694672daf287",
        "source": "https://www.rbc.ru/life/news/6b01990552f4694672daf287",
        "aliases": [
          "SLAANG",
          "Slaang"
        ],
        "typed": false
      }
    }
  ],
  "Музыкальный 2026: камбэки и фанаты": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто из артистов вернулся в мировой топ Spotify с Beauty And A Beat?",
        "choices": [
          "Harry Styles",
          "Bruno Mars",
          "Ed Sheeran",
          "Justin Bieber"
        ],
        "correct": 3,
        "explanation": "В итогах Spotify присутствует трек Justin Bieber.",
        "reference": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "aliases": [
          "Justin Bieber",
          "Джастин Бибер"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто получил звание артистки года в VK Музыке 2026?",
        "choices": [
          "Zivert",
          "Мэйби Бэйби",
          "Дора",
          "MONA"
        ],
        "correct": 0,
        "explanation": "Награда сервиса за 2026 год досталась Zivert.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "Zivert",
          "Зиверт"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Как называется альбом ICEGERGERT, все треки которого отметила VK Музыка?",
        "choices": [
          "MILITANTUM",
          "Глаз Бога",
          "ANABIOS",
          "Purosangue"
        ],
        "correct": 1,
        "explanation": "В релизе VK отмечено попадание всех его треков в чарт.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "Глаз Бога",
          "Глаз бога"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой альбом Bad Bunny занял первое место мирового Spotify по итогам 2026 второй год подряд?",
        "choices": [
          "YHLQMDLG",
          "X 100PRE",
          "DeBÍ TiRAR MáS FOToS",
          "Un Verano Sin Ti"
        ],
        "correct": 2,
        "explanation": "Spotify называет его самым прослушиваемым глобальным альбомом 2026.",
        "reference": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-bad-bunny-global-top-artist/",
        "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-bad-bunny-global-top-artist/",
        "aliases": [
          "DeBÍ TiRAR MáS FOToS",
          "Debi Tirar Mas Fotos"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как называется фанатское сообщество KATSEYE, которое TikTok приглашал к челленджам на релиз WILD летом 2026?",
        "choices": [
          "BLINK",
          "ARMY",
          "COER",
          "EYEKONS"
        ],
        "correct": 3,
        "explanation": "Официальный пресс-релиз платформы называет фанатов EYEKONS.",
        "reference": "https://newsroom.tiktok.com/tiktok-celebrates-katseyes-new-ep-wild-with-exclusive-fan-experience?lang=en",
        "source": "https://newsroom.tiktok.com/tiktok-celebrates-katseyes-new-ep-wild-with-exclusive-fan-experience?lang=en",
        "aliases": [
          "EYEKONS",
          "Айконс",
          "Eyekons"
        ],
        "typed": false
      }
    }
  ],
  "Чарты 2026: возвращения в TikTok": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто исполнял Billie Jean, вновь попавшую в мировой топ Spotify 2026?",
        "choices": [
          "Michael Jackson",
          "Stevie Wonder",
          "Lionel Richie",
          "Prince"
        ],
        "correct": 0,
        "explanation": "Песня из каталога Michael Jackson вошла в итоговую десятку.",
        "reference": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
        "aliases": [
          "Michael Jackson",
          "Майкл Джексон"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какой рэпер вернулся к совместному альбому с Бастой после длительного перерыва?",
        "choices": [
          "Хаски",
          "Гуф",
          "MACAN",
          "OG Buda"
        ],
        "correct": 1,
        "explanation": "В итогах VK Музыки отмечено возвращение Басты и Гуфа.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "Гуф"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто стал прорывом года VK Музыки и одним из авторов «Династии»?",
        "choices": [
          "madk1d",
          "Aarne",
          "VILLIAN",
          "SAYAN"
        ],
        "correct": 2,
        "explanation": "VILLIAN получил отдельную награду за прорыв.",
        "reference": "https://vk.company.ru/ru/press/releases/12536/",
        "source": "https://vk.company.ru/ru/press/releases/12536/",
        "aliases": [
          "VILLIAN",
          "Виллиан"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Кто из этих исполнителей указан в первой десятке американского YouTube Shorts 2026 с песней «Life Goes On»?",
        "choices": [
          "Post Malone",
          "Lil Nas X",
          "Tom Odell",
          "Oliver Tree"
        ],
        "correct": 3,
        "explanation": "YouTube поставил этот трек девятым по своей метрике создания Shorts в США.",
        "reference": "https://blog.youtube/culture-and-trends/youtube-2026-top-creators-songs-podcasts-trends/",
        "source": "https://blog.youtube/culture-and-trends/youtube-2026-top-creators-songs-podcasts-trends/",
        "aliases": [
          "Oliver Tree",
          "Оливер Три"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кто вместе с Dave исполнил «Raindance», занявшую второе место в мировом списке TikTok 2026?",
        "choices": [
          "Tems",
          "Doja Cat",
          "Rihanna",
          "SZA"
        ],
        "correct": 0,
        "explanation": "Официальная пара артистов — Dave и Tems.",
        "reference": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
        "aliases": [
          "Tems",
          "Темс"
        ],
        "typed": false
      }
    }
  ],
  "Геймерская лента: от криперов до Pokémon": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой моб Minecraft обычно разрушает твою постройку после тихого шипения?",
        "choices": [
          "Эндермен",
          "Крипер",
          "Житель",
          "Скелет"
        ],
        "correct": 1,
        "explanation": "Крипер приближается и взрывается, повреждая окружение.",
        "reference": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "aliases": [
          "Крипер",
          "Creeper",
          "крипер"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В каком вымышленном штате разворачивается GTA VI?",
        "choices": [
          "Либерти",
          "Северный Янктон",
          "Леонида",
          "Сан-Андреас"
        ],
        "correct": 2,
        "explanation": "Официальное описание указывает штат Леонида.",
        "reference": "https://www.rockstargames.com/VI",
        "source": "https://www.rockstargames.com/VI",
        "aliases": [
          "Леонида",
          "Leonida"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "С каким общим счётом завершилась финальная серия TI2026?",
        "choices": [
          "3:2",
          "2:1",
          "3:0",
          "3:1"
        ],
        "correct": 3,
        "explanation": "В официальном отчёте Valve указан итоговый счёт.",
        "reference": "https://www.dota2.com/newsentry/680759856779493378",
        "source": "https://www.dota2.com/newsentry/680759856779493378",
        "aliases": [
          "3:1"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какого покемона игрок выдаёт за человека в уютном симуляторе Pokémon Pokopia?",
        "choices": [
          "Ditto",
          "Meowth",
          "Pikachu",
          "Eevee"
        ],
        "correct": 0,
        "explanation": "В официальном описании Ditto пробуждается и принимает человеческий облик.",
        "reference": "https://press.pokemon.com/en-AU/Create-Your-Own-Pokemon-Paradise-with-Pokemon-Pokopia-Available-Now",
        "source": "https://press.pokemon.com/en-AU/Create-Your-Own-Pokemon-Paradise-with-Pokemon-Pokopia-Available-Now",
        "aliases": [
          "Ditto",
          "Дитто"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как называется декабрьская часть Expansion Pass для Pokémon Pokopia, добавившая модные аксессуары?",
        "choices": [
          "Mega Dimension",
          "Dazzling Decorations",
          "Isle of Armor",
          "Bubbly Basin"
        ],
        "correct": 1,
        "explanation": "Вторая часть дополнения вышла 9 декабря 2026.",
        "reference": "https://www.pokemon.com/us/news/pokemon-pokopia-expansion-pass-part-2-dazzling-decorations-available-december-9",
        "source": "https://www.pokemon.com/us/news/pokemon-pokopia-expansion-pass-part-2-dazzling-decorations-available-december-9",
        "aliases": [
          "Dazzling Decorations"
        ],
        "typed": false
      }
    }
  ],
  "Игровые миры: герои и студии": [
    {
      "tier": 1,
      "q": {
        "prompt": "Как зовут главную женскую героиню GTA VI?",
        "choices": [
          "Мерседес",
          "Пейдж",
          "Лусия",
          "Эйвери"
        ],
        "correct": 2,
        "explanation": "Rockstar описывает сюжет вокруг Джейсона и Лусии.",
        "reference": "https://www.rockstargames.com/VI",
        "source": "https://www.rockstargames.com/VI",
        "aliases": [
          "Лусия",
          "Lucia",
          "Люсия"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какого высокого моба Minecraft достаточно пристально разглядывать, чтобы он разозлился?",
        "choices": [
          "Слизень",
          "Скелет",
          "Зомби",
          "Эндермен"
        ],
        "correct": 3,
        "explanation": "Эндермен нейтрален до атаки или взгляда.",
        "reference": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "aliases": [
          "Эндермен",
          "Enderman"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В каком режиме Mario Kart World гонки идут через огромную карту на выбывание?",
        "choices": [
          "Knockout Tour",
          "Time Trials",
          "Battle",
          "Free Roam"
        ],
        "correct": 0,
        "explanation": "Разработчики называют так гонки между частями связанного мира.",
        "reference": "https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-18-mario-kart-world-chapter-1/",
        "source": "https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-18-mario-kart-world-chapter-1/",
        "aliases": [
          "Knockout Tour",
          "Тур на выбывание"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Кто получил премию The Game Awards 2026 за лучший экшен, обойдя Onimusha и Saros?",
        "choices": [
          "Ace Combat 8",
          "Phantom Blade Zero",
          "Saros",
          "Gears of War: E-Day"
        ],
        "correct": 1,
        "explanation": "Победителя категории Action организаторы объявили 10 декабря.",
        "reference": "https://thegameawards.com/winners/best-action",
        "source": "https://thegameawards.com/winners/best-action",
        "aliases": [
          "Phantom Blade Zero"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как зовут необычного профессора, который помогает Дитто восстановить поселение в Pokémon Pokopia?",
        "choices": [
          "Oak",
          "Elm",
          "Tangrowth",
          "Sycamore"
        ],
        "correct": 2,
        "explanation": "The Pokémon Company описывает первого помощника как профессора Tangrowth.",
        "reference": "https://press.pokemon.com/en-AU/Create-Your-Own-Pokemon-Paradise-with-Pokemon-Pokopia-Available-Now",
        "source": "https://press.pokemon.com/en-AU/Create-Your-Own-Pokemon-Paradise-with-Pokemon-Pokopia-Available-Now",
        "aliases": [
          "Tangrowth",
          "Professor Tangrowth",
          "Тангроут"
        ],
        "typed": false
      }
    }
  ],
  "Геймеры 2026: CS, Fortnite и инди": [
    {
      "tier": 1,
      "q": {
        "prompt": "На каком движке работает Counter-Strike 2?",
        "choices": [
          "Frostbite",
          "Unreal Engine 5",
          "Unity",
          "Source 2"
        ],
        "correct": 3,
        "explanation": "Официальная страница Valve называет Source 2.",
        "reference": "https://www.counter-strike.net/cs2",
        "source": "https://www.counter-strike.net/cs2",
        "aliases": [
          "Source 2"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Чем обычно расплачиваются у деревенских жителей Minecraft?",
        "choices": [
          "Изумрудами",
          "Алмазами",
          "Золотыми слитками",
          "Камнем"
        ],
        "correct": 0,
        "explanation": "Изумруды используются в торговле с жителями.",
        "reference": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "aliases": [
          "Изумрудами",
          "Изумруд"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой отметки достигает число спасаемых роботов в Astro Bot по описанию PlayStation?",
        "choices": [
          "50",
          "300",
          "100",
          "1000"
        ],
        "correct": 1,
        "explanation": "В описании указано более трёхсот роботов.",
        "reference": "https://www.playstation.com/en-us/games/astro-bot",
        "source": "https://www.playstation.com/en-us/games/astro-bot",
        "aliases": [
          "300",
          "Триста",
          "Более 300"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какую локацию из One Piece перенесли на карту Fortnite Treasure Hunters?",
        "choices": [
          "Листопадная деревня",
          "Школа Невермор",
          "Arlong Park",
          "Коноха"
        ],
        "correct": 2,
        "explanation": "В официальном анонсе назван Arlong Park.",
        "reference": "https://www.fortnite.com/news/fortnite-treasure-hunters-the-greatest-adventure-of-all-time?lang=en-US",
        "source": "https://www.fortnite.com/news/fortnite-treasure-hunters-the-greatest-adventure-of-all-time?lang=en-US",
        "aliases": [
          "Arlong Park"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой из этих дебютов нового инди-разработчика победил на The Game Awards 2026 в категории Best Debut Indie Game?",
        "choices": [
          "Dressmaker",
          "Replaced",
          "Esoteric Ebb",
          "Orbitals"
        ],
        "correct": 3,
        "explanation": "Организаторы игры отметили студию Shapefarm и издателя Kepler.",
        "reference": "https://thegameawards.com/winners/best-debut-indie-game",
        "source": "https://thegameawards.com/winners/best-debut-indie-game",
        "aliases": [
          "Orbitals"
        ],
        "typed": false
      }
    }
  ],
  "Игры без сна: от Dota до Resident Evil": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какая команда выиграла The International 2026 по Dota 2?",
        "choices": [
          "Team Spirit",
          "Team Vision",
          "Team Liquid",
          "Gaimin Gladiators"
        ],
        "correct": 0,
        "explanation": "Valve объявила Team Spirit чемпионом.",
        "reference": "https://www.dota2.com/newsentry/680759856779493378",
        "source": "https://www.dota2.com/newsentry/680759856779493378",
        "aliases": [
          "Team Spirit",
          "Спирит",
          "Тим Спирит"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Как называется режим Mario Kart World, в котором можно ездить по миру без гонки?",
        "choices": [
          "Knockout Tour",
          "Free Roam",
          "Grand Prix",
          "Battle"
        ],
        "correct": 1,
        "explanation": "В режиме Free Roam игроки свободно исследуют связанную карту.",
        "reference": "https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-18-mario-kart-world-chapter-1/",
        "source": "https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-18-mario-kart-world-chapter-1/",
        "aliases": [
          "Free Roam",
          "Свободная езда"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой моб напоминает, что в Minecraft давно не спали?",
        "choices": [
          "Гаст",
          "Крипер",
          "Фантом",
          "Хоглин"
        ],
        "correct": 2,
        "explanation": "Фантомы появляются над игроками, которые долго избегали сна.",
        "reference": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "aliases": [
          "Фантом",
          "Phantom"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой издатель указан рядом с Resident Evil Requiem в списке номинантов на игру года TGA 2026?",
        "choices": [
          "Konami",
          "Bandai Namco",
          "Square Enix",
          "Capcom"
        ],
        "correct": 3,
        "explanation": "Resident Evil Requiem в официальном списке указан за Capcom.",
        "reference": "https://thegameawards.com/winners/game-of-the-year",
        "source": "https://thegameawards.com/winners/game-of-the-year",
        "aliases": [
          "Capcom",
          "Капком"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как зовут покрытого мхом покемона, которого можно встретить в Pokémon Pokopia?",
        "choices": [
          "Mosslax",
          "Peakychu",
          "Smearguru",
          "Bulbasaur"
        ],
        "correct": 0,
        "explanation": "Он представляет собой необычного Snorlax, покрытого мхом.",
        "reference": "https://press.pokemon.com/en-AU/New-Details-Revealed-for-Relaxing-Life-Simulation-Game-Pokemon-Pokopia",
        "source": "https://press.pokemon.com/en-AU/New-Details-Revealed-for-Relaxing-Life-Simulation-Game-Pokemon-Pokopia",
        "aliases": [
          "Mosslax",
          "Мослакс",
          "Мосслакс"
        ],
        "typed": false
      }
    }
  ],
  "Геймерская тусовка: Roblox и Mario": [
    {
      "tier": 1,
      "q": {
        "prompt": "В какой игре Roblox игроки сажают семена и продают урожай?",
        "choices": [
          "Adopt Me!",
          "Grow a Garden",
          "Dress to Impress",
          "Brookhaven"
        ],
        "correct": 1,
        "explanation": "Описание игры рассказывает о выращивании сада.",
        "reference": "https://www.roblox.com/games/126884695634066/Grow-a-Garden",
        "source": "https://www.roblox.com/games/126884695634066/Grow-a-Garden",
        "aliases": [
          "Grow a Garden"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кого Team Spirit обыграла в финале The International 2026?",
        "choices": [
          "Team Liquid",
          "PARIVISION",
          "Team Vision",
          "Natus Vincere"
        ],
        "correct": 2,
        "explanation": "В финале соперником была Team Vision.",
        "reference": "https://www.dota2.com/newsentry/680759856779493378",
        "source": "https://www.dota2.com/newsentry/680759856779493378",
        "aliases": [
          "Team Vision",
          "Вижн"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой предмет помогает оседлать свинью в Minecraft?",
        "choices": [
          "Поводок",
          "Ковёр",
          "Ножницы",
          "Седло"
        ],
        "correct": 3,
        "explanation": "Свинью можно использовать как ездовое животное с седлом.",
        "reference": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "aliases": [
          "Седло"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Среди каких мобов Minecraft встречаются разбойники, вызыватели и поборники?",
        "choices": [
          "Илладжеры",
          "Скелеты",
          "Пиглины",
          "Зомби"
        ],
        "correct": 0,
        "explanation": "Это враждебная группа родственников обычных жителей.",
        "reference": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
        "aliases": [
          "Илладжеры",
          "Illagers",
          "зловреды"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой проект Yacht Club Games стал лучшей независимой игрой The Game Awards 2026?",
        "choices": [
          "Big Walk",
          "Mina the Hollower",
          "Mewgenics",
          "Cairn"
        ],
        "correct": 1,
        "explanation": "В победителях Indie указана Mina the Hollower студии Yacht Club Games.",
        "reference": "https://thegameawards.com/categories/best-independent-game",
        "source": "https://thegameawards.com/categories/best-independent-game",
        "aliases": [
          "Mina the Hollower"
        ],
        "typed": false
      }
    }
  ],
  "Геймерский 2026: brainrot и награды": [
    {
      "tier": 1,
      "q": {
        "prompt": "В какой Roblox-игре виртуальных brainrot-персонажей коллекционируют и забирают у соперников?",
        "choices": [
          "Piggy",
          "Grow a Garden",
          "Steal a Brainrot",
          "Doors"
        ],
        "correct": 2,
        "explanation": "Так описывается механика Steal a Brainrot.",
        "reference": "https://www.roblox.com/games/109983668079237/Steal-a-Brainrot",
        "source": "https://www.roblox.com/games/109983668079237/Steal-a-Brainrot",
        "aliases": [
          "Steal a Brainrot"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто из игроков Team Spirit стал трёхкратным чемпионом TI вместе с Collapse в 2026?",
        "choices": [
          "not_me",
          "Larl",
          "rue",
          "Yatoro"
        ],
        "correct": 3,
        "explanation": "Valve отметила третьи титулы Yatoro и Collapse.",
        "reference": "https://www.dota2.com/newsentry/680759856779493378",
        "source": "https://www.dota2.com/newsentry/680759856779493378",
        "aliases": [
          "Yatoro",
          "Яторо"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какие персонажи God of War появляются в Astro Bot как специальные роботы?",
        "choices": [
          "Кратос и Атрей",
          "Томми и Джоэл",
          "Нейтан и Салли",
          "Соник и Тейлз"
        ],
        "correct": 0,
        "explanation": "PlayStation Blog показывает этих героев.",
        "reference": "https://blog.playstation.com/?p=393169",
        "source": "https://blog.playstation.com/?p=393169",
        "aliases": [
          "Кратос и Атрей"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Как называется знаменитый трофей победителей The International?",
        "choices": [
          "Golden Joystick",
          "Aegis of Champions",
          "Summoner’s Cup",
          "Stanley Cup"
        ],
        "correct": 1,
        "explanation": "Valve вручает победителям Aegis.",
        "reference": "https://www.dota2.com/newsentry/680759856779493378",
        "source": "https://www.dota2.com/newsentry/680759856779493378",
        "aliases": [
          "Aegis of Champions"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какая студия названа разработчиком игры Control Resonant в официальном списке номинантов TGA 2026?",
        "choices": [
          "Rockstar",
          "IO Interactive",
          "Remedy",
          "Capcom"
        ],
        "correct": 2,
        "explanation": "В списке Game of the Year игра указана за Remedy и Annapurna.",
        "reference": "https://thegameawards.com/winners/game-of-the-year",
        "source": "https://thegameawards.com/winners/game-of-the-year",
        "aliases": [
          "Remedy",
          "Remedy Entertainment"
        ],
        "typed": false
      }
    }
  ],
  "Марафон сериалов: громкие лица": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто сыграл Уэнсдэй Аддамс в сериале Netflix?",
        "choices": [
          "Сидни Суини",
          "Эмма Майерс",
          "Милли Бобби Браун",
          "Дженна Ортега"
        ],
        "correct": 3,
        "explanation": "В официальном касте главная роль закреплена за Дженной Ортегой.",
        "reference": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "aliases": [
          "Дженна Ортега",
          "Jenna Ortega"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В каком вымышленном городе разворачивается история «Очень странных дел»?",
        "choices": [
          "Хокинс",
          "Спрингфилд",
          "Джерико",
          "Ривердейл"
        ],
        "correct": 0,
        "explanation": "В официальных материалах Netflix город назван Hawkins.",
        "reference": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
        "source": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
        "aliases": [
          "Хокинс",
          "Hawkins"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Как называется проект Ивана Китаева с Кариной Разумовской и Артёмом Ткаченко?",
        "choices": [
          "Чудо",
          "К себе нежно",
          "Грязные деньги",
          "Коммерсант"
        ],
        "correct": 1,
        "explanation": "Состав опубликован Кинопоиском.",
        "reference": "https://www.kinopoisk.ru/lists/movies/year--2026/",
        "source": "https://www.kinopoisk.ru/lists/movies/year--2026/",
        "aliases": [
          "К себе нежно"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой из этих фильмов принёс Майклу Б. Джордану «Оскар» за главную роль в 2026?",
        "choices": [
          "Marty Supreme",
          "One Battle after Another",
          "Sinners",
          "Blue Moon"
        ],
        "correct": 2,
        "explanation": "Академия отметила Майкла Б. Джордана именно за Sinners.",
        "reference": "https://www.oscars.org/oscars/ceremonies/2026",
        "source": "https://www.oscars.org/oscars/ceremonies/2026",
        "aliases": [
          "Sinners",
          "Грешники"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кто из актёров «Один дома» присоединился к составу Fallout во втором сезоне?",
        "choices": [
          "Дэниел Стерн",
          "Киран Калкин",
          "Джо Пеши",
          "Маколей Калкин"
        ],
        "correct": 3,
        "explanation": "Amazon перечисляет Маколея Калкина среди новых участников второго сезона.",
        "reference": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
        "source": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
        "aliases": [
          "Маколей Калкин",
          "Macaulay Culkin"
        ],
        "typed": false
      }
    }
  ],
  "Сериальные вселенные: секреты и роли": [
    {
      "tier": 1,
      "q": {
        "prompt": "В каком сериале друзья ищут пропавшего Уилла Байерса?",
        "choices": [
          "Очень странные дела",
          "Уэнсдэй",
          "Академия Амбрелла",
          "Ривердейл"
        ],
        "correct": 0,
        "explanation": "Исчезновение Уилла запускает события первого сезона.",
        "reference": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
        "source": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
        "aliases": [
          "Очень странные дела",
          "Stranger Things"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Как называется школа магических изгоев, куда отправляют Уэнсдэй?",
        "choices": [
          "Хогвартс",
          "Невермор",
          "Сальваторе",
          "Хокинс"
        ],
        "correct": 1,
        "explanation": "Учёба Уэнсдэй начинается в академии Nevermore.",
        "reference": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "aliases": [
          "Невермор",
          "Nevermore",
          "академия Невермор"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто в HUNTR/X отвечает за танцы и хореографию?",
        "choices": [
          "Джину",
          "Руми",
          "Мира",
          "Зои"
        ],
        "correct": 2,
        "explanation": "Мира — танцовщица и хореограф.",
        "reference": "https://www.netflix.com/tudum/articles/kpop-demon-hunters-mira-bio",
        "source": "https://www.netflix.com/tudum/articles/kpop-demon-hunters-mira-bio",
        "aliases": [
          "Мира",
          "Mira"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Кого «Оскар» 2026 отметил за исполнение главной женской роли в Hamnet?",
        "choices": [
          "Роуз Бирн",
          "Эмма Стоун",
          "Кейт Хадсон",
          "Джесси Бакли"
        ],
        "correct": 3,
        "explanation": "Актёрскую премию за Hamnet получила Джесси Бакли.",
        "reference": "https://www.oscars.org/oscars/ceremonies/2026",
        "source": "https://www.oscars.org/oscars/ceremonies/2026",
        "aliases": [
          "Джесси Бакли",
          "Jessie Buckley"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кто сыграл загадочную Даму в серебре, оказавшуюся Софи в четвёртом сезоне «Бриджертонов»?",
        "choices": [
          "Йерин Ха",
          "Никола Кохлан",
          "Фиби Дайневор",
          "Симон Эшли"
        ],
        "correct": 0,
        "explanation": "Netflix указывает Йерин Ха как исполнительницу роли Софи.",
        "reference": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
        "source": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
        "aliases": [
          "Йерин Ха",
          "Yerin Ha"
        ],
        "typed": false
      }
    }
  ],
  "Кино и сериалы: герои с двойной жизнью": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой сериал стал самым просматриваемым названием Кинопоиска по итогам 2026?",
        "choices": [
          "Коммерсант",
          "Мажор",
          "Мистер Ноготь",
          "Трешка"
        ],
        "correct": 1,
        "explanation": "В декабрьском отчёте первым указан Мажор.",
        "reference": "https://www.kinopoisk.ru/media/article/4013836/",
        "source": "https://www.kinopoisk.ru/media/article/4013836/",
        "aliases": [
          "Мажор"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какую сверхъестественную природу имеет яркая соседка Уэнсдэй Энид?",
        "choices": [
          "Вампир",
          "Сирена",
          "Оборотень",
          "Горгона"
        ],
        "correct": 2,
        "explanation": "Энид Синклер — оборотень.",
        "reference": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "aliases": [
          "Оборотень",
          "Волчица",
          "werewolf"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какое прозвище носит героиня Милли Бобби Браун в «Очень странных делах»?",
        "choices": [
          "Девять",
          "Семь",
          "Тринадцать",
          "Одиннадцать"
        ],
        "correct": 3,
        "explanation": "Именно так Netflix называет необычную девочку, знакомую друзьям Уилла.",
        "reference": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
        "source": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
        "aliases": [
          "Одиннадцать",
          "Eleven",
          "Оди"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какое прозвище носит персонаж Джейми Кэмпбелла Бауэра в пятом сезоне «Очень странных дел»?",
        "choices": [
          "Векна",
          "Демогоргон",
          "Майнд Флейер",
          "Дарт"
        ],
        "correct": 0,
        "explanation": "В официальном актёрском составе Netflix Бауэр указан в роли Векны.",
        "reference": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
        "source": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
        "aliases": [
          "Векна",
          "Vecna"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как зовут актёра, который сыграл Манки Д. Луффи во втором сезоне игрового One Piece 2026?",
        "choices": [
          "Макэнъю",
          "Иньяки Годой",
          "Джейкоб Ромеро",
          "Тэз Скайлар"
        ],
        "correct": 1,
        "explanation": "Официальный обзор Netflix подписывает Луффи именем Иньяки Годоя.",
        "reference": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
        "source": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
        "aliases": [
          "Иньяки Годой",
          "Iñaki Godoy"
        ],
        "typed": false
      }
    }
  ],
  "На экране: режиссёры и тёмные миры": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто режиссёр фильма Одиссея, вошедшего в список наиболее пересылаемых ссылок Кинопоиска?",
        "choices": [
          "Гай Ричи",
          "Джеймс Кэмерон",
          "Кристофер Нолан",
          "Дени Вильнёв"
        ],
        "correct": 2,
        "explanation": "Кинопоиск связывает проект с Ноланом.",
        "reference": "https://www.kinopoisk.ru/media/article/4013836/",
        "source": "https://www.kinopoisk.ru/media/article/4013836/",
        "aliases": [
          "Кристофер Нолан",
          "Christopher Nolan",
          "Нолан"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какой мультфильм победил в категории полнометражной анимации на «Оскаре» 2026?",
        "choices": [
          "Elio",
          "Arco",
          "Zootopia 2",
          "KPop Demon Hunters"
        ],
        "correct": 3,
        "explanation": "Победитель указан в официальной базе Академии.",
        "reference": "https://www.oscars.org/oscars/ceremonies/2026",
        "source": "https://www.oscars.org/oscars/ceremonies/2026",
        "aliases": [
          "KPop Demon Hunters",
          "Кей-поп-охотницы на демонов",
          "Кейпоп охотницы на демонов"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Как называют жуткую отражённую версию Хокинса в ранних сезонах «Очень странных дел»?",
        "choices": [
          "Изнанка",
          "Чистилище",
          "Мир Теней",
          "Нарния"
        ],
        "correct": 0,
        "explanation": "Так называют тёмное место, связанное с Хокинсом.",
        "reference": "https://www.netflix.com/tudum/articles/stranger-things-5-upside-down-explained",
        "source": "https://www.netflix.com/tudum/articles/stranger-things-5-upside-down-explained",
        "aliases": [
          "Изнанка",
          "Upside Down"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какого персонажа семейства Бриджертонов стал главным героем четвёртого сезона сериала Netflix 2026?",
        "choices": [
          "Колин",
          "Бенедикт",
          "Грегори",
          "Энтони"
        ],
        "correct": 1,
        "explanation": "В четвёртом сезоне история сосредоточена на втором сыне, Бенедикте.",
        "reference": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
        "source": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
        "aliases": [
          "Бенедикт",
          "Benedict Bridgerton"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кого из звёзд «Во все тяжкие» Amazon в июне 2026 объявила среди новых актёров третьего сезона Fallout?",
        "choices": [
          "Брайан Крэнстон",
          "Боб Оденкёрк",
          "Аарон Пол",
          "Дин Норрис"
        ],
        "correct": 2,
        "explanation": "Аарон Пол вошёл в объявленный состав третьего сезона, роль тогда не раскрыли.",
        "reference": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
        "source": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
        "aliases": [
          "Аарон Пол",
          "Aaron Paul"
        ],
        "typed": false
      }
    }
  ],
  "Кино дома: от вампиров до пустоши": [
    {
      "tier": 1,
      "q": {
        "prompt": "Как называется сериал с Юрием Стояновым и Татьяной Догилевой о необычных жителях российского города?",
        "choices": [
          "Русский Зорро",
          "Трудно быть богом",
          "Дети перемен",
          "Вампиры средней полосы"
        ],
        "correct": 3,
        "explanation": "Кинопоиск указывает обоих в составе сериала.",
        "reference": "https://www.kinopoisk.ru/lists/movies/year--2026/?b=released&b=russian&b=top&sort=rating",
        "source": "https://www.kinopoisk.ru/lists/movies/year--2026/?b=released&b=russian&b=top&sort=rating",
        "aliases": [
          "Вампиры средней полосы"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какой документальный проект первым преодолел отметку в миллион подписчиков-зрителей Кинопоиска?",
        "choices": [
          "Следствие вели",
          "Криминальная Россия",
          "Человек и закон",
          "Намедни"
        ],
        "correct": 0,
        "explanation": "Платформа отдельно отметила Следствие вели.",
        "reference": "https://www.kinopoisk.ru/media/article/4013836/",
        "source": "https://www.kinopoisk.ru/media/article/4013836/",
        "aliases": [
          "Следствие вели"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "В каком российском фильме 2026 вместе сыграли Ида Галич и Денис Шведов?",
        "choices": [
          "К себе нежно",
          "Чудо",
          "Холод",
          "Левша"
        ],
        "correct": 1,
        "explanation": "Их имена указаны в карточке Чудо.",
        "reference": "https://www.kinopoisk.ru/lists/movies/year--2026/",
        "source": "https://www.kinopoisk.ru/lists/movies/year--2026/",
        "aliases": [
          "Чудо"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какой город оказывается целью героев второго сезона сериала Fallout?",
        "choices": [
          "Даймонд-сити",
          "Шэйди-Сэндс",
          "Нью-Вегас",
          "Нью-Рино"
        ],
        "correct": 2,
        "explanation": "Prime Video описывает маршрут второго сезона в Нью-Вегас.",
        "reference": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
        "source": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
        "aliases": [
          "Нью-Вегас",
          "New Vegas"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как в «Очень странных делах» зовут малыша-демогоргона, которого Дастин сначала принял за необычного слизня?",
        "choices": [
          "Тодд",
          "Мюррей",
          "Даст",
          "Дарт"
        ],
        "correct": 3,
        "explanation": "Netflix описывает, как питомец Dart оказался маленьким демогоргоном.",
        "reference": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
        "source": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
        "aliases": [
          "Дарт",
          "Dart"
        ],
        "typed": false
      }
    }
  ],
  "Экранные герои и тайные локации": [
    {
      "tier": 1,
      "q": {
        "prompt": "Как называется девичья группа из мультфильма KPop Demon Hunters?",
        "choices": [
          "HUNTR/X",
          "Saja Boys",
          "TWICE",
          "BLACKPINK"
        ],
        "correct": 0,
        "explanation": "HUNTR/X — вымышленная главная группа.",
        "reference": "https://www.netflix.com/tudum/articles/kpop-demon-hunters-cast",
        "source": "https://www.netflix.com/tudum/articles/kpop-demon-hunters-cast",
        "aliases": [
          "HUNTR/X",
          "Huntr X",
          "Хантрикс"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В каком фильме из топа Кинопоиска 2026 сыграли Сидни Суини и Аманда Сайфред?",
        "choices": [
          "Убежище",
          "Горничная",
          "Иллюзия обмана 3",
          "Коммерсант"
        ],
        "correct": 1,
        "explanation": "В итогах платформа указала обеих актрис в Горничной.",
        "reference": "https://www.kinopoisk.ru/media/article/4013836/",
        "source": "https://www.kinopoisk.ru/media/article/4013836/",
        "aliases": [
          "Горничная"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой вид сверхъестественных существ представляет Бьянка в «Уэнсдэй»?",
        "choices": [
          "Ведьма",
          "Вампир",
          "Сирена",
          "Оборотень"
        ],
        "correct": 2,
        "explanation": "По описанию Netflix Бьянка способна влиять на людей голосом.",
        "reference": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
        "aliases": [
          "Сирена"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В какую страну отправился «Оскар» 2026 за международный фильм Sentimental Value?",
        "choices": [
          "Дания",
          "Швеция",
          "Франция",
          "Норвегия"
        ],
        "correct": 3,
        "explanation": "В международной категории Академия указала победителем Норвегию.",
        "reference": "https://www.oscars.org/oscars/ceremonies/2026",
        "source": "https://www.oscars.org/oscars/ceremonies/2026",
        "aliases": [
          "Норвегия",
          "Norway"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой торговый центр в третьем сезоне «Очень странных дел» скрывал под собой секретную базу?",
        "choices": [
          "Starcourt Mall",
          "The Byers Market",
          "Hawkins Plaza",
          "Palace Arcade"
        ],
        "correct": 0,
        "explanation": "Netflix вспоминает операцию под Starcourt Mall как одну из ключевых историй Стива.",
        "reference": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
        "source": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
        "aliases": [
          "Starcourt Mall",
          "Старкорт",
          "Starcourt"
        ],
        "typed": false
      }
    }
  ],
  "Спортивный круг: скорость и финалы": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто стал чемпионом Формулы-1 сезона 2026?",
        "choices": [
          "Джордж Расселл",
          "Кими Антонелли",
          "Льюис Хэмилтон",
          "Макс Ферстаппен"
        ],
        "correct": 1,
        "explanation": "Итоговая таблица F1 ставит Антонелли первым.",
        "reference": "https://www.formula1.com/en/results/2026/drivers",
        "source": "https://www.formula1.com/en/results/2026/drivers",
        "aliases": [
          "Кими Антонелли",
          "Kimi Antonelli",
          "Андреа Кими Антонелли"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какая сборная взяла золото женского хоккея на зимней Олимпиаде 2026?",
        "choices": [
          "Канада",
          "Швеция",
          "США",
          "Финляндия"
        ],
        "correct": 2,
        "explanation": "В отчёте IOC указана сборная США.",
        "reference": "https://stillmed.olympics.com/media/Documents/Olympic-Games/Milano-Cortina-2026/IOC-Marketing-Report-Milano-Cortina-2026.pdf#page=8",
        "source": "https://stillmed.olympics.com/media/Documents/Olympic-Games/Milano-Cortina-2026/IOC-Marketing-Report-Milano-Cortina-2026.pdf#page=8",
        "aliases": [
          "США",
          "Америка",
          "USA"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой счёт был в финале мужского чемпионата мира FIFA 2026 после дополнительного времени?",
        "choices": [
          "2:1",
          "3:2",
          "0:0",
          "1:0"
        ],
        "correct": 3,
        "explanation": "Гол в дополнительное время принёс победу Испании.",
        "reference": "https://www.fifa.com/en/tournaments/mens/worldcup/2026/articles/final-tournament-standings",
        "source": "https://www.fifa.com/en/tournaments/mens/worldcup/2026/articles/final-tournament-standings",
        "aliases": [
          "1:0",
          "1-0",
          "один ноль"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Без единого проигранного чего Мирра Андреева выиграла итоговый турнир WTA 2026?",
        "choices": [
          "Сета",
          "Очка",
          "Подачи",
          "Гейма"
        ],
        "correct": 0,
        "explanation": "Она победила в пяти матчах подряд, не уступив ни одного из десяти сетов.",
        "reference": "https://www.wtatennis.com/news/4609487/follow-live-andreeva-and-svitolina-meet-again-this-time-for-the-fage-wta-finals-title",
        "source": "https://www.wtatennis.com/news/4609487/follow-live-andreeva-and-svitolina-meet-again-this-time-for-the-fage-wta-finals-title",
        "aliases": [
          "Сета"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой тренер выиграл два финала Лиги чемпионов подряд с ПСЖ, включая сезон 2025/26?",
        "choices": [
          "Пеп Гвардиола",
          "Луис Энрике",
          "Карло Анчелотти",
          "Диего Симеоне"
        ],
        "correct": 1,
        "explanation": "В официальном матчином обзоре УЕФА победа связана с Луисом Энрике.",
        "reference": "https://www.uefa.com/news-media/news/02a5-20c02e59f219-15e92acdc717-1000/",
        "source": "https://www.uefa.com/news-media/news/02a5-20c02e59f219-15e92acdc717-1000/",
        "aliases": [
          "Луис Энрике",
          "Luis Enrique"
        ],
        "typed": false
      }
    }
  ],
  "Спортивный 2026: шайбы и мячи": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой клуб получил Кубок Гагарина в мае 2026?",
        "choices": [
          "Ак Барс",
          "СКА",
          "Локомотив Ярославль",
          "Авангард"
        ],
        "correct": 2,
        "explanation": "КХЛ объявила победителем ярославский Локомотив.",
        "reference": "https://www.khl.ru/news/2026/05/21/562745.html",
        "source": "https://www.khl.ru/news/2026/05/21/562745.html",
        "aliases": [
          "Локомотив Ярославль",
          "Локомотив",
          "Ярославский Локомотив"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто занял второе место в личном зачёте Формулы-1 2026?",
        "choices": [
          "Шарль Леклер",
          "Джордж Расселл",
          "Кими Антонелли",
          "Макс Ферстаппен"
        ],
        "correct": 3,
        "explanation": "Второй в официальном зачёте — Ферстаппен.",
        "reference": "https://www.formula1.com/en/results/2026/drivers",
        "source": "https://www.formula1.com/en/results/2026/drivers",
        "aliases": [
          "Макс Ферстаппен",
          "Max Verstappen"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто из игроков Локомотива оформил дубль в решающей игре за Кубок Гагарина 2026?",
        "choices": [
          "Егор Сурин",
          "Даниил Исаев",
          "Максим Шалунов",
          "Александр Радулов"
        ],
        "correct": 0,
        "explanation": "КХЛ сообщает о дубле Сурина.",
        "reference": "https://www.khl.ru/news/2026/05/21/562745.html",
        "source": "https://www.khl.ru/news/2026/05/21/562745.html",
        "aliases": [
          "Егор Сурин"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Кто выиграл «Золотой мяч» мужского чемпионата мира FIFA 2026, то есть награду лучшему игроку самого турнира?",
        "choices": [
          "Килиан Мбаппе",
          "Родри",
          "Лионель Месси",
          "Ферран Торрес"
        ],
        "correct": 1,
        "explanation": "FIFA назвала Родри лучшим игроком турнира; не путать с ежегодной футбольной премией.",
        "reference": "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/award-winners",
        "source": "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/award-winners",
        "aliases": [
          "Родри",
          "Rodri"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кого Мирра Андреева обыграла в финале Roland Garros 2026, взяв первый взрослый титул Большого шлема?",
        "choices": [
          "Ига Швёнтек",
          "Арина Соболенко",
          "Мая Хвалиньска",
          "Кори Гауфф"
        ],
        "correct": 2,
        "explanation": "WTA указывает победу Андреевой над Маей Хвалиньской в двух сетах.",
        "reference": "https://www.wtatennis.com/news/4515090/mirras-moment-andreeva-conquers-roland-garros-for-first-grand-slam-title",
        "source": "https://www.wtatennis.com/news/4515090/mirras-moment-andreeva-conquers-roland-garros-for-first-grand-slam-title",
        "aliases": [
          "Мая Хвалиньска",
          "Maja Chwalinska"
        ],
        "typed": false
      }
    }
  ],
  "Гаджеты: интерфейсы и фичи": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой официальный бот Telegram используется для создания собственных ботов?",
        "choices": [
          "BotMaster",
          "BotKing",
          "ChatFather",
          "BotFather"
        ],
        "correct": 3,
        "explanation": "Telegram рекомендует официальный инструмент BotFather.",
        "reference": "https://telegram.org/faq",
        "source": "https://telegram.org/faq",
        "aliases": [
          "BotFather",
          "@BotFather",
          "Ботфазер"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Как в Discord называют раздел, где можно общаться голосом?",
        "choices": [
          "Voice Channel",
          "Server Tag",
          "Spoiler Channel",
          "Text Channel"
        ],
        "correct": 0,
        "explanation": "Голосовой канал предназначен для голосового общения.",
        "reference": "https://support.discord.com/hc/en-us/articles/19583625604887-Voice-Channels-FAQs",
        "source": "https://support.discord.com/hc/en-us/articles/19583625604887-Voice-Channels-FAQs",
        "aliases": [
          "Voice Channel",
          "Голосовой канал"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Что позволяет сохранить серию занятий Duolingo при пропущенном дне?",
        "choices": [
          "Изменение языка",
          "Заморозка серии",
          "Вход друга",
          "Новый аватар"
        ],
        "correct": 1,
        "explanation": "Так работает специальный защитный предмет серии.",
        "reference": "https://www.duolingo.com/help/what-is-a-streak",
        "source": "https://www.duolingo.com/help/what-is-a-streak",
        "aliases": [
          "Заморозка серии",
          "Streak Freeze"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Насколько сильнее, по заявлению Apple, AirPods 5 подавляют внешний шум по сравнению с AirPods 4 с ANC?",
        "choices": [
          "В три раза больше",
          "Без изменений",
          "До 50% больше подавленного внешнего шума",
          "До 10% больше"
        ],
        "correct": 2,
        "explanation": "Речь о заявлении Apple в пресс-релизе, а не измерении всех условий.",
        "reference": "https://www.apple.com/ca/newsroom/2026/09/apple-introduces-airpods-5-with-best-in-class-open-ear-active-noise-cancellation/",
        "source": "https://www.apple.com/ca/newsroom/2026/09/apple-introduces-airpods-5-with-best-in-class-open-ear-active-noise-cancellation/",
        "aliases": [
          "До 50% больше подавленного внешнего шума",
          "До 50%",
          "50 процентов"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой сервис напомнил пользователям в итогах 2026, что фоновый белый шум входит в минуты прослушивания, но не влияет на музыкальный вкус?",
        "choices": [
          "VK Видео",
          "Discord",
          "YouTube Shorts",
          "Spotify"
        ],
        "correct": 3,
        "explanation": "Spotify подробно расписал это ограничение правил Wrapped 2026.",
        "reference": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
        "source": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
        "aliases": [
          "Spotify"
        ],
        "typed": false
      }
    }
  ],
  "Приложения и гаджеты 2026": [
    {
      "tier": 1,
      "q": {
        "prompt": "Как называется маленькое приложение, открывающееся внутри Telegram без отдельной установки?",
        "choices": [
          "Mini App",
          "Облачная папка",
          "Секретный чат",
          "Стикерпак"
        ],
        "correct": 0,
        "explanation": "Telegram поддерживает мини-приложения сторонних разработчиков.",
        "reference": "https://telegram.org/faq",
        "source": "https://telegram.org/faq",
        "aliases": [
          "Mini App",
          "Мини-приложение",
          "мини апп"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какой телефон получил награду за инновацию благодаря вращающемуся кольцу объектива Leica?",
        "choices": [
          "Samsung Galaxy Z Fold8",
          "Xiaomi 17 Ultra Leica Edition",
          "Honor Robot Phone",
          "Huawei Mate XT2"
        ],
        "correct": 1,
        "explanation": "В голосовании отметили специальную Leica Edition.",
        "reference": "https://vk.company.ru/ru/press/releases/12589/",
        "source": "https://vk.company.ru/ru/press/releases/12589/",
        "aliases": [
          "Xiaomi 17 Ultra Leica Edition"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой процессор Apple указала для iPhone 18 Pro осенью 2026 года?",
        "choices": [
          "A19 Pro",
          "M5",
          "A20 Pro",
          "A18 Pro"
        ],
        "correct": 2,
        "explanation": "В официальном анонсе указан чип A20 Pro.",
        "reference": "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
        "source": "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
        "aliases": [
          "A20 Pro"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какое название Apple дала функции фронтальной камеры Duo, автоматически подбирающей ориентацию селфи?",
        "choices": [
          "Night Shift",
          "True Tone",
          "Portrait Lighting",
          "Center Stage"
        ],
        "correct": 3,
        "explanation": "Камера Center Stage автоматически меняет ориентацию кадра.",
        "reference": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
        "source": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
        "aliases": [
          "Center Stage"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какую комбинацию цифровых объектов Telegram представил в июле 2026 под названием Communities?",
        "choices": [
          "Несколько групп, каналов и ботов",
          "Только истории",
          "Только платные подписки",
          "Только личные чаты"
        ],
        "correct": 0,
        "explanation": "Telegram описал Communities как связки групп, каналов и ботов.",
        "reference": "https://telegram.org/blog/communities-editor-invisible-messages",
        "source": "https://telegram.org/blog/communities-editor-invisible-messages",
        "aliases": [
          "Несколько групп, каналов и ботов",
          "Группы каналы боты"
        ],
        "typed": false
      }
    }
  ],
  "Большой экран, секретный чат": [
    {
      "tier": 1,
      "q": {
        "prompt": "Как Apple назвала эффект полупрозрачных переливающихся элементов интерфейса в iOS 26?",
        "choices": [
          "Glass UI",
          "Liquid Glass",
          "Material You",
          "Fluent Design"
        ],
        "correct": 1,
        "explanation": "Apple объявила дизайн Liquid Glass в июне 2025 года.",
        "reference": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
        "source": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
        "aliases": [
          "Liquid Glass",
          "Жидкое стекло"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Что в Telegram специально использует сквозное шифрование один на один?",
        "choices": [
          "Общие группы",
          "Любой бот",
          "Секретные чаты",
          "Публичные каналы"
        ],
        "correct": 2,
        "explanation": "Секретные чаты отличаются от обычных облачных диалогов.",
        "reference": "https://telegram.org/faq",
        "source": "https://telegram.org/faq",
        "aliases": [
          "Секретные чаты",
          "Secret Chats",
          "секретный чат"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какой необычный смартфон из награждённых получил складывающуюся в три части конструкцию?",
        "choices": [
          "iPhone 18 Pro Max",
          "Xiaomi 17 Ultra",
          "Honor Robot Phone",
          "Huawei Mate XT2"
        ],
        "correct": 3,
        "explanation": "Mate XT2 отмечен среди инноваций за тройную конструкцию.",
        "reference": "https://vk.company.ru/ru/press/releases/12589/",
        "source": "https://vk.company.ru/ru/press/releases/12589/",
        "aliases": [
          "Huawei Mate XT2"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В каком формате iPhone Duo позволяет открыть рядом два приложения на большом экране?",
        "choices": [
          "Split View",
          "CarPlay",
          "Focus Mode",
          "Stage Manager"
        ],
        "correct": 0,
        "explanation": "Apple называет разделённый экран одной из механик складного Duo.",
        "reference": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
        "source": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
        "aliases": [
          "Split View"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какую новую анонимную механику сопоставления двух слушателей из разных стран Spotify представил в Wrapped 2026?",
        "choices": [
          "Spotify Canvas",
          "Audio Twin",
          "Blend",
          "Group Session"
        ],
        "correct": 1,
        "explanation": "Новинка подбирает другого слушателя с похожим необычным предпочтением и предлагает песни.",
        "reference": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
        "source": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
        "aliases": [
          "Audio Twin",
          "Аудиодвойник"
        ],
        "typed": false
      }
    }
  ],
  "Технологии, которые уже вокруг": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой смартфон победил в категории флагманов читательского голосования Hi-Tech Mail 2026?",
        "choices": [
          "Xiaomi 18 Pro Max",
          "Google Pixel 11 Pro",
          "Samsung Galaxy S26 Ultra",
          "iPhone 18 Pro Max"
        ],
        "correct": 2,
        "explanation": "Это результат голосования читателей, не лабораторный тест.",
        "reference": "https://vk.company.ru/ru/press/releases/12589/",
        "source": "https://vk.company.ru/ru/press/releases/12589/",
        "aliases": [
          "Samsung Galaxy S26 Ultra"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Что создаст Telegram, если запланировать отправку сообщения самому себе в «Избранное»?",
        "choices": [
          "Реакция",
          "Стикер",
          "Опрос",
          "Напоминание"
        ],
        "correct": 3,
        "explanation": "Оно появляется в выбранное время как напоминание.",
        "reference": "https://translated.telegram.org/faq",
        "source": "https://translated.telegram.org/faq",
        "aliases": [
          "Напоминание",
          "Reminder"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какая российская умная колонка выиграла народное голосование Hi-Tech Mail 2026?",
        "choices": [
          "Яндекс Станция 3",
          "VK Капсула",
          "СберBoom",
          "Яндекс Станция Лайт"
        ],
        "correct": 0,
        "explanation": "Станция 3 отмечена в соответствующей категории.",
        "reference": "https://vk.company.ru/ru/press/releases/12589/",
        "source": "https://vk.company.ru/ru/press/releases/12589/",
        "aliases": [
          "Яндекс Станция 3"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Как называются новые месячные подробности прослушивания отдельных песен и артистов в Spotify Wrapped 2026?",
        "choices": [
          "Jam",
          "Listening Receipts",
          "Release Radar",
          "Daily Mix"
        ],
        "correct": 1,
        "explanation": "Это отдельный блок с более детальной статистикой внутри Wrapped.",
        "reference": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
        "source": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
        "aliases": [
          "Listening Receipts"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как называется фирменная функция Apple, которая позволяет iPhone Duo служить виджетом или фоторамкой даже без зарядки?",
        "choices": [
          "Center Stage",
          "Always-On Display",
          "StandBy",
          "AirPlay"
        ],
        "correct": 2,
        "explanation": "Производитель уточняет, что StandBy доступен на внутреннем и внешнем экране Duo без зарядки.",
        "reference": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
        "source": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
        "aliases": [
          "StandBy",
          "Режим ожидания"
        ],
        "typed": false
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
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Что ВКонтакте позволила делать с видео жестом двух пальцев после декабрьского редизайна?",
        "choices": [
          "Приближать изображение",
          "Менять скорость",
          "Переключать профиль",
          "Отключать звук"
        ],
        "correct": 0,
        "explanation": "Обновлённый интерфейс получил масштабирование видео.",
        "reference": "https://vk.company.ru/ru/press/releases/12539/",
        "source": "https://vk.company.ru/ru/press/releases/12539/",
        "aliases": [
          "Приближать изображение"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Где в новом дизайне VK можно было переключиться на прежний интерфейс?",
        "choices": [
          "В комментариях",
          "В настройках",
          "В поиске друзей",
          "В списке музыки"
        ],
        "correct": 1,
        "explanation": "На старте перехода переключатель оставили в настройках.",
        "reference": "https://vk.company.ru/ru/press/releases/12539/",
        "source": "https://vk.company.ru/ru/press/releases/12539/",
        "aliases": [
          "В настройках"
        ],
        "typed": false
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
        "typed": false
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
        "typed": false
      }
    }
  ],
  "Интернет 2026: авторы и необычные форматы": [
    {
      "tier": 1,
      "q": {
        "prompt": "Кто из авторов игровых видео оказался среди лидеров по времени просмотра VK Видео за 2026?",
        "choices": [
          "Куплинов",
          "Ильдар Автоподбор",
          "Дудь",
          "Сергей Минаев"
        ],
        "correct": 0,
        "explanation": "Куплинов входит в список авторов года по времени просмотра.",
        "reference": "https://vk.company.ru/ru/press/releases/12594/",
        "source": "https://vk.company.ru/ru/press/releases/12594/",
        "aliases": [
          "Куплинов",
          "Дмитрий Куплинов",
          "Kuplinov"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какая пара футбольных медиа-команд собрала зрителей на финале WINLINE Кубка Медиалиги?",
        "choices": [
          "ЦСКА и Локомотив",
          "ФК 10 и 2DROTS",
          "Амкал и Родина Медиа",
          "Спартак и Динамо"
        ],
        "correct": 1,
        "explanation": "VK Видео отметила именно финал между ФК 10 и 2DROTS.",
        "reference": "https://vk.company.ru/ru/press/releases/12594/",
        "source": "https://vk.company.ru/ru/press/releases/12594/",
        "aliases": [
          "ФК 10 и 2DROTS"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Откуда оказался зритель-рекордсмен VK Видео, посмотревший больше 141 дня контента?",
        "choices": [
          "Казань",
          "Тверь",
          "Ярославль",
          "Пермь"
        ],
        "correct": 2,
        "explanation": "Город рекордсмена указан в годовом отчёте; личность не раскрыта.",
        "reference": "https://vk.company.ru/ru/press/releases/12594/",
        "source": "https://vk.company.ru/ru/press/releases/12594/",
        "aliases": [
          "Ярославль"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Какая вещь стала самостоятельной темой YouTube США 2026 благодаря мягким фигуркам, которые мнут в роликах?",
        "choices": [
          "Slime",
          "Labubu",
          "Pop it",
          "Squishy"
        ],
        "correct": 3,
        "explanation": "Платформа включила Squishy в список трендовых тем американского сегмента.",
        "reference": "https://blog.youtube/culture-and-trends/youtube-2026-top-creators-songs-podcasts-trends/",
        "source": "https://blog.youtube/culture-and-trends/youtube-2026-top-creators-songs-podcasts-trends/",
        "aliases": [
          "Squishy",
          "Сквиши"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Под каким названием VK Музыка запустила в декабре 2026 шоу, где артисты неожиданно приходят к слушателям домой?",
        "choices": [
          "Слушай, кто пришёл!",
          "Минаев Live",
          "Топ-слушатель",
          "Музыка без пауз"
        ],
        "correct": 0,
        "explanation": "Это название программы, посвящённой персональным итогам года.",
        "reference": "https://vk.company.ru/ru/press/releases/12583/",
        "source": "https://vk.company.ru/ru/press/releases/12583/",
        "aliases": [
          "Слушай, кто пришёл!",
          "Слушай кто пришёл"
        ],
        "typed": false
      }
    }
  ],
  "Автотусовка: цвет, мощность, спорт": [
    {
      "tier": 1,
      "q": {
        "prompt": "На какой серийной модели впервые появился фирменный логотип BMW M?",
        "choices": [
          "BMW M5 E28",
          "BMW M1",
          "BMW 2002 Turbo",
          "BMW M3 E30"
        ],
        "correct": 1,
        "explanation": "BMW M указывает M1 1978 года.",
        "reference": "https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html",
        "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html",
        "aliases": [
          "BMW M1",
          "M1"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какое название носит классический жёлтый оттенок BMW M?",
        "choices": [
          "Macao Blue",
          "Oxford Green",
          "Dakar Yellow",
          "Estoril Blue"
        ],
        "correct": 2,
        "explanation": "BMW M перечисляет Dakar Yellow среди знаковых окрасок.",
        "reference": "https://www.bmw-m.com/en/topics/magazine-article-pool/classic-bmw-m-paint-finishes.html",
        "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/classic-bmw-m-paint-finishes.html",
        "aliases": [
          "Dakar Yellow"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какая модель LADA стала основой седана Iskra TMS для фирменного кубка?",
        "choices": [
          "Vesta",
          "Granta",
          "Azimut",
          "Iskra"
        ],
        "correct": 3,
        "explanation": "Спортивный седан указан как Iskra TMS.",
        "reference": "https://www.lada.ru/",
        "source": "https://www.lada.ru/",
        "aliases": [
          "Iskra"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Сколько цилиндров в атмосферном двигателе Bugatti Tourbillon, разработанном с участием Cosworth?",
        "choices": [
          "16",
          "12",
          "10",
          "8"
        ],
        "correct": 0,
        "explanation": "В Tourbillon применён атмосферный V16 вместо прежнего W16.",
        "reference": "https://newsroom.bugatti.com/en/press-releases/the-bugatti-tourbillon-an-automotive-icon-pour-leternite",
        "source": "https://newsroom.bugatti.com/en/press-releases/the-bugatti-tourbillon-an-automotive-icon-pour-leternite",
        "aliases": [
          "16",
          "V16"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как называется гоночный симулятор, для которого Xiaomi официально объявила дебют SU7 Ultra?",
        "choices": [
          "Forza Horizon 5",
          "Gran Turismo 7",
          "Assetto Corsa",
          "Need for Speed Unbound"
        ],
        "correct": 1,
        "explanation": "Это первый автомобиль Xiaomi, объявленный для серии Gran Turismo.",
        "reference": "https://www.mi.com/za/discover/article?id=5135",
        "source": "https://www.mi.com/za/discover/article?id=5135",
        "aliases": [
          "Gran Turismo 7",
          "GT7"
        ],
        "typed": false
      }
    }
  ],
  "Автотусовка: легенды и электрички": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой культовый Nissan завершил выпуск поколения R35 в 2025 году?",
        "choices": [
          "350Z",
          "Silvia",
          "GT-R",
          "Skyline R34"
        ],
        "correct": 2,
        "explanation": "Nissan официально попрощался с GT-R R35.",
        "reference": "https://global.nissannews.com/en/releases/nissan-bids-fond-farewell-to-r35-gt-r-as-final-vehicle-rolls-off-the-line",
        "source": "https://global.nissannews.com/en/releases/nissan-bids-fond-farewell-to-r35-gt-r-as-final-vehicle-rolls-off-the-line",
        "aliases": [
          "GT-R"
        ],
        "typed": false
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Какой цвет находился между голубым и красным в первоначальной трёхцветной эмблеме BMW M?",
        "choices": [
          "Серый",
          "Зелёный",
          "Белый",
          "Фиолетовый"
        ],
        "correct": 3,
        "explanation": "BMW описывает первоначальное сочетание цветов.",
        "reference": "https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html",
        "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html",
        "aliases": [
          "Фиолетовый"
        ],
        "typed": false
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Как называется классический синий металлик BMW M, известный с 1992 года?",
        "choices": [
          "Estoril Blue",
          "Imola Red",
          "Dakar Yellow",
          "Alpine White"
        ],
        "correct": 0,
        "explanation": "BMW M приводит Estoril Blue как классический оттенок.",
        "reference": "https://www.bmw-m.com/en/topics/magazine-article-pool/classic-bmw-m-paint-finishes.html",
        "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/classic-bmw-m-paint-finishes.html",
        "aliases": [
          "Estoril Blue"
        ],
        "typed": false
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Как Hyundai назвала электронную имитацию переключения передач в IONIQ 5 N?",
        "choices": [
          "N Launch Control",
          "N e-Shift",
          "N Pedal",
          "N Race"
        ],
        "correct": 1,
        "explanation": "Электронная система симулирует работу восьмиступенчатой коробки для обратной связи.",
        "reference": "https://www.hyundai.com/worldwide/en/newsroom/detail/0000000811?category=product&topic=product-n",
        "source": "https://www.hyundai.com/worldwide/en/newsroom/detail/0000000811?category=product&topic=product-n",
        "aliases": [
          "N e-Shift"
        ],
        "typed": false
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какая фирма помогла Bugatti разработать новый V16 для Tourbillon?",
        "choices": [
          "AMG",
          "Pininfarina",
          "Cosworth",
          "Brembo"
        ],
        "correct": 2,
        "explanation": "Bugatti называет Cosworth партнёром по разработке двигателя.",
        "reference": "https://newsroom.bugatti.com/en/press-releases/the-bugatti-tourbillon-an-automotive-icon-pour-leternite",
        "source": "https://newsroom.bugatti.com/en/press-releases/the-bugatti-tourbillon-an-automotive-icon-pour-leternite",
        "aliases": [
          "Cosworth",
          "Косуорт"
        ],
        "typed": false
      }
    }
  ]
};
export const factualCohortContexts28:Record<string,Context24>={
  "Мемы года: ускользающий контекст": "memes",
  "Чарты 2026: имена и релизы": "party",
  "Музыкальный 2026: вирусные фиты": "party",
  "Музыкальный 2026: камбэки и фанаты": "party",
  "Чарты 2026: возвращения в TikTok": "party",
  "Геймерская лента: от криперов до Pokémon": "party",
  "Игровые миры: герои и студии": "party",
  "Геймеры 2026: CS, Fortnite и инди": "party",
  "Игры без сна: от Dota до Resident Evil": "party",
  "Геймерская тусовка: Roblox и Mario": "party",
  "Геймерский 2026: brainrot и награды": "party",
  "Марафон сериалов: громкие лица": "party",
  "Сериальные вселенные: секреты и роли": "party",
  "Кино и сериалы: герои с двойной жизнью": "party",
  "На экране: режиссёры и тёмные миры": "party",
  "Кино дома: от вампиров до пустоши": "party",
  "Экранные герои и тайные локации": "party",
  "Спортивный круг: скорость и финалы": "party",
  "Спортивный 2026: шайбы и мячи": "party",
  "Гаджеты: интерфейсы и фичи": "party",
  "Приложения и гаджеты 2026": "party",
  "Большой экран, секретный чат": "party",
  "Технологии, которые уже вокруг": "party",
  "Интернет 2026: шоу и вирусные кадры": "memes",
  "Интернет 2026: авторы и необычные форматы": "memes",
  "Автотусовка: цвет, мощность, спорт": "party",
  "Автотусовка: легенды и электрички": "party"
};
export const factualCohortEvidence28={
  "b13-sv-131": {
    "theme": "Мемы года: ускользающий контекст",
    "category": "Мемы 2026",
    "tier": 1,
    "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.5,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-012": {
    "theme": "Мемы года: ускользающий контекст",
    "category": "Мемы 2026",
    "tier": 2,
    "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
    "checkedAt": "2026-12-24",
    "period": "2026 Q3",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-130": {
    "theme": "Мемы года: ускользающий контекст",
    "category": "Мемы 2026",
    "tier": 3,
    "source": "https://brandanalytics.ru/blog/top-memes-q3-2026",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.5,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-021": {
    "theme": "Мемы года: ускользающий контекст",
    "category": "Мемы 2026",
    "tier": 4,
    "source": "https://t-j.ru/best-memes-2026/",
    "checkedAt": "2026-12-24",
    "period": "2026 annual overview",
    "editorialScore": 9.4,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-016": {
    "theme": "Мемы года: ускользающий контекст",
    "category": "Мемы 2026",
    "tier": 5,
    "source": "https://t-j.ru/pord-verpno-meme/",
    "checkedAt": "2026-12-24",
    "period": "2026-12; trend Nov-Dec",
    "editorialScore": 9.4,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-026": {
    "theme": "Чарты 2026: имена и релизы",
    "category": "Музыка 2026",
    "tier": 1,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-029": {
    "theme": "Чарты 2026: имена и релизы",
    "category": "Музыка 2026",
    "tier": 2,
    "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-036": {
    "theme": "Чарты 2026: имена и релизы",
    "category": "Музыка 2026",
    "tier": 3,
    "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-033": {
    "theme": "Чарты 2026: имена и релизы",
    "category": "Музыка 2026",
    "tier": 4,
    "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
    "checkedAt": "2026-12-24",
    "period": "2026-12-04",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-036": {
    "theme": "Чарты 2026: имена и релизы",
    "category": "Музыка 2026",
    "tier": 5,
    "source": "https://newsroom.spotify.com/2026-12-09/best-songs-of-the-year/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-09",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-023": {
    "theme": "Музыкальный 2026: вирусные фиты",
    "category": "Музыка 2026",
    "tier": 1,
    "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-030": {
    "theme": "Музыкальный 2026: вирусные фиты",
    "category": "Музыка 2026",
    "tier": 2,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-031": {
    "theme": "Музыкальный 2026: вирусные фиты",
    "category": "Музыка 2026",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-030": {
    "theme": "Музыкальный 2026: вирусные фиты",
    "category": "Музыка 2026",
    "tier": 4,
    "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
    "checkedAt": "2026-12-24",
    "period": "2026-12-04",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-113": {
    "theme": "Музыкальный 2026: вирусные фиты",
    "category": "Музыка 2026",
    "tier": 5,
    "source": "https://www.rbc.ru/life/news/6b01990552f4694672daf287",
    "checkedAt": "2026-12-24",
    "period": "2026-11-21",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-026": {
    "theme": "Музыкальный 2026: камбэки и фанаты",
    "category": "Музыка 2026",
    "tier": 1,
    "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-027": {
    "theme": "Музыкальный 2026: камбэки и фанаты",
    "category": "Музыка 2026",
    "tier": 2,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-032": {
    "theme": "Музыкальный 2026: камбэки и фанаты",
    "category": "Музыка 2026",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-039": {
    "theme": "Музыкальный 2026: камбэки и фанаты",
    "category": "Музыка 2026",
    "tier": 4,
    "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-bad-bunny-global-top-artist/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-02",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-118": {
    "theme": "Музыкальный 2026: камбэки и фанаты",
    "category": "Музыка 2026",
    "tier": 5,
    "source": "https://newsroom.tiktok.com/tiktok-celebrates-katseyes-new-ep-wild-with-exclusive-fan-experience?lang=en",
    "checkedAt": "2026-12-24",
    "period": "2026-08-17",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-031": {
    "theme": "Чарты 2026: возвращения в TikTok",
    "category": "Музыка 2026",
    "tier": 1,
    "source": "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-037": {
    "theme": "Чарты 2026: возвращения в TikTok",
    "category": "Музыка 2026",
    "tier": 2,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-034": {
    "theme": "Чарты 2026: возвращения в TikTok",
    "category": "Музыка 2026",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12536/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-041": {
    "theme": "Чарты 2026: возвращения в TikTok",
    "category": "Музыка 2026",
    "tier": 4,
    "source": "https://blog.youtube/culture-and-trends/youtube-2026-top-creators-songs-podcasts-trends/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-01",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-031": {
    "theme": "Чарты 2026: возвращения в TikTok",
    "category": "Музыка 2026",
    "tier": 5,
    "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
    "checkedAt": "2026-12-24",
    "period": "2026-12-04",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-042": {
    "theme": "Геймерская лента: от криперов до Pokémon",
    "category": "Игры",
    "tier": 1,
    "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-051": {
    "theme": "Геймерская лента: от криперов до Pokémon",
    "category": "Игры",
    "tier": 2,
    "source": "https://www.rockstargames.com/VI",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-071": {
    "theme": "Геймерская лента: от криперов до Pokémon",
    "category": "Игры",
    "tier": 3,
    "source": "https://www.dota2.com/newsentry/680759856779493378",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-104": {
    "theme": "Геймерская лента: от криперов до Pokémon",
    "category": "Игры",
    "tier": 4,
    "source": "https://press.pokemon.com/en-AU/Create-Your-Own-Pokemon-Paradise-with-Pokemon-Pokopia-Available-Now",
    "checkedAt": "2026-12-24",
    "period": "2026-03-05",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-107": {
    "theme": "Геймерская лента: от криперов до Pokémon",
    "category": "Игры",
    "tier": 5,
    "source": "https://www.pokemon.com/us/news/pokemon-pokopia-expansion-pass-part-2-dazzling-decorations-available-december-9",
    "checkedAt": "2026-12-24",
    "period": "2026-12-09",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-050": {
    "theme": "Игровые миры: герои и студии",
    "category": "Игры",
    "tier": 1,
    "source": "https://www.rockstargames.com/VI",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-043": {
    "theme": "Игровые миры: герои и студии",
    "category": "Игры",
    "tier": 2,
    "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-059": {
    "theme": "Игровые миры: герои и студии",
    "category": "Игры",
    "tier": 3,
    "source": "https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-18-mario-kart-world-chapter-1/",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-099": {
    "theme": "Игровые миры: герои и студии",
    "category": "Игры",
    "tier": 4,
    "source": "https://thegameawards.com/winners/best-action",
    "checkedAt": "2026-12-24",
    "period": "2026-12-10",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-105": {
    "theme": "Игровые миры: герои и студии",
    "category": "Игры",
    "tier": 5,
    "source": "https://press.pokemon.com/en-AU/Create-Your-Own-Pokemon-Paradise-with-Pokemon-Pokopia-Available-Now",
    "checkedAt": "2026-12-24",
    "period": "2026-03-05",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-076": {
    "theme": "Геймеры 2026: CS, Fortnite и инди",
    "category": "Игры",
    "tier": 1,
    "source": "https://www.counter-strike.net/cs2",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-045": {
    "theme": "Геймеры 2026: CS, Fortnite и инди",
    "category": "Игры",
    "tier": 2,
    "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-089": {
    "theme": "Геймеры 2026: CS, Fortnite и инди",
    "category": "Игры",
    "tier": 3,
    "source": "https://www.playstation.com/en-us/games/astro-bot",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-086": {
    "theme": "Геймеры 2026: CS, Fortnite и инди",
    "category": "Игры",
    "tier": 4,
    "source": "https://www.fortnite.com/news/fortnite-treasure-hunters-the-greatest-adventure-of-all-time?lang=en-US",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-102": {
    "theme": "Геймеры 2026: CS, Fortnite и инди",
    "category": "Игры",
    "tier": 5,
    "source": "https://thegameawards.com/winners/best-debut-indie-game",
    "checkedAt": "2026-12-24",
    "period": "2026-12-10",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-069": {
    "theme": "Игры без сна: от Dota до Resident Evil",
    "category": "Игры",
    "tier": 1,
    "source": "https://www.dota2.com/newsentry/680759856779493378",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-058": {
    "theme": "Игры без сна: от Dota до Resident Evil",
    "category": "Игры",
    "tier": 2,
    "source": "https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-18-mario-kart-world-chapter-1/",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-044": {
    "theme": "Игры без сна: от Dota до Resident Evil",
    "category": "Игры",
    "tier": 3,
    "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-110": {
    "theme": "Игры без сна: от Dota до Resident Evil",
    "category": "Игры",
    "tier": 4,
    "source": "https://thegameawards.com/winners/game-of-the-year",
    "checkedAt": "2026-12-24",
    "period": "2026-12-10",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-106": {
    "theme": "Игры без сна: от Dota до Resident Evil",
    "category": "Игры",
    "tier": 5,
    "source": "https://press.pokemon.com/en-AU/New-Details-Revealed-for-Relaxing-Life-Simulation-Game-Pokemon-Pokopia",
    "checkedAt": "2026-12-24",
    "period": "2025-11-13; game 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-083": {
    "theme": "Геймерская тусовка: Roblox и Mario",
    "category": "Игры",
    "tier": 1,
    "source": "https://www.roblox.com/games/126884695634066/Grow-a-Garden",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-070": {
    "theme": "Геймерская тусовка: Roblox и Mario",
    "category": "Игры",
    "tier": 2,
    "source": "https://www.dota2.com/newsentry/680759856779493378",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-046": {
    "theme": "Геймерская тусовка: Roblox и Mario",
    "category": "Игры",
    "tier": 3,
    "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-047": {
    "theme": "Геймерская тусовка: Roblox и Mario",
    "category": "Игры",
    "tier": 4,
    "source": "https://www.minecraft.net/en-us/article/minecraft-mobs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-103": {
    "theme": "Геймерская тусовка: Roblox и Mario",
    "category": "Игры",
    "tier": 5,
    "source": "https://thegameawards.com/categories/best-independent-game",
    "checkedAt": "2026-12-24",
    "period": "2026-12-10",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-084": {
    "theme": "Геймерский 2026: brainrot и награды",
    "category": "Игры",
    "tier": 1,
    "source": "https://www.roblox.com/games/109983668079237/Steal-a-Brainrot",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-072": {
    "theme": "Геймерский 2026: brainrot и награды",
    "category": "Игры",
    "tier": 2,
    "source": "https://www.dota2.com/newsentry/680759856779493378",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-090": {
    "theme": "Геймерский 2026: brainrot и награды",
    "category": "Игры",
    "tier": 3,
    "source": "https://blog.playstation.com/?p=393169",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-152": {
    "theme": "Геймерский 2026: brainrot и награды",
    "category": "Игры",
    "tier": 4,
    "source": "https://www.dota2.com/newsentry/680759856779493378",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-109": {
    "theme": "Геймерский 2026: brainrot и награды",
    "category": "Игры",
    "tier": 5,
    "source": "https://thegameawards.com/winners/game-of-the-year",
    "checkedAt": "2026-12-24",
    "period": "2026-12-10",
    "editorialScore": 8.9,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-060": {
    "theme": "Марафон сериалов: громкие лица",
    "category": "Кино и сериалы",
    "tier": 1,
    "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-068": {
    "theme": "Марафон сериалов: громкие лица",
    "category": "Кино и сериалы",
    "tier": 2,
    "source": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-050": {
    "theme": "Марафон сериалов: громкие лица",
    "category": "Кино и сериалы",
    "tier": 3,
    "source": "https://www.kinopoisk.ru/lists/movies/year--2026/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-057": {
    "theme": "Марафон сериалов: громкие лица",
    "category": "Кино и сериалы",
    "tier": 4,
    "source": "https://www.oscars.org/oscars/ceremonies/2026",
    "checkedAt": "2026-12-24",
    "period": "2026-03-15",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-064": {
    "theme": "Марафон сериалов: громкие лица",
    "category": "Кино и сериалы",
    "tier": 5,
    "source": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
    "checkedAt": "2026-12-24",
    "period": "2026-06-19",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-067": {
    "theme": "Сериальные вселенные: секреты и роли",
    "category": "Кино и сериалы",
    "tier": 1,
    "source": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-061": {
    "theme": "Сериальные вселенные: секреты и роли",
    "category": "Кино и сериалы",
    "tier": 2,
    "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-060": {
    "theme": "Сериальные вселенные: секреты и роли",
    "category": "Кино и сериалы",
    "tier": 3,
    "source": "https://www.netflix.com/tudum/articles/kpop-demon-hunters-mira-bio",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-058": {
    "theme": "Сериальные вселенные: секреты и роли",
    "category": "Кино и сериалы",
    "tier": 4,
    "source": "https://www.oscars.org/oscars/ceremonies/2026",
    "checkedAt": "2026-12-24",
    "period": "2026-03-15",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-120": {
    "theme": "Сериальные вселенные: секреты и роли",
    "category": "Кино и сериалы",
    "tier": 5,
    "source": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
    "checkedAt": "2026-12-24",
    "period": "2026-12-14",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-039": {
    "theme": "Кино и сериалы: герои с двойной жизнью",
    "category": "Кино и сериалы",
    "tier": 1,
    "source": "https://www.kinopoisk.ru/media/article/4013836/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-062": {
    "theme": "Кино и сериалы: герои с двойной жизнью",
    "category": "Кино и сериалы",
    "tier": 2,
    "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-069": {
    "theme": "Кино и сериалы: герои с двойной жизнью",
    "category": "Кино и сериалы",
    "tier": 3,
    "source": "https://www.netflix.com/tudum/articles/shows-like-wednesday",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-066": {
    "theme": "Кино и сериалы: герои с двойной жизнью",
    "category": "Кино и сериалы",
    "tier": 4,
    "source": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
    "checkedAt": "2026-12-24",
    "period": "2025 season 5",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-121": {
    "theme": "Кино и сериалы: герои с двойной жизнью",
    "category": "Кино и сериалы",
    "tier": 5,
    "source": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
    "checkedAt": "2026-12-24",
    "period": "2026-12-14",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-043": {
    "theme": "На экране: режиссёры и тёмные миры",
    "category": "Кино и сериалы",
    "tier": 1,
    "source": "https://www.kinopoisk.ru/media/article/4013836/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-071": {
    "theme": "На экране: режиссёры и тёмные миры",
    "category": "Кино и сериалы",
    "tier": 2,
    "source": "https://www.oscars.org/oscars/ceremonies/2026",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-070": {
    "theme": "На экране: режиссёры и тёмные миры",
    "category": "Кино и сериалы",
    "tier": 3,
    "source": "https://www.netflix.com/tudum/articles/stranger-things-5-upside-down-explained",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-119": {
    "theme": "На экране: режиссёры и тёмные миры",
    "category": "Кино и сериалы",
    "tier": 4,
    "source": "https://www.netflix.com/tudum/articles/most-watched-shows-h1-2026",
    "checkedAt": "2026-12-24",
    "period": "2026-12-14",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-065": {
    "theme": "На экране: режиссёры и тёмные миры",
    "category": "Кино и сериалы",
    "tier": 5,
    "source": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
    "checkedAt": "2026-12-24",
    "period": "2026-06-19",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-056": {
    "theme": "Кино дома: от вампиров до пустоши",
    "category": "Кино и сериалы",
    "tier": 1,
    "source": "https://www.kinopoisk.ru/lists/movies/year--2026/?b=released&b=russian&b=top&sort=rating",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-041": {
    "theme": "Кино дома: от вампиров до пустоши",
    "category": "Кино и сериалы",
    "tier": 2,
    "source": "https://www.kinopoisk.ru/media/article/4013836/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-046": {
    "theme": "Кино дома: от вампиров до пустоши",
    "category": "Кино и сериалы",
    "tier": 3,
    "source": "https://www.kinopoisk.ru/lists/movies/year--2026/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-063": {
    "theme": "Кино дома: от вампиров до пустоши",
    "category": "Кино и сериалы",
    "tier": 4,
    "source": "https://www.aboutamazon.com/news/entertainment/fallout-prime-video",
    "checkedAt": "2026-12-24",
    "period": "2026-06-19",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-067": {
    "theme": "Кино дома: от вампиров до пустоши",
    "category": "Кино и сериалы",
    "tier": 5,
    "source": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
    "checkedAt": "2026-12-24",
    "period": "2025 season 5",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-057": {
    "theme": "Экранные герои и тайные локации",
    "category": "Кино и сериалы",
    "tier": 1,
    "source": "https://www.netflix.com/tudum/articles/kpop-demon-hunters-cast",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-042": {
    "theme": "Экранные герои и тайные локации",
    "category": "Кино и сериалы",
    "tier": 2,
    "source": "https://www.kinopoisk.ru/media/article/4013836/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-063": {
    "theme": "Экранные герои и тайные локации",
    "category": "Кино и сериалы",
    "tier": 3,
    "source": "https://www.netflix.com/tudum/articles/wednesday-character-cast-guide-season-1",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-061": {
    "theme": "Экранные герои и тайные локации",
    "category": "Кино и сериалы",
    "tier": 4,
    "source": "https://www.oscars.org/oscars/ceremonies/2026",
    "checkedAt": "2026-12-24",
    "period": "2026-03-15",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-068": {
    "theme": "Экранные герои и тайные локации",
    "category": "Кино и сериалы",
    "tier": 5,
    "source": "https://www.netflix.com/tudum/articles/stranger-things-season-5-cast-character-guide",
    "checkedAt": "2026-12-24",
    "period": "2025 season 5",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-091": {
    "theme": "Спортивный круг: скорость и финалы",
    "category": "Спорт 2026",
    "tier": 1,
    "source": "https://www.formula1.com/en/results/2026/drivers",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-109": {
    "theme": "Спортивный круг: скорость и финалы",
    "category": "Спорт 2026",
    "tier": 2,
    "source": "https://stillmed.olympics.com/media/Documents/Olympic-Games/Milano-Cortina-2026/IOC-Marketing-Report-Milano-Cortina-2026.pdf#page=8",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-077": {
    "theme": "Спортивный круг: скорость и финалы",
    "category": "Спорт 2026",
    "tier": 3,
    "source": "https://www.fifa.com/en/tournaments/mens/worldcup/2026/articles/final-tournament-standings",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-083": {
    "theme": "Спортивный круг: скорость и финалы",
    "category": "Спорт 2026",
    "tier": 4,
    "source": "https://www.wtatennis.com/news/4609487/follow-live-andreeva-and-svitolina-meet-again-this-time-for-the-fage-wta-finals-title",
    "checkedAt": "2026-12-24",
    "period": "2026-11",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-077": {
    "theme": "Спортивный круг: скорость и финалы",
    "category": "Спорт 2026",
    "tier": 5,
    "source": "https://www.uefa.com/news-media/news/02a5-20c02e59f219-15e92acdc717-1000/",
    "checkedAt": "2026-12-24",
    "period": "2026-05-30",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-101": {
    "theme": "Спортивный 2026: шайбы и мячи",
    "category": "Спорт 2026",
    "tier": 1,
    "source": "https://www.khl.ru/news/2026/05/21/562745.html",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-092": {
    "theme": "Спортивный 2026: шайбы и мячи",
    "category": "Спорт 2026",
    "tier": 2,
    "source": "https://www.formula1.com/en/results/2026/drivers",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-104": {
    "theme": "Спортивный 2026: шайбы и мячи",
    "category": "Спорт 2026",
    "tier": 3,
    "source": "https://www.khl.ru/news/2026/05/21/562745.html",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 8.9,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-071": {
    "theme": "Спортивный 2026: шайбы и мячи",
    "category": "Спорт 2026",
    "tier": 4,
    "source": "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/award-winners",
    "checkedAt": "2026-12-24",
    "period": "2026-07-19",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-081": {
    "theme": "Спортивный 2026: шайбы и мячи",
    "category": "Спорт 2026",
    "tier": 5,
    "source": "https://www.wtatennis.com/news/4515090/mirras-moment-andreeva-conquers-roland-garros-for-first-grand-slam-title",
    "checkedAt": "2026-12-24",
    "period": "2026-06",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-086": {
    "theme": "Гаджеты: интерфейсы и фичи",
    "category": "Интернет и гаджеты",
    "tier": 1,
    "source": "https://telegram.org/faq",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-090": {
    "theme": "Гаджеты: интерфейсы и фичи",
    "category": "Интернет и гаджеты",
    "tier": 2,
    "source": "https://support.discord.com/hc/en-us/articles/19583625604887-Voice-Channels-FAQs",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-095": {
    "theme": "Гаджеты: интерфейсы и фичи",
    "category": "Интернет и гаджеты",
    "tier": 3,
    "source": "https://www.duolingo.com/help/what-is-a-streak",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-047": {
    "theme": "Гаджеты: интерфейсы и фичи",
    "category": "Интернет и гаджеты",
    "tier": 4,
    "source": "https://www.apple.com/ca/newsroom/2026/09/apple-introduces-airpods-5-with-best-in-class-open-ear-active-noise-cancellation/",
    "checkedAt": "2026-12-24",
    "period": "2026-09-09",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-054": {
    "theme": "Гаджеты: интерфейсы и фичи",
    "category": "Интернет и гаджеты",
    "tier": 5,
    "source": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-02",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-089": {
    "theme": "Приложения и гаджеты 2026",
    "category": "Интернет и гаджеты",
    "tier": 1,
    "source": "https://telegram.org/faq",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-012": {
    "theme": "Приложения и гаджеты 2026",
    "category": "Интернет и гаджеты",
    "tier": 2,
    "source": "https://vk.company.ru/ru/press/releases/12589/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-093": {
    "theme": "Приложения и гаджеты 2026",
    "category": "Интернет и гаджеты",
    "tier": 3,
    "source": "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-049": {
    "theme": "Приложения и гаджеты 2026",
    "category": "Интернет и гаджеты",
    "tier": 4,
    "source": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
    "checkedAt": "2026-12-24",
    "period": "2026-10",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-051": {
    "theme": "Приложения и гаджеты 2026",
    "category": "Интернет и гаджеты",
    "tier": 5,
    "source": "https://telegram.org/blog/communities-editor-invisible-messages",
    "checkedAt": "2026-12-24",
    "period": "2026-07-14",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-092": {
    "theme": "Большой экран, секретный чат",
    "category": "Интернет и гаджеты",
    "tier": 1,
    "source": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
    "checkedAt": "2026-12-24",
    "period": "2025",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-087": {
    "theme": "Большой экран, секретный чат",
    "category": "Интернет и гаджеты",
    "tier": 2,
    "source": "https://telegram.org/faq",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-015": {
    "theme": "Большой экран, секретный чат",
    "category": "Интернет и гаджеты",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12589/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-043": {
    "theme": "Большой экран, секретный чат",
    "category": "Интернет и гаджеты",
    "tier": 4,
    "source": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
    "checkedAt": "2026-12-24",
    "period": "2026-10",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-056": {
    "theme": "Большой экран, секретный чат",
    "category": "Интернет и гаджеты",
    "tier": 5,
    "source": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-02",
    "editorialScore": 8.9,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-011": {
    "theme": "Технологии, которые уже вокруг",
    "category": "Интернет и гаджеты",
    "tier": 1,
    "source": "https://vk.company.ru/ru/press/releases/12589/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b08-sv-088": {
    "theme": "Технологии, которые уже вокруг",
    "category": "Интернет и гаджеты",
    "tier": 2,
    "source": "https://translated.telegram.org/faq",
    "checkedAt": "2026-12-24",
    "period": "stable",
    "editorialScore": 9.3,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-018": {
    "theme": "Технологии, которые уже вокруг",
    "category": "Интернет и гаджеты",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12589/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-055": {
    "theme": "Технологии, которые уже вокруг",
    "category": "Интернет и гаджеты",
    "tier": 4,
    "source": "https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-02",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-044": {
    "theme": "Технологии, которые уже вокруг",
    "category": "Интернет и гаджеты",
    "tier": 5,
    "source": "https://www.apple.com/newsroom/2026/10/open-up-to-new-possibilities-with-iphone-duo/",
    "checkedAt": "2026-12-24",
    "period": "2026-10",
    "editorialScore": 8.9,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-001": {
    "theme": "Интернет 2026: шоу и вирусные кадры",
    "category": "Интернет и шоу 2026",
    "tier": 1,
    "source": "https://vk.company.ru/ru/press/releases/12594/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-009": {
    "theme": "Интернет 2026: шоу и вирусные кадры",
    "category": "Интернет и шоу 2026",
    "tier": 2,
    "source": "https://vk.company.ru/ru/press/releases/12539/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-010": {
    "theme": "Интернет 2026: шоу и вирусные кадры",
    "category": "Интернет и шоу 2026",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12539/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-012": {
    "theme": "Интернет 2026: шоу и вирусные кадры",
    "category": "Интернет и шоу 2026",
    "tier": 4,
    "source": "https://newsroom.tiktok.com/the-year-on-tiktok-2026-the-moments-we-already-miss?lang=en&preview=true",
    "checkedAt": "2026-12-24",
    "period": "2026-12-04",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-003": {
    "theme": "Интернет 2026: шоу и вирусные кадры",
    "category": "Интернет и шоу 2026",
    "tier": 5,
    "source": "https://brandanalytics.ru/blog/the-top-of-the-top-2026-vkontakte",
    "checkedAt": "2026-12-24",
    "period": "2026-12-16",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-002": {
    "theme": "Интернет 2026: авторы и необычные форматы",
    "category": "Интернет и шоу 2026",
    "tier": 1,
    "source": "https://vk.company.ru/ru/press/releases/12594/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-004": {
    "theme": "Интернет 2026: авторы и необычные форматы",
    "category": "Интернет и шоу 2026",
    "tier": 2,
    "source": "https://vk.company.ru/ru/press/releases/12594/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-006": {
    "theme": "Интернет 2026: авторы и необычные форматы",
    "category": "Интернет и шоу 2026",
    "tier": 3,
    "source": "https://vk.company.ru/ru/press/releases/12594/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-014": {
    "theme": "Интернет 2026: авторы и необычные форматы",
    "category": "Интернет и шоу 2026",
    "tier": 4,
    "source": "https://blog.youtube/culture-and-trends/youtube-2026-top-creators-songs-podcasts-trends/",
    "checkedAt": "2026-12-24",
    "period": "2026-12-01",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-006": {
    "theme": "Интернет 2026: авторы и необычные форматы",
    "category": "Интернет и шоу 2026",
    "tier": 5,
    "source": "https://vk.company.ru/ru/press/releases/12583/",
    "checkedAt": "2026-12-24",
    "period": "2026-12",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-111": {
    "theme": "Автотусовка: цвет, мощность, спорт",
    "category": "Автомобили",
    "tier": 1,
    "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-115": {
    "theme": "Автотусовка: цвет, мощность, спорт",
    "category": "Автомобили",
    "tier": 2,
    "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/classic-bmw-m-paint-finishes.html",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-125": {
    "theme": "Автотусовка: цвет, мощность, спорт",
    "category": "Автомобили",
    "tier": 3,
    "source": "https://www.lada.ru/",
    "checkedAt": "2026-12-24",
    "period": "2026",
    "editorialScore": 8.9,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-085": {
    "theme": "Автотусовка: цвет, мощность, спорт",
    "category": "Автомобили",
    "tier": 4,
    "source": "https://newsroom.bugatti.com/en/press-releases/the-bugatti-tourbillon-an-automotive-icon-pour-leternite",
    "checkedAt": "2026-12-24",
    "period": "catalog checked Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-090": {
    "theme": "Автотусовка: цвет, мощность, спорт",
    "category": "Автомобили",
    "tier": 5,
    "source": "https://www.mi.com/za/discover/article?id=5135",
    "checkedAt": "2026-12-24",
    "period": "catalog checked Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-117": {
    "theme": "Автотусовка: легенды и электрички",
    "category": "Автомобили",
    "tier": 1,
    "source": "https://global.nissannews.com/en/releases/nissan-bids-fond-farewell-to-r35-gt-r-as-final-vehicle-rolls-off-the-line",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-112": {
    "theme": "Автотусовка: легенды и электрички",
    "category": "Автомобили",
    "tier": 2,
    "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/die-geschichte-des-bmw-m-logos.html",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b13-sv-116": {
    "theme": "Автотусовка: легенды и электрички",
    "category": "Автомобили",
    "tier": 3,
    "source": "https://www.bmw-m.com/en/topics/magazine-article-pool/classic-bmw-m-paint-finishes.html",
    "checkedAt": "2026-12-24",
    "period": "catalog verified Dec 2026",
    "editorialScore": 8.9,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-093": {
    "theme": "Автотусовка: легенды и электрички",
    "category": "Автомобили",
    "tier": 4,
    "source": "https://www.hyundai.com/worldwide/en/newsroom/detail/0000000811?category=product&topic=product-n",
    "checkedAt": "2026-12-24",
    "period": "catalog checked Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  },
  "b14-sv-086": {
    "theme": "Автотусовка: легенды и электрички",
    "category": "Автомобили",
    "tier": 5,
    "source": "https://newsroom.bugatti.com/en/press-releases/the-bugatti-tourbillon-an-automotive-icon-pour-leternite",
    "checkedAt": "2026-12-24",
    "period": "catalog checked Dec 2026",
    "editorialScore": 9.2,
    "mediaStatus": "text-only; no recording/image included"
  }
} as const;
