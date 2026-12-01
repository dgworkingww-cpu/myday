import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyProfile, mergeProfileChanges, normalizeProfile } from "../src/types/profile.ts";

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
