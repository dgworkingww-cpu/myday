import { isWebsiteContextFollowUp, isWebsiteResearchRequest, normalizeGroupCorrection } from "../supabase/functions/myday-bot/assistant-intents.ts";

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
  assertEquals(isWebsiteContextFollowUp("Открой вторую ссылку"), false);
  assertEquals(isWebsiteContextFollowUp("Открой вторую ссылку"), true);
  assertEquals(isWebsiteContextFollowUp("https://example.com/schedule.xlsx"), true);
  assertEquals(isWebsiteContextFollowUp("А какая погода завтра?"), false);
});
