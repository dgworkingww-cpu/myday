import { strFromU8, unzipSync } from "npm:fflate@0.8.2";
import * as XLSX from "npm:xlsx@0.18.5";

const MAX_ZIP_UNCOMPRESSED_BYTES = 128 * 1024 * 1024;

// unzipSync decompresses the whole archive into memory at once, so the 20 MB
// input cap does not bound the decompressed size. Scan the ZIP central
// directory first and refuse archives whose declared contents exceed the
// budget (zip-bomb guard); ZIP64-sized fields overflow past the cap anyway.
function zipUncompressedBudget(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const minEocd = Math.max(0, bytes.byteLength - 22 - 65557);
  for (let i = bytes.byteLength - 22; i >= minEocd; i--) {
    if (view.getUint32(i, true) !== 0x06054b50) continue;
    const entries = view.getUint16(i + 10, true);
    const cdSize = view.getUint32(i + 12, true);
    const cdOffset = view.getUint32(i + 16, true);
    if (entries > 4096 || cdOffset + cdSize > bytes.byteLength) return Number.POSITIVE_INFINITY;
    let total = 0;
    let pointer = cdOffset;
    for (let n = 0; n < entries && pointer + 46 <= bytes.byteLength; n++) {
      if (view.getUint32(pointer, true) !== 0x02014b50) return Number.POSITIVE_INFINITY;
      total += view.getUint32(pointer + 24, true);
      pointer += 46 + view.getUint16(pointer + 28, true) + view.getUint16(pointer + 30, true) + view.getUint16(pointer + 32, true);
    }
    return total;
  }
  return Number.POSITIVE_INFINITY;
}

function unzipBounded(bytes: Uint8Array): Record<string, Uint8Array> {
  if (zipUncompressedBudget(bytes) > MAX_ZIP_UNCOMPRESSED_BYTES) {
    throw new Error("Файл слишком плотно упакован. Уменьшите документ или отправьте его по частям.");
  }
  return unzipSync(bytes);
}

export type ExtractedScheduleDocument = {
  text: string;
  format: string;
  warnings: string[];
};

function decodeXml(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_m, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}

function wordXmlToText(xml: string): string {
  return decodeXml(xml
    .replace(/<w:tab\b[^>]*\/?\s*>/g, "\t")
    .replace(/<w:br\b[^>]*\/?\s*>/g, "\n")
    .replace(/<\/w:(?:p|tr|tc)>/g, "\n")
    .replace(/<[^>]+>/g, " "))
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function xlsxToText(bytes: Uint8Array): { text: string; warnings: string[] } {
  const files = unzipBounded(bytes);
  const warnings: string[] = [];
  const xml = (path: string) => files[path] ? strFromU8(files[path]) : "";
  const attr = (source: string, name: string) => source.match(new RegExp("\\b" + name + "=\"([^\"]*)\""))?.[1] || "";
  const sharedXml = xml("xl/sharedStrings.xml");
  const sharedStrings = [...sharedXml.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((m) =>
    [...m[1].matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((x) => decodeXml(x[1])).join("")
  );

  // Resolve sheet names through workbook relationships; sheet order is not always file order.
  const relTargets = new Map<string, string>();
  for (const match of xml("xl/_rels/workbook.xml.rels").matchAll(/<Relationship\b([^>]*)\/?>/g)) {
    const id = attr(match[1], "Id");
    let target = attr(match[1], "Target").replace(/^\//, "");
    if (target.startsWith("xl/")) target = target.slice(3);
    else if (!target.startsWith("worksheets/")) target = "worksheets/" + target;
    if (id && target) relTargets.set(id, "xl/" + target);
  }
  const workbookSheets = [...xml("xl/workbook.xml").matchAll(/<sheet\b([^>]*)\/?>/g)].map((m, i) => ({
    name: decodeXml(attr(m[1], "name")) || "Лист " + (i + 1),
    path: relTargets.get(attr(m[1], "r:id")) || "xl/worksheets/sheet" + (i + 1) + ".xml"
  })).filter((x) => !!files[x.path]);
  const sheets = workbookSheets.length ? workbookSheets : Object.keys(files)
    .filter((name) => /^xl\/worksheets\/sheet\d+\.xml$/.test(name))
    .sort((x, y) => Number(x.match(/sheet(\d+)/)?.[1] || 0) - Number(y.match(/sheet(\d+)/)?.[1] || 0))
    .map((path, i) => ({ name: "Лист " + (i + 1), path }));

  const colIndex = (letters: string) => {
    let n = 0;
    for (const char of letters.toUpperCase()) n = n * 26 + char.charCodeAt(0) - 64;
    return n - 1;
  };
  const cellRef = (ref: string) => {
    const m = ref.match(/^([A-Z]+)(\d+)$/i);
    return m ? { col: colIndex(m[1]), row: Number(m[2]) } : null;
  };
  const chunks: string[] = [];
  for (const sheet of sheets.slice(0, 30)) {
    const sheetXml = xml(sheet.path);
    const grid = new Map<number, Map<number, string>>();
    for (const rowMatch of sheetXml.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>/g)) {
      const rowFallback = Number(attr(rowMatch[1], "r")) || 0;
      for (const cellMatch of rowMatch[2].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>|<c\b([^>]*)\/>/g)) {
        const attrs = cellMatch[1] || cellMatch[3] || "";
        const body = cellMatch[2] || "";
        const ref = cellRef(attr(attrs, "r"));
        if (!ref || ref.col < 0 || ref.col > 250) continue;
        const row = ref.row || rowFallback;
        if (!row) continue;
        const type = attr(attrs, "t");
        const value = body.match(/<v\b[^>]*>([\s\S]*?)<\/v>/)?.[1] ?? "";
        let text = "";
        if (type === "s" && value !== "") text = sharedStrings[Number(value)] || "";
        else if (type === "inlineStr") text = [...body.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((x) => decodeXml(x[1])).join("");
        else if (type === "str") text = decodeXml(value);
        else if (value !== "") {
          const number = Number(value);
          text = Number.isFinite(number) && number >= 0 && number < 1 && /\./.test(value)
            ? (() => { const mins = Math.round(number * 1440); return String(Math.floor(mins / 60)).padStart(2, "0") + ":" + String(mins % 60).padStart(2, "0"); })()
            : decodeXml(value);
        }
        if (text) {
          if (!grid.has(row)) grid.set(row, new Map());
          grid.get(row)!.set(ref.col, text);
        }
      }
    }

    // Repeat merged-cell labels across their ranges so group/day headers survive extraction.
    let mergeCount = 0;
    for (const merge of sheetXml.matchAll(/<mergeCell\b[^>]*\bref="([A-Z]+\d+):([A-Z]+\d+)"[^>]*\/?>/g)) {
      const start = cellRef(merge[1]), end = cellRef(merge[2]);
      if (!start || !end || end.row - start.row > 250 || end.col - start.col > 80) continue;
      const label = grid.get(start.row)?.get(start.col) || "";
      if (!label) continue;
      for (let row = start.row; row <= end.row; row++) {
        if (!grid.has(row)) grid.set(row, new Map());
        for (let col = start.col; col <= end.col; col++) {
          const cells = grid.get(row)!;
          if (!cells.has(col)) cells.set(col, label);
        }
      }
      mergeCount++;
    }

    const rows = [...grid.keys()].sort((x, y) => x - y).map((row) => {
      const cells = grid.get(row)!;
      const max = Math.min(250, Math.max(...cells.keys()));
      return Array.from({ length: max + 1 }, (_, col) => cells.get(col) || "").join("\t");
    });
    if (rows.length) chunks.push("ЛИСТ: " + sheet.name + "\n" + rows.join("\n"));
    if (mergeCount) warnings.push(sheet.name + ": сохранены подписи в " + mergeCount + " объединённых диапазонах.");
  }
  if (sheets.length > 30) warnings.push("Обработаны первые 30 листов Excel.");
  return { text: chunks.join("\n\n"), warnings };
}
function pptxToText(bytes: Uint8Array): string {
  const files = unzipBounded(bytes);
  const slides = Object.keys(files).filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name)).sort((a, b) => Number(a.match(/slide(\d+)/)?.[1] || 0) - Number(b.match(/slide(\d+)/)?.[1] || 0));
  return slides.slice(0, 100).map((path, i) => {
    const xml = strFromU8(files[path]);
    const text = [...xml.matchAll(/<a:t\b[^>]*>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1])).join(' ');
    return text.trim() ? 'СЛАЙД ' + (i + 1) + '\n' + text.trim() : '';
  }).filter(Boolean).join('\n\n');
}
function decodeText(bytes: Uint8Array): string {
  let value = new TextDecoder("utf-8").decode(bytes).replace(/^\uFEFF/, "");
  if ((value.match(/�/g) || []).length > 5) {
    try { value = new TextDecoder("windows-1251").decode(bytes); } catch { /* UTF-8 fallback */ }
  }
  return value;
}

export async function extractScheduleDocument(
  bytes: Uint8Array,
  filename: string,
  mime = "",
): Promise<ExtractedScheduleDocument> {
  const ext = (filename.split(".").pop() || "").toLowerCase();
  const warnings: string[] = [];
  if (bytes.byteLength === 0) throw new Error("Файл пустой.");
  if (bytes.byteLength > 20 * 1024 * 1024) throw new Error("Файл больше 20 МБ. Telegram Bot API не позволяет боту скачать его для автоматического сжатия. Отправь файл как фото/сжатый документ или раздели на части.");

  if (["txt", "csv", "tsv", "json", "md", "log", "yaml", "yml"].includes(ext) || /^text\/(plain|csv|tab-separated-values|markdown)/i.test(mime)) {
    const text = decodeText(bytes);
    if (!text.trim()) throw new Error("В текстовом файле нет содержимого.");
    return { text: text.slice(0, 45000), format: ext || "text", warnings };
  }

  if (["xlsx", "xlsm"].includes(ext) || /spreadsheetml|excel.sheet/i.test(mime)) {
    const workbook = xlsxToText(bytes);
    if (!workbook.text.trim()) throw new Error("В Excel-файле не найдены заполненные ячейки.");
    return { text: workbook.text.slice(0, 90000), format: "Excel", warnings: workbook.warnings };
  }
  if (["xls", "xlsb"].includes(ext) || /application\/vnd\.ms-excel/i.test(mime)) {
    // The XLSX parser above intentionally handles OOXML workbooks itself so it can
    // preserve merged cells. Legacy BIFF/XLS and XLSB need a dedicated reader.
    const book = XLSX.read(bytes, { type: "array", cellDates: true, dense: false });
    const chunks = book.SheetNames.slice(0, 30).map((name) => {
      const sheet = book.Sheets[name];
      return "ЛИСТ: " + name + "\n" + XLSX.utils.sheet_to_csv(sheet, { FS: "\t", RS: "\n", blankrows: false });
    }).filter((part) => part.trim());
    if (!chunks.length) throw new Error("В Excel-файле не найдены заполненные ячейки.");
    if (book.SheetNames.length > 30) warnings.push("Обработаны первые 30 листов Excel.");
    return { text: chunks.join("\n\n").slice(0, 90000), format: ext.toUpperCase(), warnings };
  }
  if (ext === "pptx" || /presentationml\.presentation/i.test(mime)) {
    const text = pptxToText(bytes);
    if (!text.trim()) throw new Error("В презентации не найден текст на слайдах.");
    return { text: text.slice(0, 45000), format: "PowerPoint", warnings: [] };
  }
  if (ext === "html" || ext === "htm" || /text\/html/i.test(mime)) {
    const raw = decodeText(bytes).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ").replace(/<\/(td|th)\s*>/gi, "\t").replace(/<\/(p|div|li|tr|h[1-6])\s*>/gi, "\n").replace(/<[^>]+>/g, " ");
    const text = decodeXml(raw).replace(/&nbsp;/g, " ").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    if (!text) throw new Error("В HTML-файле не найден текст.");
    return { text: text.slice(0, 45000), format: "HTML", warnings: [] };
  }
  if (ext === "xml" || ext === "rtf") {
    let text = decodeText(bytes);
    if (ext === "rtf") text = text.replace(/\\\\'[0-9a-f]{2}/gi, " ").replace(/\\\\[a-z]+-?\d* ?/gi, " ").replace(/[{}]/g, " ");
    else text = text.replace(/<[^>]+>/g, " ");
    text = decodeXml(text).replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    if (!text) throw new Error("В файле не найден читаемый текст.");
    return { text: text.slice(0, 45000), format: ext.toUpperCase(), warnings: [] };
  }
  if (["jpg", "jpeg", "png", "webp", "tif", "tiff", "bmp"].includes(ext) || /^image\//i.test(mime)) {
    const base = (Deno.env.get("SUPABASE_URL") || "").replace(/\/+$/, "");
    const secret = Deno.env.get("MYDAY_WEBHOOK_SECRET") || "";
    if (!base || !secret) throw new Error("Не настроен внутренний сервис распознавания изображений.");
    const body = new ArrayBuffer(bytes.byteLength); new Uint8Array(body).set(bytes);
    const response = await fetch(base + "/functions/v1/myday-pdf-parser", { method: "POST", headers: { "Content-Type": mime || "image/jpeg", "x-myday-internal-secret": secret, "x-myday-filename": encodeURIComponent(filename) }, body });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result?.text) throw new Error(String(result?.error || "Не удалось распознать изображение."));
    return { text: String(result.text).slice(0, 45000), format: "Изображение/OCR", warnings: Array.isArray(result.warnings) ? result.warnings : [] };
  }
  if (ext === "docx" || /wordprocessingml\.document/i.test(mime)) {
    const files = unzipBounded(bytes);
    const document = files["word/document.xml"];
    if (!document) throw new Error("В DOCX не найден основной текст документа.");
    const text = wordXmlToText(strFromU8(document));
    if (!text) throw new Error("В DOCX не найден текст. Возможно, это документ со сканами или изображениями.");
    return { text: text.slice(0, 45000), format: "Word DOCX", warnings };
  }

  if (ext === "odt" || /opendocument\.text/i.test(mime)) {
    const files = unzipBounded(bytes);
    const content = files["content.xml"];
    if (!content) throw new Error("В ODT не найден текст документа.");
    const text = wordXmlToText(strFromU8(content).replace(/<text:/g, "<w:").replace(/<\/text:/g, "</w:"));
    if (!text) throw new Error("В ODT не найден текст.");
    return { text: text.slice(0, 45000), format: "OpenDocument", warnings };
  }

  if (ext === "pdf" || /application\/pdf/i.test(mime)) {
    // PDF.js is isolated in its own Edge Function to keep the main bot bundle below Supabase's upload limit.
    const base = (Deno.env.get("SUPABASE_URL") || "").replace(/\/+$/, "");
    const secret = Deno.env.get("MYDAY_WEBHOOK_SECRET") || "";
    if (!base || !secret) throw new Error("Не настроен внутренний сервис обработки PDF.");
    const pdfBody = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(pdfBody).set(bytes);
    const response = await fetch(base + "/functions/v1/myday-pdf-parser", {
      method: "POST",
      headers: { "Content-Type": "application/pdf", "x-myday-internal-secret": secret, "x-myday-filename": encodeURIComponent(filename) },
      body: pdfBody,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result?.text) throw new Error(String(result?.error || "Не удалось извлечь текст из PDF."));
    return { text: String(result.text).slice(0, 45000), format: "PDF", warnings: Array.isArray(result.warnings) ? result.warnings : warnings };
  }

  if (ext === "doc") throw new Error("Старый формат DOC не поддерживается напрямую. Сохрани документ как DOCX или PDF и отправь ещё раз.");
  throw new Error("Формат файла не поддерживается. Отправь PDF, DOCX, PPTX, XLSX, XLSM, CSV, TSV, TXT, MD, JSON, HTML, XML, RTF, ODT или изображение. Старый XLS сначала сохрани как XLSX.");
}
