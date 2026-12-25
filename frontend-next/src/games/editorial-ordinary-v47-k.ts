/** Independently gated K repairs; four local only and one safe Sync, no adult bank change. */
export const ordinaryChangesV47K=[
  {
    "id": "ordinary:dare:party:97f0580d1c345fe135d4",
    "game": "dare",
    "mood": "party",
    "adult": false,
    "beforePayload": "Изобрази человека, которому автозамена разрушила тост.",
    "afterPayload": "Произнеси тост, будто автозамена вставила в него слово «пылесос»."
  },
  {
    "id": "ordinary:lie:party:62f1bc66be51d9e09183",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Мой случай с невероятно удачным совпадением.",
    "afterPayload": "Два совпадения, от которых ты обалдел, и одно выдуманное."
  },
  {
    "id": "ordinary:phone:spicy:fbbda7c7c7eb8be69108",
    "game": "phone",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Бывший пришёл на свидание в чужих трусах.",
    "afterPayload": "На свидании девушка достаёт букет из бюстгальтеров."
  },
  {
    "id": "ordinary:sync:party:271d4e31b6c3b2094d12",
    "game": "sync",
    "mood": "party",
    "adult": false,
    "beforePayload": {
      "prompt": "Пришли на чужой юбилей. Что делаем?",
      "choices": [
        "Уходим",
        "Поздравляем и уходим",
        "Селфи на память"
      ]
    },
    "afterPayload": {
      "prompt": "Пришли на чужой юбилей. Что делаем?",
      "choices": [
        "Ищем выход",
        "Садимся за стол",
        "Притворяемся персоналом"
      ]
    }
  },
  {
    "id": "ordinary:wrong:holiday:12978881bb85e18bbca6",
    "game": "wrong",
    "mood": "holiday",
    "adult": false,
    "beforePayload": [
      "На чём едут с горки?",
      "Санки, ватрушка"
    ],
    "afterPayload": [
      "Как зовут надувной «бублик», на котором улетают с горки?",
      "Ватрушка, тюбинг"
    ]
  }
] as const;
export function reviewOrdinaryV47K<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV47K.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
