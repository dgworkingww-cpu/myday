import { extractEventTitle, inferEventType } from "../supabase/functions/myday-bot/event-helpers.ts";

function assertEquals(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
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
