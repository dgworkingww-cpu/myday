import { isAffirmativeReply, isClearAllConfirmationContext, isWholeAppClearRequest, isWebsiteContextFollowUp, isWebsiteResearchRequest, normalizeGroupCorrection } from "../supabase/functions/myday-bot/assistant-intents.ts";

function assertEquals(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("voice-transcribed YARGAU group variants normalize to one canonical code", () => {
  for (const phrase of ["24-ИБО3", "24 и БОТ-3", "24,БОТ-3", "24 ИБО 3", "24.3", "24-бот3"]) {
    assertEquals(normalizeGroupCorrection(phrase), "24-ИБО3");
  }
  assertEquals(normalizeGroupCorrection("группа 24"), "");
  assertEquals(normalizeGroupCorrection("2024-2025 учебный год"), "");
  assertEquals(normalizeGroupCorrection("2026 год, группа 24"), "");
});

Deno.test("website research is recognized without depending on an AI response", () => {
  for (const phrase of [
    "Зайди на сайт Яргау и добавь расписание 24 и БОТ-3",
    "Открой сайт поставщика и найди контакты",
    "Собери цены и наличие на сайте магазина",
    "Проверь условия доставки на странице компании",
    "Найди характеристики товара на сайте"
  ]) {
    assertEquals(isWebsiteResearchRequest(phrase), true);
  }
  assertEquals(isWebsiteResearchRequest("Запиши домашку по теплотехнике"), false);
  assertEquals(isWebsiteResearchRequest("Что такое сайт?"), false);
});

Deno.test("website context is reused only for an explicit follow-up", () => {
  assertEquals(isWebsiteContextFollowUp("24-ИБО3", true), true);
  assertEquals(isWebsiteContextFollowUp("Открой вторую ссылку"), true);
  assertEquals(isWebsiteContextFollowUp("https://example.com/schedule.xlsx"), true);
  assertEquals(isWebsiteContextFollowUp("А какая погода завтра?"), false);
});


Deno.test("whole-app clear requests include natural voice fillers and app wording", () => {
  for (const phrase of [
    "Очисти пока все приложение",
    "Очисти всё приложение",
    "Удали все данные из MYDAY",
    "Сотри все записи",
    "Убери все данные из MYDAY"
  ]) assertEquals(isWholeAppClearRequest(phrase), true);
  assertEquals(isWholeAppClearRequest("Очисти задачу на завтра"), false);
  assertEquals(isWholeAppClearRequest("Удали домашку по теплотехнике"), false);
});

Deno.test("short yes is accepted only with an explicit whole-app deletion question", () => {
  assertEquals(isAffirmativeReply("Да"), true);
  assertEquals(isAffirmativeReply("Да, удаляй!"), false);
  assertEquals(isAffirmativeReply("Не надо"), false);
  assertEquals(isClearAllConfirmationContext("Хочешь удалить все задачи, события и домашку из MYDAY?"), true);
  assertEquals(isClearAllConfirmationContext("Хочешь удалить задачу по теплотехнике?"), false);
});


Deno.test("group corrections accept different university and college code formats", () => {
  const cases: Array<[string, string]> = [
    ["исправь, нужна группа БИ-23", "БИ-23"],
    ["нет, ПИб 101", "ПИб 101"],
    ["группа МТ-302", "МТ-302"],
    ["поставь 09.03.03-ИВТ-21", "09.03.03-ИВТ-21"],
    ["перепроверь для 24 ИБО 3", "24-ИБО3"],
  ];
  for (const [phrase, expected] of cases) assertEquals(normalizeGroupCorrection(phrase), expected);
  assertEquals(normalizeGroupCorrection("2024-2025 учебный год"), "");
  assertEquals(normalizeGroupCorrection("группа 24"), "");
});
