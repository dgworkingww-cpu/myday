import {
  buildDailyPlanMessage, getDailyPlanAt, getHomeworkPromptAt, getLocalDateTime,
  getStudyScheduleForDate, hasConfiguredStudySchedule, isStudyNotificationEnabled,
  zonedDateTimeToIso
} from "../supabase/functions/myday-reminders/schedule-digests.ts";

function assertEquals(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("alternating week schedule follows the user's odd/even anchor", () => {
  const profile = {
    settings: { weekAnchor: "2026-11-23", weekAnchorType: "odd", hwDelay: 60 },
    scheduleConfig: { studyMode: "alternating" },
    sched: {
      odd: { 1: [{ id: "a", subj: "Теплотехника", s: "09:00", e: "10:30" }] },
      even: { 1: [{ id: "b", subj: "Электротехника", s: "11:00", e: "12:30" }] }
    }
  };
  assertEquals(getStudyScheduleForDate(profile, "2026-11-23", "2026-11-23").map(x => x.subj), ["Теплотехника"]);
  assertEquals(getStudyScheduleForDate(profile, "2026-11-30", "2026-11-23").map(x => x.subj), ["Электротехника"]);
});

Deno.test("date-specific schedule and exceptions are applied like the Mini App", () => {
  const profile = {
    scheduleConfig: { studyMode: "dates" },
    sched: { dates: { "2026-11-30": { 1: [
      { id: "keep", subj: "Математика", s: "09:00", e: "10:00" },
      { id: "cancel", subj: "Физика", s: "10:00", e: "11:00" }
    ] } } },
    exc: [
      { date: "2026-11-30", type: "cancel", lid: "cancel" },
      { date: "2026-11-30", type: "edit", lid: "keep", o: { room: "204" } },
      { date: "2026-11-30", type: "add", id: "extra", o: { subj: "История", s: "12:00", e: "13:00" } }
    ]
  };
  const result = getStudyScheduleForDate(profile, "2026-11-30");
  assertEquals(result.map(x => x.subj), ["Математика", "История"]);
  assertEquals(result[0].room, "204");
});

Deno.test("cycle mode resolves a multi-week rotation", () => {
  const profile = {
    scheduleConfig: { studyMode: "cycle", cycleWeeks: 3, cycleAnchor: "2026-11-23" },
    sched: { cycle: {
      0: { 1: [{ subj: "Цикл A", s: "09:00", e: "10:00" }] },
      1: { 1: [{ subj: "Цикл B", s: "09:00", e: "10:00" }] },
      2: { 1: [{ subj: "Цикл C", s: "09:00", e: "10:00" }] }
    } }
  };
  assertEquals(getStudyScheduleForDate(profile, "2026-12-07").map(x => x.subj), ["Цикл C"]);
});

Deno.test("homework follow-up is scheduled one hour after the last class", () => {
  const profile = {
    settings: { weekAnchor: "2026-11-23", weekAnchorType: "odd", hwDelay: 60 },
    scheduleConfig: { studyMode: "fixed" },
    sched: { fixed: { 1: [
      { subj: "Первая пара", s: "08:30", e: "10:00" },
      { subj: "Последняя пара", s: "12:00", e: "14:20" }
    ] } }
  };
  assertEquals(getHomeworkPromptAt(profile, "2026-11-23"), { date: "2026-11-23", time: "15:20" });
});

Deno.test("homework follow-up rolls into the next date after a late class", () => {
  const profile = {
    settings: { hwDelay: 60 },
    scheduleConfig: { studyMode: "fixed" },
    sched: { fixed: { 1: [{ subj: "Поздняя пара", s: "22:30", e: "23:30" }] } }
  };
  assertEquals(getHomeworkPromptAt(profile, "2026-11-23"), { date: "2026-11-24", time: "00:30" });
});

Deno.test("daily digest includes schedule and open tasks due within three days", () => {
  const profile = {
    scheduleConfig: { studyMode: "fixed" },
    sched: { fixed: { 1: [{ subj: "<Теплотехника>", s: "09:00", e: "10:30", room: "101" }] } },
    tasks: [
      { title: "Курсовая", due: "2026-11-23", status: 0 },
      { title: "Лабораторная", due: "2026-11-26", status: 0 },
      { title: "Уже готово", due: "2026-11-23", status: 2 },
      { title: "Слишком поздно", due: "2026-12-01", status: 0 }
    ]
  };
  const message = buildDailyPlanMessage(profile, "2026-11-23");
  if (!message.includes("&lt;Теплотехника&gt;") || !message.includes("Курсовая") || !message.includes("Лабораторная") || message.includes("Уже готово") || message.includes("Слишком поздно")) {
    throw new Error("Daily plan must escape lesson text and include only open tasks due soon.");
  }
});

Deno.test("daily plan time defaults to the existing morning setting", () => {
  assertEquals(getDailyPlanAt({ settings: { morning: "08:15" } }, "2026-11-23"), { date: "2026-11-23", time: "08:15" });
  assertEquals(getDailyPlanAt({ settings: {} }, "2026-11-23"), { date: "2026-11-23", time: "07:30" });
});

Deno.test("local clock and UTC conversion honor the requested timezone", () => {
  const local = getLocalDateTime(new Date("2026-11-29T04:30:00.000Z"), "Europe/Moscow");
  assertEquals(local, { date: "2026-11-29", time: "07:30" });
  assertEquals(zonedDateTimeToIso("2026-11-29", "07:30", "Europe/Moscow"), "2026-11-29T04:30:00.000Z");
});

Deno.test("notifications respect the global and study-specific switches", () => {
  assertEquals(isStudyNotificationEnabled({ settings: { notif: true, notifications: { study: true } } }), true);
  assertEquals(isStudyNotificationEnabled({ settings: { notif: false } }), false);
  assertEquals(isStudyNotificationEnabled({ settings: { notifications: { study: false } } }), false);
});

Deno.test("configured schedule is detected without treating empty buckets as a schedule", () => {
  assertEquals(hasConfiguredStudySchedule({ sched: { odd: {}, even: {}, fixed: {} } }), false);
  assertEquals(hasConfiguredStudySchedule({ sched: { odd: { 1: [{ subj: "Пара" }] } } }), true);
});
