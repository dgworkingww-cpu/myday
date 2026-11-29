import { buildWeeklyReview, estimateTaskMinutes, getDeadlineRisks, splitTaskIntoSteps } from "../supabase/functions/myday-reminders/planning-intelligence.ts";

Deno.test("task duration uses explicit user estimate before heuristic", () => {
  if (estimateTaskMinutes({title:"Курсовая", estimateMinutes:75}) !== 75) throw new Error("Explicit estimate should win.");
  if (estimateTaskMinutes({title:"Курсовая по деталям машин"}) !== 180) throw new Error("Course papers should receive a conservative estimate.");
});

Deno.test("deadline risk detector prioritizes overdue and imminent tasks", () => {
  const risks = getDeadlineRisks([
    {title:"Черновик", due:"2026-11-28"},
    {title:"Лабораторная", due:"2026-11-29"},
    {title:"Курсовая", due:"2026-11-30"},
    {title:"Потом", due:"2026-12-10"},
    {title:"Готово", due:"2026-11-28", status:2}
  ], "2026-11-29");
  if (risks.length !== 3 || risks[0].risk !== "overdue" || risks[1].risk !== "today" || risks[2].risk !== "soon") throw new Error("Risk ordering is incorrect.");
});

Deno.test("large tasks are split into practical steps", () => {
  const steps = splitTaskIntoSteps("Сделать курсовую");
  if (steps.length < 4 || !steps.some(step => /проверить/i.test(step))) throw new Error("Course work should be split into actionable stages.");
});

Deno.test("weekly review summarizes completed, open, overdue and upcoming work", () => {
  const review = buildWeeklyReview([
    {title:"Сдано",status:2,completedAt:"2026-11-27"},
    {title:"Просрочено",status:0,due:"2026-11-20"},
    {title:"На неделе",status:0,due:"2026-11-30"}
  ], "2026-11-29");
  if (review.completed !== 1 || review.overdue !== 1 || review.upcoming !== 1) throw new Error("Weekly review counts are incorrect.");
});