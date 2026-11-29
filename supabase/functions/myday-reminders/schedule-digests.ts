// Shared schedule digest logic for server-side MYDAY notifications.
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
      (Date.parse(dateWeekStart(date) + "T12:00:00Z") - Date.parse(anchor + "T12:00:00Z")) / 604800000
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

export function getWorkScheduleForDate(data: AnyRecord, date: string): AnyRecord[] {
  const sched = data.sched || {};
  const workConfig = data.workConfig || {};
  const day = new Date(date + "T12:00:00Z").getUTCDay();
  let work: AnyRecord[] = [];

  if (workConfig.mode === "rotation") {
    const exception = (workConfig.exceptions || {})[date];
    if (exception && exception.off === false) {
      work = [{
        subj: exception.title || workConfig.title || "Рабочая смена",
        s: exception.start || workConfig.start || "09:00",
        e: exception.end || workConfig.end || "18:00"
      }];
    } else if (exception !== "off" && !(exception && exception.off === true)) {
      const pattern = Array.isArray(workConfig.pattern) && workConfig.pattern.length
        ? workConfig.pattern : ["work", "work", "off", "off"];
      const anchor = workConfig.anchorDate || date;
      const days = Math.round((Date.parse(date + "T12:00:00Z") - Date.parse(anchor + "T12:00:00Z")) / 86400000);
      if (!workConfig.endDate || date <= workConfig.endDate) {
        const item = pattern[((days % pattern.length) + pattern.length) % pattern.length];
        const obj = item && typeof item === "object" ? item : { type: item };
        const kind = String(obj.type || "").toLowerCase();
        if (kind === "day" || kind === "night" || kind === "work" || item === 1 || item === "1") {
          const isDay = kind === "day", isNight = kind === "night";
          work = [{
            subj: obj.title || (isDay ? "Дневная смена" : isNight ? "Ночная смена" : workConfig.title || "Рабочая смена"),
            s: obj.start || (isDay ? workConfig.dayStart || "08:00" : isNight ? workConfig.nightStart || "20:00" : workConfig.start || "09:00"),
            e: obj.end || (isDay ? workConfig.dayEnd || "20:00" : isNight ? workConfig.nightEnd || "08:00" : workConfig.end || "18:00")
          }];
        } else if (kind === "recovery") {
          work = [{ subj: obj.title || "Отсыпной", s: "", e: "" }];
        }
      }
    }
  } else {
    work = [...((sched.work || {})[day] || [])];
  }
  return work.sort((a: AnyRecord, b: AnyRecord) => String(a.s || "").localeCompare(String(b.s || "")));
}

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char]!));
}

export function buildDailyPlanMessage(data: AnyRecord, date: string, referenceDate = date): string {
  const schedule = getStudyScheduleForDate(data, date, referenceDate);
  const work = getWorkScheduleForDate(data, date);
  const events = (Array.isArray(data.events) ? data.events : []).filter((event: AnyRecord) => event.date === date && Number(event.status || 0) !== 2).sort((a: AnyRecord, b: AnyRecord) => String(a.time || "").localeCompare(String(b.time || "")));
  const tasks = (Array.isArray(data.tasks) ? data.tasks : [])
    .filter((task: AnyRecord) => Number(task.status || 0) !== 2 && /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) <= date)
    .sort((a: AnyRecord, b: AnyRecord) => String(a.due).localeCompare(String(b.due)))
    .slice(0, 6);

  const sections: string[] = ["☀️ <b>План на сегодня</b>"];
  if (schedule.length) {
    sections.push("📚 <b>Занятия</b>");
    for (const item of schedule) {
      const time = item.s && item.e ? escapeHtml(item.s) + "–" + escapeHtml(item.e) + " · " : "";
      const room = item.room ? " · ауд. " + escapeHtml(item.room) : "";
      sections.push("• " + time + escapeHtml(item.subj || "Занятие") + room);
    }
  } else {
    sections.push("Сегодня пар по расписанию нет.");
  }

  if (work.length) {
    sections.push("💼 <b>Работа</b>");
    for (const item of work) {
      const time = item.s && item.e ? String(item.s) + "–" + String(item.e) + " · " : "";
      sections.push("• " + time + escapeHtml(item.subj || "Рабочая смена"));
    }
  }
  if (events.length) {
    sections.push("📌 <b>События</b>");
    for (const event of events.slice(0, 6)) {
      const time = event.time ? escapeHtml(event.time) + " · " : "";
      sections.push("• " + time + escapeHtml(event.title || event.type || "Событие"));
    }
  }

  if (tasks.length) {
    sections.push("📝 <b>Задачи и сроки</b>");
    for (const task of tasks) {
      const overdue = String(task.due) < date ? " · просрочено" : "";
      sections.push("• " + escapeHtml(task.title || "Задача") + " · " + escapeHtml(task.due) + overdue);
    }
    const total = (Array.isArray(data.tasks) ? data.tasks : []).filter((task: AnyRecord) =>
      Number(task.status || 0) !== 2 && /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) <= date
    ).length;
    if (total > tasks.length) sections.push("И ещё " + (total - tasks.length) + " задач.");
  } else {
    sections.push("Срочных задач по срокам нет.");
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
    const next = new Date(targetDate + "T12:00:00Z");
    next.setUTCDate(next.getUTCDate() + 1);
    targetDate = next.toISOString().slice(0, 10);
  }
  const hour = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const minute = String(totalMinutes % 60).padStart(2, "0");
  return { date: targetDate, time: hour + ":" + minute };
}


export function isWithinDeliveryWindow(
  currentDate: string,
  currentTime: string,
  targetDate: string,
  targetTime: string,
  graceMinutes = 2
): boolean {
  if (currentDate !== targetDate) return false;
  const parse = (value: string) => {
    if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return NaN;
    return Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5));
  };
  const current = parse(currentTime);
  const target = parse(targetTime);
  const grace = Math.max(0, Math.min(10, Math.floor(graceMinutes)));
  return Number.isFinite(current) && Number.isFinite(target) && current >= target && current <= target + grace;
}
