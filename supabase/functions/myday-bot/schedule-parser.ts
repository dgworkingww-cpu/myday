export type ScheduleEntry = {
  weekday: number;
  start: string;
  end: string;
  subject: string;
  room: string;
  teacher: string;
  weekType: "odd" | "even" | "both" | "unknown";
  confidence: number;
  group: string;
  evidence: string;
};

type AnyRecord = Record<string, any>;

const DAYS: Record<string, number> = {
  "воскресенье": 0, "вс": 0, "sunday": 0, "sun": 0,
  "понедельник": 1, "пн": 1, "monday": 1, "mon": 1,
  "вторник": 2, "вт": 2, "tuesday": 2, "tue": 2,
  "среда": 3, "ср": 3, "wednesday": 3, "wed": 3,
  "четверг": 4, "чт": 4, "thursday": 4, "thu": 4,
  "пятница": 5, "пт": 5, "friday": 5, "fri": 5,
  "суббота": 6, "сб": 6, "saturday": 6, "sat": 6,
};

export function normalizeGroupCode(value: unknown): string {
  const raw = String(value ?? "")
    .normalize("NFKC")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim()
    .toLocaleLowerCase("ru")
    .replace(/ё/g, "е");
  if (!raw) return "";

  // Preserve the existing YarGAU aliases without collapsing unrelated groups.
  const yarGau = raw.match(/^(\d{1,3})\s*[-–—._/ ]*\s*(?:(?:и\s*)?(?:ибо|ibo|бот|bot)\s*[-–—._/ ]*)?(\d{1,3})$/i);
  if (yarGau) return String(Number(yarGau[1])) + "." + String(Number(yarGau[2]));

  // Normalize punctuation variants for group codes used by different institutions.
  // Keep all letter segments: faculty/program prefixes are part of group identity.
  const tokens = raw.match(/[a-zа-я]+|\d+/gi) || [];
  if (!tokens.length) return "";
  if (tokens.length === 1 && /^[a-zа-я]+\d+[a-zа-я]?$/i.test(tokens[0])) {
    const compact = tokens[0].match(/^([a-zа-я]+)(\d+)([a-zа-я]?)$/i);
    if (compact) return compact[1] + "-" + String(Number(compact[2])) + compact[3];
  }
  return tokens.map((token) => /^\d+$/.test(token) ? String(Number(token)) : token).join("-");
}

function normalizeClock(value: unknown): string {
  const match = String(value ?? "").trim().match(/^(\d{1,2})[:.](\d{2})$/);
  if (!match) return "";
  const hours = Number(match[1]), minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return "";
  return String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0");
}

export function normalizeScheduleEntries(raw: AnyRecord, targetGroup = ""): { entries: ScheduleEntry[]; warnings: string[]; matchedGroup: string } {
  const warnings = Array.isArray(raw?.warnings) ? raw.warnings.map((x: unknown) => String(x).slice(0, 220)).slice(0, 8) : [];
  const source = Array.isArray(raw?.entries) ? raw.entries : Array.isArray(raw?.lessons) ? raw.lessons : [];
  const matchedGroup = String(raw?.matchedGroup ?? raw?.group ?? raw?.targetGroup ?? "").trim().slice(0, 100);
  const groupEvidence = String(raw?.groupEvidence ?? "").trim().slice(0, 300);
  const requestedKey = normalizeGroupCode(targetGroup);
  if (requestedKey && !matchedGroup) {
    warnings.unshift("ИИ не указал, какую группу нашёл в источнике. Расписание не принято.");
    return { entries: [], warnings: warnings.slice(0, 8), matchedGroup: "" };
  }
  if (requestedKey && !groupEvidence) {
    warnings.unshift("ИИ не указал фрагмент источника, подтверждающий группу. Расписание не принято.");
    return { entries: [], warnings: warnings.slice(0, 8), matchedGroup };
  }
  if (requestedKey && normalizeGroupCode(matchedGroup) !== requestedKey) {
    warnings.unshift("Найденная группа «" + matchedGroup + "» не совпадает с запрошенной «" + targetGroup + "». Расписание не принято.");
    return { entries: [], warnings: warnings.slice(0, 8), matchedGroup };
  }

  const entries: ScheduleEntry[] = [];
  let rejected = 0, missingEvidence = 0;
  for (const item of source.slice(0, 80)) {
    if (!item || typeof item !== "object") { rejected++; continue; }
    const dayRaw = String(item.weekday ?? item.day ?? "").toLocaleLowerCase("ru").replace(/ё/g, "е").trim();
    let weekday = /^\d+$/.test(dayRaw) ? Number(dayRaw) : DAYS[dayRaw.replace(/[^а-яa-z]/g, "")];
    if (weekday === 7) weekday = 0;
    const start = normalizeClock(item.start ?? item.time);
    const end = normalizeClock(item.end ?? item.endTime);
    const subject = String(item.subject ?? item.title ?? item.name ?? "").trim().slice(0, 180);
    const room = String(item.room ?? item.classroom ?? "").trim().slice(0, 80);
    const teacher = String(item.teacher ?? "").trim().slice(0, 120);
    const group = String(item.group ?? item.groupName ?? matchedGroup).trim().slice(0, 100);
    const evidence = String(item.evidence ?? item.sourceEvidence ?? "").trim().slice(0, 300);
    let weekType = String(item.weekType ?? item.week ?? "unknown").toLocaleLowerCase("ru").trim();
    if (/нижн|нечет|нечёт|odd|lower/.test(weekType)) weekType = "odd";
    else if (/верхн|четн|чётн|even|upper/.test(weekType)) weekType = "even";
    else if (/обе|все|общ|кажд|both|all|fixed|weekly/.test(weekType)) weekType = "both";
    else weekType = "unknown";
    const rawConfidence = Number(item.confidence);
    let confidence = Number.isFinite(rawConfidence) ? Math.max(0, Math.min(1, rawConfidence)) : (evidence ? 0.65 : 0.4);
    if (!evidence) { missingEvidence++; confidence = Math.min(confidence, 0.49); }
    if (requestedKey && item.group && normalizeGroupCode(group) !== requestedKey) { rejected++; continue; }
    if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6 || !start || !end || end <= start || !subject || confidence < 0.5) {
      rejected++;
      continue;
    }
    entries.push({ weekday, start, end, subject, room, teacher, weekType: weekType as ScheduleEntry["weekType"], confidence, group, evidence });
  }
  if (rejected) warnings.push("Не включено строк с неполным, неподтверждённым или сомнительным временем/днём/группой: " + rejected + ".");
  if (missingEvidence) warnings.push("Для " + missingEvidence + " строк не найден точный фрагмент-основание в документе.");
  if (source.length > 80) warnings.push("Для предварительного просмотра взяты первые 80 занятий.");
  return { entries, warnings: warnings.slice(0, 8), matchedGroup };
}

export function applyScheduleImport(
  data: AnyRecord,
  entries: ScheduleEntry[],
  makeId: () => string = () => crypto.randomUUID(),
): { added: number; duplicates: number; conflicts: number } {
  data.sched = data.sched || {};
  data.sched.odd = data.sched.odd || {};
  data.sched.even = data.sched.even || {};
  let added = 0, duplicates = 0, conflicts = 0;
  for (const entry of entries) {
    const targets = entry.weekType === "both" ? ["odd", "even"] : [entry.weekType];
    for (const week of targets) {
      if (week !== "odd" && week !== "even") continue;
      const bucket = data.sched[week];
      bucket[entry.weekday] = Array.isArray(bucket[entry.weekday]) ? bucket[entry.weekday] : [];
      const day = bucket[entry.weekday] as AnyRecord[];
      const duplicate = day.some((x: AnyRecord) =>
        String(x.subj || "").trim().toLocaleLowerCase("ru") === entry.subject.toLocaleLowerCase("ru") &&
        String(x.s || "") === entry.start && String(x.e || "") === entry.end &&
        String(x.room || "") === String(entry.room || "") && String(x.teacher || "") === String(entry.teacher || "")
      );
      if (duplicate) { duplicates++; continue; }
      const overlaps = day.some((x: AnyRecord) => String(x.s || "") < entry.end && String(x.e || "") > entry.start);
      if (overlaps) { conflicts++; continue; }
      day.push({ id: makeId(), subj: entry.subject, s: entry.start, e: entry.end, room: entry.room || "", teacher: entry.teacher || "" });
      day.sort((a: AnyRecord, b: AnyRecord) => String(a.s).localeCompare(String(b.s)));
      added++;
    }
  }
  if (added) data.scheduleConfig = { ...(data.scheduleConfig || {}), studyMode: "alternating" };
  return { added, duplicates, conflicts };
}
