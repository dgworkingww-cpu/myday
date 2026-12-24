// v25 add-only material; exact local mirror of server.
import {catalog24,contexts24,type Context24} from './local-editorial-24.ts';
import type {Clue} from './svoyak.ts';
const additions:Record<string,{tier:number;q:Clue & {correct:number}}[]>= {
  "Мемы без фотошопа": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какую игрушку прижимает реальный Панч из зоопарка Итикава?",
        "choices": [
          "Плюшевого орангутана",
          "Медведя",
          "Енота",
          "Детёныша шимпанзе"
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
        "prompt": "Какую фразу 2026 года идеально иллюстрирует этот кадр?",
        "choices": [
          "Кто пчёлок уважает?",
          "Я тебя могну",
          "Можно. А зачем?",
          "Верните 2016"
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
        "prompt": "Как называется интернет-вселенная таких тревожно пустых пространств?",
        "choices": [
          "Бэкрумс",
          "Лост медиа",
          "Сигма",
          "Брейнрот"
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
        "prompt": "Все уткнулись в телефоны. Что за игра собрала эту толпу летом 2016-го?",
        "choices": [
          "Pokémon GO",
          "Clash Royale",
          "Brawl Stars",
          "Angry Birds 2"
        ],
        "correct": 0,
        "explanation": "Это реальные игроки Pokémon GO в Центральном парке; кадр 2016 года для ностальгической темы «верните 2016».",
        "alt": "Люди смотрят в телефоны в парке.",
        "credit": "Pokémon Go Players in Central Park (28355534986).jpg — oinonio from New York City, USA | CC BY-SA 2.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Pok%C3%A9mon_Go_Players_in_Central_Park_(28355534986).jpg",
        "license": "https://creativecommons.org/licenses/by-sa/2.0",
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "photo": "media/v16/m-de17b5a767a8c3.webp",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какой мемный формат 2026 года идеально подходит этому кадру?",
        "choices": [
          "Вот такие дела, собачка",
          "Я тебя могну",
          "Черемша",
          "Бэкрумс"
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
  "Природа сломала физику": [
    {
      "tier": 3,
      "q": {
        "prompt": "Кто в реальной жизни выдаёт кубики, будто в Minecraft?",
        "choices": [
          "Вомбат",
          "Капибара",
          "Ехидна",
          "Коала"
        ],
        "correct": 0,
        "explanation": "У вомбата действительно испражнения кубической формы. Фото сделано в Тасмании.",
        "alt": "Кубические комочки на земле.",
        "credit": "Wombat Faeces.jpg — SojournerRL | CC0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Wombat_Faeces.jpg",
        "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "photo": "media/v16/m-d4331c1ae18492.webp",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Кто это: овечка с салатом вместо шерсти?",
        "choices": [
          "Морской слизень",
          "Молодая медуза",
          "Краб",
          "Морской ёж"
        ],
        "correct": 0,
        "explanation": "Costasiella kuroshimae — маленький морской слизень, прозванный листовой овечкой.",
        "alt": "Зелёное крошечное морское животное.",
        "credit": "Babosa de mar (Costasiella kuroshimae), Anilao, Filipinas, 2023-08-23, DD 112.jpg — Diego Delso | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Babosa_de_mar_(Costasiella_kuroshimae),_Anilao,_Filipinas,_2023-08-23,_DD_112.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "photo": "media/v16/m-57f47622a8be31.webp",
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Из-за чего эта птица получила английское название shoebill?",
        "choices": [
          "Клюв как башмак",
          "Хвост как кит",
          "Перья как щётка",
          "Лапы как лопаты"
        ],
        "correct": 0,
        "explanation": "Английское название shoebill буквально описывает клюв-башмак.",
        "alt": "Высокая серая птица с крупным клювом.",
        "credit": "Shoebill-6.jpg — Parkerman & Christie from San Diego, USA | CC BY 2.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Shoebill-6.jpg",
        "license": "https://creativecommons.org/licenses/by/2.0",
        "photo": "media/v16/m-374a1735273187.webp",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какая часть тела дала название этой обезьяне с Борнео?",
        "choices": [
          "Нос",
          "Уши",
          "Хвост",
          "Ладони"
        ],
        "correct": 0,
        "explanation": "Носач (Nasalis larvatus) получил название за характерный большой нос.",
        "alt": "Обезьяна в прыжке.",
        "credit": "Proboscis monkey (Nasalis larvatus) jumping.jpg — Charles J. Sharp | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Proboscis_monkey_(Nasalis_larvatus)_jumping.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "photo": "media/v16/m-612fbce7838c2e.webp",
        "answer": 0
      }
    },
    {
      "tier": 1,
      "q": {
        "prompt": "Кто выдал этот неожиданный голос?",
        "choices": [
          "Фенек",
          "Лягушка",
          "Павлин",
          "Индюк"
        ],
        "correct": 0,
        "explanation": "Это вокализация фенека, маленькой пустынной лисицы.",
        "alt": "Запись неизвестного животного.",
        "credit": "Fennec Singing.ogg — Eosin-Y | Public domain | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:Fennec_Singing.ogg",
        "license": "https://creativecommons.org/publicdomain/mark/1.0/",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-a6c13dce2319c3.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    }
  ],
  "Странности без нейросети": [
    {
      "tier": 2,
      "q": {
        "prompt": "В какой стране водитель может встретить такой дорожный знак?",
        "choices": [
          "ЮАР",
          "Мексика",
          "Египет",
          "Индия"
        ],
        "correct": 0,
        "explanation": "Это реальный дорожный знак ЮАР, предупреждающий о пингвинах. Южная Африка — дом африканского пингвина.",
        "alt": "Треугольный знак с надписью Penguins.",
        "credit": "South African sign warning of penguins.jpg — flugjoshi | CC0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:South_African_sign_warning_of_penguins.jpg",
        "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "photo": "media/v16/m-8d98fe39f7243c.webp",
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Какое неожиданное животное соседствует на знаках с вомбатом и кенгуру?",
        "choices": [
          "Верблюд",
          "Жираф",
          "Лама",
          "Слон"
        ],
        "correct": 0,
        "explanation": "В пустынной Австралии есть одичавшие верблюды; знаки предупреждают о верблюдах, вомбатах и кенгуру.",
        "alt": "Несколько австралийских дорожных знаков.",
        "credit": "Nullarbor warning signs, 2012.jpg — Bahnfrend | CC BY-SA 3.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Nullarbor_warning_signs,_2012.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/3.0",
        "photo": "media/v16/m-96d85626bc4ac4.webp",
        "answer": 0
      }
    },
    {
      "tier": 1,
      "q": {
        "prompt": "Что в этом японском вендинге вместо шоколадок?",
        "choices": [
          "Яйца",
          "Креветки",
          "Картофель",
          "Булочки"
        ],
        "correct": 0,
        "explanation": "Это настоящий автомат с яйцами в Японии.",
        "alt": "Торговый автомат с отделениями.",
        "credit": "Egg Vending Machine (2751303465).jpg — JoshBerglund19 from United States | CC BY 2.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Egg_Vending_Machine_(2751303465).jpg",
        "license": "https://creativecommons.org/licenses/by/2.0",
        "photo": "media/v16/m-12e654b6a8ccd6.webp",
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Где построили этот перевёрнутый дом возле озера Эдерзе?",
        "choices": [
          "Германия",
          "Япония",
          "Бразилия",
          "Канада"
        ],
        "correct": 0,
        "explanation": "Das tolle Haus am Edersee — перевёрнутый дом в Гессене, Германия.",
        "alt": "Дом установлен необычным образом.",
        "credit": "Das tolle Haus am Edersee.jpg — Hubert Berberich (HubiB) | CC BY-SA 3.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Das_tolle_Haus_am_Edersee.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/3.0",
        "photo": "media/v16/m-789c05db875b42.webp",
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Какая компания выпустила этот телефон-банан?",
        "choices": [
          "Nokia",
          "Sony",
          "Motorola",
          "Samsung"
        ],
        "correct": 0,
        "explanation": "Nokia выпустила 8110 4G под управлением KaiOS, прозванную телефоном-бананом.",
        "alt": "Изогнутый жёлтый телефон.",
        "credit": "Banana Kaios Phone.jpg — Gautam Sid7 | CC BY-SA 4.0 | resized/converted to WebP",
        "source": "https://commons.wikimedia.org/wiki/File:Banana_Kaios_Phone.jpg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "photo": "media/v16/m-e4b1790a35df58.webp",
        "answer": 0
      }
    }
  ],
  "Настоящие видео": [
    {
      "tier": 1,
      "q": {
        "prompt": "Какой мем показывает утка руками?",
        "choices": [
          "6–7",
          "Даб",
          "Флосс",
          "Манекен-челлендж"
        ],
        "correct": 0,
        "explanation": "Это снятое исполнение жеста Six-seven в костюме утки, не оригинальный вирусный ролик.",
        "alt": "Человек в костюме утки жестикулирует.",
        "credit": "67 meme gesture.webm — Bitterbutter | CC BY-SA 4.0 | first 10 seconds max, muted and encoded H.264",
        "source": "https://commons.wikimedia.org/wiki/File:67_meme_gesture.webm",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "reference": "https://www.mlg.ru/ratings/research/15270/",
        "media": {
          "kind": "video",
          "file": "media/v16/m-8f04b35f74a3d8.mp4",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Что устроил кот по кличке Stupid прямо в объектив?",
        "choices": [
          "Скример",
          "Обратное сальто",
          "Открыл дверь",
          "Спрятался"
        ],
        "correct": 0,
        "explanation": "Кот резко бежит к камере; автор назвал видео Cat Jumpscare.",
        "alt": "Кот приближается к камере.",
        "credit": "Cat Jumpscare.webm — Panini! | CC0 | first 10 seconds max, muted and encoded H.264",
        "source": "https://commons.wikimedia.org/wiki/File:Cat_Jumpscare.webm",
        "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "media": {
          "kind": "video",
          "file": "media/v16/m-ad61546fdd9d34.mp4",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "На кого смотрят эти два подозрительных наблюдателя?",
        "choices": [
          "Птиц",
          "Муху",
          "Другого кота",
          "Курьера"
        ],
        "correct": 0,
        "explanation": "Две кошки смотрят на птиц через окно и двигают хвостами.",
        "alt": "Две кошки смотрят в окно.",
        "credit": "Cat body language.webm — Shannon McGee | CC BY-SA 2.0 | first 10 seconds max, muted and encoded H.264",
        "source": "https://commons.wikimedia.org/wiki/File:Cat_body_language.webm",
        "license": "https://creativecommons.org/licenses/by-sa/2.0",
        "media": {
          "kind": "video",
          "file": "media/v16/m-75e9e91a30a52f.mp4",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "В чём растёт цветок рядом с игрушечной козой?",
        "choices": [
          "В ботинке",
          "В кастрюле",
          "В шлеме",
          "В чайнике"
        ],
        "correct": 0,
        "explanation": "В оригинальном шуточном видео Wikimedia плюшевая коза сидит возле ботинка, превращённого в цветочный горшок.",
        "alt": "Игрушечное животное рядом с растением.",
        "credit": "Angry goat clip.webm — Lea Lacroix (WMDE) | CC BY-SA 4.0 | first 10 seconds max, muted and encoded H.264",
        "source": "https://commons.wikimedia.org/wiki/File:Angry_goat_clip.webm",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "media": {
          "kind": "video",
          "file": "media/v16/m-e8057cb51df8e9.mp4",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Где сняли эти круги, от которых обманывается зрение?",
        "choices": [
          "В музее университета",
          "В компьютерной игре",
          "В диджейской студии",
          "На заводе винила"
        ],
        "correct": 0,
        "explanation": "Диски вращаются в музее университета Коимбры, Португалия; это настоящая демонстрация зрительных иллюзий.",
        "alt": "Диски вращаются на установке.",
        "credit": "Optical illusion created by spinning disks.webm — Jorge Guerra Pires | CC BY-SA 4.0 | first 10 seconds max, muted and encoded H.264",
        "source": "https://commons.wikimedia.org/wiki/File:Optical_illusion_created_by_spinning_disks.webm",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "media": {
          "kind": "video",
          "file": "media/v16/m-ad87b13005fb94.mp4",
          "variant": "original"
        },
        "answer": 0
      }
    }
  ],
  "Кто издал этот звук?": [
    {
      "tier": 1,
      "q": {
        "prompt": "Слышишь коллективный спор? Кто это?",
        "choices": [
          "Стадо коз",
          "Стая гусей",
          "Колония пингвинов",
          "Толпа людей"
        ],
        "correct": 0,
        "explanation": "Настоящая запись блеющего стада коз.",
        "alt": "Запись голосов животных.",
        "credit": "Herd of goats bleating.ogg — stephan | Public domain | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:Herd_of_goats_bleating.ogg",
        "license": "https://creativecommons.org/publicdomain/mark/1.0/",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-d4964fda9a16de.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто так орёт во французском загоне?",
        "choices": [
          "Осёл",
          "Верблюд",
          "Коза",
          "Морской лев"
        ],
        "correct": 0,
        "explanation": "Реальная запись осла Бальтазара, сделанная Феликсом Блумом на юге Франции.",
        "alt": "Неизвестный громкий голос.",
        "credit": "157763 felix-blume a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav — felix-blume | CC0 | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:157763_felix-blume_a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav",
        "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-7a98c63b4ddc13.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кто так басит на острове Маккуори?",
        "choices": [
          "Морской слон",
          "Белый медведь",
          "Бегемот",
          "Буйвол"
        ],
        "correct": 0,
        "explanation": "Настоящая запись самца морского слона на Маккуори.",
        "alt": "Громкие низкие голоса.",
        "credit": "AudioElleSeals.oga — Hullwarren | CC BY-SA 3.0 | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:AudioElleSeals.oga",
        "license": "https://creativecommons.org/licenses/by-sa/3.0",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-7d02c980e0399f.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто смеётся, хотя его даже не щекочут?",
        "choices": [
          "Кукабарра",
          "Гиена",
          "Лемур",
          "Шимпанзе"
        ],
        "correct": 0,
        "explanation": "Это смеющаяся кукабарра, запись из Австралии.",
        "alt": "Запись похожая на смех.",
        "credit": "LaughingKookaburra.ogg — Kuco | Public domain | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:LaughingKookaburra.ogg",
        "license": "https://creativecommons.org/publicdomain/mark/1.0/",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-d5e1882f841300.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Кто так переговаривается у австралийского волнолома?",
        "choices": [
          "Малые пингвины",
          "Голуби",
          "Собаки",
          "Жабы"
        ],
        "correct": 0,
        "explanation": "Запись сделана у волнолома St Kilda, Австралия; это малые пингвины.",
        "alt": "Голоса неизвестных животных.",
        "credit": "20091121 Little Penguin calls at St Kilda Breakwater.ogg — Mikeybear | CC BY 3.0 | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:20091121_Little_Penguin_calls_at_St_Kilda_Breakwater.ogg",
        "license": "https://creativecommons.org/licenses/by/3.0",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-cb41d6212a25dc.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто включил сирену ради еды?",
        "choices": [
          "Морская свинка",
          "Крыса",
          "Кролик",
          "Хомяк"
        ],
        "correct": 0,
        "explanation": "Реальная морская свинка пищит, выпрашивая еду.",
        "alt": "Высокий повторяющийся звук.",
        "credit": "Screaming-guinea-pig.ogg — Valderifs | CC BY-SA 4.0 | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:Screaming-guinea-pig.ogg",
        "license": "https://creativecommons.org/licenses/by-sa/4.0",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-3541b35ff032ed.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Подвох: кто на самом деле блеет?",
        "choices": [
          "Человек",
          "Коза",
          "Баран",
          "Осёл"
        ],
        "correct": 0,
        "explanation": "Автор записи стилизует блеяние, но это настоящий человеческий голос.",
        "alt": "Звук, похожий на блеяние.",
        "credit": "Man bleats like goat or.ogg — stilgar | Public domain | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:Man_bleats_like_goat_or.ogg",
        "license": "https://creativecommons.org/publicdomain/mark/1.0/",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-85b0f8df9dc0f2.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кто издаёт этот звук у берегов Новой Зеландии?",
        "choices": [
          "Новозеландский морской котик",
          "Альбатрос",
          "Кит-горбач",
          "Дельфин"
        ],
        "correct": 0,
        "explanation": "Это запись голоса Arctocephalus forsteri, опубликованная ведомством охраны природы Новой Зеландии.",
        "alt": "Неизвестный животный голос.",
        "credit": "Arctocephalus forsteri - sound.ogg — Department of Conservation | CC BY 4.0 | first 10 seconds max, mono MP3; original nonmusical recording",
        "source": "https://commons.wikimedia.org/wiki/File:Arctocephalus_forsteri_-_sound.ogg",
        "license": "https://creativecommons.org/licenses/by/4.0",
        "media": {
          "kind": "audio",
          "file": "media/v16/m-a59df5d3d1e5ad.mp3",
          "variant": "original"
        },
        "answer": 0
      }
    }
  ]
};
export const catalog25={...catalog24,...additions};
export const contexts25:Record<string,Context24>={...contexts24,...{"Мемы без фотошопа": "memes", "Природа сломала физику": "party", "Странности без нейросети": "party", "Настоящие видео": "party", "Кто издал этот звук?": "party"}};
export const choices25=(c:Context24)=>Object.keys(contexts25).filter(n=>c==='mix'?contexts25[n]!=='adult'&&contexts25[n]!=='holiday':contexts25[n]===c);
export const themeCounts25=Object.fromEntries(Object.entries(catalog25).map(([n,qs])=>[n,qs.length]));
export const mediaTheme25=(name:string)=>catalog25[name]?.some(({q})=>q.media||q.photo)??false;
