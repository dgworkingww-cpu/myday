// Stage 6 of the MYDAY audit: the Russian NLP test matrix.
// Each case pins the verified behavior of the deterministic parser layer
// (supabase/functions/myday-bot/language.ts). Cases that belong to the LLM
// intent layer (recurring habits, free-form deletion by inflected name) are
// documented at the bottom and deliberately NOT asserted here: their behavior
// depends on the model, and the deterministic layer only guarantees the
// date/time/cancellation primitives.
import { inferDate, inferTime, inferTimeRange, isCancellation, isDateOnlyReply } from "../supabase/functions/myday-bot/language.ts";

function assertEquals(actual: unknown, expected: unknown, label = "") {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error((label ? label + ": " : "") + "Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

// 2026-11-27 is a Friday.
const FRI = "2026-11-27";

Deno.test("matrix 1: 'купить молоко завтра 15:00' resolves date and bare-clock time", () => {
  assertEquals(inferDate("купить молоко завтра 15:00", FRI), "2026-11-28", "date");
  assertEquals(inferTime("купить молоко завтра 15:00"), "15:00", "bare clock without a preposition");
  assertEquals(inferTime("собрание 15.30"), "15:30", "dot-separated bare clock");
});

Deno.test("matrix 2: 'в понедельник' means the next future Monday, never the past one", () => {
  assertEquals(inferDate("позвонить маме в понедельник", FRI), "2026-11-30", "Friday -> next Monday");
  assertEquals(inferDate("в понедельник", "2026-11-30"), "2026-12-07", "on Monday itself -> next week, never the past Monday");
  assertEquals(inferDate("в следующий понедельник", FRI), "2026-12-07", "explicit next-week Monday = Monday of the following week");
});

Deno.test("matrix 3: deadline phrasing stays a date, not an exact start time", () => {
  // "до пятницы" is a deadline, not a meeting time: the deterministic layer
  // returns no date for it, so the LLM intent layer decides the due date and
  // the fallback path stores it date-only instead of inventing a clock time.
  assertEquals(inferDate("сдать отчёт до пятницы", FRI), "", "no invented date for deadline phrasing");
  assertEquals(inferTime("сдать отчёт до пятницы"), "", "no invented time");
  assertEquals(inferDate("сдать отчёт к пятнице", FRI), "", "'к пятнице' without a clock stays date-only");
  assertEquals(inferTime("сдать к 12.12"), "12:12", "clock after 'к' still parses");
});

Deno.test("matrix 4: recurring habits are delegated to the intent layer", () => {
  // "каждый день зарядка" must not silently become a single dated task:
  // the deterministic layer returns no date, the LLM layer maps it to a habit.
  assertEquals(inferDate("каждый день зарядка", FRI), "");
  assertEquals(inferTime("каждый день зарядка"), "");
});

Deno.test("matrix 5: cancellation with a continuation is still a cancellation", () => {
  assertEquals(isCancellation("отмени"), true);
  assertEquals(isCancellation("Отмени!"), true);
  assertEquals(isCancellation("отмени задачу молоко"), true, "cancel verb followed by the target");
  assertEquals(isCancellation("забудь про молоко"), true, "'забудь' with content");
  assertEquals(isCancellation("нет, добавь завтра"), false, "'нет' opening a correction stays non-cancel");
  assertEquals(isCancellation("нет"), true, "bare 'нет' is a cancel");
});

Deno.test("matrix 6: relative durations belong to reminders, dates stay date-only", () => {
  // "через 2 часа" is parsed by parseReminderAt in myday-bot (absolute ISO),
  // tasks are date-only by model. The deterministic date layer must not
  // misread a duration as a calendar date.
  assertEquals(inferDate("напомни через 2 часа позвонить", FRI), "", "duration is not a date");
  assertEquals(inferTime("напомни через 2 часа"), "", "duration is not a clock value");
});

Deno.test("matrix guard: numeric dates never leak into the time channel", () => {
  assertEquals(inferTime("сдать 25.12"), "", "25.12 is a date, hour 25 is invalid");
  assertEquals(inferTime("сдать 1.06.2027"), "", "full date is not a time");
  assertEquals(inferTime("в 25:90"), "", "invalid clock stays invalid");
  assertEquals(inferDate("сдать к 12.12", FRI), "2026-12-12", "the same phrase keeps its date");
});

Deno.test("matrix guard: date-only replies still recognized for the clarification loop", () => {
  assertEquals(isDateOnlyReply("завтра"), true);
  assertEquals(isDateOnlyReply("25.12"), true);
  assertEquals(isDateOnlyReply("в понедельник"), true);
  assertEquals(isDateOnlyReply("послезавтра в 15:00"), false, "has a time, not a date-only reply");
});

Deno.test("matrix guard: range parsing unaffected by the bare-clock fix", () => {
  assertEquals(inferTimeRange("Пара 09:00-10:30"), { start: "09:00", end: "10:30" });
  assertEquals(inferTimeRange("Смена 19:00–23:30"), { start: "19:00", end: "23:30" });
});
