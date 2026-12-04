function assertEquals(actual: unknown, expected: unknown) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual)); }
import { inferDate, inferTime, inferTimeRange, inferFollowUpTime, parseClock, isDateOnlyReply, isCancellation, validDate } from "../supabase/functions/myday-bot/language.ts";

Deno.test("relative Russian dates resolve from the supplied local date", () => {
  assertEquals(inferDate("сегодня", "2026-11-27"), "2026-11-27");
  assertEquals(inferDate("завтра", "2026-11-27"), "2026-11-28");
  assertEquals(inferDate("послезавтра", "2026-11-27"), "2026-11-29");
  assertEquals(inferDate("через 3 дня", "2026-11-27"), "2026-11-30");
  assertEquals(inferDate("в следующую пятницу", "2026-11-27"), "2026-12-04");
  assertEquals(inferDate("в эту пятницу", "2026-11-27"), "2026-11-27");
  assertEquals(inferDate("через 2 недели", "2026-11-27"), "2026-12-11");
  assertEquals(inferDate("на выходных", "2026-11-27"), "2026-11-28");
});

Deno.test("numeric dates are validated instead of silently accepted", () => {
  assertEquals(inferDate("сдать к 12.12", "2026-11-27"), "2026-12-12");
  assertEquals(inferDate("сдать к 31.02", "2026-11-27"), "");
  assertEquals(validDate("2026-12-12"), true);
  assertEquals(validDate("2026-02-31"), false);
  assertEquals(validDate("1001-12-31"), false);
});

Deno.test("bare numeric date replies resolve instead of looping the clarification", () => {
  assertEquals(inferDate("25.12", "2026-11-27"), "2026-12-25");
  assertEquals(inferDate("25.12.", "2026-11-27"), "2026-12-25");
  assertEquals(inferDate("1.06", "2026-11-27"), "2027-06-01");
  assertEquals(inferDate("3.09.2027", "2026-11-27"), "2027-09-03");
  assertEquals(inferDate("31.02", "2026-11-27"), "");
  assertEquals(inferDate("5 декабря", "2026-11-27"), "");
});

Deno.test("spoken Russian time ranges preserve both endpoints", () => {
  assertEquals(inferTimeRange("Работа завтра с 7 вечера до полдвенадцатого"), { start: "19:00", end: "23:30" });
  assertEquals(inferTimeRange("Тренировка с 9 до 11 утра"), { start: "09:00", end: "11:00" });
  assertEquals(inferTimeRange("Встреча с 7 до 9 вечера"), { start: "19:00", end: "21:00" });
  assertEquals(inferTimeRange("Работа с 8 до 10 вечера"), { start: "20:00", end: "22:00" });
  assertEquals(inferTimeRange("Смена с 8 вечера до 12 ночи"), { start: "20:00", end: "00:00" });
  assertEquals(inferTimeRange("добавь на завтра пару, 11:00 - 12:30 называется ебанина"), { start: "11:00", end: "12:30" });
  assertEquals(inferTimeRange("Работа 7–11:30"), { start: "07:00", end: "11:30" });
  assertEquals(inferTimeRange("12 до 13"), { start: "12:00", end: "13:00" });
  assertEquals(inferTimeRange("с 12 до 13"), { start: "12:00", end: "13:00" });
  assertEquals(inferTimeRange("Работа с семи вечера по половины двенадцатого"), { start: "19:00", end: "23:30" });
  assertEquals(parseClock("полуночи"), "00:00");
});

Deno.test("spoken half-hours and time-only follow-ups are recognized", () => {
  assertEquals(parseClock("полвосьмого"), "07:30");
  assertEquals(parseClock("полдвенадцатого"), "11:30");
  assertEquals(inferTime("сдать завтра до 18:00"), "18:00");
  assertEquals(inferTime("Также сегодня встреча по ботинкам в 4 вечера."), "16:00");
  assertEquals(inferTime("Сегодня встреча в 16:00"), "16:00");
  assertEquals(inferFollowUpTime("16"), "16:00");
  assertEquals(inferFollowUpTime("16:30"), "16:30");
  assertEquals(inferFollowUpTime("четыре вечера"), "16:00");
  assertEquals(inferFollowUpTime("Время"), "");
  assertEquals(isDateOnlyReply("завтра"), true);
  assertEquals(isDateOnlyReply("в пятницу"), true);
  assertEquals(isDateOnlyReply("в эту пятницу"), true);
  assertEquals(isDateOnlyReply("через 2 недели"), true);
  assertEquals(isDateOnlyReply("на выходных"), true);
  assertEquals(isDateOnlyReply("12.12"), true);
  assertEquals(isCancellation("отмена"), true);
  assertEquals(isCancellation("пока"), true);
  assertEquals(isCancellation("забей"), true);
  assertEquals(isCancellation("неважно"), true);
  assertEquals(isDateOnlyReply("какая нахуй работа"), false);
  assertEquals(isDateOnlyReply("на день рождения Иисуса"), false);
});
