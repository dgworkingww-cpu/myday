import type {Question} from "../engine.ts";
import type {Topic} from "../rules.ts";
import {partyEditorial19,partyEditorial19Topics} from "./party-editorial-19.ts";
export const extension20:Record<string,{tier:number;q:Question}[]>={
  "Шлакоблокунь: звери в деле": [
    {
      "tier": 1,
      "q": {
        "prompt": "Как зовут этого мастера метких бросков?",
        "choices": [
          "Пандартс",
          "Пандротик",
          "Дартспанда",
          "Бамбучмет"
        ],
        "correct": 0,
        "explanation": "Панда + дартс.",
        "photo": "hybrid/qa20-01.webp",
        "alt": "Сюрреалистический гибрид зверя и предмета",
        "credit": "Оригинальная иллюстрация ТУСНИ",
        "license": "Оригинальное изображение; создано для ТУСНИ"
      }
    },
    {
      "tier": 2,
      "q": {
        "prompt": "Кто тут держит ритм?",
        "choices": [
          "Капибарабан",
          "Капибубен",
          "Барабрысь",
          "Капидрам"
        ],
        "correct": 0,
        "explanation": "Капибара + барабан.",
        "photo": "hybrid/qa20-02.webp",
        "alt": "Сюрреалистический гибрид зверя и предмета",
        "credit": "Оригинальная иллюстрация ТУСНИ",
        "license": "Оригинальное изображение; создано для ТУСНИ"
      }
    },
    {
      "tier": 3,
      "q": {
        "prompt": "Что за мутант с пламенным сердцем?",
        "choices": [
          "Бегемотор",
          "Мотобегемот",
          "Бегеглушак",
          "Гипподвигатель"
        ],
        "correct": 0,
        "explanation": "Бегемот + мотор.",
        "photo": "hybrid/qa20-03.webp",
        "alt": "Сюрреалистический гибрид зверя и предмета",
        "credit": "Оригинальная иллюстрация ТУСНИ",
        "license": "Оригинальное изображение; создано для ТУСНИ"
      }
    },
    {
      "tier": 4,
      "q": {
        "prompt": "Как назвать этот гибрид с колёсами?",
        "choices": [
          "Ламашина",
          "Автолама",
          "Ламовоз",
          "Машилла"
        ],
        "correct": 0,
        "explanation": "Лама + машина.",
        "photo": "hybrid/qa20-04.webp",
        "alt": "Сюрреалистический гибрид зверя и предмета",
        "credit": "Оригинальная иллюстрация ТУСНИ",
        "license": "Оригинальное изображение; создано для ТУСНИ"
      }
    },
    {
      "tier": 5,
      "q": {
        "prompt": "Кто освещает морское дно?",
        "choices": [
          "Крабажур",
          "Краболампа",
          "Абакраб",
          "Крабофонарь"
        ],
        "correct": 0,
        "explanation": "Краб + абажур.",
        "photo": "hybrid/qa20-05.webp",
        "alt": "Сюрреалистический гибрид зверя и предмета",
        "credit": "Оригинальная иллюстрация ТУСНИ",
        "license": "Оригинальное изображение; создано для ТУСНИ"
      }
    }
  ]
};
export const partyEditorial20={...partyEditorial19,...extension20};
export const partyEditorial20Topics:Record<string,Topic[]>={...partyEditorial19Topics,"Шлакоблокунь: звери в деле":["photo","fusion","culture","trend"]};
