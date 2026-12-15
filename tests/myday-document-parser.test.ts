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

Deno.test("styled empty spreadsheet cells never consume the next cell's value", async()=>{
  const bytes=zipSync({"xl/worksheets/sheet1.xml":strToU8('<worksheet><row r="1"><c r="A1" s="1"/><c r="B1" t="inlineStr"><is><t>Время</t></is></c><c r="C1" s="4"/><c r="D1" t="inlineStr"><is><t>Физика</t></is></c></row></worksheet>')});
  const result=await extractScheduleDocument(bytes,"test.xlsx");
  if(!result.text.includes("\tВремя\t\tФизика"))throw Error("Excel column shift");
});
