// Provider-neutral JSON completion gateway for Supabase Edge Functions.
// The current deployment remains Groq-compatible; callers can migrate providers
// without duplicating timeout, response parsing, and error handling.
export type JsonChatRole = "system" | "user" | "assistant";
export type JsonChatMessage = { role: JsonChatRole; content: string };

export type JsonCompletionOptions = {
  apiKey: string;
  model: string;
  messages: JsonChatMessage[];
  endpoint?: string;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
};

export function parseJsonObject(content: unknown): Record<string, unknown> | null {
  if (typeof content !== "string") return null;
  let source = content.trim();
  if (!source) return null;

  // Tolerate a fenced JSON response without accepting arbitrary prose as data.
  source = source.replace(/^\u0060{3}(?:json)?\s*/i, "").replace(/\s*\u0060{3}$/i, "").trim();
  try {
    const value = JSON.parse(source);
    return value && typeof value === "object" && !Array.isArray(value)
      ? value as Record<string, unknown>
      : null;
  } catch {
    // Some compatible providers prepend a short sentence despite JSON mode.
    // Extract the first balanced object while respecting quoted braces.
    const start = source.indexOf("{");
    if (start < 0) return null;
    let depth = 0;
    let quoted = false;
    let escaped = false;
    for (let i = start; i < source.length; i++) {
      const char = source[i];
      if (quoted) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === '"') quoted = false;
        continue;
      }
      if (char === '"') quoted = true;
      else if (char === "{") depth++;
      else if (char === "}") {
        depth--;
        if (depth === 0) {
          try {
            const value = JSON.parse(source.slice(start, i + 1));
            return value && typeof value === "object" && !Array.isArray(value)
              ? value as Record<string, unknown>
              : null;
          } catch {
            return null;
          }
        }
      }
    }
    return null;
  }
}

export async function completeJson(
  options: JsonCompletionOptions,
  fetcher: typeof fetch = fetch,
): Promise<Record<string, unknown> | null> {
  const {
    apiKey, model, messages, endpoint = "https://api.groq.com/openai/v1/chat/completions",
    temperature = 0.2, maxTokens, timeoutMs = 20_000,
  } = options;
  if (!apiKey.trim()) throw new Error("AI_API_KEY_MISSING");
  if (!model.trim()) throw new Error("AI_MODEL_MISSING");
  if (!messages.length) throw new Error("AI_MESSAGES_EMPTY");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetcher(endpoint, {
      method: "POST",
      signal: controller.signal,
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature,
        response_format: { type: "json_object" },
        ...(maxTokens ? { max_tokens: maxTokens } : {}),
        messages,
      }),
    });
    if (!response.ok) {
      const detail = (await response.text()).replace(/\s+/g, " ").slice(0, 300);
      throw new Error("AI_PROVIDER_HTTP_" + response.status + (detail ? ": " + detail : ""));
    }
    const payload = await response.json();
    const content = payload?.choices?.[0]?.message?.content;
    const parsed = parseJsonObject(content);
    if (!parsed) throw new Error("AI_PROVIDER_INVALID_JSON");
    return parsed;
  } finally {
    clearTimeout(timeout);
  }
}
