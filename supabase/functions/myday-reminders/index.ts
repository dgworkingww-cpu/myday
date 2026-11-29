// MYDAY server-side reminder dispatcher.
import { buildDailyPlanMessage, buildHomeworkPromptMessage, getDailyPlanAt, getHomeworkPromptAt, getLocalDateTime, hasConfiguredStudySchedule, isStudyNotificationEnabled, shiftIsoDate, zonedDateTimeToIso } from "./schedule-digests.ts";
import { buildReleaseNotificationMessage } from "./release-notifications.ts";
// Invoked every minute by Supabase Cron. Telegram messages are delivered even
// when the Mini App is closed or the user's phone has restarted.
type AnyRecord = Record<string, any>;

const json = (value: unknown, status = 200) =>
  new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json" } });

function serverKey(): string {
  const direct = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (direct) return direct;
  try {
    const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    return String(keys.default || keys.service_role || "");
  } catch {
    return "";
  }
}

async function db(path: string, method = "GET", body?: unknown, extra: Record<string, string> = {}) {
  const base = (Deno.env.get("SUPABASE_URL") || "").replace(/\/+$/, "");
  const key = serverKey();
  if (!base || !key) throw new Error("Supabase server credentials are missing");
  const response = await fetch(base + "/rest/v1/" + path, {
    method,
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...extra
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) })
  });
  const raw = await response.text();
  if (!response.ok) throw new Error("Supabase " + method + " " + path + " failed: HTTP " + response.status + " " + raw.slice(0, 400));
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return raw; }
}

async function telegramSend(chatId: number, task: AnyRecord, remindAt: string, timezoneOverride = "") {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is missing");
  const timezone = String(task.reminderTimezone || timezoneOverride || "Europe/Moscow");
  const when = new Intl.DateTimeFormat("ru-RU", {
    timeZone: timezone,
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date(remindAt));
  const title = String(task.title || "Напоминание").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));
  const response = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: "⏰ <b>Напоминание MYDAY</b>\n\n" + title + "\n\n<em>" + when + "</em>",
      parse_mode: "HTML",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [[
          { text: "✓ Готово", callback_data: "done:" + String(task.id) }
        ]]
      }
    })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error("Telegram sendMessage failed: " + (result.description || response.status));
}

async function telegramSendText(chatId: number, text: string) {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is missing");
  const response = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error("Telegram sendMessage failed: " + (result.description || response.status));
}

async function claim(telegramId: number, taskId: string, remindAt: string): Promise<boolean> {
  const result = await db("rpc/myday_claim_reminder", "POST", {
    p_telegram_id: telegramId,
    p_task_id: taskId,
    p_remind_at: remindAt
  });
  return result === true || (Array.isArray(result) && result[0] === true);
}

async function finish(telegramId: number, taskId: string, remindAt: string, success: boolean, error = "") {
  await db("rpc/myday_finish_reminder", "POST", {
    p_telegram_id: telegramId,
    p_task_id: taskId,
    p_remind_at: remindAt,
    p_success: success,
    p_error: error.slice(0, 500)
  });
}

Deno.serve(async (request: Request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const expected = await db("rpc/myday_get_reminder_secret", "POST", {});
    const supplied = request.headers.get("x-myday-reminder-secret") || "";
    if (!expected || supplied.length < 32 || supplied !== expected) return json({ error: "Unauthorized" }, 401);

    const now = Date.now();
    let scanned = 0, delivered = 0, failed = 0, skipped = 0, releaseUpdatesSent = 0;
    const updateOptOut = new Set<number>();
    const pageSize = 500;

    for (let offset = 0; offset < 10000; offset += pageSize) {
      const profiles = await db(
        "myday_profiles?select=telegram_id,data&order=updated_at.asc&limit=" + pageSize + "&offset=" + offset
      ) as AnyRecord[];
      if (!Array.isArray(profiles) || !profiles.length) break;

      for (const profile of profiles) {
        const telegramId = Number(profile.telegram_id);
        if (!Number.isSafeInteger(telegramId) || telegramId <= 0) continue;
        const data = profile.data || {};
        const settings = data.settings || {};
        if (settings.notifications?.updates === false) updateOptOut.add(telegramId);
        let timezone = String(settings.timezone || "Europe/Moscow");
        try { new Intl.DateTimeFormat("en-US", { timeZone: timezone }); } catch { timezone = "Europe/Moscow"; }
        const localNow = getLocalDateTime(new Date(now), timezone);
        const tasks = Array.isArray(data.tasks) ? data.tasks : [];

        if (isStudyNotificationEnabled(data)) {
          const dailyAt = getDailyPlanAt(data, localNow.date);
          const dailyIso = zonedDateTimeToIso(dailyAt.date, dailyAt.time, timezone);
          const hasUpcomingTasks = tasks.some((task: AnyRecord) =>
            Number(task.status || 0) !== 2 && /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) &&
            String(task.due) <= shiftIsoDate(localNow.date, 3)
          );
          if (Date.parse(dailyIso) <= now && (hasConfiguredStudySchedule(data) || hasUpcomingTasks)) {
            const dailyId = "__myday_daily_plan__:" + localNow.date;
            try {
              if (await claim(telegramId, dailyId, dailyIso)) {
                try {
                  await telegramSendText(telegramId, buildDailyPlanMessage(data, localNow.date, localNow.date));
                  await finish(telegramId, dailyId, dailyIso, true);
                  delivered++;
                } catch (error) {
                  failed++;
                  try { await finish(telegramId, dailyId, dailyIso, false, String(error)); } catch (_) {}
                }
              } else skipped++;
            } catch (_) { failed++; }
          }

          // Check yesterday too for classes ending shortly before midnight.
          for (const classDate of [localNow.date, shiftIsoDate(localNow.date, -1)]) {
            const homeworkAt = getHomeworkPromptAt(data, classDate, localNow.date);
            if (!homeworkAt || homeworkAt.date !== localNow.date) continue;
            const homeworkIso = zonedDateTimeToIso(homeworkAt.date, homeworkAt.time, timezone);
            if (Date.parse(homeworkIso) > now) continue;
            const homeworkId = "__myday_homework_prompt__:" + classDate;
            try {
              if (await claim(telegramId, homeworkId, homeworkIso)) {
                try {
                  await telegramSendText(telegramId, buildHomeworkPromptMessage());
                  await finish(telegramId, homeworkId, homeworkIso, true);
                  delivered++;
                } catch (error) {
                  failed++;
                  try { await finish(telegramId, homeworkId, homeworkIso, false, String(error)); } catch (_) {}
                }
              } else skipped++;
            } catch (_) { failed++; }
          }
        }

        for (const task of tasks) {
          const remindAt = String(task.remindAt || "");
          const timestamp = Date.parse(remindAt);
          if (!task.id || !Number.isFinite(timestamp) || timestamp > now || Number(task.status || 0) === 2) continue;
          scanned++;
          let claimed = false;
          try {
            claimed = await claim(telegramId, String(task.id), new Date(timestamp).toISOString());
          } catch (error) {
            failed++;
            continue;
          }
          if (!claimed) { skipped++; continue; }

          try {
            await telegramSend(telegramId, task, new Date(timestamp).toISOString(), timezone);
            await finish(telegramId, String(task.id), new Date(timestamp).toISOString(), true);
            delivered++;
          } catch (error) {
            failed++;
            try { await finish(telegramId, String(task.id), new Date(timestamp).toISOString(), false, String(error)); } catch (_) {}
          }
        }
      }
      if (profiles.length < pageSize) break;
    }

    // User-facing release notes are queued by the database migration trigger.
    // Send in small batches to respect Telegram's broadcast rate limits.
    try {
      const releases = await db("rpc/myday_claim_release_deliveries", "POST", { p_limit: 25 }) as AnyRecord[];
      for (const release of Array.isArray(releases) ? releases : []) {
        const telegramId = Number(release.telegram_id);
        try {
          if (updateOptOut.has(telegramId)) {
            await db("rpc/myday_finish_release_delivery", "POST", { p_release_id: String(release.release_id), p_telegram_id: telegramId, p_success: true, p_error: null });
            skipped++;
            continue;
          }
          await telegramSendText(telegramId, buildReleaseNotificationMessage(String(release.title || ''), String(release.message || '')));
          await db("rpc/myday_finish_release_delivery", "POST", { p_release_id: String(release.release_id), p_telegram_id: telegramId, p_success: true, p_error: null });
          delivered++;
          releaseUpdatesSent++;
          await new Promise((resolve) => setTimeout(resolve, 40));
        } catch (error) {
          failed++;
          try {
            await db("rpc/myday_finish_release_delivery", "POST", { p_release_id: String(release.release_id), p_telegram_id: telegramId, p_success: false, p_error: String(error) });
          } catch (_) {}
        }
      }
    } catch (_) {
      failed++;
    }

    return json({ ok: true, scanned, delivered, failed, skipped, releaseUpdatesSent, checkedAt: new Date().toISOString() });
  } catch (error) {
    return json({ error: String(error).slice(0, 800) }, 500);
  }
});
