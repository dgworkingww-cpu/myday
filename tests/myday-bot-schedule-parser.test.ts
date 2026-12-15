import {
  applyScheduleImport,
  normalizeGroupCode,
  normalizeScheduleEntries,
} from "../supabase/functions/myday-bot/schedule-parser.ts";

function equal(actual: unknown, expected: unknown, label: string) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(label + ": expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("group aliases are normalized without confusing adjacent groups", () => {
  equal(normalizeGroupCode("24 ИБО 3"), "24.3", "spaced group code");
  equal(normalizeGroupCode("24-ИБО3"), "24.3", "hyphenated group code");
  equal(normalizeGroupCode("24.3"), "24.3", "numeric group code");
  equal(normalizeGroupCode("24-ИБО2"), "24.2", "adjacent group");
  equal(normalizeGroupCode("MM41"), "mm-41", "latin group code");
});

Deno.test("schedule parser accepts Sunday and normalizes imperfect clock formatting", () => {
  const result = normalizeScheduleEntries({
    matchedGroup: "24.3",
    groupEvidence: "Заголовок листа: 24.3",
    entries: [
      { weekday: 0, start: "8:30", end: "10.00", subject: "Воскресная пара", group: "24-ИБО3", evidence: "Вс 8:30–10.00", confidence: 0.98, weekType: "both" },
      { weekday: 7, start: "11:00", end: "12:00", subject: "Вторая пара", evidence: "Вс 11:00–12:00", confidence: 0.9 },
    ],
  }, "24 ИБО 3");
  equal(result.entries.map(x => [x.weekday, x.start, x.end]), [[0, "08:30", "10:00"], [0, "11:00", "12:00"]], "Sunday and clock values");
  equal(result.matchedGroup, "24.3", "matched group");
});

Deno.test("schedule parser rejects a different or unverified group", () => {
  const mismatch = normalizeScheduleEntries({
    matchedGroup: "24-ИБО2",
    groupEvidence: "Заголовок листа: 24-ИБО2",
    entries: [{ weekday: 1, start: "09:00", end: "10:00", subject: "Чужая пара", confidence: 0.99, evidence: "..." }],
  }, "24.3");
  equal(mismatch.entries.length, 0, "different group");
  const missing = normalizeScheduleEntries({
    entries: [{ weekday: 1, start: "09:00", end: "10:00", subject: "Неизвестная группа", confidence: 0.99, evidence: "..." }],
  }, "24.3");
  equal(missing.entries.length, 0, "missing matched group");
});

Deno.test("low-confidence and evidence-free rows are not silently accepted", () => {
  const result = normalizeScheduleEntries({
    matchedGroup: "24.3",
    groupEvidence: "Заголовок листа: 24.3",
    entries: [
      { weekday: 1, start: "09:00", end: "10:00", subject: "Без основания", confidence: 0.99 },
      { weekday: 2, start: "09:00", end: "10:00", subject: "Сомнительная", confidence: 0.2, evidence: "weak" },
    ],
  }, "24.3");
  equal(result.entries.length, 0, "unverified entries");
  if (!result.warnings.some(x => x.includes("фрагмент-основание"))) throw new Error("Missing evidence warning");
});

Deno.test("photo vision schedule rows require visible evidence and preserve lower/upper week semantics", () => {
  const result = normalizeScheduleEntries({
    warnings: [],
    entries: [
      { weekday: 1, start: "08:30", end: "10:00", subject: "Детали машин", weekType: "odd", confidence: 0.96, evidence: "Пн · 08:30–10:00 · Детали машин" },
      { weekday: 3, start: "10:15", end: "11:45", subject: "Теплотехника", weekType: "even", confidence: 0.94, evidence: "Ср · 10:15–11:45 · Теплотехника" },
      { weekday: 4, start: "12:00", end: "13:30", subject: "Нечитаемый предмет", weekType: "odd", confidence: 0.91 },
    ],
  });
  equal(result.entries.map(x => [x.weekday, x.start, x.end, x.subject, x.weekType]), [
    [1, "08:30", "10:00", "Детали машин", "odd"],
    [3, "10:15", "11:45", "Теплотехника", "even"],
  ], "photo timetable rows");
  if (!result.warnings.some(x => x.includes("фрагмент-основание"))) throw new Error("Missing photo evidence warning");
});

Deno.test("conflicting timetable rows are skipped instead of being imported", () => {
  const profile = {
    sched: { odd: { 1: [{ id: "existing", subj: "Существующая", s: "09:30", e: "10:30", room: "", teacher: "" }] }, even: {} },
  };
  const entry = normalizeScheduleEntries({
    matchedGroup: "24.3",
    groupEvidence: "Заголовок листа: 24.3",
    entries: [{ weekday: 1, start: "10:00", end: "11:00", subject: "Пересечение", weekType: "odd", confidence: 0.99, evidence: "Пн 10:00–11:00" }],
  }, "24.3").entries;
  const result = applyScheduleImport(profile, entry, () => "new-id");
  equal(result, { added: 0, duplicates: 0, conflicts: 1 }, "conflict result");
  equal(profile.sched.odd[1].map(x => x.id), ["existing"], "stored schedule remains unchanged");
});

Deno.test("identical rows are deduplicated and both-week rows go to both buckets", () => {
  const profile: any = { sched: { odd: {}, even: {} } };
  const entries = normalizeScheduleEntries({
    matchedGroup: "24.3",
    groupEvidence: "Заголовок листа: 24.3",
    entries: [{ weekday: 0, start: "09:00", end: "10:00", subject: "Воскресная", weekType: "both", confidence: 0.99, evidence: "Вс 09:00–10:00" }],
  }, "24.3").entries;
  const first = applyScheduleImport(profile, entries, () => "id-1");
  const second = applyScheduleImport(profile, entries, () => "id-2");
  equal(first.added, 2, "both week inserts");
  equal(second.duplicates, 2, "repeat import");
  equal(profile.sched.odd[0].length, 1, "odd Sunday");
  equal(profile.sched.even[0].length, 1, "even Sunday");
});


Deno.test("group normalization supports unrelated university naming conventions", () => {
  equal(normalizeGroupCode("БИ-23"), "би-23", "Cyrillic prefix");
  equal(normalizeGroupCode("БИ 23"), "би-23", "space-separated Cyrillic prefix");
  equal(normalizeGroupCode("ПИб-101"), "пиб-101", "long prefix and three-digit group");
  equal(normalizeGroupCode("ПИб 101"), "пиб-101", "long prefix with spaces");
  equal(normalizeGroupCode("МТ-302"), "мт-302", "technical college group");
  equal(normalizeGroupCode("09.03.03-ИВТ-21"), "09-03-03-ивт-21", "program and group code");
  equal(normalizeGroupCode("09 03 03 / ИВТ 21"), "09-03-03-ивт-21", "program and group punctuation variants");
  equal(normalizeGroupCode("24 ИБО 3"), "24.3", "legacy YarGAU alias");
  equal(normalizeGroupCode("24.3"), "24.3", "legacy numeric alias");
  if (normalizeGroupCode("БИ-23") === normalizeGroupCode("МТ-23")) {
    throw new Error("Different faculties must not collide");
  }
});


Deno.test("schedule validation accepts verified groups from different institutions", () => {
  const cases = [
    { requested: "БИ 23", found: "БИ-23" },
    { requested: "ПИб 101", found: "ПИб-101" },
    { requested: "МТ 302", found: "МТ-302" },
    { requested: "09 03 03 / ИВТ 21", found: "09.03.03-ИВТ-21" },
  ];
  for (const item of cases) {
    const result = normalizeScheduleEntries({
      matchedGroup: item.found,
      groupEvidence: "Заголовок листа: " + item.found,
      entries: [{
        weekday: 1, start: "09:00", end: "10:30", subject: "Проверочная дисциплина",
        group: item.found, weekType: "both", confidence: 0.99,
        evidence: "Пн 09:00–10:30 · Проверочная дисциплина",
      }],
    }, item.requested);
    equal(result.entries.length, 1, "verified group " + item.requested);
  }
  const neighbor = normalizeScheduleEntries({
    matchedGroup: "МТ-303",
    groupEvidence: "Заголовок листа: МТ-303",
    entries: [{
      weekday: 1, start: "09:00", end: "10:30", subject: "Чужая дисциплина",
      group: "МТ-303", confidence: 0.99, evidence: "Пн 09:00–10:30",
    }],
  }, "МТ-302");
  equal(neighbor.entries.length, 0, "neighboring group must be rejected");
});

import {matrixChoices,readColumn,reviewPhoto} from "../supabase/functions/myday-bot/timetable.ts";
import {reviewPage} from "../supabase/functions/myday-bot/review.ts";

Deno.test("Merged groups keep subgroups, blank slots and alternating weeks independent",()=>{
  const text="ЛИСТ: Факультет\nЯрославский ГАУ\nГруппа\tГруппа\t24-ИБО3\t24-ИБО3\nПодгруппа\tПодгруппа\tа\tб\nПОНЕДЕЛЬНИК\t2 пара\tФизика Л (А. Б.) К-2\tХимия\nПОНЕДЕЛЬНИК\t2 пара\t\tАлгебра";
  const choices=matrixChoices(text);
  equal(choices.length,2,"subgroups");
  const a=readColumn(choices[0]).entries;
  equal(a.map(e=>[e.start,e.room,e.weekType]),[["10:10","К-2","even"]],"blank not filled");
  equal(readColumn(choices[1]).entries.map(e=>e.weekType),["even","odd"],"order");
  equal(readColumn({...choices[0],yar:false}).entries.length,0,"no implicit bells");
});
Deno.test("Independent photo checks flag discrepancies without inventing lessons",()=>{
  const row={weekday:0,start:"9:00",end:"10:00",subject:"Лекция",weekType:"верхняя",room:"15",evidence:"9:00 Лекция",confidence:.98};
  const out=reviewPhoto({schedule:[row,row]},{slots:[{...row,room:"16"},{...row,weekday:4}]});
  equal(out.entries.length,1,"duplicates");
  equal(out.entries[0].confidence<.75,true,"different rooms");
  equal(out.warnings.some(w=>w.includes("пропуск")),true,"missing slot");
  equal(reviewPhoto({schedule:[{...row,group:"A"},{...row,group:"B"}]}).entries.length,0,"mixed groups");
  const profile={sched:{odd:{},even:{}}};
  const page=reviewPage({entries:out.entries,token:"abc",sourceName:"<x>"},profile);
  equal(page.text.includes("Вс 09:00"),true,"Sunday");
  equal(page.text.includes("&lt;x&gt;"),true,"Telegram escaping");
  equal(profile.sched.even,{},"preview is read-only");
});
