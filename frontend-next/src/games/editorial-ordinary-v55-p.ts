// Exact independent P local ordinary suggestions; no shared bank changes.
export const ordinaryChangesV55P=[
  {
    "id": "ordinary:alias:spicy:7be401d9e8ee55782565",
    "game": "alias",
    "mood": "spicy",
    "adult": true,
    "beforePayload": {
      "word": "Презерватив",
      "forbidden": [
        "защита",
        "резина",
        "упаковка"
      ]
    },
    "afterPayload": {
      "word": "Эротический массаж",
      "forbidden": [
        "руки",
        "масло",
        "тело"
      ]
    },
    "priorDigest": "51274165602db3f055d5d41790a91020c469c95f34881bf2c0cc67f2cd412000",
    "runtimeDigest": "10256799ef95117748e9295304974258ca02a896fcdc7c0516fe913c89c7984b",
    "batch": "initial-independent-gate.json",
    "acceptedIndex": 0
  },
  {
    "id": "ordinary:lie:party:e959e22c2a2d7694ee55",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Как я уговорил себя на бессмысленную покупку.",
    "afterPayload": "Две реальные причины, которыми ты оправдывал ненужную покупку, и одна выдуманная.",
    "priorDigest": "82725ebcd2d7428a2c1eea6593ae16e570dd818da61472f5d87011b2d10a5445",
    "runtimeDigest": "c5de15cca08aee1dab7c3748cf524628907a7af0d20ccf3f035030b85bc43fa4",
    "batch": "initial-independent-gate.json",
    "acceptedIndex": 7
  },
  {
    "id": "ordinary:lie:party:53f91a81dc460e087e41",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Мой необычный навык, о котором никто не знает.",
    "afterPayload": "Два своих реальных бесполезных таланта и один придуманный.",
    "priorDigest": "a1ffc9986bc1b672567aff2f47f569b7b6c9d61463ee7893a34c2f3df212ca3e",
    "runtimeDigest": "e65af70912037dc0687f4b5e3c8f7d1ecb1e66beaea9c5c7848334c9b118fc3d",
    "batch": "initial-independent-gate.json",
    "acceptedIndex": 8
  },
  {
    "id": "ordinary:lie:smart:ddd5a13504464596be4c",
    "game": "lie",
    "mood": "smart",
    "adult": false,
    "beforePayload": "История о моём самодельном устройстве или ремонте.",
    "afterPayload": "Две вещи, которые ты реально чинил совсем не по инструкции, и одну выдуманную.",
    "priorDigest": "342fa3e052e38cf44becfccc17d16e39960dc694d579ffd610cdbf9b91de9c5b",
    "runtimeDigest": "f261bd35b964eb86bb505af1a67d020a6cfaa4ce7ebc2ee49b6ea0157d8e8d8c",
    "batch": "initial-independent-gate.json",
    "acceptedIndex": 9
  },
  {
    "id": "ordinary:ranking:smart:97de8b755082b99821cf",
    "game": "ranking",
    "mood": "smart",
    "adult": false,
    "beforePayload": "Насколько бесит считать общий счёт в кафе?",
    "afterPayload": "Насколько бесит друг, который просит вычесть из общего счёта лёд, который он не пил?",
    "priorDigest": "19aa4aa7dbb4b1a60aa2deb8d38dad18b250369bdbbb561c869c7d170d968cd1",
    "runtimeDigest": "ecdbcb1e1e1ba7bd26e7c661bcc52c2fe725a290f97041fc1b764489c74c9394",
    "batch": "initial-independent-gate.json",
    "acceptedIndex": 12
  },
  {
    "id": "ordinary:charades:smart:5a29d849f74871befa0c",
    "game": "charades",
    "mood": "smart",
    "adult": false,
    "beforePayload": "Детектив",
    "afterPayload": "Снимает отпечатки пальцев",
    "priorDigest": "5eb83d9d84f70dd8307e930f57203f0309e99f4a3d4f59d0fc8e4a61475e6d1e",
    "runtimeDigest": "847acd89279216c5fb8b9a4267a427b40c4ce366e2cd5186a55c79be90aaeabe",
    "batch": "initial-independent-gate.json",
    "acceptedIndex": 18
  }
] as const;
export function reviewOrdinaryV55P<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV55P.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
