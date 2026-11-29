import { buildPrepCard, buildWeeklyReview, estimateTaskMinutes, getDeadlineRisks, getFocusTasks, organizeBrainDump, splitTaskIntoSteps } from "../supabase/functions/myday-reminders/planning-intelligence.ts";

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
    {title:"Сдано",status:2,doneAt:"2026-11-27"},
    {title:"Просрочено",status:0,due:"2026-11-20"},
    {title:"На неделе",status:0,due:"2026-11-30"}
  ], "2026-11-29");
  if (review.completed !== 1 || review.overdue !== 1 || review.upcoming !== 1) throw new Error("Weekly review counts are incorrect.");
});
Deno.test("focus ranking respects MYDAY priority scale and due dates", () => {
  const focus = getFocusTasks([
    {title:"Обычная задача",status:0,prio:1,due:"2026-12-10"},
    {title:"Высокий приоритет",status:0,prio:2,due:"2026-12-10"},
    {title:"Срочная задача",status:0,prio:0,due:"2026-11-29"},
    {title:"Готово",status:2,prio:2,due:"2026-11-29"}
  ], "2026-11-29", 3);
  if (focus.length !== 3 || focus[0].title !== "Срочная задача" || focus[1].title !== "Высокий приоритет") {
    throw new Error("Focus ranking should prioritize due dates and high priority without including completed tasks.");
  }
});

Deno.test("weekly review uses doneAt and ignores unrelated updatedAt changes", () => {
  const review = buildWeeklyReview([
    {title:"Done",status:2,doneAt:"2026-11-27"},
    {title:"Edited but completed earlier",status:2,updatedAt:"2026-11-28",doneAt:"2026-11-10"}
  ], "2026-11-29");
  if (review.completed !== 1) throw new Error("Weekly review should count completion dates, not arbitrary edit timestamps.");
});

Deno.test("preparation card gathers homework and related tasks by subject", () => {
  const card = buildPrepCard({
    subjects: [{id:"s1",name:"Теплотехника"}],
    hw: [
      {subj:"s1",title:"Решить задачу",due:"2026-11-30",status:0},
      {subj:"s2",title:"Чужой предмет",status:0}
    ],
    tasks: [{title:"Повторить теплотехнику",due:"2026-12-01",status:0}],
    events: [{title:"Консультация по теплотехнике",date:"2026-12-02",time:"12:00"}]
  }, "Теплотехника", "2026-11-29");
  if (card.homework.length !== 1 || card.tasks.length !== 1 || card.events.length !== 1) {
    throw new Error("Preparation card should collect relevant homework, tasks and upcoming events.");
  }
});

Deno.test("brain dump separates likely tasks events and notes without persisting", () => {
  const result = organizeBrainDump("Сдать лабораторную до пятницы\\nВстреча завтра в 15:00\\nИдея для проекта");
  if (result.tasks.length !== 1 || result.events.length !== 1 || result.notes.length !== 1) {
    throw new Error("Brain dump should classify lines into three preview groups.");
  }
});
