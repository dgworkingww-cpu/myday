import {
  inferDate, inferTime, inferTimeRange, isCancellation, parseClock,
  validDate, validTime,
} from "../supabase/functions/myday-bot/language.ts";

function equal(actual: unknown, expected: unknown, label: string) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(label + ": expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("calendar boundaries: leap years, invalid dates and year rollover", () => {
  equal(validDate("2028-02-29"), true, "leap day");
  equal(validDate("2027-02-29"), false, "non-leap day");
  equal(validDate("2026-04-31"), false, "April 31");
  equal(validDate("2026-13-01"), false, "month 13");
  equal(inferDate("сдать к 31.12", "2026-12-30"), "2026-12-31", "same-year future date");
  equal(inferDate("сдать к 01.01", "2026-12-30"), "2027-01-01", "year rollover");
  equal(inferDate("сдать к 29.02.2027", "2026-12-30"), "", "invalid explicit leap day");
});

Deno.test("weekday phrases distinguish this week from next week", () => {
  equal(inferDate("в эту пятницу", "2026-11-27"), "2026-11-27", "this Friday");
  equal(inferDate("в следующую пятницу", "2026-11-27"), "2026-12-04", "next Friday");
  equal(inferDate("на понедельник", "2026-11-29"), "2026-11-30", "upcoming Monday");
  equal(inferDate("на выходных", "2026-11-28"), "2026-12-05", "weekend from Saturday");
});

Deno.test("clock validation rejects impossible values and accepts midnight", () => {
  equal(validTime("00:00"), true, "midnight");
  equal(validTime("23:59"), true, "last minute");
  equal(validTime("24:00"), false, "24-hour overflow");
  equal(validTime("12:60"), false, "minute overflow");
  equal(validTime("7:30"), false, "non-padded clock");
  equal(parseClock("12 ночи"), "00:00", "12 at night");
  equal(parseClock("12 дня"), "12:00", "12 midday");
  equal(parseClock("полпервого"), "00:30", "half past midnight hour");
  equal(parseClock("полдвенадцатого вечера"), "23:30", "half past eleven at night");
});

Deno.test("time ranges preserve explicit periods and ordinary numeric ranges", () => {
  equal(inferTimeRange("Смена с 8 вечера до 12 ночи"), { start: "20:00", end: "00:00" }, "overnight shift");
  equal(inferTimeRange("Работа с 7 до 9 вечера"), { start: "19:00", end: "21:00" }, "period propagation");
  equal(inferTimeRange("Пара 09:00-10:30"), { start: "09:00", end: "10:30" }, "numeric range");
  equal(inferTimeRange("Работа 7–11:30"), { start: "07:00", end: "11:30" }, "hour-only start with minute end");
  equal(inferTimeRange("Работа 7-11:30"), { start: "07:00", end: "11:30" }, "hyphenated shift range");
  equal(inferTimeRange("Смена 19:00–23:30"), { start: "19:00", end: "23:30" }, "evening numeric range");
  equal(inferTimeRange("непонятный интервал"), null, "unparseable range");
  equal(inferTime("в 25:90"), "", "invalid inferred time");
});

Deno.test("cancellation phrases are recognized without matching ordinary sentences", () => {
  for (const phrase of ["отмена", "Отмени!", "не надо", "забудь", "стоп"]) {
    equal(isCancellation(phrase), true, phrase);
  }
  equal(isCancellation("нет, добавь завтра"), false, "sentence containing no");
});
