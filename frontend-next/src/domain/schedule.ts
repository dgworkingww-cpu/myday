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
  const weekly = profile.sched.work[dayOf(date)] || [];
  const unique = new Map<string, MydayLesson>();
  [...dated, ...weekly].forEach((shift) => {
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
