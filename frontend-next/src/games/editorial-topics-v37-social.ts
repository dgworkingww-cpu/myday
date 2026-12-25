/** V37 independent protocol10 accepted-only full-payload substitutions. No stale ID-only match. */
import type {TopicCard} from "./topics-v15/party-topic-engine.ts";
type Change={id:string;before:TopicCard;after:TopicCard};
export const constructorChangesV37Social=[
  {
    "id": "b04-tr-008",
    "before": {
      "id": "b04-tr-008",
      "game": "truth",
      "prompt": "Какую реакцию от людей старшего поколения ты получил бы, если объяснить им жест 67?",
      "topics": [
        "memes",
        "opinion"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 4,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "b04-tr-008",
      "game": "truth",
      "prompt": "Какой твой бытовой подвиг заслуживает мема с котёнком-рыцарем?",
      "topics": [
        "memes",
        "opinion"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 4,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    }
  },
  {
    "id": "b04-da-009",
    "before": {
      "id": "b04-da-009",
      "game": "dare",
      "prompt": "Изобрази рекламную модель, которая наносит макияж силой мысли, а потом уверяет, что результат идеален.",
      "topics": [
        "socialMedia",
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 5,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "b04-da-009",
      "game": "dare",
      "prompt": "Сыграй блогера, для которого аэрогриль стал смыслом жизни.",
      "topics": [
        "socialMedia",
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 5,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    }
  },
  {
    "id": "b03-ne-012",
    "before": {
      "id": "b03-ne-012",
      "game": "never",
      "prompt": "Делал на Новый год нелепый мемный жест вместо нормального тоста.",
      "topics": [
        "memes",
        "newYear"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 4,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "b03-ne-012",
      "game": "never",
      "prompt": "Танцевал на новогодней вечеринке как ёлка из Химок: совсем не в такт.",
      "topics": [
        "memes",
        "newYear"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 4,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    }
  },
  {
    "id": "b07-ne-040",
    "before": {
      "id": "b07-ne-040",
      "game": "never",
      "prompt": "Смеялся над невинной вывеской, потому что прочитал её слитно и получилось неприлично.",
      "topics": [
        "adult",
        "dirtyHumor",
        "uncensored"
      ],
      "intensity": 5,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "b07-ne-040",
      "game": "never",
      "prompt": "Заказывал интимный товар по телефону и случайно включил громкую связь.",
      "topics": [
        "adult",
        "dirtyHumor",
        "uncensored"
      ],
      "intensity": 5,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      }
    }
  },
  {
    "id": "t15-lie-005",
    "before": {
      "id": "t15-lie-005",
      "game": "lie",
      "prompt": "Три нелепых секрета, которые я мог хранить ради друга.",
      "topics": [
        "secrets",
        "friendship"
      ],
      "intensity": 3,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 4,
        "emotionalReaction": 5,
        "relevance": 4,
        "naturalness": 5
      }
    },
    "after": {
      "id": "t15-lie-005",
      "game": "lie",
      "prompt": "Два настоящих секрета, которые хранил ради друга, и один придуманный. Без имён.",
      "topics": [
        "secrets",
        "friendship"
      ],
      "intensity": 3,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 4,
        "emotionalReaction": 5,
        "relevance": 4,
        "naturalness": 5
      }
    }
  },
  {
    "id": "b07-wh-006",
    "before": {
      "id": "b07-wh-006",
      "game": "who",
      "prompt": "Кто из нас устроит собрание по уважению пчёлок, если в кухне обнаружит осу?",
      "topics": [
        "whoAmong",
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "b07-wh-006",
      "game": "who",
      "prompt": "Кто из нас поедет за газявой, а вернётся с хрумками и без газявы?",
      "topics": [
        "whoAmong",
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      }
    }
  },
  {
    "id": "b18-wh-025",
    "before": {
      "id": "b18-wh-025",
      "game": "who",
      "prompt": "Кто заметит, что герой с романом на стороне послал двум людям одну и ту же отмазку в мессенджере?",
      "topics": [
        "adult",
        "adultCheating",
        "adultChats"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3
    },
    "after": {
      "id": "b18-wh-025",
      "game": "who",
      "prompt": "Кто из нас выключит уведомления на свидании, чтобы не спалить второй роман?",
      "topics": [
        "adult",
        "adultCheating",
        "adultChats"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3
    }
  },
  {
    "id": "b06-al-006",
    "before": {
      "id": "b06-al-006",
      "game": "alias",
      "prompt": "Бекрумс",
      "topics": [
        "memes",
        "absurd"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "forbidden": [
        "комнаты",
        "лиминальный",
        "ужас"
      ]
    },
    "after": {
      "id": "b06-al-006",
      "game": "alias",
      "prompt": "Котёнок-рыцарь",
      "topics": [
        "memes",
        "absurd"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "forbidden": [
        "кот",
        "меч",
        "доспехи"
      ]
    }
  },
  {
    "id": "b16-sp-020",
    "before": {
      "id": "b16-sp-020",
      "game": "spy",
      "prompt": "Вымышленный пункт обмена подарками после расставания",
      "topics": [
        "adult",
        "adultExes",
        "awkwardConfession"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3,
      "roles": [
        "Приёмщик",
        "Оценщик",
        "Клиент",
        "Курьер",
        "Администратор",
        "Упаковщик"
      ]
    },
    "after": {
      "id": "b16-sp-020",
      "game": "spy",
      "prompt": "Аукцион подарков от бывших",
      "topics": [
        "adult",
        "adultExes",
        "awkwardConfession"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3,
      "roles": [
        "Ведущий",
        "Оценщик",
        "Продавец",
        "Покупатель",
        "Охранник",
        "Кассир"
      ]
    }
  },
  {
    "id": "b17-fl-038",
    "before": {
      "id": "b17-fl-038",
      "game": "flag",
      "prompt": "На первом свидании человек попросил вручить ему звание «лучший вариант».",
      "topics": [
        "adult",
        "adultRedFlags",
        "badDate"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3
    },
    "after": {
      "id": "b17-fl-038",
      "game": "flag",
      "prompt": "На первом свидании просит удалить приложение знакомств прямо при нём.",
      "topics": [
        "adult",
        "adultRedFlags",
        "badDate"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3
    }
  },
  {
    "id": "b04-sy-009",
    "before": {
      "id": "b04-sy-009",
      "game": "sync",
      "prompt": "Какой предмет смешнее всего заставить уважать пчёлок?",
      "topics": [
        "socialMedia",
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 5,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      },
      "choices": [
        "Пульт",
        "Лопату",
        "Кроссовок"
      ]
    },
    "after": {
      "id": "b04-sy-009",
      "game": "sync",
      "prompt": "Аэрогрильный блогер завирусился. Что снимет дальше?",
      "topics": [
        "socialMedia",
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 5,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      },
      "choices": [
        "Распаковку корзинки",
        "Обзор розетки",
        "Рецепт варёного яйца"
      ]
    }
  },
  {
    "id": "t15-phone-002",
    "before": {
      "id": "t15-phone-002",
      "game": "phone",
      "prompt": "Черемша на ПВЗ получает коробку с шестью пчёлками и семью мандаринами.",
      "topics": [
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 5,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "t15-phone-002",
      "game": "phone",
      "prompt": "Котёнок в доспехах держит оборону перед пылесосом.",
      "topics": [
        "memes"
      ],
      "intensity": 2,
      "adult": false,
      "quality": {
        "interest": 4,
        "originality": 5,
        "emotionalReaction": 5,
        "relevance": 5,
        "naturalness": 5
      }
    }
  },
  {
    "id": "b16-au-023",
    "before": {
      "id": "b16-au-023",
      "game": "auction",
      "prompt": "Перечисли бытовые предметы, к которым герой романтической комедии ревнует совершенно напрасно.",
      "topics": [
        "adult",
        "adultJealousy",
        "adultRedFlags"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3
    },
    "after": {
      "id": "b16-au-023",
      "game": "auction",
      "prompt": "Сколько нелепых причин ревновать к массажисту придумаешь?",
      "topics": [
        "adult",
        "adultJealousy",
        "adultRedFlags"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      },
      "editorial": {
        "emotional": 4,
        "category": 5,
        "originality": 5,
        "relevance": 5,
        "natural": 5,
        "clarity": 4,
        "replay": 5
      },
      "editorialScore": 9.3
    }
  },
  {
    "id": "b12-ra-025",
    "before": {
      "id": "b12-ra-025",
      "game": "ranking",
      "prompt": "Насколько нелепа ревность вымышленного ухажёра к любимой куртке?",
      "topics": [
        "adult",
        "adultJealousy",
        "adultRedFlags"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      }
    },
    "after": {
      "id": "b12-ra-025",
      "game": "ranking",
      "prompt": "Насколько тревожно, если партнёр ревнует тебя к мастеру по маникюру?",
      "topics": [
        "adult",
        "adultJealousy",
        "adultRedFlags"
      ],
      "intensity": 4,
      "adult": true,
      "quality": {
        "interest": 5,
        "originality": 5,
        "emotionalReaction": 4,
        "relevance": 5,
        "naturalness": 5
      }
    }
  }
] as unknown as readonly Change[];
export function reviewV37SocialTopics(cards:readonly TopicCard[]):TopicCard[]{
 const by=new Map(constructorChangesV37Social.map(r=>[r.id,r]));
 return cards.map(c=>{const r=by.get(c.id);return r&&JSON.stringify(c)===JSON.stringify(r.before)?{...r.after}:c;});
}
