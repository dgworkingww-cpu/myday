// Seventh quality overlay; old seeded boards remain unchanged.
import {pool41,contextByTheme41,archiveThemes41,recencyThemes41} from "./editorial-41.ts";
import type {Context24} from "./editorial-24.ts";
import {revisedQuality42,qualityContexts42} from "./quality-42.ts";
const retag42:Record<string,string|null>={
  "Мемы без фотошопа": null,
  "Рунет 2026: звери и легенды": "Фото-ассоциации: реконструкции и Рунет",
  "Лица, разлетевшиеся в 2026": "Поп-культура: архивные лица и события",
  "Где мем встречается с реальностью": "Фото-ассоциации: места и животные",
  "Мемы 2026: реальные подсказки": "Фото-ассоциации: интернет и предметы",
  "Декабрь: мемы из игр и не только": "Декабрьская поп-культура: игры и архивное фото"
};
export const pool42={...Object.fromEntries(Object.entries(pool41).filter(([n])=>retag42[n]!==null).map(([n,rows])=>[retag42[n]??n,rows])),...revisedQuality42};
export const contextByTheme42:Record<string,Context24>={...Object.fromEntries(Object.entries(contextByTheme41).filter(([n])=>retag42[n]!==null).map(([n,c])=>[retag42[n]??n,retag42[n]?"party":c])),...qualityContexts42};
// Exact independently reviewed media upgrade, no old edition changes.
pool42["Числа, слова и звуки"]=pool42["Числа, слова и звуки"].map((row)=>row.q.prompt==="Какую пару цифр выкрикивают с жестом, напоминающим весы?"?{
  "tier": 1,
  "q": {
    "prompt": "Без звука: какую пару цифр обычно сопровождает этот жест руками?",
    "choices": [
      "4–2",
      "3–8",
      "8–1",
      "6–7"
    ],
    "correct": 3,
    "explanation": "6–7: чередующиеся движения ладонями. Это настоящее лицензированное исполнение мемного жеста от января 2026 года, не исходный вирусный ролик; звук удалён.",
    "reference": "https://www.mlg.ru/ratings/research/15270/",
    "aliases": [
      "67",
      "сикс севен",
      "six seven",
      "6–7"
    ],
    "media": {
      "kind": "video",
      "file": "media/v16/m-331a6f677a0dc6.mp4",
      "variant": "original"
    },
    "credit": "Kpubkalanami / Wikimedia Commons, CC0 1.0; 22.01.2026, без звука, перекодировано",
    "source": "https://commons.wikimedia.org/wiki/File:67_Meme_Performance_(6-7%2C_6_7).webm",
    "license": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
}:row);
pool42["Видео: реальные кадры и иллюстрации"]=[
  {
    "tier": 1,
    "q": {
      "prompt": "В костюме какого животного этот человек размахивает руками?",
      "choices": [
        "Утки",
        "Гуся",
        "Пингвина",
        "Пеликана"
      ],
      "correct": 0,
      "explanation": "Авторская запись исполнения жеста 6–7 в костюме утки. Не исходный вирусный ролик.",
      "alt": "Человек в костюме утки жестикулирует.",
      "credit": "67 meme gesture.webm — Bitterbutter | CC BY-SA 4.0 | first 10 seconds max, muted and encoded H.264",
      "source": "https://commons.wikimedia.org/wiki/File:67_meme_gesture.webm",
      "license": "https://creativecommons.org/licenses/by-sa/4.0",
      "reference": "https://www.mlg.ru/ratings/research/15270/",
      "media": {
        "kind": "video",
        "file": "media/v16/m-8f04b35f74a3d8.mp4",
        "variant": "original"
      }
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
      }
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
      }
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
      }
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
      }
    }
  },
  {
    "tier": 2,
    "q": {
      "prompt": "В каком мемном жанре у людей и предметов срастаются головы и тела?",
      "choices": [
        "Итальянский брейнрот",
        "Лиминальные пространства",
        "Мукбанг",
        "Соларпанк"
      ],
      "correct": 0,
      "explanation": "Файл — авторская иллюстрация Italian Brainrot для Wikimedia, не оригинальный мем.",
      "media": {
        "kind": "video",
        "file": "media/tv1531.mp4",
        "variant": "original"
      },
      "credit": "Italian Brainrot by 404 for the Wikimedia Foundation.webm — 404 for Wikimedia Foundation; другие заимствованные материалы: Nohat (Paullusmagnus), @noxaasht, Duchamp, Satie, Debussy (см. источник); май 2026; фрагмент 10–17 с, без звука, перекодировано, условия исходной лицензии.",
      "source": "https://commons.wikimedia.org/wiki/File:Italian_Brainrot_by_404_for_the_Wikimedia_Foundation.webm",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  {
    "tier": 3,
    "q": {
      "prompt": "Как назывался корабль, который в этом полёте 2026-го облетел Луну?",
      "choices": [
        "Орион",
        "Драгон",
        "Аполлон",
        "Союз"
      ],
      "correct": 0,
      "explanation": "NASA: миссия Artemis II стартовала 1 апреля 2026-го на корабле Orion, который облетел Луну.",
      "media": {
        "kind": "video",
        "file": "media/tv1550.mp4",
        "variant": "original"
      },
      "credit": "Artemis II Launch - Kennedy Space Center (1001792).webm — Gwendolyn Kurzen, U.S. Space Force; апрель 2026; реальный старт, фрагмент 13–20 с, без звука, перекодировано, условия исходной лицензии.",
      "source": "https://commons.wikimedia.org/wiki/File:Artemis_II_Launch_-_Kennedy_Space_Center_(1001792).webm",
      "license": "https://creativecommons.org/publicdomain/mark/1.0/",
      "reference": "https://www.nasa.gov/mission/artemis-ii/"
    }
  },
  {
    "tier": 4,
    "q": {
      "prompt": "Мексиканцы празднуют победу на открытии ЧМ-2026. С кем играли?",
      "choices": [
        "ЮАР",
        "Канада",
        "Уругвай",
        "Саудовская Аравия"
      ],
      "correct": 0,
      "explanation": "ФИФА называет ЮАР соперником Мексики в матче открытия 11 июня. На исходном ролике — празднование победы в Мехико.",
      "media": {
        "kind": "video",
        "file": "media/tv1569.mp4",
        "variant": "original"
      },
      "credit": "Celebración en el Ángel CDMX por victoria de México ante Sudáfrica en el Mundial 2026 04.webm — Wotancito; июнь 2026; ЧМ по футболу, без звука, перекодировано, условия исходной лицензии.",
      "source": "https://commons.wikimedia.org/wiki/File:Celebraci%C3%B3n_en_el_%C3%81ngel_CDMX_por_victoria_de_M%C3%A9xico_ante_Sud%C3%A1frica_en_el_Mundial_2026_04.webm",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "reference": "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/estadio-azteca-mexico-city-host-opening-match-world-cup-2026"
    }
  },
  {
    "tier": 5,
    "q": {
      "prompt": "Матч двух сборных на ЧМ-2026: угадай соперника Швейцарии.",
      "choices": [
        "Босния и Герцеговина",
        "Сербия",
        "Хорватия",
        "Австрия"
      ],
      "correct": 0,
      "explanation": "ФИФА подтверждает: Швейцария обыграла Боснию и Герцеговину 4:1 18 июня 2026-го.",
      "media": {
        "kind": "video",
        "file": "media/tv1588.mp4",
        "variant": "original"
      },
      "credit": "2026 FIFA World Cup Match 26, Switzerland v Bosnia and Herzegovina (short video).webm — Alexis Doine; июнь 2026; зрительское видео ЧМ, без звука, перекодировано, условия исходной лицензии.",
      "source": "https://commons.wikimedia.org/wiki/File:2026_FIFA_World_Cup_Match_26%2C_Switzerland_v_Bosnia_and_Herzegovina_(short_video).webm",
      "license": "https://creativecommons.org/publicdomain/zero/1.0/",
      "reference": "https://www.fifa.com/en/articles/switzerland-bosnia-herzegovina-match-report-highlights"
    }
  },
  {
    "tier": 3,
    "q": {
      "prompt": "Верхнее лицо кажется выпуклым. Что там реально?",
      "choices": [
        "Вогнутая маска",
        "Выпуклая маска",
        "Плоский экран",
        "Двусторонняя фотография"
      ],
      "correct": 0,
      "explanation": "Верхняя маска вогнутая; мозг дорисовывает привычную форму лица.",
      "source": "https://commons.wikimedia.org/wiki/File:Hollow-face_illusion_with_rotating_mask_and_featureless_control_surface.webm",
      "credit": "Co — Hollow-face illusion with rotating mask and featureless control surface.webm; CC BY-SA 4.0; уменьшен и обрезан, без звука, под той же лицензией",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/",
      "media": {
        "kind": "video",
        "file": "media/newv-illusion.mp4"
      }
    }
  },
  {
    "tier": 4,
    "q": {
      "prompt": "Этот робот вышел на работу в Кисангани. Что заменяет?",
      "choices": [
        "Регулировщика",
        "Паркомат",
        "Кондуктора",
        "Дорожную камеру"
      ],
      "correct": 0,
      "explanation": "Автор снял робота-регулировщика на кольцевой развязке в Кисангани.",
      "source": "https://commons.wikimedia.org/wiki/File:S%C3%A9quence_du_Robot_Roulage_du_Ronp-point_Espace_3000_%C3%A0_Kisangani.webm",
      "credit": "AdamLynnMcGill007 — Séquence du Robot Roulage du Ronp-point Espace 3000 à Kisangani.webm; CC0 1.0; уменьшен и обрезан, без звука, под той же лицензией",
      "license": "https://creativecommons.org/publicdomain/zero/1.0/",
      "media": {
        "kind": "video",
        "file": "media/newv-trafficbot.mp4"
      }
    }
  }
]; contextByTheme42["Видео: реальные кадры и иллюстрации"]="party";
delete pool42["Настоящие видео"]; delete contextByTheme42["Настоящие видео"];
delete pool42["Видео: не верь глазам"]; delete contextByTheme42["Видео: не верь глазам"];
pool42["Мемы года: не просто слова"]=pool42["Мемы года: не просто слова"].map((row)=>row.q.prompt==="Друг пишет «на бизиках». В трендовом сленге 2026 он сообщает что?"?{
  "tier": 1,
  "q": {
    "prompt": "Лунная трансляция NASA, апрель 2026: что внезапно влетело в кадр и стало мемом?",
    "choices": [
      "Банка арахисовой пасты",
      "Банка Nutella",
      "Тюбик зубной пасты",
      "Пакет кофе"
    ],
    "correct": 1,
    "explanation": "6 апреля 2026 года в прямой трансляции Artemis II банка шоколадно-ореховой пасты проплыла перед камерой. Этот реальный кадр NASA разошёлся как мем о неожиданной рекламе; агентство не заявляло рекламного контракта, игра не рекламирует продукт.",
    "typed": false,
    "aliases": [
      "банка nutella",
      "nutella",
      "нутелла",
      "банка нутеллы",
      "банка шоколадной пасты"
    ],
    "reference": "https://hi-tech.mail.ru/news/145609-na-translyacii-artemida-2-v-kadr-popala-nutella/",
    "source": "https://commons.wikimedia.org/wiki/File:Levitating_Nutella_in_Artemis_2.gif",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "credit": "NASA — Artemis II, 06.04.2026; public domain (PD-NASA), оригинальный кадр трансляции; GIF преобразован в немой H.264 MP4, уменьшен. Не рекламная интеграция.",
    "media": {
      "kind": "video",
      "file": "media/v16/m-70f212f317c505.mp4",
      "variant": "original"
    }
  }
}:row);
export const archiveThemes42=archiveThemes41;
// Mixed-period cohort has no single strict freshness bucket; do not inflate any count.
export const recencyThemes42:Record<string,string>={...recencyThemes41};
export function availableThemeNames42(context:Context24,selected:readonly string[]=[]){return Object.keys(contextByTheme42).filter(n=>archiveThemes42.includes(n)?context==="memes"&&selected.includes(n):context==="mix"?contextByTheme42[n]!=="adult"&&contextByTheme42[n]!=="holiday":contextByTheme42[n]===context);}
