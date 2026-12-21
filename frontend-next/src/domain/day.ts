export type DayEntry = {
  id: string;
  kind: "study" | "work" | "event";
  title: string;
  label: string;
  detail?: string;
  start?: string;
  end?: string;
  carriedOver?: boolean;
  source?: {kind: "study" | "work" | "event" | "task"; id: string; date: string};
};

function clockMinutes(value?: string) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(value ?? "");
  if (!match || Number(match[1]) >= 24) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function isOvernight(entry: DayEntry) {
  const start = clockMinutes(entry.start);
  const end = clockMinutes(entry.end);
  return start !== null && end !== null && end < start;
}

export function dayTimeline(entries: DayEntry[], now: Date) {
  const minute = now.getHours() * 60 + now.getMinutes();
  const timed = entries.map((entry) => {
    const start = clockMinutes(entry.start);
    const end = clockMinutes(entry.end);
    const overnight = isOvernight(entry);
    return {
      entry,
      start: entry.carriedOver && start !== null ? start - 1440 : start,
      end: overnight && end !== null && !entry.carriedOver ? end + 1440 : end,
    };
  }).sort((a, b) => (a.start ?? Infinity) - (b.start ?? Infinity));
  const current = timed.filter(({ start, end }) => start !== null && start <= minute && minute < Math.max(start + 1, end ?? start)).at(-1);
  const next = timed.find(({ start }) => start !== null && start > minute);
  return timed.map((item) => ({
    ...item.entry,
    status: item === current ? "current" : !current && item === next ? "next" : undefined,
  }));
}
