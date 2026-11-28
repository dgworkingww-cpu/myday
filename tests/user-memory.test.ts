function assertEquals(actual: unknown, expected: unknown) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual)); }
function assert(condition: boolean, message: string) { if (!condition) throw new Error(message); }
import { createUserMemory, pruneUserMemories, removeUserMemory } from "../supabase/functions/_shared/user-memory.ts";

Deno.test("memory requires explicit consent and preserves provenance", () => {
  let rejected = false;
  try { createUserMemory({ id: "1", content: "likes concise replies", explicitConsent: false }); } catch { rejected = true; }
  assert(rejected, "implicit memory creation must fail");
  const item = createUserMemory({ id: "1", content: "  Предпочитает короткие ответы  ", explicitConsent: true, now: "2026-01-01T00:00:00.000Z" });
  assertEquals(item.content, "Предпочитает короткие ответы");
  assertEquals(item.source, "user_explicit");
  assertEquals(item.confidence, 1);
});

Deno.test("memory rejects invalid expiry and oversized content", () => {
  let expiryRejected = false;
  try { createUserMemory({ id: "1", content: "fact", explicitConsent: true, now: "2026-01-02T00:00:00Z", expiresAt: "2026-01-01T00:00:00Z" }); } catch { expiryRejected = true; }
  assert(expiryRejected, "expired-at-creation must fail");
  let lengthRejected = false;
  try { createUserMemory({ id: "1", content: "x".repeat(1001), explicitConsent: true }); } catch { lengthRejected = true; }
  assert(lengthRejected, "oversized memory must fail");
});

Deno.test("memory pruning removes expired and non-user-origin items", () => {
  const a = createUserMemory({ id: "a", content: "A", explicitConsent: true, now: "2026-01-01T00:00:00Z" });
  const b = createUserMemory({ id: "b", content: "B", explicitConsent: true, now: "2026-01-01T00:00:00Z", expiresAt: "2026-01-02T00:00:00Z" });
  const result = pruneUserMemories([a, b], "2026-01-03T00:00:00Z");
  assertEquals(result.map((item) => item.id), ["a"]);
  assertEquals(removeUserMemory([a, b], "a").map((item) => item.id), ["b"]);
});
