import type { Question } from "../engine.ts";

export const media: Record<string, readonly {tier:number;q:Question}[]>={
 "Что я только что увидел?": [
  {
   "tier": 1,
   "q": {
    "prompt": "Примерно какой высоты это гигантское кресло? Люди внизу помогут прикинуть масштаб.",
    "choices": [
     "17 метров",
     "4 метра",
     "35 метров",
     "70 метров"
    ],
    "correct": 0,
    "explanation": "Кресло-качалка в Кейси, штат Иллинойс, достигает 17,09 м в высоту — такой размер зафиксировали в Книге рекордов Гиннесса.",
    "alt": "Деревянное кресло намного выше стоящих под ним людей.",
    "source": "https://commons.wikimedia.org/wiki/File:World%27s_largest_rocking_chair_(53059035376).jpg",
    "photo": "late/frame-n0407.webp",
    "credit": "Фото: Joseph Gage from Yorkville, IL, USA · CC BY-SA 2.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/2.0"
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "На какое дерево забралось это необычное стадо?",
    "choices": [
     "Оливу",
     "Арганию",
     "Финиковую пальму",
     "Кедр"
    ],
    "correct": 1,
    "explanation": "На снимке из Марокко животные стоят на ветвях аргании. Из ядер её плодов получают аргановое масло.",
    "alt": "На ветвях невысокого дерева видны несколько животных.",
    "source": "https://commons.wikimedia.org/wiki/File:Goats_in_an_argan_tree_Morocco.jpg",
    "photo": "late/frame-n0534.webp",
    "credit": "Фото: Elena Tatiana Chis · CC BY-SA 4.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/4.0"
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "В какой стране находится зоопарк, где сняли эту компанию в горячей купальне?",
    "choices": [
     "Китай",
     "Южная Корея",
     "Япония",
     "Тайвань"
    ],
    "correct": 2,
    "explanation": "Это купание капибар в Детском зоопарке Сайтамы в Японии. Капибары родом из Южной Америки, а здесь живут в зоопарке.",
    "alt": "Несколько крупных животных отдыхают в неглубоком бассейне.",
    "source": "https://commons.wikimedia.org/wiki/File:Capybaras_in_Saitama_Children%27s_Zoo.JPG",
    "photo": "late/frame-n0661.webp",
    "credit": "Фото: Doricono · CC BY-SA 3.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/3.0"
   }
  },
  {
   "tier": 1,
   "q": {
    "prompt": "Чем торгует этот уличный автомат?",
    "choices": [
     "Треккинговыми палками",
     "Фонариками",
     "Переносными вентиляторами",
     "Зонтами"
    ],
    "correct": 3,
    "explanation": "Это торговый автомат с зонтами. Их можно купить у автомата, когда дождь застиг без подготовки.",
    "alt": "В высоких прозрачных ячейках видны длинные сложенные предметы.",
    "source": "https://commons.wikimedia.org/wiki/File:Umbrella_vending.jpg",
    "photo": "late/frame-n0788.webp",
    "credit": "Фото: Jason Ruck (Transferred by Cloudbound/Originally uploaded by Jason7825) · CC BY-SA 3.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/"
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "В каком городе стоят эти дома с наклонными стенами?",
    "choices": [
     "Роттердам",
     "Амстердам",
     "Брюссель",
     "Утрехт"
    ],
    "correct": 0,
    "explanation": "Это кубические дома Пита Блома в Роттердаме. Жилые объёмы словно поставлены углом вниз.",
    "alt": "Жёлтые объёмы с окнами образуют необычный угловатый квартал.",
    "source": "https://commons.wikimedia.org/wiki/File:Cube_houses_(DSC_3076).jpg",
    "photo": "late/frame-n0915.webp",
    "credit": "Фото: Trougnouf (Benoit Brummer) · CC BY 4.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by/4.0"
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Что в действительности произошло с фасадом этого здания?",
    "choices": [
     "Фото растянули",
     "Его построили с такими изгибами",
     "Стена просела после ливня",
     "На снимке отражение в стекле"
    ],
    "correct": 1,
    "explanation": "Krzywy Domek в Сопоте действительно построен с волнистыми линиями фасада. Это не оптический эффект.",
    "alt": "Фасад с волнообразными рамами и линиями стен.",
    "source": "https://commons.wikimedia.org/wiki/File:Sopot_Krzywy_Domek.jpg",
    "photo": "late/frame-n1042.webp",
    "credit": "Фото: Andrzej Otrębski · CC BY-SA 3.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/3.0"
   }
  }
 ],
 "Реальные места, странные кадры": [
  {
   "tier": 4,
   "q": {
    "prompt": "В каком штате находится заправка, построенная как чайник?",
    "choices": [
     "Орегон",
     "Айдахо",
     "Вашингтон",
     "Невада"
    ],
    "correct": 2,
    "explanation": "Это Teapot Dome Service Station: бывшая автозаправка в городе Зилла, штат Вашингтон.",
    "alt": "Приземистое здание с ручкой, носиком и круглым основанием.",
    "source": "https://commons.wikimedia.org/wiki/File:Teapot_Dome_Service_Station,_Zillah_WA.jpg",
    "photo": "late/frame-n1169.webp",
    "credit": "Фото: Iflorea · CC BY-SA 4.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/4.0"
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Чем объясняется такой низкий пролёт самолёта над пляжем Махо?",
    "choices": [
     "Шёл учебный воздушный парад",
     "Самолёт сел на воду",
     "Самолёт тянул рекламный баннер",
     "Рядом начинается взлётно-посадочная полоса"
    ],
    "correct": 3,
    "explanation": "Пляж Махо примыкает к аэродрому Принцессы Юлианы. Самолёт на этом фото снижается перед посадкой.",
    "alt": "Самолёт с выпущенным шасси на фоне моря и пляжа с людьми.",
    "source": "https://commons.wikimedia.org/wiki/File:KLM_Airplane_Landing_Passing_Over_Maho_Bay_Beach_1_(6544018145).jpg",
    "photo": "late/frame-n1296.webp",
    "credit": "Фото: Richie Diesterheft from Santa Barbara, CA, USA · CC BY-SA 2.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/2.0"
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Какое животное изображено на этой табличке из Намибии?",
    "choices": [
     "Сурикатов",
     "Сусликов",
     "Лемуров",
     "Луговых собачек"
    ],
    "correct": 0,
    "explanation": "На табличке из Солите́ра в Намибии изображён сурикат. Dead slow здесь означает «крайне медленно».",
    "alt": "На знаке — силуэт стоящего столбиком зверя с длинным хвостом.",
    "source": "https://commons.wikimedia.org/wiki/File:Meerkat_Sign_Dead_Slow_(37742812691).jpg",
    "photo": "late/frame-n1423.webp",
    "credit": "Фото: Sonse · CC BY 2.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by/2.0"
   }
  },
  {
   "tier": 4,
   "q": {
    "prompt": "Где находится улица Болдуин, на которой сделан этот снимок?",
    "choices": [
     "В Веллингтоне",
     "В Данидине",
     "В Крайстчерче",
     "В Окленде"
    ],
    "correct": 1,
    "explanation": "Улица Болдуин находится в новозеландском Данидине. Снимок показывает, насколько крутым бывает её уклон.",
    "alt": "Красное купе на крутом уклоне рядом с белым домом.",
    "source": "https://commons.wikimedia.org/wiki/File:DunedinBaldwinStreet_Parked_Car.jpg",
    "photo": "late/frame-n1550.webp",
    "credit": "Фото: User Oyvind1979 on en.wikipedia · Public domain · размер изменён",
    "license": "https://commons.wikimedia.org/wiki/File:DunedinBaldwinStreet_Parked_Car.jpg#Licensing"
   }
  },
  {
   "tier": 1,
   "q": {
    "prompt": "Какую особенность имеет этот светофор в Сиракьюсе?",
    "choices": [
     "Оба крайних сигнала красные",
     "Жёлтый сигнал вынесен наружу",
     "Зелёный расположен над красным",
     "У светофора нет зелёного"
    ],
    "correct": 2,
    "explanation": "У светофора в районе Типперэри-Хилл зелёный сигнал сверху, а красный снизу — наоборот по сравнению с обычной вертикальной схемой.",
    "alt": "Подвесной светофор с тремя круглыми линзами на фоне неба.",
    "source": "https://commons.wikimedia.org/wiki/File:Tipperary_Hill_-_greenoverred_Syracuse,_New_York.jpg",
    "photo": "late/frame-n1677.webp",
    "credit": "Фото: Doug Kerr · CC BY-SA 2.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/2.0"
   }
  },
  {
   "tier": 5,
   "q": {
    "prompt": "В каком штате США можно проехать сквозь этот ствол?",
    "choices": [
     "Орегон",
     "Вашингтон",
     "Аризона",
     "Калифорния"
    ],
    "correct": 3,
    "explanation": "Это секвойя Чандельер в Калифорнии, рядом с населённым пунктом Леггетт. Через её ствол проходит автомобильный проезд.",
    "alt": "Автомобиль под огромным стволом с проходом у основания.",
    "source": "https://commons.wikimedia.org/wiki/File:LeggettChandelierTreeCar.JPG",
    "photo": "late/frame-n1804.webp",
    "credit": "Фото: Jled12 · CC BY-SA 4.0 · размер изменён",
    "license": "https://creativecommons.org/licenses/by-sa/4.0"
   }
  }
 ],
 "Музыка задом наперёд": [
  {
   "tier": 2,
   "q": {
    "prompt": "Как называется пьеса, если мысленно прокрутить фрагмент вперёд?",
    "choices": [
     "Вальс цветов",
     "К Элизе",
     "Лунный свет",
     "Утреннее настроение"
    ],
    "correct": 1,
    "explanation": "Людвиг ван Бетховен. Багатель ля минор, WoO 59.",
    "media": {
     "kind": "audio",
     "file": "media/rev-01.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=931",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Какое произведение звучит задом наперёд?",
    "choices": [
     "Маленькая ночная серенада",
     "Симфония № 40",
     "Турецкий марш",
     "Свадебный марш"
    ],
    "correct": 0,
    "explanation": "Вольфганг Амадей Моцарт. Серенада соль мажор K. 525, первая часть.",
    "media": {
     "kind": "audio",
     "file": "media/rev-02.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=900",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Как называется эта перевёрнутая тема из классики?",
    "choices": [
     "Пляска смерти",
     "Танец Феи Драже",
     "В пещере горного короля",
     "Утреннее настроение"
    ],
    "correct": 2,
    "explanation": "Эдвард Григ. Пьеса из музыки к «Пер Гюнту», сюита № 1, op. 46.",
    "media": {
     "kind": "audio",
     "file": "media/rev-03.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1888",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Начало какой симфонии включили в обратном направлении?",
    "choices": [
     "Симфония № 9 «Из Нового Света»",
     "Симфония № 40",
     "Неоконченная симфония",
     "Симфония № 5"
    ],
    "correct": 3,
    "explanation": "Людвиг ван Бетховен. Симфония до минор, op. 67, первая часть.",
    "media": {
     "kind": "audio",
     "file": "media/rev-04.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=941",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Какой марш спрятан в этом фрагменте?",
    "choices": [
     "Военный марш Шуберта",
     "Турецкий марш",
     "Марш деревянных солдатиков",
     "Свадебный марш Мендельсона"
    ],
    "correct": 1,
    "explanation": "Вольфганг Амадей Моцарт. Rondo alla turca, финал сонаты ля мажор K. 331.",
    "media": {
     "kind": "audio",
     "file": "media/rev-05.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=108",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  },
  {
   "tier": 5,
   "q": {
    "prompt": "Какую прелюдию узнаёшь по нотам, сыгранным задом наперёд?",
    "choices": [
     "Прелюдия ми минор Шопена",
     "Прелюдия до мажор Баха",
     "Прелюдия до-диез минор Рахманинова",
     "Прелюдия ре-бемоль мажор Шопена"
    ],
    "correct": 1,
    "explanation": "Иоганн Себастьян Бах. Прелюдия до мажор BWV 846 из первого тома «Хорошо темперированного клавира».",
    "media": {
     "kind": "audio",
     "file": "media/rev-06.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=5",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  },
  {
   "tier": 4,
   "q": {
    "prompt": "Как называется этот детский марш, если прослушать его вперёд?",
    "choices": [
     "Марш из «Щелкунчика»",
     "Марш деревянных солдатиков",
     "Военный марш Шуберта",
     "Турецкий марш"
    ],
    "correct": 1,
    "explanation": "Пётр Ильич Чайковский. Пьеса № 5, «Детский альбом», op. 39. Не «Марш» из балета «Щелкунчик».",
    "media": {
     "kind": "audio",
     "file": "media/rev-07.mp3"
    },
    "source": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1806",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "Ноты: Mutopia Project, общественное достояние. Синтез и реверс: оригинальная обработка MyDay."
   }
  }
 ],
 "Кино в движении": [
  {
   "tier": 1,
   "q": {
    "prompt": "Из какого короткометражного фильма этот фрагмент с большим кроликом на лугу?",
    "choices": [
     "Big Buck Bunny",
     "Caminandes: Gran Dillama",
     "Spring",
     "Elephants Dream"
    ],
    "correct": 0,
    "explanation": "Это Big Buck Bunny: белого кролика и лесных хулиганов придумали для открытого проекта Peach.",
    "source": "https://peach.blender.org/about/",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "credit": "© 2008 Blender Foundation | www.bigbuckbunny.org · CC BY 3.0 · немой фрагмент, кадр уменьшен",
    "media": {
     "kind": "video",
     "file": "media/mq-01.mp4"
    }
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Из какого фэнтези-фильма фрагмент с молодой героиней и летящим драконом?",
    "choices": [
     "Elephants Dream",
     "Tears of Steel",
     "Sintel",
     "Spring"
    ],
    "correct": 2,
    "explanation": "Sintel — открытая короткометражка проекта Durian о девушке, ищущей потерянного дракона. Взято из официального трейлера.",
    "source": "https://durian.blender.org/sharing/",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "credit": "© Blender Foundation | durian.blender.org · CC BY 3.0 · немой фрагмент, кадр уменьшен",
    "media": {
     "kind": "video",
     "file": "media/mq-02.mp4"
    }
   }
  },
  {
   "tier": 4,
   "q": {
    "prompt": "Что делает герой в зелёной одежде?",
    "choices": [
     "Стучит молотком",
     "Жестикулирует рукой",
     "Машет шляпой",
     "Держит зонт"
    ],
    "correct": 1,
    "explanation": "В середине фрагмента герой вытягивает руку раскрытой ладонью.",
    "source": "https://orange.blender.org/page/2/",
    "license": "https://creativecommons.org/licenses/by/2.5/",
    "credit": "© 2006 Blender Foundation / Netherlands Media Art Institute / www.elephantsdream.org · CC BY 2.5; архивная копия также помечена CC BY 3.0 NL · немой фрагмент, кадр уменьшен",
    "media": {
     "kind": "video",
     "file": "media/mq-03.mp4"
    }
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Из какого открытого мультфильма фрагмент про непоседливую ламу у забора?",
    "choices": [
     "Spring",
     "Big Buck Bunny",
     "Elephants Dream",
     "Caminandes: Gran Dillama"
    ],
    "correct": 3,
    "explanation": "В Caminandes: Gran Dillama лама Коро пытается добраться до угощения за оградой.",
    "source": "https://commons.wikimedia.org/wiki/File:Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "credit": "© Blender Foundation / Blender Studio, режиссёр Pablo Vazquez · CC BY-SA 3.0 (этот фрагмент и кадр размещаются под той же лицензией) · немой фрагмент, кадр уменьшен",
    "media": {
     "kind": "video",
     "file": "media/mq-04.mp4"
    }
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Что светится в руке у девочки?",
    "choices": [
     "Камень",
     "Бумажный фонарь",
     "Разветвлённый посох",
     "Свеча"
    ],
    "correct": 2,
    "explanation": "Девочка держит посох с двумя светящимися ответвлениями.",
    "source": "https://studio.blender.org/projects/spring/pages/about/",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "credit": "© Blender Foundation | cloud.blender.org/spring · CC BY 4.0 · немой фрагмент, кадр уменьшен",
    "media": {
     "kind": "video",
     "file": "media/mq-05.mp4"
    }
   }
  }
 ],
 "Кино на стоп-кадре": [
  {
   "tier": 1,
   "q": {
    "prompt": "Какие растения видны крупным планом перед кроликом?",
    "choices": [
     "Подсолнухи",
     "Белые цветы",
     "Кактусы",
     "Папоротники"
    ],
    "correct": 1,
    "explanation": "На переднем плане крупно видны белые цветы с жёлтыми серединками. Кролика за ними, строго говоря, не спрятать.",
    "source": "https://peach.blender.org/about/",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "credit": "© 2008 Blender Foundation | www.bigbuckbunny.org · CC BY 3.0 · отдельный кадр, размер изменён",
    "photo": "late/mq-01.webp",
    "alt": "Кадр из короткометражного анимационного фильма."
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Какой пейзаж окружает героиню в этом кадре?",
    "choices": [
     "Песчаная пустыня",
     "Тропический лес",
     "Снежные горы",
     "Городская улица"
    ],
    "correct": 2,
    "explanation": "Вокруг видны заснеженные скалы, а героиня закрывает лицо от холода.",
    "source": "https://durian.blender.org/sharing/",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "credit": "© Blender Foundation | durian.blender.org · CC BY 3.0 · отдельный кадр, размер изменён",
    "photo": "late/mq-02.webp",
    "alt": "Кадр из короткометражного анимационного фильма."
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Из какого фильма этот герой с седыми бакенбардами?",
    "choices": [
     "Spring",
     "Elephants Dream",
     "Sintel",
     "Big Buck Bunny"
    ],
    "correct": 1,
    "explanation": "В Elephants Dream Прог ведёт молодого Эмо по странному механическому миру. Это первый открытый фильм Blender Foundation.",
    "source": "https://orange.blender.org/page/2/",
    "license": "https://creativecommons.org/licenses/by/2.5/",
    "credit": "© 2006 Blender Foundation / Netherlands Media Art Institute / www.elephantsdream.org · CC BY 2.5; архивная копия также помечена CC BY 3.0 NL · отдельный кадр, размер изменён",
    "photo": "late/mq-03.webp",
    "alt": "Кадр из короткометражного анимационного фильма."
   }
  },
  {
   "tier": 1,
   "q": {
    "prompt": "Какое препятствие видно за ламой?",
    "choices": [
     "Проволочный забор",
     "Подъёмный мост",
     "Кирпичная стена",
     "Железные ворота"
    ],
    "correct": 0,
    "explanation": "Столбики и натянутая проволока — забор, на котором держится весь конфликт короткометражки.",
    "source": "https://commons.wikimedia.org/wiki/File:Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "credit": "© Blender Foundation / Blender Studio, режиссёр Pablo Vazquez · CC BY-SA 3.0 (этот фрагмент и кадр размещаются под той же лицензией) · отдельный кадр, размер изменён",
    "photo": "late/mq-04.webp",
    "alt": "Кадр из короткометражного анимационного фильма."
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Как называется фильм с пастушкой и её собакой?",
    "choices": [
     "Sintel",
     "Spring",
     "Elephants Dream",
     "Caminandes: Gran Dillama"
    ],
    "correct": 1,
    "explanation": "Spring — короткометражка Энди Горальчика о пастушке, её собаке и смене сезонов в горах.",
    "source": "https://studio.blender.org/projects/spring/pages/about/",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "credit": "© Blender Foundation | cloud.blender.org/spring · CC BY 4.0 · отдельный кадр, размер изменён",
    "photo": "late/mq-05.webp",
    "alt": "Кадр из короткометражного анимационного фильма."
   }
  }
 ]
};
