function assertEquals(actual: unknown, expected: unknown) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual)); }
import { parseJsonObject, completeJson } from "../supabase/functions/_shared/ai-gateway.ts";

Deno.test("parseJsonObject parses a JSON object", () => {
  assertEquals(parseJsonObject('{"intent":"chat","ok":true}'), { intent: "chat", ok: true });
});

Deno.test("parseJsonObject accepts fenced JSON", () => {
  assertEquals(parseJsonObject('```json\n{"intent":"add"}\n```'), { intent: "add" });
});

Deno.test("parseJsonObject extracts a balanced object without breaking quoted braces", () => {
  assertEquals(parseJsonObject('Result: {"reply":"use {x} literally","ok":true}'), { reply: "use {x} literally", ok: true });
});

Deno.test("parseJsonObject rejects arrays and malformed content", () => {
  assertEquals(parseJsonObject('[1,2,3]'), null);
  assertEquals(parseJsonObject('not json'), null);
});

Deno.test("completeJson sends a JSON-mode request and parses its response", async () => {
  let requestBody: Record<string, unknown> = {};
  const fakeFetch: typeof fetch = async (_input, init) => {
    requestBody = JSON.parse(String(init?.body));
    return new Response(JSON.stringify({ choices: [{ message: { content: '{"intent":"chat"}' } }] }), {
      status: 200, headers: { "Content-Type": "application/json" },
    });
  };
  const result = await completeJson({
    apiKey: "test-key", model: "test-model", messages: [{ role: "user", content: "hello" }],
  }, fakeFetch);
  assertEquals(result, { intent: "chat" });
  assertEquals(requestBody.model, "test-model");
  assertEquals(requestBody.response_format, { type: "json_object" });
});

Deno.test("completeJson reports provider HTTP failures", async () => {
  const fakeFetch: typeof fetch = async () => new Response("rate limited", { status: 429 });
  let message = "";
  try {
    await completeJson({ apiKey: "test-key", model: "test-model", messages: [{ role: "user", content: "hello" }] }, fakeFetch);
  } catch (error) {
    message = String(error);
  }
  assertEquals(message.includes("AI_PROVIDER_HTTP_429"), true);
});
