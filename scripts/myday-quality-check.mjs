#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const errors = [];
const read = (file) => {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) {
    errors.push("Missing required file: " + file);
    return "";
  }
  return fs.readFileSync(full, "utf8");
};
const exists = (file) => fs.existsSync(path.join(root, file));

const required = [
  "index.html", "ocr.html", "design-system.css", "apple-ui.js",
  "schedule-lab.js", "backend-config.js", "manifest.webmanifest", "sw.js",
  "supabase/config.toml", "supabase/functions/myday-bot/index.ts",
  "supabase/functions/myday-bot/assistant-intents.ts",
  "supabase/functions/myday-bot/website-research.ts",
  "supabase/functions/myday-bot/document-parser.ts",
  "supabase/functions/myday-reminders/index.ts",
  "supabase/functions/myday-reminders/schedule-digests.ts",
  "supabase/functions/myday-reminders/release-notifications.ts",
  "supabase/functions/myday-reminders/release-dispatch.ts",
  "supabase/migrations/010_myday_release_notifications.sql",
  "supabase/functions/myday-sync/index.ts",
  "supabase/functions/myday-document-analyze/index.ts",
  "supabase/functions/myday-pdf-parser/index.ts",
  "tests/myday-bot-intents.test.ts",
  "tests/myday-schedule-digests.test.ts",
  "tests/myday-release-notifications.test.ts",
  "tests/myday-release-dispatch.test.ts",
  "scripts/require-release-note.mjs",
];
for (const file of required) read(file);

const config = read("supabase/config.toml");
for (const match of config.matchAll(/^\[functions\.([a-z0-9-]+)\]\s*$/gm)) {
  const functionName = match[1];
  if (!exists("supabase/functions/" + functionName + "/index.ts")) {
    errors.push("Configured Supabase function has no entry point: " + functionName);
  }
}

const migrationsDir = path.join(root, "supabase/migrations");
if (fs.existsSync(migrationsDir)) {
  const migrations = fs.readdirSync(migrationsDir)
    .filter((name) => /^\d{3}_.+\.sql$/.test(name))
    .map((name) => Number(name.slice(0, 3)))
    .sort((a, b) => a - b);
  for (let i = 0; i < migrations.length; i++) {
    if (migrations[i] !== i + 1) {
      errors.push("Database migration sequence has a gap or duplicate near " + String(i + 1).padStart(3, "0"));
      break;
    }
  }
}

const bot = read("supabase/functions/myday-bot/index.ts");
for (const importPath of bot.matchAll(/^import\s+.+?from\s+["'](.+?)["'];?$/gm)) {
  const target = path.resolve(root, "supabase/functions/myday-bot", importPath[1]);
  if (!fs.existsSync(target)) errors.push("Broken MYDAY bot import: " + importPath[1]);
}
for (const requiredToken of [
  "normalizeGroupCorrection", "isWebsiteResearchRequest",
  "websiteContext", "saveProfile", "myday_bot_updates",
  "MYDAY_WEBHOOK_SECRET"
]) {
  if (!bot.includes(requiredToken)) errors.push("Bot reliability contract missing: " + requiredToken);
}

const releaseMigration = read("supabase/migrations/010_myday_release_notifications.sql");
for (const contract of ["myday_release_updates", "myday_release_deliveries", "myday_claim_release_deliveries", "myday_finish_release_delivery"]) {
  if (!releaseMigration.includes(contract)) errors.push("Release notification migration contract missing: " + contract);
}
const releaseFormatter = read("supabase/functions/myday-reminders/release-notifications.ts");
if (!releaseFormatter.includes("Обновление MYDAY")) errors.push("User-facing release announcement header is missing");
const backendConfig = read("backend-config.js");
for (const secretPattern of [
  /TELEGRAM_BOT_TOKEN\s*[:=]/i,
  /SUPABASE_SERVICE_ROLE_KEY\s*[:=]/i,
  /GROQ_API_KEY\s*[:=]/i,
  /OPENAI_API_KEY\s*[:=]/i
]) {
  if (secretPattern.test(backendConfig)) errors.push("A server secret appears in backend-config.js");
}

const workflowFiles = [
  ".github/workflows/myday-bot-checks.yml",
  ".github/workflows/frontend-checks.yml",
  ".github/workflows/deploy-myday-backend.yml"
];
for (const file of workflowFiles) {
  const workflow = read(file);
  for (const match of workflow.matchAll(/(?:node|deno)\s+(?:test|check)?\s*(tests\/[\w./-]+|scripts\/[\w./-]+|supabase\/[\w./-]+\.ts)/g)) {
    if (!exists(match[1])) errors.push(file + " references a missing file: " + match[1]);
  }
}

function checkJavaScript(label, source) {
  const temp = path.join(os.tmpdir(), "myday-quality-" + process.pid + "-" + Math.random().toString(16).slice(2) + ".js");
  try {
    fs.writeFileSync(temp, source);
    const result = spawnSync(process.execPath, ["--check", temp], { encoding: "utf8" });
    if (result.status !== 0) errors.push(label + " syntax error: " + (result.stderr || result.stdout).trim().slice(0, 1200));
  } finally {
    try { fs.unlinkSync(temp); } catch {}
  }
}
function inlineScripts(html) {
  return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attrs, body]) => !/\bsrc\s*=/.test(attrs) && body.trim())
    .map(([, , body]) => body);
}
for (const page of ["index.html", "ocr.html"]) {
  const scripts = inlineScripts(read(page));
  if (!scripts.length) errors.push(page + " has no inline JavaScript");
  scripts.forEach((source, index) => checkJavaScript(page + " inline script " + (index + 1), source));
}
for (const file of ["apple-ui.js", "schedule-lab.js", "sw.js", "backend-config.js"]) {
  checkJavaScript(file, read(file));
}

const manifestText = read("manifest.webmanifest");
try {
  const manifest = JSON.parse(manifestText);
  if (manifest.short_name !== "MYDAY") errors.push("PWA manifest short_name must be MYDAY");
} catch {
  errors.push("manifest.webmanifest is not valid JSON");
}

if (errors.length) {
  console.error("MYDAY quality gate failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log("MYDAY quality gate passed: required files, imports, Supabase functions, migrations, secrets boundary, workflows, PWA manifest and JavaScript syntax.");
