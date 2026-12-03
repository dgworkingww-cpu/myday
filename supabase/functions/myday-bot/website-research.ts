// Public website research for MYDAY. Fetches pages and linked study documents without credentials.
const MAX_BYTES = 20 * 1024 * 1024;
function safePublicUrl(raw: string, base?: string): URL | null {
  try {
    const url = new URL(raw, base);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    if (url.username || url.password || !host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") ||
      host.includes(":") || /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) ||
      /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2[0-9]|3[01])\.)/.test(host)) return null;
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
  const initialUrl = safePublicUrl(url.toString());
  if (!initialUrl) throw new Error("Unsafe URL");
  let current: URL = initialUrl;
  let response: Response | null = null;
  for (let hop = 0; hop <= 5; hop++) {
    response = await fetch(current.toString(), {
      redirect: "manual",
      headers: { "User-Agent": "MYDAY study assistant/1.0", "Accept": "text/html,application/xhtml+xml,*/*" },
      signal: AbortSignal.timeout(18000),
    });
    if (![301, 302, 303, 307, 308].includes(response.status)) break;
    const redirectLocation: string | null = response.headers.get("location");
    await response.body?.cancel();
    const nextUrl: URL | null = redirectLocation ? safePublicUrl(redirectLocation, current.toString()) : null;
    if (!nextUrl) throw new Error("Unsafe redirect");
    current = nextUrl;
    response = null;
  }
  if (!response) throw new Error("Too many redirects");
  if (!response.ok) throw new Error("HTTP " + response.status);
  const type = response.headers.get("content-type") || "";
  const reader = response.body?.getReader();
  if (!reader) return { url: current.toString(), type, bytes: new Uint8Array() };
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    total += part.value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      throw new Error("Resource exceeds 20 MB");
    }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return { url: current.toString(), type, bytes };
}

export async function fetchWebsiteResource(rawUrl: string) {
  const url = safePublicUrl(rawUrl);
  if (!url) throw new Error("Недопустимая публичная ссылка");
  const file = await fetchText(url);
  const finalUrl = new URL(file.url);
  const filename = decodeURIComponent(finalUrl.pathname.split("/").pop() || "document");
  return { url: file.url, filename, mime: file.type || "application/octet-stream", bytes: file.bytes };
}

export async function researchWebsite(query: string, preferredUrl = "") {
  const urls: URL[] = [];
  if (preferredUrl) {
    const direct = safePublicUrl(preferredUrl);
    if (direct) urls.push(direct);
  }
  {
    // Search as well as opening a preferred landing page: university timetable links
    // are often published on a second page or a separate document host.
    const searchUrl = new URL("https://html.duckduckgo.com/html/");
    searchUrl.searchParams.set("q", query);
    const addSearchResults = (html: string) => {
      // Search engines change markup frequently. Extract result anchors without
      // depending on the order of class/href attributes or quote style.
      for (const match of html.matchAll(/<a\b([^>]*?)href\s*=\s*(["'])(.*?)\2([^>]*)>/gis)) {
        const attrs = match[1] + " " + match[4];
        if (!/(result__a|result|b_algo|organic)/i.test(attrs)) continue;
        const href = decodeHtml(match[3]);
        let candidate = href;
        try { const u = new URL(href); candidate = u.searchParams.get("uddg") || u.searchParams.get("url") || href; } catch { /* relative result links are ignored */ }
        const parsed = safePublicUrl(candidate);
        if (parsed && !/duckduckgo|bing\.com|google\./i.test(parsed.hostname) &&
          !urls.some((x) => x.hostname === parsed.hostname && x.pathname === parsed.pathname)) urls.push(parsed);
        if (urls.length >= 8) break;
      }
    };
    try {
      const result = await fetchText(searchUrl);
      addSearchResults(new TextDecoder().decode(result.bytes));
    } catch (error) { console.warn("MYDAY DuckDuckGo search unavailable:", error); }
    // A second independent search source helps when a university blocks or changes
    // DuckDuckGo's HTML response.
    if (urls.length < 2) {
      try {
        const bing = new URL("https://www.bing.com/search");
        bing.searchParams.set("q", query);
        const result = await fetchText(bing);
        addSearchResults(new TextDecoder().decode(result.bytes));
      } catch (error) { console.warn("MYDAY Bing search unavailable:", error); }
    }
  }
  const resources: Array<{url:string; filename:string; mime:string; bytes:Uint8Array}> = [];
  const seen = new Set<string>();
  for (const pageUrl of urls.slice(0, 6)) {
    if (resources.length >= 32) break;
    try {
      const page = await fetchText(pageUrl);
      const type = page.type.toLowerCase();
      const path = new URL(page.url).pathname;
      const ext = path.split(".").pop()?.toLowerCase() || "";
      if (/(pdf|spreadsheet|excel|wordprocessingml|msword|text\/csv)/.test(type) || ["pdf","xlsx","xlsm","xlsb","xls","docx","doc","csv","tsv","pptx","odt","rtf","txt"].includes(ext)) {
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
      const linkedResources = [...html.matchAll(/<a\b([^>]*?)href\s*=\s*(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi)]
        .map((match) => {
          const attrs = match[1] + " " + match[4];
          const label = (htmlText(match[5]) + " " + (attrs.match(/\b(?:title|aria-label|download)=["']([^"']+)["']/i)?.[1] || "")).slice(0,300);
          const link = safePublicUrl(decodeHtml(match[3]), page.url);
          if (!link) return null;
          const pathAndLabel = (label + " " + link.pathname).toLocaleLowerCase("ru");
          const hasDocumentExtension = /\.(?:pdf|xlsx|xlsm|xlsb|xls|docx|doc|csv|tsv|odt|pptx|rtf|jpg|jpeg|png|webp)(?:$|[?#])/i.test(link.pathname + link.search);
          const scheduleRoute = /распис|schedule|timetable|учебн|групп|занят/i.test(pathAndLabel);
          const downloadAttribute = /\bdownload\b/i.test(attrs);
          const dataResource = /\b(?:data-url|data-href|data-file|data-download)=["'][^"']+/i.test(attrs);
          if (!hasDocumentExtension && !scheduleRoute && !downloadAttribute && !dataResource) return null;
          let score = 0;
          if (/расписание учебных занятий|расписание занятий|учебное расписание/.test(pathAndLabel)) score += 35;
          if (/очная форма|очно форма|для очной/.test(pathAndLabel)) score += 25;
          if (/2026.?2027|26.?27/.test(pathAndLabel)) score += 18;
          if (/\.(?:xlsx?|xlsm)(?:$|[?#])/i.test(link.pathname + link.search)) score += 22;
          if (/электронное расписание|schedule-public|timetable/.test(pathAndLabel)) score += 18;
          if (/промежуточн|аттестаци|консультац|практик/.test(pathAndLabel)) score -= 45;
          if (/\b(?:download|скачать|файл|документ)\b/i.test(label + " " + attrs)) score += 12;
          if (/\.(?:pdf|docx?|xlsx?|xlsm|csv|tsv)$/i.test(link.pathname)) score += 8;
          return { link, score };
        })
        .filter((item): item is {link:URL;score:number} => !!item)
        .sort((a,b) => b.score - a.score);
      const embeddedFrames = [...html.matchAll(/<(?:iframe|frame)\b[^>]*src=["']([^"']+)["']/gi)]
        .map((m) => safePublicUrl(decodeHtml(m[1]), page.url))
        .filter((x): x is URL => !!x);
      const imageLinks = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => {
        const tag = m[0];
        const src = tag.match(/\b(?:src|data-src|data-original)=["']([^"']+)["']/i)?.[1];
        const alt = tag.match(/\b(?:alt|title)=["']([^"']+)["']/i)?.[1] || "";
        const link = src ? safePublicUrl(decodeHtml(src), page.url) : null;
        return link ? {link,alt} : null;
      }).filter((x): x is {link:URL;alt:string} => !!x);
      // Some university portals put the actual file URL in data-* attributes,
      // script-generated JSON, or absolute URLs rather than normal anchors.
      const hiddenUrls = [...html.matchAll(/(?:https?:\/\/[^"'\s<>]+|(?:href|src|url|file|downloadUrl)\s*[:=]\s*["']([^"'<>]+))/gi)]
        .map((m) => decodeHtml(m[1] || m[0]).replace(/\\u0026/gi, "&"))
        .map((value) => safePublicUrl(value, page.url))
        .filter((x): x is URL => !!x && /\.(?:pdf|xlsx?|xlsm|docx?|csv|tsv|odt|pptx|rtf)(?:$|[?#])/i.test(x.pathname + x.search));
      const candidates = [
        ...linkedResources.slice(0, 10).map((x) => ({link:x.link,kind:"document"})),
        ...embeddedFrames.slice(0, 2).map((link) => ({link,kind:"page"})),
        ...imageLinks.slice(0, 4).map((x) => ({link:x.link,kind:"image"})),
        ...hiddenUrls.slice(0, 8).map((link) => ({link,kind:"document"}))
      ];
      for (const item of candidates) {
        if (resources.length >= 32) break;
        const { link } = item;
        if (seen.has(link.toString())) continue;
        seen.add(link.toString());
        try {
          const file = await fetchText(link);
          const finalUrl = new URL(file.url);
          const ext = finalUrl.pathname.split(".").pop()?.toLowerCase() || "";
          const mime = file.type.toLowerCase();
          const isImage = mime.startsWith("image/") || ["jpg","jpeg","png","webp","tif","tiff","bmp"].includes(ext);
          const filename = finalUrl.pathname.split("/").pop() || (isImage ? "schedule-image.jpg" : "document");
          resources.push({url:file.url,filename,mime:file.type,bytes:file.bytes});
        } catch { /* inaccessible link: continue with other resources */ }
      }
    } catch (error) { console.warn("MYDAY page fetch failed:", pageUrl.toString(), error); }
  }
  // Put actual timetable files before generic landing pages so the caller's
  // analysis budget is spent on the most useful material first.
  const resourceScore = (item: typeof resources[number]) => {
    const label = (item.filename + " " + item.url).toLocaleLowerCase("ru");
    let score = 0;
    if (/распис|schedule|timetable|занят|учебн/.test(label)) score += 30;
    if (/\.(?:xlsx?|xlsm|xlsb|csv|tsv)/.test(label)) score += 18;
    if (/\.(?:pdf|docx?|odt|rtf)/.test(label)) score += 12;
    if (/\.(?:jpe?g|png|webp|tiff?)/.test(label) || item.mime.startsWith("image/")) score += 8;
    if (/website\.html$/.test(item.filename)) score -= 8;
    return score;
  };
  resources.sort((a, b) => resourceScore(b) - resourceScore(a));
  return resources.slice(0, 32);
}
