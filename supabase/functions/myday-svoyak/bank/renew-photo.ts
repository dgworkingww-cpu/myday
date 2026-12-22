import type { Question } from "../engine.ts";
export const renewPhotos:Record<string,readonly {tier:number;q:Question}[]>={
 "Кадр без фильтра": [
  {
   "tier": 1,
   "q": {
    "prompt": "Что в кадре работает как линейка для размера кресла?",
    "choices": [
     "Люди рядом",
     "Форма облаков",
     "Цвет травы",
     "Пропорции кадра"
    ],
    "correct": 0,
    "explanation": "Рядом стоят люди: по их росту видно, насколько кресло больше обычного.",
    "photo": "late/frame-n0407.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Joseph Gage from Yorkville, IL, USA · CC BY-SA 2.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:World%27s_largest_rocking_chair_(53059035376).jpg",
    "license": "https://creativecommons.org/licenses/by-sa/2.0"
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Где устроилось козье пати?",
    "choices": [
     "На ветках",
     "За камерой",
     "Под землёй",
     "В машине"
    ],
    "correct": 0,
    "explanation": "Несколько коз стоят прямо на ветках.",
    "photo": "late/frame-n0534.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Elena Tatiana Chis · CC BY-SA 4.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:Goats_in_an_argan_tree_Morocco.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0"
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Что на фото больше похоже на горячий спа, чем на обычную лужу?",
    "choices": [
     "Бассейн среди камней",
     "Трава перед камерой",
     "Сухая дорожка",
     "Крыша в кадре"
    ],
    "correct": 0,
    "explanation": "Животные сидят в воде в огороженной чаше среди камней.",
    "photo": "late/frame-n0661.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Doricono · CC BY-SA 3.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:Capybaras_in_Saitama_Children%27s_Zoo.JPG",
    "license": "https://creativecommons.org/licenses/by-sa/3.0"
   }
  },
  {
   "tier": 4,
   "q": {
    "prompt": "Что выдаёт, что кривизна дома не просто наклон камеры?",
    "choices": [
     "Соседние дома и столбы не кривые так же",
     "В кадре есть деревья",
     "Не видно неба",
     "Дом тёмный"
    ],
    "correct": 0,
    "explanation": "Кривые окна и стены не повторяют геометрию соседних фасадов.",
    "photo": "late/frame-n1042.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Andrzej Otrębski · CC BY-SA 3.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:Sopot_Krzywy_Domek.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/3.0"
   }
  },
  {
   "tier": 5,
   "q": {
    "prompt": "Что в кадре намекает, что это не гигантский чайник на плите?",
    "choices": [
     "Колонки рядом со зданием",
     "Ручка у чайника",
     "Выгнутый носик",
     "Красная крыша"
    ],
    "correct": 0,
    "explanation": "Справа от здания стоят топливные колонки.",
    "photo": "late/frame-n1169.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Iflorea · CC BY-SA 4.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:Teapot_Dome_Service_Station,_Zillah_WA.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0"
   }
  }
 ],
 "Фотка с подвохом": [
  {
   "tier": 1,
   "q": {
    "prompt": "Где находятся зрители относительно самолёта?",
    "choices": [
     "У дороги возле пляжа",
     "На лестнице аэропорта",
     "Внутри салона",
     "На крыше терминала"
    ],
    "correct": 0,
    "explanation": "Внизу кадра пляж и стоящие у дороги люди; самолёт летит над ними.",
    "photo": "late/frame-n1296.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Richie Diesterheft from Santa Barbara, CA, USA · CC BY-SA 2.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:KLM_Airplane_Landing_Passing_Over_Maho_Bay_Beach_1_(6544018145).jpg",
    "license": "https://creativecommons.org/licenses/by-sa/2.0"
   }
  },
  {
   "tier": 2,
   "q": {
    "prompt": "Как написано предупреждение под треугольником?",
    "choices": [
     "Dead Slow",
     "Keep Left",
     "Watch Out",
     "No Parking"
    ],
    "correct": 0,
    "explanation": "На табличке видно Dead Slow.",
    "photo": "late/frame-n1423.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Sonse · CC BY 2.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:Meerkat_Sign_Dead_Slow_(37742812691).jpg",
    "license": "https://creativecommons.org/licenses/by/2.0"
   }
  },
  {
   "tier": 3,
   "q": {
    "prompt": "Куда направлен красный автомобиль?",
    "choices": [
     "Носом вниз по улице",
     "Носом вверх по улице",
     "Стоит поперёк улицы",
     "Едет назад из гаража"
    ],
    "correct": 0,
    "explanation": "Передняя часть автомобиля на фото слева, ниже задней.",
    "photo": "late/frame-n1550.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "User Oyvind1979 on en.wikipedia · Public domain · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:DunedinBaldwinStreet_Parked_Car.jpg",
    "license": "https://commons.wikimedia.org/wiki/File:DunedinBaldwinStreet_Parked_Car.jpg#Licensing"
   }
  },
  {
   "tier": 4,
   "q": {
    "prompt": "Где горит красный свет на светофоре в кадре?",
    "choices": [
     "Внизу",
     "Вверху",
     "На соседнем столбе",
     "Все секции потухли"
    ],
    "correct": 0,
    "explanation": "Красный огонь находится в нижней секции.",
    "photo": "late/frame-n1677.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Doug Kerr · CC BY-SA 2.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:Tipperary_Hill_-_greenoverred_Syracuse,_New_York.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/2.0"
   }
  },
  {
   "tier": 5,
   "q": {
    "prompt": "Что лучше всего показывает ширину проезда в дереве?",
    "choices": [
     "Машина внутри проезда",
     "Высота ствола",
     "Цвет номерного знака",
     "Номер на табличке"
    ],
    "correct": 0,
    "explanation": "По ширине машины видно, сколько места остаётся по бокам.",
    "photo": "late/frame-n1804.webp",
    "alt": "Фотоподсказка к вопросу.",
    "credit": "Jled12 · CC BY-SA 4.0 · размер изменён",
    "source": "https://commons.wikimedia.org/wiki/File:LeggettChandelierTreeCar.JPG",
    "license": "https://creativecommons.org/licenses/by-sa/4.0"
   }
  }
 ]
};
