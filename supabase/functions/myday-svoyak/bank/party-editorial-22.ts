import type {Question} from "../engine.ts";
import type {Topic} from "../rules.ts";
import {partyEditorial21,partyEditorial21Topics} from "./party-editorial-21.ts";
import {rewrite22A,rewrite22ATopics} from "./party-rewrite-22-a.ts";
import {rewrite22B,rewrite22BTopics} from "./party-rewrite-22-b.ts";
import {rewrite22BTail,rewrite22BTailTopics} from "./party-rewrite-22-b-tail.ts";
import {rewrite22Records,rewrite22RecordsTopics} from "./rewrite22-records.ts";
import {rewrite22ADark,rewrite22ADarkTopics} from "./party-rewrite-22-a-dark.ts";
const mediaPrompts22:Record<string,string>={
  "hybrid/qa17-01.webp": "Как называется этот подозрительный завтрак?",
  "hybrid/qa17-04.webp": "Кого фруктовая лавка наняла охранником?",
  "hybrid/qa17-06.webp": "Кто вышел на маршрут без водительских прав?",
  "hybrid/qa17-02.webp": "Что выращивает фермер с лицензией на полёты?",
  "hybrid/qa17-07.webp": "Как зовут пушистую закуску?",
  "hybrid/qa17-03.webp": "Что за фруктовый морской узел?",
  "hybrid/qa17-05.webp": "Чья недвижимость за городом?",
  "hybrid/qa17-08.webp": "Кто слышит рассвет лучше всех?",
  "hybrid/qa17-09.webp": "Как зовут плод, устроивший фруктовый кроссовер?",
  "media/newfx-871574.mp3": "Кто записал этот концерт под окном?",
  "media/newfx-880916.mp3": "Что тебя пытаются накормить этим голосом?",
  "media/newfx-878321.mp3": "Какой момент игры только что озвучили?",
  "media/newfx-859978.mp3": "За что этот звук прилетел игроку?",
  "media/newfx-858840.mp3": "Что тут говорит «бип» вместо банковского приложения?",
  "media/tv1512.mp4": "Какой вирусный жест здесь повторяют?",
  "media/tv1531.mp4": "Чем природе заменили голову этому герою?",
  "media/tv1550.mp4": "У этой космической поездки какой маршрут?",
  "media/tv1569.mp4": "За какую сборную здесь болели?",
  "media/tv1588.mp4": "Что дорогое висит над зрителями стадиона?",
  "media/newv-illusion.mp4": "Мозг уверяет, что лицо выпуклое. А что сверху на самом деле?",
  "media/newv-trafficbot.mp4": "Робот получил какую работу на дороге?",
  "media/tr1501.mp3": "Что тут играет: бит или обычная человеческая речь?",
  "media/tr1530.mp3": "Диджей испортил вторую половину каким способом?",
  "media/tr1559.mp3": "Бит во второй половине разогнался или затормозил?",
  "media/tr1588.mp3": "Что случилось с темпом, когда бит повторился?",
  "media/tr1617.mp3": "Какой ретро-эффект врубили после повтора?",
  "hybrid/qa19-01.webp": "Кто в зоопарке теперь работает ночником?",
  "hybrid/qa19-02.webp": "Что получится из птицы и интерьерного декора?",
  "hybrid/qa19-03.webp": "Кто вышел на дачный субботник?",
  "hybrid/qa19-04.webp": "Кого продадут в строительном магазине?",
  "hybrid/qa19-05.webp": "Кто вылез из пекарни и просит не подходить?",
  "hybrid/qa20-01.webp": "Кого позвали в бар на чемпионат по меткости?",
  "hybrid/qa20-02.webp": "Кто устроил концерт на берегу пруда?",
  "hybrid/qa20-03.webp": "Кто у автослесаря заехал на диагностику?",
  "hybrid/qa20-04.webp": "Какую модель выпустили в горном автосалоне?",
  "hybrid/qa20-05.webp": "Кто включил свет в подводной квартире?"
};
const media22=Object.fromEntries(Object.entries(partyEditorial21).filter(([,rows])=>rows.every(({q})=>q.photo||q.media)).map(([name,rows])=>[name,rows.map(({tier,q})=>({tier,q:{...q,prompt:mediaPrompts22[q.photo??q.media!.file]??q.prompt}}))]));
const media22Topics=Object.fromEntries(Object.keys(media22).map(n=>[n,partyEditorial21Topics[n]]));
export const reel22:Record<string,{tier:number;q:Question}[]>={"Рилсы без контекста":[
  {
    "tier": 1,
    "q": {
      "prompt": "Охранник ушёл в режим энергосбережения. Что он охраняет?",
      "choices": [
        "Лавку сувениров",
        "Отдел мясных деликатесов",
        "Магазин обуви",
        "Пункт выдачи"
      ],
      "correct": 0,
      "explanation": "Рыжий кот действительно присматривает за сувенирной лавкой на улице Малиоборо в Индонезии. Имеет право на перерыв.",
      "photo": "hybrid/reel22-01.webp",
      "alt": "Рыже-белый кот спит на прилавке с цветными брелоками и украшениями.",
      "source": "https://commons.wikimedia.org/wiki/File:A_Cat_Guarding_a_Souvenir_Shop.jpg",
      "credit": "Himellya; кадрировано, уменьшено до 400×400, WebP.",
      "license": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  {
    "tier": 2,
    "q": {
      "prompt": "Курьер сказал: «Спускайтесь, я у подъезда». Что привёз этот сотрудник?",
      "choices": [
        "Продукты из супермаркета",
        "Багаж из аэропорта",
        "Книги из библиотеки",
        "Контейнер с инструментами"
      ],
      "correct": 0,
      "explanation": "Это робот доставки продуктов финской сети S-Market, сфотографированный в Хельсинки.",
      "photo": "hybrid/reel22-02.webp",
      "alt": "Маленькая белая коробка на шести колёсах стоит на тротуаре, сбоку зелёная маркировка.",
      "source": "https://commons.wikimedia.org/wiki/File:Grocery_delivery_robot.jpg",
      "credit": "Ypsilon from Finland; кадрировано, уменьшено до 400×400, WebP.",
      "license": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  {
    "tier": 3,
    "q": {
      "prompt": "Вышел из лифта и попал в интернет-хоррор. Как называется такая эстетика?",
      "choices": [
        "Бекрумс",
        "Соларпанк",
        "Дримкор-фэнтези",
        "Киберпанк"
      ],
      "correct": 0,
      "explanation": "Пустые тревожные пространства вдохновили вирусную эстетику Backrooms, вновь заметную в 2026 году. Это обычная фотография коридора, не кадр фильма.",
      "photo": "hybrid/reel22-05.webp",
      "alt": "Пустой длинный коридор с зелёным светом в центре и потемневшими стенами.",
      "source": "https://commons.wikimedia.org/wiki/File:Liminal_Space.jpg",
      "credit": "KaanMaglay; кадрировано, уменьшено до 400×400, WebP.",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    "tier": 4,
    "q": {
      "prompt": "Кто пчёлок уважает? У этой на голове зелёная пудра. Что это на самом деле?",
      "choices": [
        "Пыльца",
        "Мох",
        "Плесень",
        "Краска"
      ],
      "correct": 0,
      "explanation": "Пыльца зелёного цвета попала на тело пчелы с растения Stylidium — не фильтр и не макияж.",
      "photo": "hybrid/reel22-04.webp",
      "alt": "Насекомое с ярко-зелёной зернистой шапочкой сидит на жёлтом цветке.",
      "source": "https://commons.wikimedia.org/wiki/File:Bee_covered_with_green_pollen.jpg",
      "credit": "jeans_Photos; кадрировано, уменьшено до 400×400, WebP.",
      "license": "https://creativecommons.org/licenses/by/2.0/"
    }
  },
  {
    "tier": 5,
    "q": {
      "prompt": "Капибары вышли в SPA. Какой фрукт им положили в воду?",
      "choices": [
        "Юдзу",
        "Абрикос",
        "Апельсин",
        "Хурма"
      ],
      "correct": 0,
      "explanation": "В японском зоопарке Идзу Сябoтэн капибары принимают ванну с юдзу, местным ароматным цитрусом.",
      "photo": "hybrid/reel22-03.webp",
      "alt": "Два крупных грызуна отдыхают в бурлящей воде, вокруг плавают небольшие оранжево-жёлтые цитрусы.",
      "source": "https://commons.wikimedia.org/wiki/File:Capybara_Izu_Shaboten_001.jpg",
      "credit": "Tatsuo Yamashita (yto); кадрировано, уменьшено до 400×400, WebP.",
      "license": "https://creativecommons.org/licenses/by/2.0/"
    }
  }
]};
export const partyEditorial22:Record<string,readonly {tier:number;q:Question}[]>={...rewrite22A,...rewrite22ADark,...rewrite22B,...rewrite22BTail,...media22,...reel22,...rewrite22Records};
export const partyEditorial22Topics:Record<string,Topic[]>={...rewrite22ATopics,...rewrite22ADarkTopics,...rewrite22BTopics,...rewrite22BTailTopics,...media22Topics,"Рилсы без контекста":["photo","trend","culture","video"],...rewrite22RecordsTopics};
