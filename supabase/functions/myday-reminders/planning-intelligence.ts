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

export function getFocusTasks(tasks: AnyRecord[], today: string, limit = 3): AnyRecord[] {
  return (Array.isArray(tasks) ? tasks : [])
    .filter((task) => Number(task.status || 0) !== 2)
    .map((task) => {
      const due = /^\\d{4}-\\d{2}-\\d{2}$/.test(String(task.due || "")) ? String(task.due) : "";
      const days = due ? Math.round((Date.parse(due + "T12:00:00Z") - Date.parse(today + "T12:00:00Z")) / 86400000) : 999;
      const priority = Math.max(0, Math.min(2, Number(task.prio ?? 1)));
      const score = (days < 0 ? 100 : days === 0 ? 80 : days <= 2 ? 55 : days <= 7 ? 30 : 0) + priority * 12;
      return { title: String(task.title || "Задача"), due, days, priority, score, estimateMinutes: estimateTaskMinutes(task) };
    })
    .sort((a, b) => b.score - a.score || a.estimateMinutes - b.estimateMinutes)
    .slice(0, Math.max(1, Math.min(5, limit)));
}

export function buildWeeklyReview(tasks: AnyRecord[], today: string): AnyRecord {
  const weekStart = new Date(today + "T12:00:00Z");
  weekStart.setUTCDate(weekStart.getUTCDate() - ((weekStart.getUTCDay() + 6) % 7));
  const start = weekStart.toISOString().slice(0, 10);
  const endDate = new Date(weekStart);
  endDate.setUTCDate(endDate.getUTCDate() + 6);
  const end = endDate.toISOString().slice(0, 10);
  const list = Array.isArray(tasks) ? tasks : [];
  const completed = list.filter((task) => Number(task.status || 0) === 2 && String(task.doneAt || task.completedAt || "").slice(0, 10) >= start && String(task.completedAt || task.updatedAt || "").slice(0, 10) <= end);
  const open = list.filter((task) => Number(task.status || 0) !== 2);
  const overdue = open.filter((task) => /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) < today);
  const upcoming = open.filter((task) => /^\d{4}-\d{2}-\d{2}$/.test(String(task.due || "")) && String(task.due) >= today && String(task.due) <= end);
  return { start, end, completed: completed.length, open: open.length, overdue: overdue.length, upcoming: upcoming.length };
}