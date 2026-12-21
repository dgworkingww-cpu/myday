import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyProfile, mergeProfileChanges, normalizeProfile } from "../src/types/profile.ts";

test("normalizes malformed one-day exceptions to an empty list", () => {
  const profile = normalizeProfile({ exc: { date: "2026-12-03", type: "cancel" } });
  assert.deepEqual(profile.exc, []);
});

test("normalizes legacy profiles without dropping one-off work shifts", () => {
  const profile = normalizeProfile({
    tasks: [{ id: "task-1", title: "Сдать лабораторную", cat: "Учёба", status: 0 }],
    sched: { odd: {}, even: {}, work: {}, workDates: { "2026-12-03": [{ id: "shift-1", subj: "Смена", s: "12:00", e: "16:00" }] } },
  });
  assert.equal(profile.tasks[0].space, "study");
  assert.equal(profile.sched.workDates["2026-12-03"][0].id, "shift-1");
  assert.deepEqual(profile.sched.even, {});
});

test("merges independent Mini App and Telegram task additions without duplicates", () => {
  const base = createEmptyProfile();
  base.tasks = [{ id: "base", title: "Старая задача", status: 0 }];
  const local = structuredClone(base);
  local.tasks.push({ id: "local", title: "Добавлено в приложении", status: 0 });
  const remote = structuredClone(base);
  remote.tasks.push({ id: "telegram", title: "Добавлено ботом", status: 0 });

  const merged = mergeProfileChanges(remote, local, base);
  assert.deepEqual(new Set(merged.tasks.map((task) => task.id)), new Set(["base", "local", "telegram"]));
  assert.equal(merged.tasks.length, 3);
});

test("keeps a Telegram deletion when the Mini App did not edit that record", () => {
  const base = createEmptyProfile();
  base.tasks = [
    { id: "keep", title: "Оставить", status: 0 },
    { id: "deleted", title: "Удалить в Telegram", status: 0 },
  ];
  const local = structuredClone(base);
  local.tasks[0].title = "Локальное изменение другой задачи";
  const remote = structuredClone(base);
  remote.tasks = remote.tasks.filter((task) => task.id !== "deleted");

  const merged = mergeProfileChanges(remote, local, base);
  assert.deepEqual(merged.tasks.map((task) => task.id), ["keep"]);
  assert.equal(merged.tasks[0].title, "Локальное изменение другой задачи");
});

test("keeps local changes when cloud profile has no previous local baseline", () => {
  const local = createEmptyProfile();
  local.tasks = [{ id: "offline", title: "Создано офлайн", status: 0 }];
  const merged = mergeProfileChanges(createEmptyProfile(), local, createEmptyProfile());
  assert.equal(merged.tasks[0].id, "offline");
});

import { addWorkShift, workForDate } from "../src/domain/schedule.ts";

test("stores a new work shift as one-off by default and does not leak into weekly schedule", () => {
  const profile = createEmptyProfile();
  const shift = { id: "once-1", subj: "Разовая смена", s: "12:00", e: "16:00" };
  const next = addWorkShift(profile, "2026-12-03", shift);
  assert.equal(next.sched.workDates["2026-12-03"][0].id, "once-1");
  assert.deepEqual(next.sched.work, {});
  assert.equal(workForDate(next, "2026-12-03").length, 1);
  assert.equal(workForDate(next, "2026-12-10").length, 0);
});

test("stores a repeating work shift only in the selected weekday bucket", () => {
  const profile = createEmptyProfile();
  const shift = { id: "weekly-1", subj: "Постоянная смена", s: "09:00", e: "17:00" };
  const next = addWorkShift(profile, "2026-12-03", shift, true);
  assert.equal(next.sched.work["4"][0].id, "weekly-1");
  assert.deepEqual(next.sched.workDates, {});
  assert.equal(workForDate(next, "2026-12-10").length, 1);
});

import { addStudyLesson, removeStudyLesson, studyCycleLessonsForDate } from "../src/domain/schedule.ts";

test("writes a lesson into the active date-based schedule bucket", () => {
  const profile = createEmptyProfile();
  profile.scheduleConfig.studyMode = "dates";
  const lesson = { id: "date-lesson", subj: "Теплотехника", s: "08:00", e: "09:30" };
  const next = addStudyLesson(profile, "2026-12-03", "odd", lesson);
  assert.equal(next.sched.dates["2026-12-03"]["4"][0].id, "date-lesson");
  assert.deepEqual(next.sched.odd, {});
  const removed = removeStudyLesson(next, "2026-12-03", "odd", "date-lesson");
  assert.deepEqual(removed.sched.dates["2026-12-03"]["4"], []);
});

test("writes a lesson into the configured cycle bucket", () => {
  const profile = createEmptyProfile();
  profile.scheduleConfig.studyMode = "cycle";
  profile.scheduleConfig.cycleAnchor = "2026-11-30";
  profile.scheduleConfig.cycleWeeks = 2;
  const lesson = { id: "cycle-lesson", subj: "Машины", s: "10:00", e: "11:30" };
  const next = addStudyLesson(profile, "2026-12-03", "odd", lesson);
  const cycleBuckets = Object.values(next.sched.cycle);
  assert.equal(cycleBuckets.length, 1);
  assert.equal(cycleBuckets[0]["4"][0].id, "cycle-lesson");
});


import { hasMeaningfulProfileData } from "../src/types/profile.ts";

test("preserves one-off work shifts during first cloud sync", () => {
  const profile = createEmptyProfile();
  profile.sched.workDates["2026-12-03"] = [{ id: "once", subj: "Доставка", s: "17:00", e: "22:00" }];
  assert.equal(hasMeaningfulProfileData(profile), true);
});

test("preserves fixed, cycle and date-based study schedules during first cloud sync", () => {
  for (const [bucket, value] of [
    ["fixed", { "1": [{ id: "fixed", subj: "Теплотехника", s: "08:00", e: "09:30" }] }],
    ["cycle", { "0": { "1": [{ id: "cycle", subj: "Детали машин", s: "10:00", e: "11:30" }] } }],
    ["dates", { "2026-12-03": { "1": [{ id: "dated", subj: "Электротехника", s: "12:00", e: "13:30" }] } }],
  ]) {
    const profile = createEmptyProfile();
    profile.sched[bucket] = value;
    assert.equal(hasMeaningfulProfileData(profile), true, bucket);
  }
});

test("does not mistake a new empty profile for existing user data", () => {
  assert.equal(hasMeaningfulProfileData(createEmptyProfile()), false);
});

test("preserves user-entered subjects, exceptions, habits and university details", () => {
  const profile = createEmptyProfile();
  profile.subjects.push({ id: "subject", name: "Теплотехника" });
  assert.equal(hasMeaningfulProfileData(profile), true);
  const withException = createEmptyProfile();
  withException.exc.push({ id: "exception", date: "2026-12-03", type: "cancel" });
  assert.equal(hasMeaningfulProfileData(withException), true);
  const withUniversity = createEmptyProfile();
  withUniversity.uni.name = "ЯрГАУ";
  assert.equal(hasMeaningfulProfileData(withUniversity), true);
});


test("calculates a rotating work cycle with negative and positive day offsets", () => {
  const profile = createEmptyProfile();
  profile.workConfig = {
    ...profile.workConfig,
    mode: "rotation",
    anchorDate: "2026-12-03",
    pattern: ["day", "night", "recovery", "off"],
    dayStart: "08:00",
    dayEnd: "20:00",
    nightStart: "20:00",
    nightEnd: "08:00",
  };
  assert.equal(workForDate(profile, "2026-12-03")[0].s, "08:00");
  assert.equal(workForDate(profile, "2026-12-04")[0].s, "20:00");
  assert.equal(workForDate(profile, "2026-12-05")[0].subj, "Отсыпной");
  assert.equal(workForDate(profile, "2026-12-06").length, 0);
  assert.equal(workForDate(profile, "2026-12-02").length, 0);
  assert.equal(workForDate(profile, "2026-12-07")[0].s, "08:00");
});

test("supports date-specific work rotation overrides without deleting the cycle", () => {
  const profile = createEmptyProfile();
  profile.workConfig = { ...profile.workConfig, mode: "rotation", anchorDate: "2026-12-03", pattern: ["work", "off"] };
  profile.workConfig.exceptions = { "2026-12-03": { off: true }, "2026-12-04": { off: false, title: "Дополнительная смена", start: "11:00", end: "16:00" } };
  assert.equal(workForDate(profile, "2026-12-03").length, 0);
  assert.equal(workForDate(profile, "2026-12-04")[0].subj, "Дополнительная смена");
  assert.equal(workForDate(profile, "2026-12-04")[0].s, "11:00");
  assert.equal(workForDate(profile, "2026-12-05")[0].subj, "Рабочая смена");
});

test("preserves inbox, habits and dashboard preferences as meaningful user data", () => {
  const profile = createEmptyProfile();
  profile.inbox.push({ id: "note-1", text: "Записать идею" });
  profile.habits.push({ id: "habit-1", name: "Чтение", log: { "2026-12-03": true } });
  profile.settings.dashboard = { habits: true, notes: true };
  assert.equal(hasMeaningfulProfileData(profile), true);
  const normalized = normalizeProfile(profile);
  assert.equal(normalized.inbox[0].text, "Записать идею");
  assert.equal(normalized.habits[0].log["2026-12-03"], true);
});


test("treats a disabled dashboard widget as a meaningful preference", () => {
  const profile = createEmptyProfile();
  profile.settings.dashboard = { ...profile.settings.dashboard, workShift: false };
  assert.equal(hasMeaningfulProfileData(profile), true);
});


test("does not mix a weekly shift template into a configured rotation", () => {
  const profile = createEmptyProfile();
  profile.workConfig = { ...profile.workConfig, mode: "rotation", anchorDate: "2026-12-03", pattern: ["off", "off"] };
  profile.sched.work["4"] = [{ id: "weekly-only", subj: "Старая недельная смена", s: "09:00", e: "18:00" }];
  assert.equal(workForDate(profile, "2026-12-03").length, 0);
});


test("does not remind about homework belonging to a closed subject", async () => {
  const { homeworkForReminders } = await import("../src/domain/schedule.ts");
  const profile = createEmptyProfile();
  profile.subjects = [{ id: "closed-subject", name: "Зачёт получен", closed: true }, { id: "active-subject", name: "Активный предмет", closed: false }];
  profile.hw = [
    { id: "closed-hw", subj: "closed-subject", title: "Не напоминать", status: 0 },
    { id: "active-hw", subj: "active-subject", title: "Напоминать", status: 0 },
    { id: "no-subject-hw", subj: "", title: "Без предмета", status: 0 },
    { id: "done-hw", subj: "active-subject", title: "Готово", status: 2 },
  ];
  assert.deepEqual(homeworkForReminders(profile).map((item) => item.id), ["active-hw", "no-subject-hw"]);
});


test("uses the legacy dashboard defaults without treating them as user edits", () => {
  const profile = createEmptyProfile();
  assert.deepEqual(profile.settings.dashboard, { workShift: true, habits: false, notes: false });
  assert.deepEqual(profile.settings.dashboardOrder, ["workShift", "habits", "notes"]);
  assert.equal(hasMeaningfulProfileData(profile), false);
});

test("keeps local note deletions and concurrent Telegram notes", () => {
  const legacy = { text: "Старая заметка", d: "2026-12-01" };
  const existing = { id: "local-note", text: "Удалить в приложении" };
  const bot = { id: "bot-note", text: "Добавлено в Telegram" };
  const local = { id: "new-note", text: "Добавлено в приложении" };
  const base = { ...createEmptyProfile(), inbox: [existing, legacy] };
  const remote = { ...base, inbox: [bot, existing, legacy] };
  const localProfile = { ...base, inbox: [local] };
  assert.deepEqual(mergeProfileChanges(remote, localProfile, base).inbox, [local, bot]);
});

test("cycle week display, add and remove agree across local daylight saving", () => {
  const priorTZ = process.env.TZ;
  try {
    process.env.TZ = "America/New_York";
    const a = new Date("2027-03-08T12:00:00"), b = new Date("2027-03-15T12:00:00");
    assert.equal((b.getTime() - a.getTime()) / 3600000, 167);
    const first = {id:"one",subj:"Неделя 1",s:"08:00",e:"08:45"};
    const second = {id:"two",subj:"Неделя 2",s:"09:00",e:"09:45"};
    const extra = {id:"new",subj:"Новая пара",s:"10:00",e:"10:45"};
    const base=normalizeProfile({scheduleConfig:{studyMode:"cycle",cycleWeeks:3,cycleAnchor:"2027-03-08"},sched:{cycle:{0:{1:[first]},1:{1:[second]}}}});
    assert.deepEqual(studyCycleLessonsForDate(base,"2027-03-08"),[first]);
    assert.deepEqual(studyCycleLessonsForDate(base,"2027-03-15"),[second]);
    const added=addStudyLesson(base,"2027-03-15","odd",extra);
    assert.deepEqual(studyCycleLessonsForDate(added,"2027-03-15"),[second,extra]);
    assert.deepEqual(studyCycleLessonsForDate(added,"2027-03-08"),[first]);
    const removed=removeStudyLesson(added,"2027-03-15","odd",extra.id);
    assert.deepEqual(studyCycleLessonsForDate(removed,"2027-03-15"),[second]);
  } finally {
    if (priorTZ === undefined) delete process.env.TZ;
    else process.env.TZ = priorTZ;
  }
});
