import { extractEventTitle, inferEventType, workItemsForDate } from "../supabase/functions/myday-bot/event-helpers.ts";

function assertEquals(actual: unknown, expected: unknown) {
  if (Object.is(actual, expected) || JSON.stringify(actual) === JSON.stringify(expected)) return;
  throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
}

Deno.test("personal voice events keep the complete spoken title", () => {
  assertEquals(extractEventTitle("Сегодня встреча по ботинкам в 4 вечера."), "Встреча по ботинкам");
  assertEquals(extractEventTitle("Встреча по углам сегодня в 16:00"), "Встреча по углам");
  assertEquals(inferEventType("Сегодня встреча по ботинкам в 4 вечера"), "Личное");
});

Deno.test("event type follows explicit wording, not a generic model default", () => {
  assertEquals(inferEventType("Пара по теплотехнике завтра в 12"), "Учёба");
  assertEquals(inferEventType("Работа завтра с 7 до 11"), "Работа");
  assertEquals(inferEventType("Это не пара"), "Личное");
  assertEquals(inferEventType("Тренировка сегодня в 18:00"), "Личное");
});

Deno.test("date-scoped work entries appear only on their selected date", () => {
  const profile = {
    sched: {
      work: { 2: [{ id: "weekly-tue", subj: "Обычная смена", s: "09:00", e: "18:00" }] },
      workDates: { "2026-12-01": [{ id: "duplicate-weekly", subj: "Обычная   смена", s: "09:00", e: "18:00" }, { id: "one-off", subj: "Разовая смена", s: "12:00", e: "16:00" }] }
    }
  };
  const firstDay = workItemsForDate(profile, "2026-12-01");
  const nextTuesday = workItemsForDate(profile, "2026-12-08");
  const nextDay = workItemsForDate(profile, "2026-12-02");
  const rotationEntries = workItemsForDate(profile, "2026-12-01", false);
  assertEquals(firstDay.map(x => x.subj), ["Обычная смена", "Разовая смена"]);
  assertEquals(nextTuesday.map(x => x.subj), ["Обычная смена"]);
  assertEquals(nextDay.length, 0);
  assertEquals(rotationEntries.map(x => x.subj), ["Обычная   смена", "Разовая смена"]);
});
