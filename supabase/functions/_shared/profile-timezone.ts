// Shared timezone validation. A corrupt settings.timezone value arriving through
// an old sync payload must degrade to the safe fallback instead of breaking every
// date computation in the bot and the reminder dispatcher.
export const DEFAULT_MYDAY_TZ = "Europe/Moscow";

function isKnownTimezone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-CA", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Return a valid IANA timezone, or the fallback when the value is missing/corrupt. */
export function resolveProfileTimezone(value: unknown, fallback: string = DEFAULT_MYDAY_TZ): string {
  const tz = typeof value === "string" ? value.trim() : "";
  if (!tz || tz.length > 64) return fallback;
  return isKnownTimezone(tz) ? tz : fallback;
}
