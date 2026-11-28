// Consent-aware memory primitives. Persistence and authorization belong to the caller.
// This module deliberately stores only explicit, user-approved facts; model inferences are not memories.
export type MemorySensitivity = "ordinary" | "sensitive";
export type MemoryItem = {
  id: string;
  content: string;
  source: "user_explicit";
  createdAt: string;
  updatedAt: string;
  expiresAt: string | null;
  confidence: 1;
  sensitivity: MemorySensitivity;
  consentedAt: string;
};

const MAX_CONTENT_LENGTH = 1000;
const MAX_ITEMS = 200;

export function createUserMemory(input: {
  id: string;
  content: string;
  now?: string;
  expiresAt?: string | null;
  sensitivity?: MemorySensitivity;
  explicitConsent: boolean;
}): MemoryItem {
  if (!input.explicitConsent) throw new Error("MEMORY_EXPLICIT_CONSENT_REQUIRED");
  const content = String(input.content || "").trim();
  if (!content || content.length > MAX_CONTENT_LENGTH) throw new Error("MEMORY_CONTENT_INVALID");
  const now = input.now || new Date().toISOString();
  if (!Number.isFinite(Date.parse(now))) throw new Error("MEMORY_TIMESTAMP_INVALID");
  const expiresAt = input.expiresAt ?? null;
  if (expiresAt !== null && (!Number.isFinite(Date.parse(expiresAt)) || Date.parse(expiresAt) <= Date.parse(now))) {
    throw new Error("MEMORY_EXPIRY_INVALID");
  }
  return {
    id: input.id,
    content,
    source: "user_explicit",
    createdAt: now,
    updatedAt: now,
    expiresAt,
    confidence: 1,
    sensitivity: input.sensitivity || "ordinary",
    consentedAt: now,
  };
}

export function pruneUserMemories(items: MemoryItem[], now = new Date().toISOString()): MemoryItem[] {
  const timestamp = Date.parse(now);
  if (!Number.isFinite(timestamp)) throw new Error("MEMORY_TIMESTAMP_INVALID");
  return items
    .filter((item) => item.source === "user_explicit" && (!item.expiresAt || Date.parse(item.expiresAt) > timestamp))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, MAX_ITEMS);
}

export function removeUserMemory(items: MemoryItem[], id: string): MemoryItem[] {
  return items.filter((item) => item.id !== id);
}
