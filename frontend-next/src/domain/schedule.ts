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

export function addStudyLesson(profile: MydayProfile, date: string, week: StudyWeekKey, lesson: MydayLesson): MydayProfile {
  const day = dayOf(date);
  if (week === "fixed") {
    return {
      ...profile,
      sched: { ...profile.sched, fixed: { ...profile.sched.fixed, [day]: [...(profile.sched.fixed[day] || []), lesson] } },
    };
  }
  return {
    ...profile,
    sched: {
      ...profile.sched,
      [week]: { ...profile.sched[week], [day]: [...(profile.sched[week][day] || []), lesson] },
    },
  };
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
  if (week === "fixed") {
    return { ...profile, sched: { ...profile.sched, fixed: { ...profile.sched.fixed, [day]: (profile.sched.fixed[day] || []).filter((lesson) => lesson.id !== id) } } };
  }
  return { ...profile, sched: { ...profile.sched, [week]: { ...profile.sched[week], [day]: (profile.sched[week][day] || []).filter((lesson) => lesson.id !== id) } } };
}
