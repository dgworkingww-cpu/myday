import { dispatchQueuedReleaseUpdates } from "../supabase/functions/myday-reminders/release-dispatch.ts";

Deno.test("release updates are claimed in a bounded batch and marked sent", async () => {
  const calls: Array<{ path: string; body: unknown }> = [];
  const sent: Array<{ id: number; message: string }> = [];
  const db = async (path: string, _method?: string, body?: unknown) => {
    calls.push({ path, body });
    if (path === "rpc/myday_claim_release_deliveries") {
      return [
        { release_id: "r1", telegram_id: 123, title: "Новая функция", message: "Добавили быстрые задачи." },
        { release_id: "r2", telegram_id: 456, title: "Защита", message: "Проверка <script>." },
      ];
    }
    return null;
  };
  const result = await dispatchQueuedReleaseUpdates(db, async (id, message) => {
    sent.push({ id, message });
  }, 50);

  if (result.claimed !== 2 || result.delivered !== 2 || result.failed !== 0) throw new Error("Unexpected delivery summary");
  const claim = calls.find((call) => call.path === "rpc/myday_claim_release_deliveries");
  if ((claim?.body as { p_limit?: number })?.p_limit !== 10) throw new Error("Release batch must be capped at ten");
  if (sent.length !== 2 || !sent[1].message.includes("&lt;script&gt;")) throw new Error("Messages must be delivered and HTML-escaped");
  if (calls.filter((call) => call.path === "rpc/myday_finish_release_delivery").length !== 2) throw new Error("Each delivery must be finalized");
});

Deno.test("failed Telegram deliveries are returned to retryable state", async () => {
  const finishCalls: unknown[] = [];
  const db = async (path: string, _method?: string, body?: unknown) => {
    if (path === "rpc/myday_claim_release_deliveries") {
      return [{ release_id: "retry-me", telegram_id: 123, title: "Обновление", message: "Текст." }];
    }
    if (path === "rpc/myday_finish_release_delivery") finishCalls.push(body);
    return null;
  };
  const result = await dispatchQueuedReleaseUpdates(db, async () => {
    throw new Error("Telegram unavailable");
  });
  if (result.failed !== 1 || result.delivered !== 0) throw new Error("Failed send was not counted");
  if ((finishCalls[0] as { p_success?: boolean })?.p_success !== false) throw new Error("Failed delivery must be marked retryable");
});
