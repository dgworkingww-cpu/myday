import {
  normalizeScheduleEntries,
  type ScheduleEntry,
} from "./schedule-parser.ts";

const days = [
  "воскресенье",
  "понедельник",
  "вторник",
  "среда",
  "четверг",
  "пятница",
  "суббота",
];
// Confirmed bell times for the YarGAU layout only. Never extrapolate later slots.
const bells = [
  "08:30–10:00",
  "10:10–11:40",
  "12:20–13:50",
  "14:00–15:30",
  "15:40–17:10",
];
type Choice = {
  label: string;
  sheet: string;
  group: string;
  rows: string[][];
  col: number;
  yar: boolean;
};
export function matrixChoices(text: string): Choice[] {
  const out: Choice[] = [];
  for (const block of text.split(/^ЛИСТ: /m).slice(1, 31)) {
    const [sheet, ...lines] = block.split("\n");
    const rows = lines.map((line) => line.split("\t").map((x) => x.trim()));
    const header = rows.find((row) => /^группа$/i.test(row[0]));
    const subs = rows.find((row) => /^подгруппа$/i.test(row[0]));
    if (
      !header ||
      !rows.some((row) =>
        days.includes(row[0].toLowerCase()) && /^\d+\s*пара/i.test(row[1])
      )
    ) continue;
    const yar = /ярославск[а-я]*\s+гау/i.test(block);
    if (!yar && !rows.some((row) => /\d{1,2}[:.]\d{2}/.test(row[1] || ""))) {
      continue;
    }
    header.slice(2, 251).forEach((group, i) => {
      const col = i + 2;
      if (
        !/\d/.test(group) || group.length > 44 ||
        !rows.some((row) => days.includes(row[0].toLowerCase()) && row[col])
      ) return;
      const sub = subs?.[col] || "";
      const label = group + (sub && sub.length < 8 ? " · " + sub : "") + " · " +
        sheet.slice(0, 20);
      out.push({ label, group, col, sheet, rows, yar });
    });
  }
  return out;
}

export function readColumn(choice: Choice) {
  const { rows, col, group, yar } = choice;
  const entries: Partial<ScheduleEntry>[] = [];
  const warnings = new Set<string>();
  if (yar) {
    warnings.add(
      "Проверь звонки ЯрГАУ и порядок строк. Первая строка пары принята за верхнюю неделю, вторая за нижнюю.",
    );
  }
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i], weekday = days.indexOf(row[0].toLowerCase());
    if (weekday < 0 || !row[col]) continue;
    const slot = row[1] || "";
    const n = Number(slot.match(/^(\d+)\s*пара/i)?.[1]);
    const time =
      slot.match(/\d{1,2}[:.]\d{2}\s*[-–—]\s*\d{1,2}[:.]\d{2}/)?.[0] ||
      (yar && bells[n - 1]);
    if (!time) {
      warnings.add(
        row[0] + " · " + slot + " — нет подтверждённого времени, пропущено.",
      );
      continue;
    }
    const [start, end] = time.split(/\s*[-–—]\s*/);
    const same = (j: number) =>
      rows[j]?.[0] === row[0] && rows[j]?.[1] === slot;
    const weekType =
      yar && (same(i - 1) !== same(i + 1)) && !same(i - 2) && !same(i + 2)
        ? same(i - 1) ? "odd" : "even"
        : "unknown";
    const cell = row[col].replace(/\s+/g, " ").trim();
    const parts = cell.match(/^(.+?)\s*\(([^()]{1,90})\)\s*([^()]{0,40})$/);
    entries.push({
      weekday,
      start,
      end,
      weekType,
      subject: parts?.[1].trim() || cell,
      teacher: parts?.[2] || "",
      room: parts?.[3] || "",
      group,
      confidence: parts ? 0.98 : 0.72,
      evidence: [choice.sheet, row[0], slot, cell].join(" · "),
    });
  }
  return normalizeScheduleEntries({
    entries,
    matchedGroup: group,
    groupEvidence: choice.label,
    warnings: [...warnings],
  }, group);
}

type Raw = Record<string, any>;
export function reviewPhoto(first: Raw, audit?: Raw) {
  const rows = normalizeScheduleEntries({
    entries: first.schedule,
    warnings: first.warnings,
  });
  const warnings: string[] = [];
  const groups = new Set(
    rows.entries.map((e) => e.group.trim().toLowerCase()).filter(Boolean),
  );
  if (groups.size > 1) {
    return {
      entries: [],
      warnings: [
        "На фото несколько групп. Пришли фрагмент с одной группой вместе с днями и временем.",
      ],
    };
  }
  const key = (e: ScheduleEntry) =>
    [e.weekday, e.weekType, e.start, e.end].join("/");
  const norm = (s: string) =>
    s.toLowerCase().replace(/ё/g, "е").replace(/[^а-яa-z0-9]/g, "");
  const entries: ScheduleEntry[] = [];
  for (const row of rows.entries) {
    const other = entries.find((x) => key(x) === key(row));
    if (
      other && norm(other.subject) === norm(row.subject) &&
      norm(other.room) === norm(row.room) &&
      norm(other.teacher) === norm(row.teacher)
    ) continue;
    if (other) {
      row.confidence = other.confidence = .55;
      warnings.push(
        "Две записи на одно время. Проверь подгруппу и убери лишнюю строку.",
      );
    }
    entries.push(row);
  }
  if (audit && Array.isArray(audit.slots)) {
    const checks = normalizeScheduleEntries({ entries: audit.slots }).entries;
    for (const e of entries) {
      const match = checks.find((x) => key(x) === key(e));
      if (
        !match || norm(match.subject) !== norm(e.subject) ||
        norm(match.room) !== norm(e.room)
      ) {
        e.confidence = Math.min(e.confidence, .6);
        warnings.push(
          "⚠️ Повторное чтение дало другой результат. Сверь отмеченные пары.",
        );
      }
    }
    for (const x of checks) {
      if (!entries.some((e) => key(e) === key(x))) {
        warnings.push(
          "Возможный пропуск · " + days[x.weekday] + " " + x.start + " " +
            x.subject.slice(0, 55),
        );
      }
    }
  } else if (entries.length) {
    warnings.push("Один проход распознавания. Сверь данные с оригиналом.");
  }
  return {
    entries,
    warnings: [...new Set([...warnings, ...rows.warnings])].slice(0, 8),
  };
}
