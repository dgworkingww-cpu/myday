import { buildDailyPlanMessage, getHomeworkPromptAt, getStudyScheduleForDate, isWithinDeliveryWindow } from "../supabase/functions/myday-reminders/schedule-digests.ts";

function assertEquals(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("alternating week schedule is resolved for the requested date", () => {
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

Deno.test("date-specific schedule and exceptions are applied", () => {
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

Deno.test("homework follow-up rolls into the next date when a late class ends near midnight", () => {
  const profile = {
    settings: { hwDelay: 60 },
    scheduleConfig: { studyMode: "fixed" },
    sched: { fixed: { 1: [{ subj: "Поздняя пара", s: "22:30", e: "23:30" }] } }
  };
  assertEquals(getHomeworkPromptAt(profile, "2026-11-23"), { date: "2026-11-24", time: "00:30" });
});

Deno.test("daily plan includes lessons and due tasks without exposing HTML", () => {
  const profile = {
    scheduleConfig: { studyMode: "fixed" },
    sched: { fixed: { 1: [{ subj: "<Теплотехника>", s: "09:00", e: "10:30", room: "101" }] } },
    tasks: [
      { title: "Курсовая", due: "2026-11-23", status: 0 },
      { title: "Уже готово", due: "2026-11-23", status: 2 }
    ]
  };
  const message = buildDailyPlanMessage(profile, "2026-11-23");
  if (!message.includes("&lt;Теплотехника&gt;") || !message.includes("Курсовая") || message.includes("Уже готово")) {
    throw new Error("Daily plan must escape lesson text and include only open tasks.");
  }
});


Deno.test("digest delivery window prevents repeated database checks after the cron grace period", () => {
  assertEquals(isWithinDeliveryWindow("2026-11-23", "07:30", "2026-11-23", "07:30"), true);
  assertEquals(isWithinDeliveryWindow("2026-11-23", "07:32", "2026-11-23", "07:30"), true);
  assertEquals(isWithinDeliveryWindow("2026-11-23", "07:33", "2026-11-23", "07:30"), false);
  assertEquals(isWithinDeliveryWindow("2026-11-23", "07:29", "2026-11-23", "07:30"), false);
  assertEquals(isWithinDeliveryWindow("2026-11-24", "00:30", "2026-11-23", "23:59"), false);
});


Deno.test("daily plan also includes work rotations and dated events", () => {
  const profile = {
    workConfig: {
      mode: "rotation",
      pattern: ["day", "night", "recovery", "off"],
      anchorDate: "2026-11-23",
      title: "Рабочая смена",
      dayStart: "08:00",
      dayEnd: "20:00"
    },
    events: [{ date: "2026-11-23", time: "16:00", title: "Встреча с преподавателем" }]
  };
  const message = buildDailyPlanMessage(profile, "2026-11-23");
  if (!message.includes("Дневная смена") || !message.includes("Встреча с преподавателем")) {
    throw new Error("Daily plan must include work shifts and dated events.");
  }
});
