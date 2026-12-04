// Deterministic Russian date/time helpers shared by the MYDAY Telegram assistant and tests.
const WEEKDAYS: Record<string, number> = {
  воскресенье: 0, воскресенья: 0, вс: 0,
  понедельник: 1, понедельника: 1, пн: 1,
  вторник: 2, вторника: 2, вт: 2,
  среда: 3, среду: 3, среды: 3, ср: 3,
  четверг: 4, четверга: 4, чт: 4,
  пятница: 5, пятницу: 5, пятницы: 5, пт: 5,
  суббота: 6, субботу: 6, субботы: 6, сб: 6,
};
const WORD_HOURS: Record<string, number> = {
  ноль: 0, нуля: 0, час: 1, часу: 1, первого: 1, первому: 1,
  два: 2, двух: 2, второго: 2, второму: 2,
  три: 3, трёх: 3, трех: 3, третьего: 3, третьему: 3,
  четыре: 4, четырёх: 4, четырех: 4, четвёртого: 4, четвертого: 4,
  пять: 5, пяти: 5, пятого: 5,
  шесть: 6, шести: 6, шестого: 6,
  семь: 7, семи: 7, седьмого: 7,
  восемь: 8, восьми: 8, восьмого: 8,
  девять: 9, девяти: 9, девятого: 9,
  десять: 10, десяти: 10, десятого: 10,
  одиннадцать: 11, одиннадцати: 11, одиннадцатого: 11,
  двенадцать: 12, двенадцати: 12, двенадцатого: 12,
};
const HALF_HOURS: Record<string, number> = {
  первого: 0, второго: 1, третьего: 2, третьему: 2,
  четвертого: 3, четвёртого: 3, пятого: 4, шестого: 5,
  седьмого: 6, восьмого: 7, девятого: 8, десятого: 9,
  одиннадцатого: 10, двенадцатого: 11,
};
export function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number(value.slice(0, 4)) < 2000 || Number(value.slice(0, 4)) > 2100) return false;
  const d = new Date(value + "T12:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
export function validTime(value: unknown): value is string {
  return typeof value === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
}
export function shiftIsoDate(date: string, days: number): string {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export function inferDate(text: string, today: string): string {
  const t = text.toLocaleLowerCase("ru").replace(/ё/g, "е");
  if (/(?:^|[^а-яё])послезавтра(?=$|[^а-яё])/.test(t)) return shiftIsoDate(today, 2);
  if (/(?:^|[^а-яё])завтра(?=$|[^а-яё])/.test(t)) return shiftIsoDate(today, 1);
  if (/(?:^|[^а-яё])сегодня(?=$|[^а-яё])/.test(t)) return today;
  const numeric = t.match(/(?:до|к|на|в|от)\s*(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?/);
  if (numeric) {
    const year = numeric[3] ? Number(numeric[3].length === 2 ? "20" + numeric[3] : numeric[3]) : Number(today.slice(0, 4));
    let candidate = year + "-" + numeric[2].padStart(2, "0") + "-" + numeric[1].padStart(2, "0");
    if (!numeric[3] && candidate < today) candidate = (year + 1) + candidate.slice(4);
    return validDate(candidate) ? candidate : "";
  }
  const inWeeks = t.match(/через\s+(\d+)\s+недел/);
  if (inWeeks) return shiftIsoDate(today, Math.min(365, Number(inWeeks[1]) * 7));
  const inDays = t.match(/через\s+(\d+)\s+д(?:ень|ня|ней)/);
  if (inDays) return shiftIsoDate(today, Math.min(365, Number(inDays[1])));
  if (/через\s+недел/.test(t)) return shiftIsoDate(today, 7);

  const dayMatch = t.match(/(?:^|[^а-яё])(в|на|к|до)\s+(?:(следующ(?:ий|ую|ем|его)|эту|этот)\s+)?(понедельник|вторник|среду?|четверг|пятниц(?:у|а)|субботу?|воскресенье|пн|вт|ср|чт|пт|сб|вс)(?=$|[^а-яё])/);
  if (dayMatch) {
    const dayToken = dayMatch[3];
    const qualifier = dayMatch[2] || "";
    const key = dayToken === "среду" ? "среда" : dayToken === "пятницу" ? "пятница" : dayToken === "субботу" ? "суббота" : dayToken;
    const target = WEEKDAYS[key];
    if (target !== undefined) {
      const current = new Date(today + "T12:00:00Z").getUTCDay();
      let delta = (target - current + 7) % 7;
      const nextWeek = /следующ(?:ей|ую)\s+недел/.test(t);
      if (/^следующ/.test(qualifier) || nextWeek || (delta === 0 && !/^эту|^этот/.test(qualifier))) delta += 7;
      return shiftIsoDate(today, delta);
    }
  }
  if (/начал(?:е|а)\s+следующ(?:ей|ую)\s+недел/.test(t)) {
    const current = new Date(today + "T12:00:00Z").getUTCDay();
    return shiftIsoDate(today, ((1 - current + 7) % 7) || 7);
  }
  if (/выходн|к\s+выходным/.test(t)) {
    const current = new Date(today + "T12:00:00Z").getUTCDay();
    return shiftIsoDate(today, ((6 - current + 7) % 7) || 7);
  }
  if (/конц(?:е|а)\s+недел|к\s+концу\s+недели/.test(t)) {
    const current = new Date(today + "T12:00:00Z").getUTCDay();
    return shiftIsoDate(today, ((5 - current + 7) % 7) || 7);
  }
  // A bare numeric date ("25.12", "1.06.2027") is a common answer to a date
  // clarification question; without this branch the assistant would keep
  // re-asking even though the reply itself was recognized as a date.
  const bareDate = t.trim().replace(/[.!?]+$/, "").match(/^(\d{1,2})[.\/](\d{1,2})(?:[.\/](\d{2,4}))?$/);
  if (bareDate) {
    const year = bareDate[3] ? Number(bareDate[3].length === 2 ? "20" + bareDate[3] : bareDate[3]) : Number(today.slice(0, 4));
    let candidate = year + "-" + bareDate[2].padStart(2, "0") + "-" + bareDate[1].padStart(2, "0");
    if (!bareDate[3] && candidate < today) candidate = (year + 1) + candidate.slice(4);
    return validDate(candidate) ? candidate : "";
  }
  return "";
}
export function parseClock(text: string): string {
  const t = text.toLocaleLowerCase("ru").replace(/ё/g, "е").trim();
  if (/полночь|полуночи/.test(t)) return "00:00";
  if (/полдень|полудня/.test(t)) return "12:00";
  const half = t.match(/пол(?:овин[аы])?\s*(первого|второго|третьего|четвертого|четвёртого|пятого|шестого|седьмого|восьмого|девятого|десятого|одиннадцатого|двенадцатого)/);
  if (half) {
    let hour = HALF_HOURS\u005bhalf[1]];
    if ((/вечера|ночи/.test(t)) && hour < 12) hour += 12;
    return String(hour).padStart(2, "0") + ":30";
  }
  const numeric = t.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(утра|дня|вечера|ночи)?/);
  if (numeric) {
    let hour = Number(numeric[1]);
    const minute = Number(numeric[2] || 0);
    if (minute > 59 || hour > 24 || (hour === 24 && minute !== 0)) return "";
    const period = numeric[3];
    if (period === "вечера" && hour < 12) hour += 12;
    else if (period === "утра" && hour === 12) hour = 0;
    else if (period === "ночи" && hour === 12) hour = 0;
    else if (period === "дня" && hour < 12) hour += 12;
    if (hour === 24) hour = 0;
    return String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
  }
  const word = t.match(/(?:^|[^а-яё])(одиннадцать|двенадцать|десять|девять|восемь|семь|шесть|пять|четыре|три|два|час|один|одного|двух|трех|трёх|четырех|четырёх|пяти|шести|семи|восьми|девяти|десяти|одиннадцати|двенадцати)(?=$|[^а-яё])/);
  if (word) {
    const map: Record<string, number> = { одиннадцать: 11, двенадцать: 12, десять: 10, девять: 9, восемь: 8, семь: 7, шесть: 6, пять: 5, четыре: 4, три: 3, два: 2, час: 1, один: 1, одного: 1, двух: 2, трех: 3, трёх: 3, четырех: 4, четвёртых: 4, пяти: 5, шести: 6, семи: 7, восьми: 8, девяти: 9, десяти: 10, одиннадцати: 11, двенадцати: 12 };
    let hour = map[word[1]];
    if (/вечера/.test(t) && hour < 12) hour += 12;
    if (/ночи|утра/.test(t) && hour === 12) hour = 0;
    if (/дня/.test(t) && hour < 12) hour += 12;
    return String(hour).padStart(2, "0") + ":00";
  }
  return "";
}
export function inferFollowUpTime(text: string): string {
  const value = String(text || "").toLocaleLowerCase("ru").trim().replace(/[.!?]+$/, "");
  // In a clarification turn the user commonly answers with just "16" or "16:30".
  // Accept a bare clock value here, without making ordinary free-form messages look like times.
  if (!/^(?:в\s*)?(?:\d{1,2}(?:[:.]\d{2})?|[а-яё]+(?:\s+[а-яё]+){0,2})$/i.test(value)) return "";
  return parseClock(value.replace(/^в\s*/i, ""));
}
export function inferTime(text: string): string {
  const lower = text.toLocaleLowerCase("ru");
  const m = lower.match(/(?:^|[^а-яё])(?:в|к|на|с|до)\s+((?:\d{1,2}(?:[:.]\d{2})?\s*(?:утра|дня|вечера|ночи)?)|(?:пол(?:овина)?\s*[а-яе]+)|(?:[а-яе]+\s*(?:утра|дня|вечера|ночи)))/i);
  if (m) return parseClock(m[1]);
  // A bare clock with explicit minutes ("завтра 15:00", "собрание 15.30") is
  // unambiguous: plain digits with minutes are a time, not a date word. Bare
  // month-day forms like "25.12" fail the hour<=23 validation and stay date-only.
  const bare = lower.match(/(?:^|[^а-яё\d])(\d{1,2}[:.]\d{2})(?!\.?\d)/i);
  return bare ? parseClock(bare[1]) : "";
}
export function inferTimeRange(text: string): { start: string; end: string } | null {
  const normalized = text.toLocaleLowerCase("ru");
  const spoken = normalized.match(/(?:^|[^а-яё])(?:с\s*)?(.+?)\s+(?:до|по)\s+(.+?)(?=$|[,;.])/i);
  const numeric = normalized.match(/(?:^|[^\d])(\d{1,2}(?:[:.]\d{2})?)\s*[-–—]\s*(\d{1,2}(?:[:.]\d{2})?)(?=$|[^\d])/);
  const startRaw = spoken ? spoken[1] : numeric?.[1];
  const endRaw = spoken ? spoken[2] : numeric?.[2];
  if (!startRaw || !endRaw) return null;
  let start = parseClock(startRaw);
  let end = parseClock(endRaw);
  if (!start || !end) return null;
  let startHour = Number(start.slice(0, 2));
  let endHour = Number(end.slice(0, 2));
  // Propagate an explicitly stated period to an otherwise ambiguous endpoint:
  // "с 7 до 9 вечера" means 19:00–21:00, not 07:00–21:00.
  // An explicit morning/night marker on the opposite endpoint stays authoritative.
  if (/(?:вечера|дня)/.test(endRaw) && !/(?:утра|дня|вечера|ночи)/.test(startRaw) && startHour > 0 && startHour < 12) {
    startHour += 12;
    start = String(startHour).padStart(2, "0") + start.slice(2);
  }
  // In an evening shift, an unqualified spoken endpoint such as "полдвенадцатого"
  // normally means 23:30, not 11:30. Explicit "утра/ночи" remains authoritative.
  if (startHour >= 18 && endHour > 0 && endHour < 12 && !/утра|ночи/.test(endRaw)) {
    endHour += 12;
    end = String(endHour).padStart(2, "0") + end.slice(2);
  }
  return { start, end };
}
export function isDateOnlyReply(text: string): boolean {
  const t = text.toLocaleLowerCase("ru").trim().replace(/[.!?]+$/, "");
  return /^(?:сегодня|завтра|послезавтра|через\s+неделю|через\s+\d+\s+недел[юи]|через\s+\d+\s+д(?:ень|ня|ней)|(?:в|на|к|до)\s+(?:(?:следующ(?:ий|ую|ем|его)|эту|этот)\s+)?(?:понедельник|вторник|среду?|четверг|пятниц(?:у|а)|субботу?|воскресенье|пн|вт|ср|чт|пт|сб|вс)|(?:на\s+)?\d{1,2}[./]\d{1,2}(?:[./]\d{2,4})?|на\s+выходных|к\s+концу\s+недели|в\s+начале\s+следующей\s+недели)$/i.test(t);
}
export function isCancellation(text: string): boolean {
  const t = text.trim();
  // Bare confirm-dialog replies must stay exact: "нет" is also how users open a
  // correction ("нет, в 16:30"), so it only counts as a cancel when it is alone.
  if (/^(?:отмена|нет|неважно|не важно)[.!? ]*$/i.test(t)) return true;
  // An explicit cancellation verb cancels the pending flow no matter what follows:
  // "отмени задачу молоко" is still a cancel of the dialog.
  return /^(?:отмени|отменить|отменяй|отменяйте|забудь|забей|стоп|не надо|не добавляй|не сохраняй|пока|закончить|выйти)(?=$|[^а-яё])/i.test(t);
}
