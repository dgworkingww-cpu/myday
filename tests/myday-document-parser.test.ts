import { strToU8, zipSync } from "npm:fflate@0.8.2";
// @ts-types="https://cdn.sheetjs.com/xlsx-0.20.3/package/types/index.d.ts"
import * as XLSX from "https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs";
import { extractScheduleDocument } from "../supabase/functions/myday-bot/document-parser.ts";

Deno.test("extracts a regular Word document within the archive limits", async () => {
  const bytes = zipSync({ "word/document.xml": strToU8("<w:p><w:t>Расписание занятий</w:t></w:p>") });
  const result = await extractScheduleDocument(bytes, "schedule.docx");
  if (result.text !== "Расписание занятий") throw new Error("Word document text was not extracted");
});

Deno.test("reads a legacy Excel schedule with the pinned SheetJS version", async () => {
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([["Понедельник", "09:00", "Физика"]]), "Расписание");
  const bytes = new Uint8Array(XLSX.write(book, { type: "array", bookType: "biff8" }));
  const result = await extractScheduleDocument(bytes, "schedule.xls");
  if (!result.text.includes("Понедельник\t09:00\tФизика")) throw new Error("Legacy Excel schedule was not extracted");
});

Deno.test("declines an office document above the archive entry limit", async () => {
  const entries = Object.fromEntries(Array.from({ length: 4097 }, (_, index) =>
    ["word/media/attachment-" + index, new Uint8Array()]));
  try {
    await extractScheduleDocument(zipSync(entries), "attachments.docx");
  } catch (error) {
    if (error instanceof Error && error.message.includes("Распакованный документ слишком большой")) return;
    throw error;
  }
  throw new Error("Document exceeded the allowed number of archive entries");
});
