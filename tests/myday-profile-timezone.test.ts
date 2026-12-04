import { resolveProfileTimezone } from "../supabase/functions/_shared/profile-timezone.ts";

function assertEquals(actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("valid IANA timezones pass through unchanged", () => {
  assertEquals(resolveProfileTimezone("Europe/Moscow"), "Europe/Moscow");
  assertEquals(resolveProfileTimezone("Asia/Yekaterinburg"), "Asia/Yekaterinburg");
  assertEquals(resolveProfileTimezone("America/New_York"), "America/New_York");
});

Deno.test("missing, empty, oversized or non-string values fall back safely", () => {
  assertEquals(resolveProfileTimezone(undefined), "Europe/Moscow");
  assertEquals(resolveProfileTimezone(null), "Europe/Moscow");
  assertEquals(resolveProfileTimezone(""), "Europe/Moscow");
  assertEquals(resolveProfileTimezone(42), "Europe/Moscow");
  assertEquals(resolveProfileTimezone("x".repeat(80)), "Europe/Moscow");
});

Deno.test("corrupt or hostile timezone strings never throw and fall back", () => {
  assertEquals(resolveProfileTimezone("Mars/Olympus_Mons"), "Europe/Moscow");
  assertEquals(resolveProfileTimezone("../../etc/passwd"), "Europe/Moscow");
  assertEquals(resolveProfileTimezone("Europe/Москва"), "Europe/Moscow");
  assertEquals(resolveProfileTimezone(" GMT+15; drop table users"), "Europe/Moscow");
});

Deno.test("custom fallback is honored for non-cron callers", () => {
  assertEquals(resolveProfileTimezone("Not/AZone", "Asia/Novosibirsk"), "Asia/Novosibirsk");
  assertEquals(resolveProfileTimezone("Asia/Novosibirsk", "Asia/Novosibirsk"), "Asia/Novosibirsk");
});
