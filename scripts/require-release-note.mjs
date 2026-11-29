#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const base = process.env.BASE_SHA || "";
const head = process.env.HEAD_SHA || "";
if (!base || !head) {
  console.log("Release-note policy skipped: this run has no pull-request commit range.");
  process.exit(0);
}

const changed = execFileSync("git", ["diff", "--name-only", base, head], { encoding: "utf8" })
  .split(/\r?\n/).filter(Boolean);
const runtimePrefixes = [
  "index.html", "ocr.html", "apple-ui.js", "schedule-lab.js", "design-system.css",
  "manifest.webmanifest", "sw.js", "supabase/functions/myday-bot/",
  "supabase/functions/myday-reminders/", "supabase/functions/myday-sync/",
  "supabase/functions/myday-document-analyze/"
];
const runtimeChanged = changed.filter((file) => runtimePrefixes.some((prefix) =>
  prefix.endsWith("/") ? file.startsWith(prefix) : file === prefix
));
if (!runtimeChanged.length) {
  console.log("No user-facing runtime files changed; no release announcement is needed.");
  process.exit(0);
}

const addedMigrations = execFileSync("git", ["diff", "--name-only", "--diff-filter=A", base, head, "--", "supabase/migrations/*.sql"], { encoding: "utf8" })
  .split(/\r?\n/).filter(Boolean);
const releaseInsert = /insert\s+into\s+public\.myday_release_updates\s*\(\s*release_id\s*,\s*title\s*,\s*message\s*\)\s*values\s*\(\s*'[^']+'\s*,\s*'((?:''|[^'])*)'\s*,\s*'((?:''|[^'])*)'/is;
const forbidden = /(?:api[\s_-]?key|service[\s_-]?role|access[\s_-]?token|секрет|парол[ья]|исходн(?:ый|ого)\s+код|внутренн(?:яя|ие)\s+информац)/i;
let valid = false;
for (const file of addedMigrations) {
  const source = fs.readFileSync(file, "utf8");
  const match = source.match(releaseInsert);
  if (!match) continue;
  const title = match[1].replace(/''/g, "'").trim();
  const message = match[2].replace(/''/g, "'").trim();
  if (!title || !message || title.length > 140 || message.length > 1200) continue;
  if (forbidden.test(title + " " + message)) continue;
  valid = true;
  break;
}

if (!valid) {
  console.error("Runtime changes need a new SQL migration with a short, user-facing INSERT into public.myday_release_updates.");
  console.error("Do not put code details, secrets, passwords or internal implementation notes in the announcement.");
  console.error("Changed runtime files: " + runtimeChanged.join(", "));
  process.exit(1);
}
console.log("User-facing release announcement found for the runtime changes.");
