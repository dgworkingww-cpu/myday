import { validateTelegramInitData } from "../supabase/functions/myday-sync/telegram-auth.ts";

const encoder = new TextEncoder();
const botToken = "123456:test-token-for-unit-tests";

function hex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sign(keyBytes: Uint8Array, message: string): Promise<ArrayBuffer> {
  const key = await crypto.subtle.importKey("raw", new Uint8Array(keyBytes).buffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", key, encoder.encode(message));
}

async function makeInitData(values: Record<string, string>): Promise<string> {
  const params = new URLSearchParams(values);
  const checkString = Array.from(params.entries()).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => key + "=" + value).join("\n");
  const secretKey = new Uint8Array(await sign(encoder.encode("WebAppData"), botToken));
  const hash = hex(await sign(secretKey, checkString));
  params.set("hash", hash);
  return params.toString();
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

async function rejects(promise: Promise<unknown>, message: string) {
  let rejected = false;
  try { await promise; } catch { rejected = true; }
  assert(rejected, message);
}

Deno.test("Telegram initData accepts valid signed user data", async () => {
  const now = Math.floor(Date.now() / 1000);
  const data = await makeInitData({ auth_date: String(now), query_id: "AAEAA", user: JSON.stringify({ id: 987654321, first_name: "Test" }) });
  assert(await validateTelegramInitData(data, botToken) === "987654321", "valid user ID was not returned");
});

Deno.test("Telegram initData rejects missing, oversized and duplicate fields", async () => {
  await rejects(validateTelegramInitData("", botToken), "empty initData accepted");
  await rejects(validateTelegramInitData("x".repeat(12_001), botToken), "oversized initData accepted");
  const now = Math.floor(Date.now() / 1000);
  const valid = await makeInitData({ auth_date: String(now), user: JSON.stringify({ id: 42 }) });
  await rejects(validateTelegramInitData(valid + "&auth_date=" + now, botToken), "duplicate auth_date accepted");
});

Deno.test("Telegram initData rejects invalid, expired and far-future timestamps", async () => {
  const now = Math.floor(Date.now() / 1000);
  for (const date of ["0", "not-a-date", String(now - 86_401), String(now + 120)]) {
    const data = await makeInitData({ auth_date: date, user: JSON.stringify({ id: 42 }) });
    await rejects(validateTelegramInitData(data, botToken), "invalid auth_date accepted: " + date);
  }
  const boundary = await makeInitData({ auth_date: String(now + 60), user: JSON.stringify({ id: 42 }) });
  assert(await validateTelegramInitData(boundary, botToken) === "42", "allowed 60-second clock skew rejected");
});

Deno.test("Telegram initData rejects tampered signatures and missing or malformed hashes", async () => {
  const now = Math.floor(Date.now() / 1000);
  const valid = await makeInitData({ auth_date: String(now), user: JSON.stringify({ id: 42 }) });
  const tampered = new URLSearchParams(valid);
  tampered.set("user", JSON.stringify({ id: 43 }));
  await rejects(validateTelegramInitData(tampered.toString(), botToken), "tampered user accepted");
  await rejects(validateTelegramInitData("auth_date=" + now + "&user=%7B%22id%22%3A42%7D", botToken), "missing hash accepted");
  await rejects(validateTelegramInitData("auth_date=" + now + "&user=x&hash=bad", botToken), "malformed hash accepted");
});

Deno.test("Telegram initData validates parsed user identity after signature verification", async () => {
  const now = Math.floor(Date.now() / 1000);
  for (const user of ["not-json", JSON.stringify({}), JSON.stringify({ id: 0 }), JSON.stringify({ id: -1 }), JSON.stringify({ id: 1.5 }), JSON.stringify({ id: "42" })]) {
    const data = await makeInitData({ auth_date: String(now), user });
    await rejects(validateTelegramInitData(data, botToken), "invalid Telegram user accepted: " + user);
  }
  const noUser = await makeInitData({ auth_date: String(now), query_id: "no-user" });
  await rejects(validateTelegramInitData(noUser, botToken), "missing user accepted");
});
