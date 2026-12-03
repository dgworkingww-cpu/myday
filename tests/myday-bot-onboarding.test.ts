import {
  MYDAY_APP_URL,
  MYDAY_REACT_PREVIEW_URL,
  buildMydayHelpText,
  buildMydayReactPreviewKeyboard,
  buildMydayWelcomeKeyboard,
  buildMydayWelcomeText,
} from "../supabase/functions/myday-bot/onboarding.ts";

Deno.test("welcome message presents the core MYDAY features clearly", () => {
  const text = buildMydayWelcomeText();
  for (const phrase of ["расписание", "домашка", "Напоминания", "голосом", "Синхронизация", "Что у меня сегодня"]) {
    if (!text.toLocaleLowerCase("ru").includes(phrase.toLocaleLowerCase("ru"))) {
      throw new Error("Welcome message is missing a core feature: " + phrase);
    }
  }
});

Deno.test("welcome keyboard opens today, tasks and the current Mini App", () => {
  const keyboard = buildMydayWelcomeKeyboard();
  if (keyboard[0][0].callback_data !== "view:today") throw new Error("Today shortcut is missing");
  if (keyboard[0][1].callback_data !== "view:tasks") throw new Error("Tasks shortcut is missing");
  const appButton = keyboard[1][0];
  const webApp = appButton.web_app as Record<string, string>;
  if (webApp.url !== MYDAY_APP_URL) throw new Error("Mini App URL is incorrect");
});

Deno.test("React preview opens a separate /next Telegram Web App without changing production URL", () => {
  const keyboard = buildMydayReactPreviewKeyboard();
  const button = keyboard[0][0];
  const webApp = button.web_app as Record<string, string>;
  if (webApp.url !== MYDAY_REACT_PREVIEW_URL) throw new Error("React preview URL is incorrect");
  if (!webApp.url.includes("/myday/next/")) throw new Error("React preview must stay isolated under /next/");
  if (String(webApp.url) === String(MYDAY_APP_URL)) throw new Error("Preview must not replace the production Mini App");
});

Deno.test("help message includes practical examples and core commands", () => {
  const text = buildMydayHelpText();
  for (const phrase of ["/today", "/week", "/tasks", "/focus", "/preview", "Разгрузи голову", "напомни завтра"]) {
    if (!text.toLocaleLowerCase("ru").includes(phrase.toLocaleLowerCase("ru"))) {
      throw new Error("Help message is missing: " + phrase);
    }
  }
});
