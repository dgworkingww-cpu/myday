/** Independently gated L repair7: local Court/Dare/Lie/Phone/Truth only. */
export const ordinaryChangesV50L=[
  {
    "id": "ordinary:court:party:a7f32e00183ceb49bd7a",
    "game": "court",
    "mood": "party",
    "adult": false,
    "beforePayload": "Забрал самый мягкий плед.",
    "afterPayload": "Устроил аукцион за последнюю розетку на тусовке."
  },
  {
    "id": "ordinary:dare:spicy:1bded3a9f036ee13616d",
    "game": "dare",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Придумай отмазку, почему воображаемый бывший написал в три ночи.",
    "afterPayload": "Озвучь отмазку за ночное «Хочу тебя» бывшему. Без телефона."
  },
  {
    "id": "ordinary:lie:party:e1941329a31ded6a48fb",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Моя странная традиция перед праздничным вечером.",
    "afterPayload": "Два странных ритуала перед выходом на тусовку и один выдуманный."
  },
  {
    "id": "ordinary:lie:party:69e2a06323e6e554fa8b",
    "game": "lie",
    "mood": "party",
    "adult": false,
    "beforePayload": "Моя неожиданная находка во время уборки.",
    "afterPayload": "Две неожиданные вещи, которые ты нашёл под диваном, и одна выдуманная."
  },
  {
    "id": "ordinary:lie:memes:205d6a3d3a82b8fe21da",
    "game": "lie",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Необычная вещь, которую мне порекомендовал алгоритм.",
    "afterPayload": "Два мема, которые лента подсунула тебе в неудобный момент, и один выдуманный случай."
  },
  {
    "id": "ordinary:phone:spicy:afa1dbd9dc6325064b97",
    "game": "phone",
    "mood": "spicy",
    "adult": true,
    "beforePayload": "Продавец секс-шопа перепутал кассу с булочной.",
    "afterPayload": "Купидон в секс-шопе сканирует наручники на кассе."
  },
  {
    "id": "ordinary:truth:memes:cd5fd8b63d49618c92bc",
    "game": "truth",
    "mood": "memes",
    "adult": false,
    "beforePayload": "Какой мемный звук 2026 лучше всего озвучивает будильник в понедельник?",
    "afterPayload": "Какой мем ты объяснял родителям и на середине пожалел?"
  }
] as const;
export function reviewOrdinaryV50L<T>(game:string,mood:string,cards:readonly T[]):T[]{const relevant=ordinaryChangesV50L.filter(x=>x.game===game&&(x.mood===mood||!x.adult&&mood==="mix"));return cards.map(card=>relevant.find(x=>JSON.stringify(x.beforePayload)===JSON.stringify(card))?.afterPayload as T??card);}
