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

/** Deduplicates work entries by stable ID and normalized visible content. */
export function uniqueWorkItems(items: Record<string, any>[]): Record<string, any>[] {
  const seen = new Set<string>();
  return items
    .filter((item) => item && typeof item === "object")
    .filter((item) => {
      const signature = [item.subj, item.s, item.e, item.room, item.teacher]
        .map((value) => String(value || "").trim().replace(/\s+/g, " ").toLocaleLowerCase("ru"))
        .join("|");
      const idKey = item.id == null || item.id === "" ? "" : "id:" + String(item.id);
      const contentKey = "content:" + signature;
      if ((idKey && seen.has(idKey)) || seen.has(contentKey)) return false;
      if (idKey) seen.add(idKey);
      seen.add(contentKey);
      return true;
    })
    .sort((a, b) => String(a.s || "").localeCompare(String(b.s || "")));
}

/** Returns weekly work entries plus date-scoped entries for one calendar day. */
export function workItemsForDate(
  data: Record<string, any>,
  date: string,
  includeWeekly = true,
): Record<string, any>[] {
  const day = new Date(date + "T12:00:00Z").getUTCDay();
  const schedule = data?.sched || {};
  const weekly = includeWeekly && Array.isArray(schedule.work?.[day]) ? schedule.work[day] : [];
  const dated = Array.isArray(schedule.workDates?.[date]) ? schedule.workDates[date] : [];
  return uniqueWorkItems([...weekly, ...dated]);
}
