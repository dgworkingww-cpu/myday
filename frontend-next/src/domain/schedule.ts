import type { MydayLesson, MydayProfile } from "../types/profile";

export type StudyWeekKey = "odd" | "even" | "fixed";

function dayOf(date: string): string {
  return String(new Date(date + "T12:00:00").getDay());
}

function lessonKey(item: MydayLesson): string {
  return [item.subj, item.s, item.e, item.room || "", item.teacher || ""]
    .map((value) => String(value).trim().toLocaleLowerCase("ru"))
    .join("|");
}

export function workForDate(profile: MydayProfile, date: string): MydayLesson[] {
  const dated = profile.sched.workDates[date] || [];
  const config = profile.workConfig || {};
  const weekly = String(config.mode || "weekly") === "rotation" ? [] : profile.sched.work[dayOf(date)] || [];
  let generated: MydayLesson[] = [];

  if (String(config.mode || "weekly") === "rotation") {
    const endDate = String(config.endDate || "");
    const exceptions = (config.exceptions && typeof config.exceptions === "object" ? config.exceptions : {}) as Record<string, unknown>;
    const exception = exceptions[date];
    const exceptionRecord = exception && typeof exception === "object" ? exception as Record<string, unknown> : {};
    const explicitlyOff = exception === "off" || exceptionRecord.off === true;
    const explicitlyOn = exceptionRecord.off === false;
    if (!explicitlyOff && (!endDate || date <= endDate)) {
      const anchor = String(config.anchorDate || date);
      const [ay, am, ad] = anchor.split("-").map(Number);
      const [by, bm, bd] = date.split("-").map(Number);
      const delta = Math.floor((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
      const rawPattern = Array.isArray(config.pattern) && config.pattern.length ? config.pattern : ["work", "work", "off", "off"];
      const index = ((delta % rawPattern.length) + rawPattern.length) % rawPattern.length;
      const raw = rawPattern[index];
      const item: Record<string, unknown> = raw && typeof raw === "object" ? raw as Record<string, unknown> : { type: raw };
      const kind = explicitlyOn ? String(exceptionRecord.type || "work").toLowerCase() : String(item.type || raw || "off").toLowerCase();
      const isRecovery = kind === "recovery" || kind === "отсыпной";
      const isOff = kind === "off" || kind === "выходной" || kind === "restday";
      if (!isOff) {
        const override = explicitlyOn ? exceptionRecord : {};
        const isDay = kind === "day" || kind === "день";
        const isNight = kind === "night" || kind === "ночь";
        const start = String(override.start || item.start || (isDay ? config.dayStart : isNight ? config.nightStart : config.start) || (isDay ? "08:00" : isNight ? "20:00" : "09:00"));
        const end = String(override.end || item.end || (isDay ? config.dayEnd : isNight ? config.nightEnd : config.end) || (isDay ? "20:00" : isNight ? "08:00" : "18:00"));
        generated = [{
          id: "rotation-" + date,
          subj: String(override.title || item.title || (isRecovery ? "Отсыпной" : isDay ? "Дневная смена" : isNight ? "Ночная смена" : config.title || "Рабочая смена")),
          s: isRecovery ? "" : start,
          e: isRecovery ? "" : end,
          room: String(override.place || item.place || ""),
          teacher: "",
        }];
      }
    }
  }

  const unique = new Map<string, MydayLesson>();
  [...generated, ...dated, ...weekly].forEach((shift) => {
    const key = lessonKey(shift);
    if (!unique.has(key)) unique.set(key, shift);
  });
  return [...unique.values()].sort((a, b) => a.s.localeCompare(b.s));
}

/** A work shift is date-specific unless the user explicitly chooses weekly repetition. */
export function addWorkShift(profile: MydayProfile, date: string, shift: MydayLesson, repeatWeekly = false): MydayProfile {
  if (repeatWeekly) {
    const day = dayOf(date);
    return {
      ...profile,
      sched: {
        ...profile.sched,
        work: { ...profile.sched.work, [day]: [...(profile.sched.work[day] || []), shift] },
      },
    };
  }
  return {
    ...profile,
    sched: {
      ...profile.sched,
      workDates: { ...profile.sched.workDates, [date]: [...(profile.sched.workDates[date] || []), shift] },
    },
  };
}

function weekStartKey(date: string): string {
  const d = new Date(date + "T12:00:00");
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function cycleIndex(profile: MydayProfile, date: string): number {
  const anchor = String(profile.scheduleConfig.cycleAnchor || profile.settings.weekAnchor || weekStartKey(date));
  const [ay, am, ad] = anchor.split("-").map(Number);
  const [by, bm, bd] = weekStartKey(date).split("-").map(Number);
  const weeks = Math.floor((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 604800000);
  const length = Math.max(2, Math.min(4, Number(profile.scheduleConfig.cycleWeeks) || 2));
  return ((weeks % length) + length) % length;
}

/** The visible cycle and edit operations must use the same local calendar week.
 *  Between two local Mondays there can be 167 or 169 elapsed hours across DST. */
export function studyCycleLessonsForDate(profile: MydayProfile, date: string): MydayLesson[] {
  return profile.sched.cycle[String(cycleIndex(profile, date))]?.[dayOf(date)] || [];
}

export function addStudyLesson(profile: MydayProfile, date: string, week: StudyWeekKey, lesson: MydayLesson): MydayProfile {
  const day = dayOf(date);
  const mode = String(profile.scheduleConfig.studyMode || "alternating");
  if (mode === "fixed" || week === "fixed") {
    return { ...profile, sched: { ...profile.sched, fixed: { ...profile.sched.fixed, [day]: [...(profile.sched.fixed[day] || []), lesson] } } };
  }
  if (mode === "cycle") {
    const index = String(cycleIndex(profile, date));
    const bucket = profile.sched.cycle[index] || {};
    return { ...profile, sched: { ...profile.sched, cycle: { ...profile.sched.cycle, [index]: { ...bucket, [day]: [...(bucket[day] || []), lesson] } } } };
  }
  if (mode === "dates") {
    const bucket = profile.sched.dates[date] || {};
    return { ...profile, sched: { ...profile.sched, dates: { ...profile.sched.dates, [date]: { ...bucket, [day]: [...(bucket[day] || []), lesson] } } } };
  }
  return { ...profile, sched: { ...profile.sched, [week]: { ...profile.sched[week], [day]: [...(profile.sched[week][day] || []), lesson] } } };
}

export function removeWorkShift(profile: MydayProfile, date: string, id: string, repeatWeekly = false): MydayProfile {
  if (repeatWeekly) {
    const day = dayOf(date);
    return { ...profile, sched: { ...profile.sched, work: { ...profile.sched.work, [day]: (profile.sched.work[day] || []).filter((shift) => shift.id !== id) } } };
  }
  return { ...profile, sched: { ...profile.sched, workDates: { ...profile.sched.workDates, [date]: (profile.sched.workDates[date] || []).filter((shift) => shift.id !== id) } } };
}

export function removeStudyLesson(profile: MydayProfile, date: string, week: StudyWeekKey, id: string): MydayProfile {
  const day = dayOf(date);
  const mode = String(profile.scheduleConfig.studyMode || "alternating");
  if (mode === "fixed" || week === "fixed") {
    return { ...profile, sched: { ...profile.sched, fixed: { ...profile.sched.fixed, [day]: (profile.sched.fixed[day] || []).filter((lesson) => lesson.id !== id) } } };
  }
  if (mode === "cycle") {
    const index = String(cycleIndex(profile, date)), bucket = profile.sched.cycle[index] || {};
    return { ...profile, sched: { ...profile.sched, cycle: { ...profile.sched.cycle, [index]: { ...bucket, [day]: (bucket[day] || []).filter((lesson) => lesson.id !== id) } } } };
  }
  if (mode === "dates") {
    const bucket = profile.sched.dates[date] || {};
    return { ...profile, sched: { ...profile.sched, dates: { ...profile.sched.dates, [date]: { ...bucket, [day]: (bucket[day] || []).filter((lesson) => lesson.id !== id) } } } };
  }
  return { ...profile, sched: { ...profile.sched, [week]: { ...profile.sched[week], [day]: (profile.sched[week][day] || []).filter((lesson) => lesson.id !== id) } } };
}

/** Closed subjects remain in history, but their homework must not trigger reminders. */
export function homeworkForReminders(profile: MydayProfile) {
  const closedSubjects = new Set(profile.subjects.filter((subject) => Boolean(subject.closed)).map((subject) => String(subject.id)));
  return profile.hw.filter((item) => Number(item.status || 0) !== 2 && (!item.subj || !closedSubjects.has(String(item.subj))));
}
