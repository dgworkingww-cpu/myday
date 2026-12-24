// Real licensed photographs reused from the already present Svoyak public asset pool.
export type CaptionMood="party"|"memes"|"smart"|"spicy"|"holiday"|"mix";
export type CaptionTag="animals"|"absurd"|"tech"|"food"|"holiday";
export type CaptionScene={id:string;file:string;tag:CaptionTag;alt:string;prompts:Partial<Record<Exclude<CaptionMood,"mix">,string>>;author:string;credit:string;source:string;license:string;licenseName:string;date:string;edit:string;sha256:string;bytes:number;width:number;height:number;relationship:string;context?:{note:string;reference:string;verifiedOn:string}};
export const captionScenes:readonly CaptionScene[] = [
  {
    "id": "caption-photo-v21-dogs",
    "file": "media/v16/m-35436c7ee2b6fe.webp",
    "tag": "animals",
    "alt": "Два пса устроились в открытом багажнике автомобиля.",
    "prompts": {
      "party": "Что написали друзья, когда третий раз перенесли встречу?",
      "memes": "Придумай свою подпись в вайбе «Вот такие дела, собачка»."
    },
    "author": "Olgierd Rudak",
    "credit": "Funny dogs in a car's trunk (2026-08-20).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Funny_dogs_in_a_car%27s_trunk_(2026-08-20).jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-08-20 13:51:05",
    "edit": "resized/converted to WebP",
    "sha256": "2ad4f20e7883318c2aa3e8b35e60ad8b7d11edd2c500f79b9079ee6ccdde9b7a",
    "bytes": 131036,
    "width": 720,
    "height": 540,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin",
    "context": {
      "note": "Отсылка к осеннему мему 2026 года; на фото другие собаки, это не первоначальный мем.",
      "reference": "https://www.mlg.ru/ratings/research/15270/",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-punch",
    "file": "media/v16/m-496f9e9cd5413a.webp",
    "tag": "animals",
    "alt": "Обезьянка Панч лежит рядом с плюшевым орангутаном.",
    "prompts": {
      "party": "Подпиши фото как сообщение после тяжёлого понедельника.",
      "memes": "У Панча есть плюшевая поддержка. Придумай подпись про того, кто не даёт тебе сорваться."
    },
    "author": "Daiei Onoguchi",
    "credit": "Punch the Monkey Ichikawa City Zoo 2026 9.png",
    "source": "https://commons.wikimedia.org/wiki/File:Punch_the_Monkey_Ichikawa_City_Zoo_2026_9.png",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-03-07",
    "edit": "resized/converted to WebP",
    "sha256": "c551f5f991cfad6d3d7f00c8b90c568420f3e8ab98c9c6a56949ee43f06613c9",
    "bytes": 160998,
    "width": 720,
    "height": 720,
    "relationship": "authentic photograph; actual named animal, no claim of original viral meme",
    "context": {
      "note": "Подлинное фото обезьянки Панч; её история стала мемом 2026 года. Не утверждаем, что это исходный вирусный кадр.",
      "reference": "https://t-j.ru/best-memes-2026/",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-shocked",
    "file": "media/v16/m-0c8ef462ad72fa.webp",
    "tag": "animals",
    "alt": "Кот с широко раскрытыми глазами и приоткрытым ртом.",
    "prompts": {
      "party": "Как выглядел друг, когда увидел общий счёт?",
      "memes": "«Да ты шуешь». Придумай максимально конкретную причину такой реакции.",
      "spicy": "Когда после близости услышал самую неожиданную фразу. Подпиши реакцию."
    },
    "author": "Sandrasingh1",
    "credit": "Shocked cat in the HSS.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Shocked_cat_in_the_HSS.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-01-19 16:24:34",
    "edit": "resized/converted to WebP",
    "sha256": "22cdc6baefa2e9e5b5807a605caaf764aa3cda5b4c9a6c1c836ce66bda736313",
    "bytes": 50942,
    "width": 540,
    "height": 720,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin",
    "context": {
      "note": "Фраза из русскоязычных мемов 2026 года; фото обычного кота, не исходный мем.",
      "reference": "https://www.mlg.ru/ratings/research/15270/",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-capy",
    "file": "media/v16/m-a70ce0f7229bae.webp",
    "tag": "animals",
    "alt": "Капибара отдыхает на камне.",
    "prompts": {
      "party": "Подпиши фото от лица того, кто вообще не переживает из-за дедлайна.",
      "memes": "Придумай короткое сообщение в чат «у нас проблема» от этого спокойного персонажа."
    },
    "author": "Zzarrafii",
    "credit": "Alone Capybara in Surabaya Zoo.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Alone_Capybara_in_Surabaya_Zoo.jpg",
    "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "licenseName": "CC0",
    "date": "2026-10-17 11:06:26",
    "edit": "resized/converted to WebP",
    "sha256": "6e7964abf56c667f426a7edc0569508221d0b011a1ce46801bb63fdda99201a4",
    "bytes": 104264,
    "width": 720,
    "height": 541,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-dogball",
    "file": "media/v16/m-4a4819400d1436.webp",
    "tag": "animals",
    "alt": "Маленькая чихуахуа рядом с ярким большим мячом.",
    "prompts": {
      "party": "Подпиши фото как афишу соревнований, к которым никто не готов.",
      "memes": "Сделай реакцию «я и мои непомерные планы».",
      "spicy": "Подпиши самый уверенно проваленный подкат после полуночи."
    },
    "author": "Nakonana",
    "credit": "Dog ball and Chihuahua 2026-05-03.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Dog_ball_and_Chihuahua_2026-05-03.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-05-03 13:26:42",
    "edit": "resized/converted to WebP",
    "sha256": "f032fa55e452b084da28333033dd259a1d91ab76b23d97c6a8378af2f18f89e4",
    "bytes": 18472,
    "width": 720,
    "height": 541,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-quokka",
    "file": "media/v16/m-9ea52abd291c91.webp",
    "tag": "animals",
    "alt": "Квокка с детёнышем у двери пекарни.",
    "prompts": {
      "party": "Придумай смешной статус для тех, кто пришёл в магазин только за хлебом.",
      "memes": "Что они пишут в общем чате, если до зарплаты три дня?"
    },
    "author": "JamesHenstridge",
    "credit": "Quokka and Joey at the Rottnest Bakery, July 2026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Quokka_and_Joey_at_the_Rottnest_Bakery,_July_2026.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-07-29 14:44:05",
    "edit": "resized and converted to WebP",
    "sha256": "ed0f8eaa255a8be11bacfad1a3cc95c11f489d8b46161a204f33799c28a1d67c",
    "bytes": 68126,
    "width": 720,
    "height": 540,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-b5-penguinstreet",
    "file": "media/v16/m-d80103e3baca74.webp",
    "tag": "animals",
    "alt": "Пингвин гуляет по улице Кейптауна среди красных огней.",
    "prompts": {
      "party": "Подпиши последний кадр прогулки в 04:00.",
      "memes": "Поймай вайб пингвина-нигилиста: напиши подпись к его воображаемому вечернему сообщению."
    },
    "author": "Stanislav Stelmakhovich",
    "credit": "A lone African penguin walks along a quiet Cape Town street beside a fence.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_lone_African_penguin_walks_along_a_quiet_Cape_Town_street_beside_a_fence.jpg",
    "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "licenseName": "CC0",
    "date": "2026-01-25",
    "edit": "resized/converted to WebP",
    "sha256": "54866fc533a2532f2bfaa5d8a94dacd97bdf327a3f70171e2775d526d3a59824",
    "bytes": 34898,
    "width": 480,
    "height": 720,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin",
    "context": {
      "note": "Отсылка к тренду января 2026 года. Здесь другое настоящее фото пингвина, не кадр из фильма.",
      "reference": "https://t-j.ru/best-memes-2026/",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-weirdcar",
    "file": "media/v16/m-ca6299c04b0589.webp",
    "tag": "absurd",
    "alt": "Трёхколёсный транспорт с большим мягким креслом.",
    "prompts": {
      "party": "Подпиши объявление о продаже: «Отличный вариант на каждый день».",
      "memes": "«Можно, а зачем?» — придумай отзыв на этот транспорт.",
      "smart": "Придумай название стартапа с этим устройством.",
      "spicy": "Придумай отмазку, почему после свидания приехал именно на этом."
    },
    "author": "Richard Law",
    "credit": "A really unusual vehicle - geograph.org.uk - 8427933.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_really_unusual_vehicle_-_geograph.org.uk_-_8427933.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/2.0",
    "licenseName": "CC BY-SA 2.0",
    "date": "2026-10-11",
    "edit": "resized/converted to WebP",
    "sha256": "58a9885ffd3620455979f97e22d5e939923ddf0eaa1f457dea13192785d45fa9",
    "bytes": 118130,
    "width": 720,
    "height": 540,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin",
    "context": {
      "note": "Мем 2026 года связан с интервью представителя АвтоВАЗа; на фото другой настоящий транспорт.",
      "reference": "https://www.mlg.ru/ratings/research/15270/",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-cow",
    "file": "media/v16/m-ad34431adc2ba5.webp",
    "tag": "tech",
    "alt": "Небольшой передвижной робот выполнен в форме милой коровы.",
    "prompts": {
      "party": "Короткая подпись, когда позвали помочь на кухне, а прислали это.",
      "memes": "Когда ждёшь нейрослоп, а это реальный робот. Подпиши кадр.",
      "smart": "Как объяснить инвестору назначение этой штуки одним предложением?",
      "spicy": "Напиши сообщение с флиртом, которое по ошибке попало в рабочий чат."
    },
    "author": "Tessa Bury",
    "credit": "Cow-Shaped Mobile Robot.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cow-Shaped_Mobile_Robot.jpg",
    "license": "https://creativecommons.org/licenses/by/4.0",
    "licenseName": "CC BY 4.0",
    "date": "2026-07-17 22:54:54",
    "edit": "resized and converted to WebP",
    "sha256": "8dcc8b8159ca717384b27106f4496fb1a8c13edb70fa33930090ab56fd03ee40",
    "bytes": 48086,
    "width": 720,
    "height": 576,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin",
    "context": {
      "note": "Слово «нейрослоп» вошло в поисковые тренды 2026 года; на фото настоящая конструкция.",
      "reference": "https://www.vedomosti.ru/society/news/2026/12/18/1422184-poiskovimi-trendami",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-robocon",
    "file": "media/v16/m-40a7e53238701a.webp",
    "tag": "tech",
    "alt": "Гуманоидный робот на выставке робототехники, в стойке.",
    "prompts": {
      "party": "Что скажет робот после первой встречи с нашей компанией?",
      "memes": "Кто кого замог на этой выставке? Подпиши кадр как комментарий в ленте.",
      "smart": "Придумай неожиданное применение роботу вне выставки."
    },
    "author": "Gage Skidmore",
    "credit": "UFB Nebius robot (55674216070).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:UFB_Nebius_robot_(55674216070).jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-11-13 11:05:25",
    "edit": "resized/converted to WebP",
    "sha256": "def28612f5c656c3018b2f48d3f9394818a3c3789af3ddce842e5a933740fcd6",
    "bytes": 30332,
    "width": 720,
    "height": 480,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin",
    "context": {
      "note": "Сленг «могнуть» из поисковых трендов 2026 года; это настоящее мероприятие, не оригинальный мем.",
      "reference": "https://www.vedomosti.ru/society/news/2026/12/18/1422184-poiskovimi-trendami",
      "verifiedOn": "2026-12-24"
    }
  },
  {
    "id": "caption-photo-v21-spacetoilet",
    "file": "media/v16/m-68023d3420c638.webp",
    "tag": "tech",
    "alt": "Туалет космического аппарата с необычными креплениями.",
    "prompts": {
      "party": "Напиши отзыв туриста об апартаментах с таким санузлом.",
      "memes": "Подпиши кадр «взял самый дешёвый номер».",
      "smart": "Как бы производитель рекламировал это устройство обычным людям?",
      "spicy": "Когда бывший снова написал в 03:00. Подпиши идеальное укрытие от переписки."
    },
    "author": "Chicken4War",
    "credit": "Space toilet, CNE 2026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Space_toilet,_CNE_2026.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-08-25 17:36:01",
    "edit": "resized/converted to WebP",
    "sha256": "eb6e6a5e792a6dcd21c2c82db16400bfe8edc35fe392caad251884338937b7b2",
    "bytes": 37178,
    "width": 480,
    "height": 720,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-shoes",
    "file": "media/v16/m-30646fe49fa34b.webp",
    "tag": "absurd",
    "alt": "Огромный чёрный ботинок выставлен в помещении.",
    "prompts": {
      "party": "Напиши отзыв маркетплейса, где покупатель случайно выбрал не тот размер.",
      "memes": "Подпиши фото как доказательство, что заказ пришёл ровно по описанию.",
      "smart": "Придумай слоган для самого странного музея.",
      "spicy": "Напиши неловкий ответ на фразу «размер не важен» после первого свидания."
    },
    "author": "P1898",
    "credit": "World’s largest pair of shoes of November 29 2026 Marikina 01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:World%E2%80%99s_largest_pair_of_shoes_of_November_29_2026_Marikina_01.jpg",
    "license": "https://creativecommons.org/licenses/by/4.0",
    "licenseName": "CC BY 4.0",
    "date": "2026-11-29 03:39:03",
    "edit": "resized/converted to WebP",
    "sha256": "102180262e54a550f4acf9d1ebd378f58876eedbe65082d337f855747af01316",
    "bytes": 62328,
    "width": 720,
    "height": 611,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-house",
    "file": "media/v16/m-6760ea68009546.webp",
    "tag": "absurd",
    "alt": "Настоящий дом построен крышей вниз.",
    "prompts": {
      "party": "Как бы выглядело объявление о сдаче этой квартиры?",
      "memes": "Подпиши итог ремонта, который друг обещал сделать сам.",
      "smart": "Объясни архитектору, почему этот проект прошёл согласование."
    },
    "author": "Chicken4War",
    "credit": "The Upside Down House, Niagara Falls 2026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:The_Upside_Down_House,_Niagara_Falls_2026.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-08-19 13:17:37",
    "edit": "resized/converted to WebP",
    "sha256": "c89c3db857d24cebcddc4b4c9368440607cd47f2cc69d920e7fe64a24f613587",
    "bytes": 70358,
    "width": 720,
    "height": 480,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-crabice",
    "file": "media/v16/m-2f5bf080123046.webp",
    "tag": "food",
    "alt": "Мороженое в рожке украшено хрустящим крабом.",
    "prompts": {
      "party": "Напиши отзыв клиента, который ожидал просто ванильное мороженое.",
      "memes": "Подпиши блюдо как эксперимент, на который никто не соглашался."
    },
    "author": "Mzaki",
    "credit": "Crunchy crab topped soft serve.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Crunchy_crab_topped_soft_serve.jpg",
    "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "licenseName": "CC0",
    "date": "2026-08-23 10:45:39",
    "edit": "resized/converted to WebP",
    "sha256": "cbcbf69f265ea039529b70aae2e27f23440654bf6b1da61b752fdff0a660a364",
    "bytes": 37018,
    "width": 542,
    "height": 720,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-mayonnaise",
    "file": "media/v16/m-1591df787d10c9.webp",
    "tag": "food",
    "alt": "Два человека на сцене готовят необычное мягкое мороженое с майонезом.",
    "prompts": {
      "party": "Как назвать этот десерт в меню дорогого ресторана?",
      "memes": "Придумай подпись к финалу совершенно лишнего кулинарного стартапа.",
      "smart": "Напиши презентацию продукта одной короткой фразой, не объясняя состав."
    },
    "author": "Tessa Bury",
    "credit": "Mayonnaise Soft-Serve Preparation.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mayonnaise_Soft-Serve_Preparation.jpg",
    "license": "https://creativecommons.org/licenses/by/4.0",
    "licenseName": "CC BY 4.0",
    "date": "2026-07-18 11:39:52",
    "edit": "resized and converted to WebP",
    "sha256": "d16fad3321f2c027f672e27b48ba3f7242043ddae18f7e7cd0f2207df02fad52",
    "bytes": 46662,
    "width": 720,
    "height": 515,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-astro",
    "file": "media/v16/m-961c55f8658a28.webp",
    "tag": "holiday",
    "alt": "Два астронавта делятся праздничной едой на МКС.",
    "prompts": {
      "holiday": "Напиши новогодний тост за компанию, которая даже в космосе нашла стол."
    },
    "author": "NASA Johnson Space Center",
    "credit": "Astronauts Nick Hague and Suni Williams share snacks and goodies on Christmas Eve (iss072e403985).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Astronauts_Nick_Hague_and_Suni_Williams_share_snacks_and_goodies_on_Christmas_Eve_(iss072e403985).jpg",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "Public domain",
    "date": "Taken on 24 December 2024",
    "edit": "resized and converted to WebP",
    "sha256": "8cac648739e177909f5473a60eb2de5b7cd3c71a1e11ab865305bc14f0b64b70",
    "bytes": 102500,
    "width": 720,
    "height": 480,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-b4-santa",
    "file": "media/v16/m-6b872f8283722a.webp",
    "tag": "holiday",
    "alt": "Человек в костюме Санта-Клауса сидит в белом минивэне.",
    "prompts": {
      "holiday": "Почему в этом году вместо оленей появился минивэн? Придумай подпись."
    },
    "author": "Mp12049",
    "credit": "Santa Sighting in Modern Sleigh- December 11 2026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Santa_Sighting_in_Modern_Sleigh-_December_11_2026.jpg",
    "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "licenseName": "CC0",
    "date": "2026-12-11 12:47:09",
    "edit": "resized/converted to WebP",
    "sha256": "6f3ea08b11801ed9cafba8fccbca87e4dbeb91e315106398a649307f1babfe8e",
    "bytes": 19058,
    "width": 404,
    "height": 314,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-sydney",
    "file": "media/v16/m-780c663d11c2a9.webp",
    "tag": "holiday",
    "alt": "Фасад украшен большим красным подарком.",
    "prompts": {
      "holiday": "Как подписать подарок, который не влез даже в самый большой пакет?"
    },
    "author": "Chris Olszewski",
    "credit": "Christmas decorations in Sydney, 2026, 02.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Christmas_decorations_in_Sydney,_2026,_02.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "licenseName": "CC BY-SA 4.0",
    "date": "2026-12-05 11:46:52",
    "edit": "resized/converted to WebP",
    "sha256": "48571c05327d09556f4b762e57742068b8729ecacc3ba7b04a8e6b20042a87cf",
    "bytes": 74138,
    "width": 540,
    "height": 720,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-harbintrain",
    "file": "media/v16/m-e56697b535ebb8.webp",
    "tag": "holiday",
    "alt": "На зимнем фестивале стоит большая светящаяся ледяная конструкция в форме поезда.",
    "prompts": {
      "holiday": "Напиши объявление о новогоднем рейсе, который точно опоздает."
    },
    "author": "Garosio33",
    "credit": "Harbin Ice & Snow Festival 2026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Harbin_Ice_%26_Snow_Festival_2026.jpg",
    "license": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "licenseName": "CC0",
    "date": "2026-01-15 16:59:59",
    "edit": "resized/converted to WebP",
    "sha256": "37d710edc2dac6ca0c4afa5586555630fc6f458dbaa7a502dc3c44a98d53609c",
    "bytes": 54054,
    "width": 720,
    "height": 540,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  },
  {
    "id": "caption-photo-v21-makati",
    "file": "media/v16/m-07bfb163c9797f.webp",
    "tag": "holiday",
    "alt": "Огромная празднично украшенная ёлка внутри большого здания.",
    "prompts": {
      "holiday": "Какой комментарий оставит друг, увидев счёт за украшения и электричество?"
    },
    "author": "P1898",
    "credit": "Christmas trees December 13 2026 giant decorated Makati 05.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Christmas_trees_December_13_2026_giant_decorated_Makati_05.jpg",
    "license": "https://creativecommons.org/licenses/by/4.0",
    "licenseName": "CC BY 4.0",
    "date": "2026-12-13 01:19:30",
    "edit": "resized/converted to WebP",
    "sha256": "de2298bb98c4d52df5c23f9fe4680affe000bfa1a8bed3c1ef968d1389bb3453",
    "bytes": 67048,
    "width": 340,
    "height": 720,
    "relationship": "authentic photograph; original caption task, not a claim of viral origin"
  }
];
