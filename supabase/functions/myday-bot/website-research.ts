// Public website research for MYDAY. Fetches pages and linked study documents without credentials.
const MAX_BYTES = 20 * 1024 * 1024;
function safePublicUrl(raw: string, base?: string): URL | null {
  try {
    const url = new URL(raw, base);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    if (!host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") ||
      /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(host) ||
      host === "::1" || host.startsWith("fc") || host.startsWith("fd")) return null;
    return url;
  } catch { return null; }
}
function decodeHtml(value: string) {
  return value.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_m, n) => String.fromCodePoint(parseInt(n, 16)));
}
function htmlText(html: string) {
  return decodeHtml(html.replace(/<(script|style|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(td|th)\s*>/gi, " | ").replace(/<\/(tr|p|div|li|h[1-6]|section)\s*>/gi, "\n")
    .replace(/<br\s*\/?\s*>/gi, "\n").replace(/<[^>]+>/g, " "))
    .replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
async function fetchText(url: URL) {
  const response = await fetch(url.toString(), { redirect: "follow", headers: { "User-Agent": "MYDAY study assistant/1.0", "Accept": "text/html,application/xhtml+xml,*/*" }, signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const finalUrl = safePublicUrl(response.url || url.toString());
  if (!finalUrl) throw new Error("Unsafe redirect");
  const type = response.headers.get("content-type") || "";
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength > MAX_BYTES) throw new Error("Resource exceeds 20 MB");
  return { url: finalUrl.toString(), type, bytes };
}
export async function researchWebsite(query: string, preferredUrl = "") {
  const urls: URL[] = [];
  if (preferredUrl) {
    const direct = safePublicUrl(preferredUrl);
    if (direct) urls.push(direct);
  }
  if (!urls.length || !preferredUrl) {
    const searchUrl = new URL("https://html.duckduckgo.com/html/");
    searchUrl.searchParams.set("q", query);
    try {
      const result = await fetchText(searchUrl);
      const html = new TextDecoder().decode(result.bytes);
      for (const match of html.matchAll(/<a\b[^>]*class="[^"]*result__a[^"]*"[^>]*href="([^"]+)"[^>]*>/gi)) {
        const href = decodeHtml(match[1]);
        let candidate = href;
        try { const u = new URL(href); candidate = u.searchParams.get("uddg") || href; } catch { /* use as-is */ }
        const parsed = safePublicUrl(candidate);
        if (parsed && !urls.some((x) => x.hostname === parsed.hostname && x.pathname === parsed.pathname)) urls.push(parsed);
        if (urls.length >= 5) break;
      }
    } catch (error) { console.warn("MYDAY web search unavailable:", error); }
  }
  const resources: Array<{url:string; filename:string; mime:string; bytes:Uint8Array}> = [];
  const seen = new Set<string>();
  for (const pageUrl of urls.slice(0, 4)) {
    try {
      const page = await fetchText(pageUrl);
      const type = page.type.toLowerCase();
      const path = new URL(page.url).pathname;
      const ext = path.split(".").pop()?.toLowerCase() || "";
      if (/(pdf|spreadsheet|excel|wordprocessingml|msword|text\/csv)/.test(type) || ["pdf","xlsx","xls","docx","doc","csv","txt"].includes(ext)) {
        if (!seen.has(page.url)) {
          seen.add(page.url);
          resources.push({url:page.url,filename:path.split("/").pop() || "download."+ext,mime:page.type,bytes:page.bytes});
        }
        continue;
      }
      const html = new TextDecoder().decode(page.bytes);
      if (!seen.has(page.url)) {
        seen.add(page.url);
        resources.push({url:page.url,filename:"website.html",mime:"text/html",bytes:page.bytes});
      }
      const linkedResources = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
        .map((match) => {
          const label = htmlText(match[2]).slice(0,180);
          const link = safePublicUrl(decodeHtml(match[1]), page.url);
          if (!link) return null;
          const pathAndLabel = (label + " " + link.pathname).toLocaleLowerCase("ru");
          const hasDocumentExtension = /\.(?:pdf|xlsx|xls|docx|doc|csv)(?:$|[?#])/i.test(link.pathname + link.search);
          if (!hasDocumentExtension && !/распис|schedule|excel|таблиц/i.test(label)) return null;
          let score = 0;
          if (/расписание учебных занятий|расписание занятий/.test(pathAndLabel)) score += 30;
          if (/очная форма|очно форма|для очной/.test(pathAndLabel)) score += 25;
          if (/2026.?2027|26.?27/.test(pathAndLabel)) score += 18;
          if (/\.xlsx?(?:$|[?#])/.test(link.pathname + link.search)) score += 22;
          if (/электронное расписание|schedule-public/.test(pathAndLabel)) score += 16;
          if (/промежуточн|аттестаци|консультац|практик/.test(pathAndLabel)) score -= 45;
          return { link, score };
        })
        .filter((item): item is {link:URL;score:number} => !!item)
        .sort((a,b) => b.score - a.score);
      for (const item of linkedResources.slice(0, 8)) {
        const { link } = item;
        if (seen.has(link.toString())) continue;
        seen.add(link.toString());
        try {
          const file = await fetchText(link);
          resources.push({url:file.url,filename:new URL(file.url).pathname.split("/").pop() || "document",mime:file.type,bytes:file.bytes});
        } catch { /* inaccessible link: continue with other resources */ }
      }
    } catch (error) { console.warn("MYDAY page fetch failed:", pageUrl.toString(), error); }
  }
  return resources;
}
