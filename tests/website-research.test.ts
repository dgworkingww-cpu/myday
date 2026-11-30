import { researchWebsite } from "../supabase/functions/myday-bot/website-research.ts";

Deno.test("website research still searches for timetable files when a landing page is supplied", async () => {
  const originalFetch = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = new URL(String(input));
    calls.push(url.toString());
    if (url.hostname === "html.duckduckgo.com") {
      return new Response(
        '<a class="result__a" href="https://schedule.example.org/files/schedule.xlsx">Расписание занятий 24.3</a>',
        { headers: { "content-type": "text/html; charset=utf-8" } },
      );
    }
    if (url.hostname === "school.example.org") {
      return new Response("<html><body>Страница университета без прямой ссылки на файл.</body></html>", {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    if (url.hostname === "schedule.example.org") {
      return new Response("mock-xlsx-content", {
        headers: { "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
      });
    }
    throw new Error("Unexpected URL: " + url.toString());
  }) as typeof fetch;

  try {
    const resources = await researchWebsite(
      "school.example.org 24.3 расписание занятий",
      "https://school.example.org/schedule",
    );
    if (!calls.some(url => url.startsWith("https://html.duckduckgo.com/html/"))) {
      throw new Error("Search engine was not queried for a preferred landing page.");
    }
    if (!resources.some(resource => resource.filename === "schedule.xlsx")) {
      throw new Error("A timetable file discovered by search was not included in the resources.");
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});
