// Deterministic event semantics shared by the Telegram assistant.
export function inferEventType(text: string): string {
  const value = String(text || "").toLocaleLowerCase("ru").replace(/ё/g, "е");
  if (/работ|смен/.test(value)) return "Работа";
  if (/пар[а-я]*|занят[а-я]*|лекци[а-я]*|лаборатор|семинар|универ|экзамен|зачет/.test(value)
      && !/не\s+(?:пара|занятие|урок)/.test(value)) return "Учёба";
  return "Личное";
}

export function extractEventTitle(text: string): string {
  const value = String(text || "").replace(/ё/g, "е");
  const marker = /встреч[а-я]*|тренировк[а-я]*|прием[а-я]*|врач[а-я]*|экзамен[а-я]*|зачет[а-я]*|консультац[а-я]*|день\s+рождения|собеседован[а-я]*|мероприят[а-я]*|смен[а-я]*|работ[а-я]*|поездк[а-я]*|вылет[а-я]*|пар[а-я]*|лекци[а-я]*|занят[а-я]*|семинар[а-я]*/i;
  const match = marker.exec(value);
  if (!match || match.index === undefined) return "";
  let title = value.slice(match.index).trim();
  title = title
    .replace(/\s+(?:сегодня|завтра|послезавтра|через\s+\d+\s+д(?:ня|ней)).*$/i, "")
    .replace(/\s+(?:в|к|на|с|до)\s*\d{1,2}(?::\d{2})?(?:\s*(?:утра|дня|вечера|ночи))?.*$/i, "")
    .replace(/[,.!?;:]+$/g, "")
    .replace(/^[-–—\s]+|[-–—\s]+$/g, "")
    .trim();
  if (!title) return "";
  return title.charAt(0).toLocaleUpperCase("ru") + title.slice(1);
}
