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

import { addStudyLesson, removeStudyLesson } from "../src/domain/schedule.ts";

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
