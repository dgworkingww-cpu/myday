const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

import { validateTelegramInitData } from "./telegram-auth.ts";

const encoder = new TextEncoder();
const MAX_BODY_BYTES = 4_200_000;

async function readLimitedText(request: Request, maxBytes: number): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    total += part.value.byteLength;
    if (total > maxBytes) { await reader.cancel(); return null; }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(bytes);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const length = Number(req.headers.get("content-length") || 0);
    if (length > MAX_BODY_BYTES) return json({ error: "Запрос слишком большой" }, 413);
    const rawBody = await readLimitedText(req, MAX_BODY_BYTES);
    if (rawBody === null) return json({ error: "Запрос слишком большой" }, 413);
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawBody);
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    } catch {
      return json({ error: "Некорректный JSON" }, 400);
    }

    const botToken = (Deno.env.get("TELEGRAM_BOT_TOKEN") || "").trim();
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    let serviceKey = "";
    try {
      const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
      serviceKey = secretKeys.default || "";
    } catch { /* fall back to the legacy key below */ }
    if (!serviceKey) serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!botToken || !supabaseUrl || !serviceKey) return json({ error: "Сервер MYDAY не настроен: отсутствуют секреты" }, 503);

    const telegramId = await validateTelegramInitData(String(body.initData || ""), botToken);
    const base = supabaseUrl.replace(/\/+$/, "");
    const headers = { apikey: serviceKey, "Content-Type": "application/json" };

    if (body.action === "load") {
      const url = base + "/rest/v1/myday_profiles?telegram_id=eq." + encodeURIComponent(telegramId) + "&select=data,revision";
      const response = await fetch(url, { headers });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 240);
        console.error("MYDAY profile load failed:", response.status, detail);
        return json({ error: "Не удалось загрузить профиль из облака. Повтори попытку чуть позже." }, 502);
      }
      const rows = await response.json();
      return json({ data: rows.length ? rows[0].data : null, revision: rows.length ? Number(rows[0].revision) : 0 });
    }

    if (body.action === "save") {
      if (!body.data || typeof body.data !== "object" || Array.isArray(body.data)) return json({ error: "Некорректные данные профиля" }, 400);
      const serialized = JSON.stringify(body.data);
      if (encoder.encode(serialized).length > 4_000_000) return json({ error: "Размер профиля превышает 4 МБ" }, 413);
      const expectedRevision = Number(body.expectedRevision);
      if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 0) return json({ error: "Некорректная версия профиля" }, 400);

      const response = await fetch(base + "/rest/v1/rpc/myday_sync_profile", {
        method: "POST",
        headers,
        body: JSON.stringify({
          p_telegram_id: telegramId,
          p_data: body.data,
          p_expected_revision: expectedRevision,
        }),
      });
      if (!response.ok) {
        const detail = (await response.text()).slice(0, 240);
        console.error("MYDAY profile save failed:", response.status, detail);
        return json({ error: "Не удалось сохранить изменения в облаке. Повтори попытку чуть позже." }, 502);
      }
      const rows = await response.json();
      const result = Array.isArray(rows) ? rows[0] : rows;
      if (!result) return json({ error: "Пустой ответ базы данных" }, 502);
      if (result.conflict) return json({ conflict: true, data: result.data, revision: Number(result.revision) }, 409);
      return json({ ok: true, revision: Number(result.revision) });
    }

    return json({ error: "Неизвестное действие" }, 400);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Внутренняя ошибка сервера";
    const authError = /Telegram|подпись|авторизац/i.test(message);
    return json({ error: message }, authError ? 401 : 400);
  }
});
