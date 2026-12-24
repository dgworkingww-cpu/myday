import type {CaptionScene,CaptionMood} from "./caption-visual-data.ts";
type Change={id:string;mood:Exclude<CaptionMood,"mix">;before:string;after:string};
export const visualChangesV26:readonly Change[]=[
  {
    "id": "caption-photo-v21-dogs",
    "mood": "party",
    "before": "Что написали друзья, когда третий раз перенесли встречу?",
    "after": "Подпиши фото как отзыв на такси, где внезапно оказались лишние пассажиры."
  },
  {
    "id": "caption-photo-v21-punch",
    "mood": "memes",
    "before": "У Панча есть плюшевая поддержка. Придумай подпись про того, кто не даёт тебе сорваться.",
    "after": "Подпиши фото как последнее сообщение друга после «больше никогда не тусуюсь»."
  },
  {
    "id": "caption-photo-v21-dogball",
    "mood": "spicy",
    "before": "Подпиши самый уверенно проваленный подкат после полуночи.",
    "after": "Подпиши кадр: на свидании много хвастался, а потом попросили доказательства."
  },
  {
    "id": "caption-photo-v21-spacetoilet",
    "mood": "spicy",
    "before": "Когда бывший снова написал в 03:00. Подпиши идеальное укрытие от переписки.",
    "after": "Что написал другу после ночёвки у краша, увидев эту ванную?"
  }
];
export function reviewV26Visual(scenes:readonly CaptionScene[]):readonly CaptionScene[]{
 return scenes.map(scene=>{
  const patches=visualChangesV26.filter(r=>r.id===scene.id&&scene.prompts[r.mood]===r.before);
  if(!patches.length)return scene;
  return {...scene,prompts:{...scene.prompts,...Object.fromEntries(patches.map(p=>[p.mood,p.after]))}};
 });
}
