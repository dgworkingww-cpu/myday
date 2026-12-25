/** Seven exact independent local-only H ordinary replacements. Shared adult Imposter held. */
export const ordinaryChangesV44=[
  {
    "id": "ordinary:alias:spicy:f80aaf1b72f7e2af1967",
    "game": "alias",
    "mood": "spicy",
    "adult": true,
    "beforePayload": {
      "word": "Подкат",
      "forbidden": [
        "знакомство",
        "фраза",
        "флирт"
      ]
    },
    "afterPayload": {
      "word": "Секс на первом свидании",
      "forbidden": [
        "постель",
        "встреча",
        "сразу"
      ]
    }
  },
  {
    "id": "ordinary:auction:spicy:9db0d8ebceb5dd2b8140",
    "game": "auction",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Причины отписаться от бывшего",
    "afterPayload": "Причины не возвращаться к бывшему даже ради секса"
  },
  {
    "id": "ordinary:dare:spicy:4234622973e69170430d",
    "game": "dare",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Скажи «я забыл имя» так, будто пытаешься спасти свидание.",
    "afterPayload": "Произнеси торжественную клятву вымышленного клуба «С бывшими больше не спим»."
  },
  {
    "id": "ordinary:five:spicy:3cc3a03488f281ea6e85",
    "game": "five",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Три худших подката в баре",
    "afterPayload": "Три бытовых дела, которые невозможно делать сексуально."
  },
  {
    "id": "ordinary:ranking:spicy:535df39b1b5d4bd79b9f",
    "game": "ranking",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Насколько стыдно получить игнор после смелого подката?",
    "afterPayload": "Насколько стыдно получить на пошлое предложение ответ «Это автозамена?»"
  },
  {
    "id": "ordinary:ranking:spicy:9f048ae82fa81fff185e",
    "game": "ranking",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Насколько неловко услышать комплимент при бывших?",
    "afterPayload": "Насколько неловко услышать от бывшего при новом партнёре: «А в постели ты не изменился»?"
  },
  {
    "id": "ordinary:wrong:memes:c1e07221bc8b8905a8a2",
    "game": "wrong",
    "mood": "memes",
    "adult": false,
    "beforePayload": [
      "Крид не сдержал слёз. Что потекло из глаз?",
      "Слёзы"
    ],
    "afterPayload": [
      "Какую фамилию кричат в меме про Данила, появившемся на стриме?",
      "Колбасенко"
    ]
  }
] as const;
export function reviewOrdinaryV44<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV44.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
