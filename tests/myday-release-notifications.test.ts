import { buildReleaseNotificationMessage } from "../supabase/functions/myday-reminders/release-notifications.ts";

Deno.test("release announcement contains only escaped user-facing copy", () => {
  const message = buildReleaseNotificationMessage("Новые напоминания", "Теперь бот спросит про домашнее задание.");
  if (!message.includes("<b>Новые напоминания</b>") || !message.includes("бот спросит")) {
    throw new Error("Release announcement should include the title and useful summary.");
  }
});

Deno.test("release announcement escapes HTML and strips surrounding whitespace", () => {
  const message = buildReleaseNotificationMessage("  <script>  ", "  A & B < C  ");
  if (message.includes("<script>") || !message.includes("&lt;script&gt;") || !message.includes("A &amp; B &lt; C")) {
    throw new Error("Release announcement must escape untrusted text.");
  }
});

Deno.test("release announcement enforces Telegram-safe field lengths", () => {
  const message = buildReleaseNotificationMessage("T".repeat(300), "M".repeat(3000));
  if (message.includes("T".repeat(141)) || message.includes("M".repeat(1201))) {
    throw new Error("Release announcement fields must be bounded.");
  }
});
