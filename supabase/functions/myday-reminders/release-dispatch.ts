import { buildReleaseNotificationMessage } from "./release-notifications.ts";

type AnyRecord = Record<string, unknown>;
type DatabaseCall = (path: string, method?: string, body?: unknown) => Promise<unknown>;
type MessageSender = (telegramId: number, message: string) => Promise<void>;

export async function dispatchQueuedReleaseUpdates(
  db: DatabaseCall,
  sendText: MessageSender,
  requestedLimit = 10,
): Promise<{ claimed: number; delivered: number; failed: number }> {
  const limit = Math.max(1, Math.min(10, Math.trunc(requestedLimit) || 10));
  const result = await db("rpc/myday_claim_release_deliveries", "POST", { p_limit: limit });
  const releases = Array.isArray(result) ? result as AnyRecord[] : [];
  let delivered = 0;
  let failed = 0;

  for (const release of releases) {
    const telegramId = Number(release.telegram_id);
    const releaseId = String(release.release_id || "");
    if (!Number.isSafeInteger(telegramId) || telegramId <= 0 || !releaseId) {
      failed++;
      continue;
    }

    try {
      const message = buildReleaseNotificationMessage(String(release.title || ""), String(release.message || ""));
      await sendText(telegramId, message);
      await db("rpc/myday_finish_release_delivery", "POST", {
        p_release_id: releaseId,
        p_telegram_id: telegramId,
        p_success: true,
        p_error: null,
      });
      delivered++;
    } catch (error) {
      failed++;
      try {
        await db("rpc/myday_finish_release_delivery", "POST", {
          p_release_id: releaseId,
          p_telegram_id: telegramId,
          p_success: false,
          p_error: String(error).slice(0, 500),
        });
      } catch {
        // The database claim expires and can be retried after ten minutes.
      }
    }
  }

  return { claimed: releases.length, delivered, failed };
}
