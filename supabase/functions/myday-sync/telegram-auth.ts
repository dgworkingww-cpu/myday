const encoder = new TextEncoder();

function hex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hmac(keyBytes: Uint8Array, message: string): Promise<ArrayBuffer> {
  const key = await crypto.subtle.importKey("raw", new Uint8Array(keyBytes).buffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return await crypto.subtle.sign("HMAC", key, encoder.encode(message));
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Validate Telegram Web App initData and return the authenticated Telegram user ID. */
export async function validateTelegramInitData(initData: string, botToken: string): Promise<string> {
  if (!initData || initData.length > 12_000) throw new Error("Telegram initData отсутствует или слишком длинный");
  if (!botToken) throw new Error("Telegram bot token is missing");
  const params = new URLSearchParams(initData);
  const keys = Array.from(params.keys());
  if (new Set(keys).size !== keys.length) throw new Error("Некорректные данные Telegram");
  const receivedHash = params.get("hash") || "";
  if (!/^[a-f0-9]{64}$/i.test(receivedHash)) throw new Error("Некорректная подпись Telegram");

  const authDate = Number(params.get("auth_date") || 0);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(authDate) || !authDate || authDate > now + 60 || now - authDate > 86_400) {
    throw new Error("Срок авторизации Telegram истёк. Закройте и заново откройте MYDAY.");
  }

  params.delete("hash");
  const checkString = Array.from(params.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => key + "=" + value)
    .join("\n");

  const secretKey = new Uint8Array(await hmac(encoder.encode("WebAppData"), botToken));
  const calculatedHash = hex(await hmac(secretKey, checkString));
  if (!safeEqual(calculatedHash, receivedHash.toLowerCase())) throw new Error("Не удалось подтвердить Telegram-пользователя");

  const rawUser = params.get("user");
  if (!rawUser) throw new Error("В данных Telegram отсутствует пользователь");
  let user: { id?: number };
  try { user = JSON.parse(rawUser); } catch { throw new Error("Некорректные данные пользователя Telegram"); }
  if (!Number.isSafeInteger(user.id) || !user.id || user.id < 0) throw new Error("Некорректный Telegram ID");
  return String(user.id);
}
