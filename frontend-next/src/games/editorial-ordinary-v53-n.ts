// Exact independent local Lie suggestions; Hub Lie is player-authored and untouched.
export const ordinaryChangesV53N=[
  {
    "id": "ordinary:lie:party:79d386aad69dbe3b9252",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Мой случай, когда мне повезло в последний момент.",
    "afterPayload": "Два реальных случая, когда случайная ошибка сэкономила тебе деньги, и один выдуманный.",
    "priorDigest": "1d5568bb6ce3ffafa6d4f3c1fb89ede22e5a05ae3a3f4ffc4504fa2dabe83e73",
    "runtimeDigest": "bf272e241d3d193a2e8b0064fef989ce4df05171e713333ec92471cd18d7a566",
    "batch": "initial-independent-gate25.json",
    "acceptedIndex": 8
  },
  {
    "id": "ordinary:lie:memes:fb7b435b5c9196484359",
    "game": "lie",
    "mood": "memes",
    "adult": false,
    "beforePayload": "За что моя компания могла бы вручить премию «Минус аура».",
    "afterPayload": "Два случая, когда ты реально ляпнул мем не в тему, и один выдуманный.",
    "priorDigest": "6a594e839a81f46cdb7f0dfc440acc6030076d9ae47568eea889ef3059e65aa0",
    "runtimeDigest": "493e865d1bed52fd90051fccdcd642fb39cc4d5a41489de810df0b2ca3ea9f25",
    "batch": "initial-independent-gate25.json",
    "acceptedIndex": 9
  },
  {
    "id": "ordinary:lie:holiday:6a3544ede3ac2c884079",
    "game": "lie",
    "mood": "holiday",
    "adult": false,
    "beforePayload": "Три случая, когда кот испортил твои планы.",
    "afterPayload": "Два реальных случая, когда питомец испортил новогодний праздник, и один выдуманный.",
    "priorDigest": "cf38bcfe7a507f589c420390f04470093c08faeb84e47fa67bd47e5bb17f41c4",
    "runtimeDigest": "5b81542c968aabf6fc80c87d618bbf1c5e499bdcaddd9a003a769cbb5a2d49ad",
    "batch": "initial-independent-gate25.json",
    "acceptedIndex": 10
  },
  {
    "id": "ordinary:lie:spicy:875bfec26c7e4eef1c47",
    "game": "lie",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Три причины, почему я якобы тащил упаковку белья через весь город.",
    "afterPayload": "Две неловкие истории из секс-шопа, которые ты слышал, и одну выдуманную. Без имён.",
    "priorDigest": "cbbf42f8d8ddb35e8d4922b9334c17dd7d9556d4df926270e90528321d7fbd5b",
    "runtimeDigest": "5764d79bf7f6a4e74b8e82a2850cf136d8b3ca2d1725e28a00d9ae4d9476f60e",
    "batch": "reround-independent-gate5.json",
    "acceptedIndex": 2
  }
] as const;
export function reviewOrdinaryV53N<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV53N.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&x.mood!=="holiday"&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
