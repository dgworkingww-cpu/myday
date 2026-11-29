// Shared schedule resolution and daily Telegram digest helpers.
import { estimateTaskMinutes, getDeadlineRisks } from "./planning-intelligence.ts";
// Mirrors the Mini App's alternating/fixed/cycle/date-specific schedule rules.
type AnyRecord = Record<string, any>;

function dateWeekStart(date: string): string {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

function isoWeekNumber(date: string): number {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

function studyWeekType(data: AnyRecord, date: string, referenceDate: string): "odd" | "even" {
  const settings = data.settings || {};
  const anchor = settings.weekAnchor || dateWeekStart(referenceDate);
  const base = settings.weekAnchorType || (((isoWeekNumber(referenceDate) + Number(settings.shift || 0)) % 2) === 1 ? "odd" : "even");
  const weeks = Math.floor(
    (Date.parse(dateWeekStart(date) + "T12:00:00Z") - Date.parse(dateWeekStart(anchor) + "T12:00:00Z")) / 604800000
  );
  return (((base === "odd" ? 0 : 1) + weeks % 2 + 2) % 2) === 0 ? "odd" : "even";
}

export function getStudyScheduleForDate(data: AnyRecord, date: string, referenceDate = date): AnyRecord[] {
  const sched = data.sched || {};
  const cfg = data.scheduleConfig || {};
  const day = new Date(date + "T12:00:00Z").getUTCDay();
  const mode = cfg.studyMode || "alternating";
  let study: AnyRecord[] = [];

  if (mode === "fixed") study = [...((sched.fixed || {})[day] || [])];
  else if (mode === "dates") {
    const specific = (sched.dates || {})[date] || {};
    study = [...(specific[day] || [])];
  } else if (mode === "cycle") {
    const count = Math.max(2, Math.min(4, Number(cfg.cycleWeeks) || 2));
    const anchor = dateWeekStart(cfg.cycleAnchor || data.settings?.weekAnchor || referenceDate);
    const weeks = Math.floor(
      (Date.parse(dateWeekStart(date) + "T12:00:00Z") - Date.parse(dateWeekStart(anchor) + "T12:00:00Z")) / 604800000
    );
    const index = ((weeks % count) + count) % count;
    study = [...(((sched.cycle || {})[index] || {})[day] || [])];
  } else if (mode === "hybrid") {
    const type = studyWeekType(data, date, referenceDate);
    study = [...((sched.fixed || {})[day] || []), ...((sched[type] || {})[day] || [])];
  } else {
    const type = studyWeekType(data, date, referenceDate);
    study = [...((sched[type] || {})[day] || [])];
  }

  const exceptions = (Array.isArray(data.exc) ? data.exc : []).filter((item: AnyRecord) => item.date === date);
  for (const exception of exceptions) {
    if (exception.type === "cancel") study = study.filter((item: AnyRecord) => String(item.id) !== String(exception.lid));
    else if (exception.type === "edit") {
      study = study.map((item: AnyRecord) => String(item.id) === String(exception.lid) ? { ...item, ...(exception.o || {}) } : item);
    } else if (exception.type === "add" && exception.o) {
      study.push({ id: exception.id, ...exception.o });
    }
  }

  return study.sort((a: AnyRecord, b: AnyRecord) => String(a.s || "").localeCompare(String(b.s || "")));
}

export function shiftIsoDate(date: string, days: number): string {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char]!));
}

export function hasConfiguredStudySchedule(data: AnyRecord): boolean {
  const sched = data.sched || {};
  const buckets = [sched.odd, sched.even, sched.fixed, ...(Object.values(sched.cycle || {})), ...(Object.values(sched.dates || {}))];
  return buckets.some((bucket: any) => bucket && Object.values(bucket).some((day: any) => Array.isArray(day) && day.length > 0));
}

export function buildDailyPlanMessage(data: AnyRecord, date: string, referenceDate = date): string {
  const schedule = getStudyScheduleForDate(data, date, referenceDate);
  const lastRelevantDate = shiftIsoDate(date, 3);
  const tasks = (Array.isArray(data.tasks) ? data.tasks : [])
    .filter((task: AnyRecord) => Number(task.status || 0) !== 2 && /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) <= lastRelevantDate)
    .sort((a: AnyRecord, b: AnyRecord) => String(a.due).localeCompare(String(b.due)))
    .slice(0, 6);

  const sections: string[] = ["☀️ <b>План на сегодня</b>"];
  if (schedule.length) {
    sections.push("📚 <b>Занятия</b>");
    for (const item of schedule) {
      const time = item.s && item.e ? String(item.s) + "–" + String(item.e) + " · " : "";
      const room = item.room ? " · ауд. " + escapeHtml(item.room) : "";
      sections.push("• " + time + escapeHtml(item.subj || "Занятие") + room);
    }
  } else {
    sections.push("Сегодня пар по расписанию нет.");
  }

  if (tasks.length) {
    sections.push("📝 <b>Задачи и сроки</b>");
    for (const task of tasks) {
      const due = String(task.due);
      const dueLabel = due < date ? " · просрочено" : due === date ? " · сегодня" : " · до " + due;
      sections.push("• " + escapeHtml(task.title || "Задача") + dueLabel);
    }
    const total = (Array.isArray(data.tasks) ? data.tasks : []).filter((task: AnyRecord) =>
      Number(task.status || 0) !== 2 && /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) <= lastRelevantDate
    ).length;
    if (total > tasks.length) sections.push("И ещё " + (total - tasks.length) + " задач.");
  } else {
    sections.push("Срочных задач на ближайшие дни нет.");
  }

  const risks = getDeadlineRisks(Array.isArray(data.tasks) ? data.tasks : [], date);
  if (risks.length) {
    sections.push("⚠️ <b>Что требует внимания</b>");
    for (const risk of risks) {
      const label = risk.risk === "overdue" ? "просрочено" : risk.risk === "today" ? "срок сегодня" : "скоро срок";
      sections.push("• " + escapeHtml(risk.title) + " — " + label + " · около " + risk.estimateMinutes + " мин.");
    }
  }

  const focus = tasks.find((task: AnyRecord) => Number(task.prio ?? 1) === 0) || tasks[0];
  if (focus) {
    sections.push("🎯 <b>С чего начать</b>");
    sections.push(escapeHtml(focus.title || "Первая задача") + " · ориентир " + estimateTaskMinutes(focus) + " мин.");
  }

  return sections.join("\n");
}

export function getHomeworkPromptAt(data: AnyRecord, date: string, referenceDate = date): { date: string; time: string } | null {
  const schedule = getStudyScheduleForDate(data, date, referenceDate);
  const endTimes = schedule
    .map((item: AnyRecord) => String(item.e || ""))
    .filter((value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value))
    .map((value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5)));
  if (!endTimes.length) return null;

  const configuredDelay = Number(data.settings?.hwDelay);
  const delay = Number.isFinite(configuredDelay) ? Math.max(0, Math.min(360, configuredDelay)) : 60;
  let totalMinutes = Math.max(...endTimes) + delay;
  let targetDate = date;
  while (totalMinutes >= 1440) {
    totalMinutes -= 1440;
    targetDate = shiftIsoDate(targetDate, 1);
  }
  const hour = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const minute = String(totalMinutes % 60).padStart(2, "0");
  return { date: targetDate, time: hour + ":" + minute };
}

export function zonedDateTimeToIso(date: string, time: string, timezone: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const guess = Date.UTC(year, month - 1, day, hour, minute);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date(guess));
  const values: Record<string, number> = {};
  for (const part of parts) if (part.type !== "literal") values[part.type] = Number(part.value);
  const represented = Date.UTC(values.year, values.month - 1, values.day, values.hour, values.minute, values.second);
  return new Date(guess - (represented - guess)).toISOString();
}

export function getLocalDateTime(now: Date, timezone: string): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(now);
  const values: Record<string, string> = {};
  for (const part of parts) if (part.type !== "literal") values[part.type] = part.value;
  return { date: values.year + "-" + values.month + "-" + values.day, time: values.hour + ":" + values.minute };
}

export function isStudyNotificationEnabled(data: AnyRecord): boolean {
  return data.settings?.notif !== false && data.settings?.notifications?.study !== false;
}

export function getDailyPlanAt(data: AnyRecord, date: string): { date: string; time: string } {
  const configured = String(data.settings?.morning || "07:30");
  return { date, time: /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(configured) ? configured : "07:30" };
}

export function buildHomeworkPromptMessage(): string {
  return "📝 <b>Как прошли занятия?</b>\n\nЧто задали сегодня? Напиши предмет и задание одним сообщением. Если ничего не задали, ответь «ничего».";
}
