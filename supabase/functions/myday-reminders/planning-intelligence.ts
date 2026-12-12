// Deterministic planning helpers. Estimates are suggestions, never stored automatically.
type AnyRecord = Record<string, any>;

export function estimateTaskMinutes(task: AnyRecord): number {
  const explicit = Number(task.estimateMinutes || task.durationMinutes || task.estimatedMinutes || 0);
  if (Number.isFinite(explicit) && explicit >= 5 && explicit <= 1440) return Math.round(explicit);
  const title = String(task.title || "").toLocaleLowerCase("ru");
  if (/курсов|диплом|проект|реферат/.test(title)) return 180;
  if (/лаборатор|практическ|расчёт|расчет|чертёж|чертеж|презентац/.test(title)) return 90;
  if (/подготов|повтор|выуч|прочита|конспект|ответить/.test(title)) return 45;
  if (/купить|забрать|отправить|оплатить|позвонить|написать/.test(title)) return 15;
  return 30;
}

export function getDeadlineRisks(tasks: AnyRecord[], today: string): AnyRecord[] {
  return (Array.isArray(tasks) ? tasks : [])
    .filter((task) => Number(task.status || 0) !== 2 && /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")))
    .map((task) => {
      const days = Math.round((Date.parse(String(task.due) + "T12:00:00Z") - Date.parse(today + "T12:00:00Z")) / 86400000);
      const estimate = estimateTaskMinutes(task);
      const priority = Number(task.prio ?? 1);
      const risk = days < 0 ? "overdue" : days === 0 ? "today" : days === 1 && estimate >= 90 ? "soon" : "";
      return { title: String(task.title || "Задача"), due: String(task.due), days, estimateMinutes: estimate, priority, risk };
    })
    .filter((task) => task.risk)
    .sort((a, b) => (a.days - b.days) || (a.priority - b.priority))
    .slice(0, 4);
}

export function splitTaskIntoSteps(title: string): string[] {
  const value = String(title || "").trim();
  if (!value) return [];
  const normalized = value.toLocaleLowerCase("ru");
  if (/курсов|диплом|проект/.test(normalized)) return ["Собрать требования и материалы", "Составить план и структуру", "Выполнить основную часть", "Проверить и исправить", "Подготовить финальную версию"];
  if (/лаборатор/.test(normalized)) return ["Изучить задание и исходные данные", "Выполнить расчёты или эксперимент", "Оформить отчёт", "Проверить и сдать"];
  if (/подготов|экзамен|зачёт|зачет/.test(normalized)) return ["Составить список тем", "Повторить сложные темы", "Проверить себя по вопросам"];
  return ["Уточнить результат и требования", "Выполнить основную часть", "Проверить и завершить"];
}

const RU_WORD_SPLIT = /[^\p{L}\p{N}]+/u;

/** Rough Russian stem: trim the volatile case ending so "теплотехника", "теплотехнику" and "по теплотехнике" match. */
function ruStem(word: string): string {
  const clean = String(word || "").toLocaleLowerCase("ru");
  if (!clean) return "";
  return clean.length > 6 ? clean.slice(0, clean.length - 2) : clean;
}

function ruStemOverlap(needleStem: string, text: unknown): boolean {
  if (needleStem.length < 5) return false;
  return String(text || "")
    .toLocaleLowerCase("ru")
    .split(RU_WORD_SPLIT)
    .some((word) => {
      const stem = ruStem(word);
      return stem.length >= 5 && (stem.startsWith(needleStem) || needleStem.startsWith(stem));
    });
}

export function getFocusTasks(tasks: AnyRecord[], today: string, limit = 3): AnyRecord[] {
  return (Array.isArray(tasks) ? tasks : [])
    .filter((task) => Number(task.status || 0) !== 2)
    .map((task) => {
      const due = /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) ? String(task.due) : "";
      const days = due ? Math.round((Date.parse(due + "T12:00:00Z") - Date.parse(today + "T12:00:00Z")) / 86400000) : 999;
      const priority = Math.max(0, Math.min(2, Number(task.prio ?? 1)));
      const score = (days < 0 ? 100 : days === 0 ? 80 : days <= 2 ? 55 : days <= 7 ? 30 : 0) + priority * 12;
      return { title: String(task.title || "Задача"), due, days, priority, score, estimateMinutes: estimateTaskMinutes(task) };
    })
    .sort((a, b) => b.score - a.score || a.estimateMinutes - b.estimateMinutes)
    .slice(0, Math.max(1, Math.min(5, limit)));
}

export function buildWeeklyReview(tasks: AnyRecord[], today: string): AnyRecord {
  // Review window: the current (Monday-based) week plus the whole next week,
  // so a Sunday review still sees what is coming tomorrow and next week.
  const weekStart = new Date(today + "T12:00:00Z");
  weekStart.setUTCDate(weekStart.getUTCDate() - ((weekStart.getUTCDay() + 6) % 7));
  const start = weekStart.toISOString().slice(0, 10);
  const endDate = new Date(weekStart);
  endDate.setUTCDate(endDate.getUTCDate() + 13);
  const end = endDate.toISOString().slice(0, 10);
  const list = Array.isArray(tasks) ? tasks : [];
  const completed = list.filter((task) => Number(task.status || 0) === 2 && String(task.doneAt || task.completedAt || "").slice(0, 10) >= start && String(task.completedAt || task.updatedAt || "").slice(0, 10) <= end);
  const open = list.filter((task) => Number(task.status || 0) !== 2);
  const overdue = open.filter((task) => /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) < today);
  const upcoming = open.filter((task) => /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) >= today && String(task.due) <= end);
  return { start, end, completed: completed.length, open: open.length, overdue: overdue.length, upcoming: upcoming.length };
}

export function buildPrepCard(data: AnyRecord, query: string, today: string): AnyRecord {
  const needle = String(query || "").trim().toLocaleLowerCase("ru");
  const needleStem = ruStem(needle);
  const subjects = Array.isArray(data.subjects) ? data.subjects : [];
  const subject = subjects.find((item) => {
    const name = String(item.name || "").toLocaleLowerCase("ru");
    return name && (name.includes(needle) || needle.includes(name) || ruStemOverlap(needleStem, name) || ruStemOverlap(ruStem(name), needle));
  });
  const subjectId = subject ? String(subject.id) : "";
  const matches = (value: unknown) => {
    const title = String(value || "").toLocaleLowerCase("ru");
    return (needle.length >= 3 && title.includes(needle)) || ruStemOverlap(needleStem, title);
  };
  const homework = (Array.isArray(data.hw) ? data.hw : [])
    .filter((item) => Number(item.status || 0) !== 2 && ((subjectId && String(item.subj) === subjectId) || matches(item.title)))
    .sort((a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999")))
    .slice(0, 8)
    .map((item) => ({ title: String(item.title || "Задание"), due: String(item.due || "") }));
  const tasks = (Array.isArray(data.tasks) ? data.tasks : [])
    .filter((item) => Number(item.status || 0) !== 2 && (matches(item.title) || matches(item.cat)))
    .sort((a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999")))
    .slice(0, 6)
    .map((item) => ({ title: String(item.title || "Задача"), due: String(item.due || "") }));
  const events = (Array.isArray(data.events) ? data.events : [])
    .filter((item) => String(item.date || "") >= today && (matches(item.title) || matches(item.type)))
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || String(a.time || "").localeCompare(String(b.time || "")))
    .slice(0, 4)
    .map((item) => ({ title: String(item.title || "Событие"), date: String(item.date || ""), time: String(item.time || "") }));
  return { subject: subject ? String(subject.name) : String(query).trim(), homework, tasks, events };
}


export function organizeBrainDump(raw: string): AnyRecord {
  const items = String(raw || "")
    .split(/\n|;|(?<=[.!?])\s+(?=[А-ЯЁ])/u)
    .map((item) => item.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 20);
  const result: AnyRecord = { tasks: [], events: [], notes: [] };
  for (const item of items) {
    if (/(?:завтра|сегодня|послезавтра|в\s*\d{1,2}(?::\d{2})?|\d{1,2}\.\d{1,2})/i.test(item) && /(?:встреч|пара|созвон|поезд|трениров|приём|прием|экзамен|консультац)/i.test(item)) result.events.push(item);
    // "\b" never works after Cyrillic (JS word boundaries are ASCII-only), so require a
    // space or end of line instead of a word boundary after the verb.
    else if (/^(?:надо|нужно|сделать|сдать|купить|позвонить|написать|подготовить|проверить|отправить|закончить|оплатить)(?=\s|$)/i.test(item)) result.tasks.push(item);
    else result.notes.push(item);
  }
  return result;
}
