// Four reviewed editorial revisions. Frozen V23 media and prompts remain available to old clients.
export const captionVisualEditorial = [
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
] as const;
export function editorialPrompt(id:string,prompt:string,revision?:2){return revision===2?captionVisualEditorial.find(x=>x.id===id&&x.before===prompt)?.after??prompt:prompt;}
