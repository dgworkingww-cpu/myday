import { fetchWebsiteResource, researchWebsite } from "../supabase/functions/myday-bot/website-research.ts";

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


Deno.test("website fetch rejects private IP literals before making a request", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return new Response("should not be fetched");
  }) as typeof fetch;
  try {
    let rejected = false;
    try {
      await fetchWebsiteResource("http://127.0.0.1/admin");
    } catch {
      rejected = true;
    }
    if (!rejected || calls !== 0) throw new Error("Private IP literal was not rejected before fetch.");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

Deno.test("website fetch validates every redirect before following it", async () => {
  const originalFetch = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    calls.push(url.toString());
    if (init?.redirect !== "manual") throw new Error("Redirects must be handled manually.");
    return new Response(null, { status: 302, headers: { location: "http://127.0.0.1/admin" } });
  }) as typeof fetch;
  try {
    let rejected = false;
    try {
      await fetchWebsiteResource("https://safe.example.org/timetable.pdf");
    } catch (error) {
      rejected = String(error).includes("Unsafe redirect");
    }
    if (!rejected || calls.length !== 1) throw new Error("Unsafe redirect was followed or not rejected.");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
