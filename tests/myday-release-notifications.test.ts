import { buildReleaseNotificationMessage } from "../supabase/functions/myday-reminders/release-notifications.ts";

Deno.test("release announcement formats each useful change as a numbered point", () => {
  const message = buildReleaseNotificationMessage(
    "Новые напоминания",
    "Теперь бот присылает план на день. После последней пары он спросит про домашнее задание. Время учитывается по настройкам профиля."
  );
  if (!message.includes("<b>Что изменилось:</b>") || !message.includes("1. Теперь бот") || !message.includes("2. После последней пары") || !message.includes("3. Время учитывается")) {
    throw new Error("Release announcement should be easy to scan as numbered points.");
  }
});

Deno.test("release announcement converts existing bullet lists into numbered points", () => {
  const message = buildReleaseNotificationMessage("Обновление", "- Первый пункт\n- Второй пункт");
  if (!message.includes("1. Первый пункт") || !message.includes("2. Второй пункт")) {
    throw new Error("Existing bullet lists should be normalized to numbered points.");
  }
});

Deno.test("release announcement escapes HTML and strips surrounding whitespace", () => {
  const message = buildReleaseNotificationMessage("  <script>  ", "  A & B < C  ");
  if (message.includes("<script>") || !message.includes("&lt;script&gt;") || !message.includes("A &amp; B &lt; C")) {
    throw new Error("Release announcement must escape untrusted text.");
  }
});

Deno.test("release announcement bounds title, points and total Telegram message length", () => {
  const message = buildReleaseNotificationMessage("T".repeat(300), Array.from({length: 10}, (_, i) => "Change " + i + ".").join(" "));
  if (message.includes("T".repeat(141)) || message.length > 3900 || message.includes("Change 6")) {
    throw new Error("Release announcement must be concise and Telegram-safe.");
  }
});
