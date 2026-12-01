import { mergeProfileChanges } from "../supabase/functions/myday-bot/profile-merge.ts";

function assertEqual(actual: unknown, expected: unknown, label: string) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(label + ": expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

Deno.test("concurrent edits to different fields of the same task are both retained", () => {
  const base = { tasks: [{ id: "t1", title: "Купить продукты", status: 0, due: "2026-12-01" }] };
  const incoming = { tasks: [{ id: "t1", title: "Купить продукты вечером", status: 0, due: "2026-12-01" }] };
  const latest = { tasks: [{ id: "t1", title: "Купить продукты", status: 1, due: "2026-12-01" }] };
  const merged = mergeProfileChanges(latest, incoming, base);
  assertEqual(merged.tasks[0], { id: "t1", title: "Купить продукты вечером", status: 1, due: "2026-12-01" }, "merged task");
});

Deno.test("independent concurrent additions with the same identity do not duplicate records", () => {
  const base = { events: [] as Array<{id: string; title: string}> };
  const incoming = { events: [{ id: "e1", title: "Событие из бота" }] };
  const latest = { events: [{ id: "e1", title: "Событие из приложения" }] };
  const merged = mergeProfileChanges(latest, incoming, base);
  assertEqual(merged.events.length, 1, "event count");
  assertEqual(merged.events[0].title, "Событие из приложения", "latest duplicate wins");
});

Deno.test("concurrent inbox additions are retained once and capped at 300", () => {
  const base = { inbox: [{ text: "base" }] };
  const incoming = { inbox: [{ text: "base" }, { text: "from bot" }] };
  const latest = { inbox: [{ text: "base" }, { text: "from app" }] };
  const merged = mergeProfileChanges(latest, incoming, base);
  assertEqual(merged.inbox.map((x: any) => x.text), ["from bot", "base", "from app"], "merged inbox");

  const fullBase = { inbox: Array.from({ length: 300 }, (_, i) => ({ text: "note-" + i })) };
  const fullIncoming = { inbox: [...fullBase.inbox, { text: "newest" }] };
  const capped = mergeProfileChanges(fullBase, fullIncoming, fullBase);
  assertEqual(capped.inbox.length, 300, "inbox cap");
  assertEqual(capped.inbox[0].text, "newest", "new note first");
});

Deno.test("unrelated profile settings survive a concurrent task update", () => {
  const base = { settings: { theme: "auto", morning: "07:30" }, tasks: [] as unknown[] };
  const incoming = { settings: { theme: "dark", morning: "07:30" }, tasks: [{ id: "t1", title: "Задача" }] };
  const latest = { settings: { theme: "auto", morning: "08:00" }, tasks: [] as unknown[] };
  const merged = mergeProfileChanges(latest, incoming, base);
  assertEqual(merged.settings, { theme: "dark", morning: "08:00" }, "settings merge");
  assertEqual(merged.tasks.length, 1, "task addition");
});

Deno.test("remote deletion wins when the local copy is unchanged", () => {
  const base = { tasks: [{ id: "removed", title: "Remove from bot" }, { id: "keep", title: "Keep" }] };
  const incoming = { tasks: [...base.tasks, { id: "local-add", title: "Local addition" }] };
  const latest = { tasks: [{ id: "keep", title: "Keep" }, { id: "bot-add", title: "Bot addition" }] };
  const merged = mergeProfileChanges(latest, incoming, base);
  assertEqual(merged.tasks.map((task: any) => task.id), ["keep", "bot-add", "local-add"], "remote deletion and independent additions");
});
