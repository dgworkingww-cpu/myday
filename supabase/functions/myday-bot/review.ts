import { applyScheduleImport, type ScheduleEntry } from "./schedule-parser.ts";
type Data = Record<string, any>;
const esc = (x: unknown) =>
  String(x ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(
    ">",
    "&gt;",
  );
const days = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const weeks = {
  even: "↑ Верхняя",
  odd: "↓ Нижняя",
  both: "Обе",
  unknown: "Неделя ?",
};
export function picker(labels: string[], token: string, page = 0) {
  const size = 8, start = page * size;
  const rows = labels.slice(start, start + size).map((
    text,
    i,
  ) => [{ text, callback_data: "column:" + token + ":" + (start + i) }]);
  const nav = [];
  if (page > 0) {
    nav.push({
      text: "← Назад",
      callback_data: "groups:" + token + ":" + (page - 1),
    });
  }
  if (start + size < labels.length) {
    nav.push({
      text: "Дальше →",
      callback_data: "groups:" + token + ":" + (page + 1),
    });
  }
  if (nav.length) rows.push(nav);
  rows.push([{ text: "Отмена", callback_data: "abandon:" + token }]);
  return rows;
}
export function reviewPage(draft: Data, profile: Data, page = 0) {
  const items: ScheduleEntry[] = draft.entries;
  const pages = Math.ceil(items.length / 5);
  page = Math.max(0, Math.min(pages - 1, page));
  const visible = items.slice(page * 5, page * 5 + 5);
  const button = (text: string, op: string, n = page) => ({
    text,
    callback_data: "review:" + draft.token + ":" + op + ":" + n,
  });
  const summary = (Object.keys(weeks) as (keyof typeof weeks)[]).map((k) => {
    const n = items.filter((e) => e.weekType === k).length;
    return n ? weeks[k] + " " + n : "";
  }).filter(Boolean).join(" · ");
  const unknown = items.some((e) => e.weekType === "unknown");
  const check = applyScheduleImport(
    { sched: structuredClone(profile.sched || {}) },
    items,
    () => "preview",
  );
  const lines = visible.map((e, i) =>
    "<b>" + (page * 5 + i + 1) + ". " + days[e.weekday] + " " + e.start + "–" +
    e.end + "</b>  " + weeks[e.weekType] + (e.confidence < .75 ? " ⚠️" : "") +
    "\n" + esc(e.subject.slice(0, 145)) + "\n" +
    [
      e.room ? "ауд. " + esc(e.room.slice(0, 38)) : "",
      esc(e.teacher.slice(0, 60)),
    ].filter(Boolean).join(" · ")
  );
  const notices = (draft.warnings || []).slice(0, 3).map((x: string) =>
    esc(String(x).slice(0, 150))
  ).join("\n");
  const text = [
    "<b>Проверка расписания · " + (page + 1) + "/" + pages + "</b>\n" +
    esc(String(draft.sourceName).slice(0, 90)),
    summary,
    ...lines,
    notices ? "⚠️ " + notices : "",
    unknown
      ? "Выбери неделю для строк со знаком вопроса."
      : "Будет добавлено " + check.added + " · уже есть " + check.duplicates +
        " · накладок " + check.conflicts +
        (check.conflicts ? "\nПересечения будут пропущены." : ""),
    "Ничего не сохранено. Кнопка × убирает пару из черновика.",
  ].filter(Boolean).join("\n\n");
  const rows = [];
  const nav = [];
  if (page) nav.push(button("← Назад", "page", page - 1));
  if (page + 1 < pages) nav.push(button("Дальше →", "page", page + 1));
  if (nav.length) rows.push(nav);
  if (items.length > 1) {
    rows.push(
      visible.map((_, i) =>
        button("× " + (page * 5 + i + 1), "drop", page * 5 + i)
      ),
    );
  }
  if (draft.undo) rows.push([button("↩ Вернуть пару", "undo")]);
  if (items.some((e) => ["odd", "even"].includes(e.weekType))) {
    rows.push([button("⇅ Поменять недели местами", "swap")]);
  }
  if (draft.sourceFileId) rows.push([button("Сверить с оригиналом", "source")]);
  if (unknown) {
    rows.push([
      button("Верхняя", "even"),
      button("Нижняя", "odd"),
      button("Обе", "both"),
    ]);
  } else if (check.added) {
    rows.push([button("✓ Добавить · " + check.added, "save")]);
  }
  rows.push([button("Отмена", "cancel")]);
  return { text, rows };
}
