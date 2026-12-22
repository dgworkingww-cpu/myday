import type { Question } from "../engine.ts";
export const partyPhotos:Record<string,readonly {tier:number;q:Question}[]>={
  "Здания, которые не стесняются": [
    {
      "tier": 1,
      "q": {
        "prompt": "Что на самом деле делали в этом здании на Лонг-Айленде?",
        "choices": [
          "Продавали уток",
          "Ремонтировали рыбацкие лодки",
          "Хранили зерно",
          "Сдавали лодки напрокат"
        ],
        "correct": 0,
        "explanation": "Big Duck — бывшая лавка утиных продуктов; силуэт здания сразу подсказывал покупателям, что внутри.",
        "alt": "Белое здание в форме гигантской утки, с дверью в корпусе.",
        "source": "https://commons.wikimedia.org/wiki/File:Big_Duck.JPG",
        "photo": "late/a-real-duck.webp",
        "credit": "Фото: Jemattox · CC BY-SA 3.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "В какой стране встречает водителей этот гигантский омар?",
        "choices": [
          "Канада",
          "Австралия",
          "Норвегия",
          "Новая Зеландия"
        ],
        "correct": 1,
        "explanation": "Big Lobster встречает на въезде в Кингстон-Саут-Ист в Южной Австралии. Это скульптура, а не ресторанная порция.",
        "alt": "Огромный красный омар над площадкой в Кингстон-Саут-Ист.",
        "source": "https://commons.wikimedia.org/wiki/File:Kingston_SE_lobster.JPG",
        "photo": "late/a-real-lobster.webp",
        "credit": "Фото: riana_dzasta · CC BY-SA 3.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Что находится за этим рядом гигантских книжных корешков?",
        "choices": [
          "Хранилище редких рукописей",
          "Книжный магазин",
          "Гараж библиотеки",
          "Наружный экран кинотеатра"
        ],
        "correct": 2,
        "explanation": "Community Bookshelf прикрывает фасад парковочного гаража Центральной библиотеки Канзас-Сити.",
        "alt": "Фасад с огромными вертикальными корешками книг.",
        "source": "https://www.loc.gov/resource/highsm.67828/",
        "photo": "late/a-real-shelf.webp",
        "credit": "Фото: Carol M. Highsmith / Library of Congress, Prints & Photographs Division · Public domain · размер изменён",
        "license": "https://www.loc.gov/pictures/collection/highsm/"
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Где находится этот старый павильон с гигантским ананасом на крыше?",
        "choices": [
          "Уэльс",
          "Бельгия",
          "Нидерланды",
          "Шотландия"
        ],
        "correct": 3,
        "explanation": "Dunmore Pineapple — павильон близ Данмора в Шотландии. Это камень, а не огромный фрукт из парка аттракционов.",
        "alt": "Каменный павильон с крышей в форме крупного ананаса.",
        "source": "https://commons.wikimedia.org/wiki/File:Dunmore_pineapple.jpg",
        "photo": "late/a-real-dunmore2.webp",
        "credit": "Фото: giannandrea · CC0 · размер изменён",
        "license": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
      }
    },
    {
      "tier": 1,
      "q": {
        "prompt": "Какую обувь изображает настоящий дом Хейнса в Пенсильвании?",
        "choices": [
          "Кроссовок",
          "Ботинок",
          "Сапог до колена",
          "Сандалию"
        ],
        "correct": 1,
        "explanation": "Этот дом-ботинок в Пенсильвании построил торговец обувью Мэлон Хейнс, чтобы рекламировать своё дело.",
        "alt": "Белый дом с выступающим носком, каблуком и имитацией шнуровки.",
        "source": "https://commons.wikimedia.org/wiki/File:Haines_Shoe_House.jpg",
        "photo": "late/a-real-shoe.webp",
        "credit": "Фото: PLBthetoonist · CC BY-SA 4.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Как называется эта настолько узкая улица немецкого Ройтлингена, что в ней почти не разминуться?",
        "choices": [
          "Крамергассе",
          "Кирхгассе",
          "Маркштрассе",
          "Шпройерхофштрассе"
        ],
        "correct": 3,
        "explanation": "Шпройерхофштрассе — реальный переулок Ройтлингена, а не служебный зазор между декорациями.",
        "alt": "Каменный проход между двумя стенами на улице Ройтлингена.",
        "source": "https://commons.wikimedia.org/wiki/File:Landappbw_489214_1817_Engste_Stra%C3%9Fe_der_Welt_Reutlingen.jpg",
        "photo": "late/a-real-alley.webp",
        "credit": "Фото: David · CC0 · размер изменён",
        "license": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
      }
    }
  ],
  "Такое реально было": [
    {
      "tier": 2,
      "q": {
        "prompt": "Что сделали с мебелью внутри этого перевёрнутого дома в Шимбарке?",
        "choices": [
          "Прикрепили к потолку",
          "Поставили как в обычном доме",
          "Спрятали в стенах",
          "Вынесли во двор"
        ],
        "correct": 0,
        "explanation": "В польском Шимбарке перевёрнут не только фасад: обстановка закреплена на потолке.",
        "alt": "Польский деревянный дом с крышей у земли и фундаментом наверху.",
        "source": "https://commons.wikimedia.org/wiki/File:09_25_DOM_SZ_2.JPG",
        "photo": "late/a-real-upside.webp",
        "credit": "Фото: Tomasz Sienicki · CC BY 3.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by/3.0"
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Во что жители Нового Орлеана превратили эту старую микроволновку?",
        "choices": [
          "В ящик для почты",
          "В уличную мини-библиотеку",
          "В контейнер для крышечек",
          "В кормушку для кошек"
        ],
        "correct": 1,
        "explanation": "Микроволновка стала Little Free Library — небольшим шкафчиком для бесплатного обмена книгами.",
        "alt": "Старая микроволновка в жёлтой раме, переделанная в уличный шкафчик.",
        "source": "https://commons.wikimedia.org/wiki/File:Carrollton_Avenue_New_Orleans_LA_Microwave_Little_Free_Library.jpg",
        "photo": "late/a-real-microwave.webp",
        "credit": "Фото: Infrogmation of New Orleans · CC BY 2.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by/2.0"
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "В каком новозеландском городе сняли этот дорожный знак?",
        "choices": [
          "Данидин",
          "Нейпир",
          "Оамару",
          "Веллингтон"
        ],
        "correct": 2,
        "explanation": "Знак Penguins Crossing сфотографирован в Оамару, на Южном острове Новой Зеландии.",
        "alt": "Дорожный знак с силуэтом пингвина и надписью Penguins Crossing.",
        "source": "https://commons.wikimedia.org/wiki/File:Road_Sign_Penguins_Crossing_NZ.jpg",
        "photo": "late/a-real-penguin.webp",
        "credit": "Фото: MSeses · CC BY-SA 3.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Почему шотландский Далл и американский Боринг оказались на одном знаке?",
        "choices": [
          "Они названы в честь одного человека",
          "Оба названия по-английски означают «скучный»",
          "Их основали в один год",
          "Далл раньше находился в Орегоне"
        ],
        "correct": 1,
        "explanation": "Dull и Boring — названия двух реальных населённых пунктов. Благодаря игре слов сообщества подружились и даже обзавелись общим днём.",
        "alt": "Указатель Welcome to Dull; ниже упомянут населённый пункт из Орегона.",
        "source": "https://commons.wikimedia.org/wiki/File:Dull_and_Boring.JPG",
        "photo": "late/a-real-dull-boring.webp",
        "credit": "Фото: Peter Mercator · CC BY-SA 3.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    {
      "tier": 1,
      "q": {
        "prompt": "Над чем смеётся надпись «No kangaroos in Austria»?",
        "choices": [
          "Над тем, что путают Австрию и Австралию",
          "Над тем, что в Вене нельзя держать домашних животных",
          "Над тем, что слово kangaroo родом из немецкого",
          "Над тем, что в австрийских горах живут сумчатые"
        ],
        "correct": 0,
        "explanation": "Австрия и Австралия почти созвучны по-английски. Венский сувенир обыгрывает эту путаницу.",
        "alt": "Сувениры с шутливым предупреждением про кенгуру в Австрии.",
        "source": "https://commons.wikimedia.org/wiki/File:No_kangaroos_in_Austria_merchandise,_Austria,_2025.jpg",
        "photo": "late/a-real-austria.webp",
        "credit": "Фото: Chris Olszewski · CC BY-SA 4.0 · размер изменён",
        "license": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Что выпускала компания, которая построила офис в форме своего товара?",
        "choices": [
          "Вазы",
          "Садовые лейки",
          "Плетёные корзины",
          "Музыкальные шкатулки"
        ],
        "correct": 2,
        "explanation": "Это бывшая штаб-квартира The Longaberger Company в Огайо. Компания известна своими плетёными корзинами.",
        "alt": "Многоэтажное здание с огромными ручками в форме корзины.",
        "source": "https://commons.wikimedia.org/wiki/File:Newark-ohio-longaberger-headquarters-front.jpg",
        "photo": "late/a-real-basket.webp",
        "credit": "Фото: Derek Jensen (Tysto) · Public domain · размер изменён",
        "license": "https://creativecommons.org/publicdomain/mark/1.0/"
      }
    }
  ]
};
