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
  "index.html", "ocr.html", "apple-ui.js", "schedule-lab.js", "preview/schedule-lab.js", "design-system.css",
  "manifest.webmanifest", "sw.js", "frontend-next/", "supabase/functions/myday-bot/",
  "supabase/functions/myday-reminders/", "supabase/functions/myday-sync/",
  "supabase/functions/myday-document-analyze/"
];
const runtimeChanged = changed.filter((file) => runtimePrefixes.some((prefix) =>
  prefix.endsWith("/") ? file.startsWith(prefix) : file === prefix
));

// Pure cache-busting edits do not change app behavior and should not create a
// user-facing release announcement. Keep the release-note requirement for all
// actual frontend/backend runtime changes.
const cacheOnlyPatterns = {
  "index.html": [
    /<link rel="stylesheet" href="\.\/design-system\.css(?:\?v=[^"]+)?">/,
    /<script src="\.\/(?:apple-ui|schedule-lab)\.js(?:\?v=[^"]+)?"/,
    /navigator\.serviceWorker\.register\('\.\/sw\.js(?:\?v=[^']+)?'(?:,\{updateViaCache:'none'\})?\)/
  ],
  "design-system.css": [
    /@import "\.\/fonts\/faces\.css(?:\?v=[^"]+)?";/
  ],
  "sw.js": [
    /const CACHE = 'myday-shell-v\d+';/,
    /const SHELL = \[.*\];/
  ]
};
const meaningfulRuntimeChanged = runtimeChanged.filter((file) => {
  const patterns = cacheOnlyPatterns[file];
  if (!patterns) return true;
  const diff = execFileSync("git", ["diff", "--unified=0", base, head, "--", file], { encoding: "utf8" });
  const changedLines = diff.split(/\r?\n/).filter((line) => /^[+-]/.test(line) && !/^(\+\+\+|---)/.test(line));
  return changedLines.some((line) => !patterns.some((pattern) => pattern.test(line.slice(1))));
});
if (!meaningfulRuntimeChanged.length) {
  console.log("Only app-shell cache invalidation changed; no release announcement is needed.");
  process.exit(0);
}

// A Mini App-only release must not deploy the backend just to publish notes.
const frontendNote = /^docs\/releases\/myday-\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/;
// This additive, isolated game has in-app release notes; it does not queue a bot broadcast.
const isolatedRoomRuntime = file => file.startsWith("supabase/functions/myday-svoyak/")
  || file === "supabase/migrations/20261222193330_myday_svoyak_rooms.sql";
const isolatedRoomRelease = changed.some(isolatedRoomRuntime)
  && changed.every(file => file.startsWith("frontend-next/") || frontendNote.test(file)
    || isolatedRoomRuntime(file) || ["scripts/require-release-note.mjs",
      ".github/workflows/publish-myday-react-preview.yml",
      ".github/workflows/deploy-myday-backend.yml",
      ".github/workflows/frontend-next-checks.yml"].includes(file));
const organizerStaticPath = file => file === "next/index.html" || /^next\/assets\/[\w.-]+\.(js|css)$/.test(file);
const organizerStaticSafe = !execFileSync("git", ["diff", "--name-only", "--diff-filter=MD", base, head, "--", "next/assets"], {encoding:"utf8"}).trim();
const frontendOnly = changed.every((file) => file.startsWith("frontend-next/")
  || frontendNote.test(file) || /^docs\/research\/myday-\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(file) || file === "scripts/require-release-note.mjs"
  || file === ".github/workflows/publish-myday-react-preview.yml"
  || (organizerStaticSafe && organizerStaticPath(file)))
  && meaningfulRuntimeChanged.every((file) => file.startsWith("frontend-next/"));
if (frontendOnly || isolatedRoomRelease) {
  const newFiles = execFileSync("git", ["diff", "--name-only", "--diff-filter=A", base, head, "--", "docs/releases"], { encoding: "utf8" })
    .split(/\r?\n/).filter(Boolean);
  const notices = newFiles.filter((file) => frontendNote.test(file));
  if (notices.length === 1) {
    const note = fs.readFileSync(notices[0], "utf8").trim();
    if (/^# .+\r?\n/.test(note) && note.split(/\r?\n/).some((line) => /^- .{10,}/.test(line)) && note.length <= 1350) {
      console.log("User-facing Markdown release notes found for this Mini App-only release.");
      process.exit(0);
    }
  }
}

// TUSNYA is a separate Mini App, with its own in-app release feed. Do not
// enqueue an unrelated MYDAY broadcast for an isolated TUSNYA release.
// Keep any MYDAY app-shell, productivity backend or schema change subject
// to the original policy. Shared Svoyak gateway changes must also carry a
// TUSNYA runtime change, and the historical MYDAY catalogue is regression tested.
const tusnyaNote = /^docs\/releases\/tusnya-\d{4}-\d{2}-\d{2}-[a-z0-9-]+-notice\.md$/;
const tusnyaRuntime = file => file.startsWith("frontend-next/src/games/")
  || file.startsWith("frontend-next/public/tusnya/")
  || file.startsWith("supabase/functions/tusnya-party/")
  || file.startsWith("supabase/functions/tusnya-hub/");
const tusnyaRelated = file => tusnyaRuntime(file)
  || file.startsWith("supabase/functions/myday-svoyak/")
  || ["frontend-next/public/svoyak/media/v16/m-0f04348f100d59.webp",
      "frontend-next/public/svoyak/media/v16/m-1116a56b2cf007.mp4",
      "frontend-next/public/svoyak/media/v16/m-458142c0dccca0.webp",
      "frontend-next/public/svoyak/media/v16/m-689bc3ac6615b7.webp",
      "frontend-next/public/svoyak/media/v16/m-9acc950fcce435.webp",
      "frontend-next/public/svoyak/media/v16/m-d502ad43d51907.webp",
      "frontend-next/public/svoyak/media/v16/m-d6bc964d345f42.mp4",
      "frontend-next/public/svoyak/media/v16/m-e113588bd7d3b0.webp",
      "frontend-next/public/svoyak/media/v16/m-e73a4e3f40de39.webp",
      "frontend-next/public/svoyak/media/v16/m-eeb066e6510c1f.webp",
      "frontend-next/public/svoyak/media/v16/m-fc5d809f89e6da.webp"].includes(file)
  || ["frontend-next/public/svoyak/media/v16/m-46cca584f1e842.webp",
      "frontend-next/public/svoyak/media/v16/m-702c69b1213b71.webp",
      "frontend-next/public/svoyak/media/v16/m-904dc7b4a5abc4.webp",
      "frontend-next/public/svoyak/media/v16/m-e2d7956cfe336b.webp",
      "frontend-next/public/svoyak/media/v16/m-ff9b889c838e9e.webp"].includes(file)
  || ["frontend-next/public/svoyak/media/v16/m-0c006bf06101fb.mp3",
      "frontend-next/public/svoyak/media/v16/m-0e3eeaf9eaa5b4.webp",
      "frontend-next/public/svoyak/media/v16/m-13d8da2817bdb3.mp3",
      "frontend-next/public/svoyak/media/v16/m-167003057ec9d7.webp",
      "frontend-next/public/svoyak/media/v16/m-3e1f4a6da87ebc.mp3",
      "frontend-next/public/svoyak/media/v16/m-3e573d37e16c82.mp3",
      "frontend-next/public/svoyak/media/v16/m-431e58cd2cffaf.mp3",
      "frontend-next/public/svoyak/media/v16/m-bb27a74d2e06cf.webp",
      "frontend-next/public/svoyak/media/v16/m-d7909466de59b0.webp",
      "frontend-next/public/svoyak/media/v16/m-fcf6abfee5a8da.webp",
      "frontend-next/public/svoyak/media/v43/m-3d86f65fc57def340d.webp",
      "frontend-next/public/svoyak/media/v43/m-4238a28ae51150565f.webp"].includes(file)
  || ["frontend-next/public/svoyak/media/v16/m-0da3e94cd219b9.webp",
      "frontend-next/public/svoyak/media/v16/m-0df3379604c34d.webp",
      "frontend-next/public/svoyak/media/v16/m-1fbd7a5e6e06ab.webp",
      "frontend-next/public/svoyak/media/v16/m-490e5f0ea3cd65.webp",
      "frontend-next/public/svoyak/media/v16/m-a29a5c56c3a5d4.mp4",
      "frontend-next/public/svoyak/media/v16/m-be781e06a183de.webp",
      "frontend-next/public/svoyak/media/v16/m-c4f98aaf087475.webp",
      "frontend-next/public/svoyak/media/v16/m-dd8dedc83d26a1.webp",
      "frontend-next/public/svoyak/media/v16/m-eb5326d4390874.webp",
      "frontend-next/public/svoyak/media/v16/m-f02cf58b6ff76b.webp",
      "frontend-next/scripts/v44-audit-h-pool-compare.mjs",
      "frontend-next/scripts/v44-final-pool-compare.mjs",
      "frontend-next/scripts/v44-sparse-pool-compare.mjs"].includes(file)
  || ["frontend-next/scripts/v45-audit-i-pool-compare.mjs"].includes(file)
  || ["frontend-next/public/svoyak/media/v16/catalog50-credits.json",
      "frontend-next/public/svoyak/media/v16/m-0e4f3ad75cee5d.webp",
      "frontend-next/public/svoyak/media/v16/m-0ea2861f47becb.webp",
      "frontend-next/public/svoyak/media/v16/m-1ac0f2ba6ea140.webp",
      "frontend-next/public/svoyak/media/v16/m-3552ef9dfc82ba.webp",
      "frontend-next/public/svoyak/media/v16/m-5950ed23f4c909.webp",
      "frontend-next/public/svoyak/media/v16/m-98f1c5b93164a9.webp",
      "frontend-next/public/svoyak/media/v16/m-a9601fa99882e6.webp",
      "frontend-next/public/svoyak/media/v16/m-b1d2acabb08d9a.webp",
      "frontend-next/public/svoyak/media/v16/m-cd98f28ff8dcfb.webp",
      "frontend-next/public/svoyak/media/v16/m-d1dc78d1278df7.webp"].includes(file)
  || ["frontend-next/public/svoyak/media/v16/m-7ce879e6db0002.webp",
      "frontend-next/scripts/v47-audit-k-pool-compare.mjs",
      "frontend-next/scripts/v47-k-minimum-policy.mjs"].includes(file)
  || ["frontend-next/scripts/v48-growth-pool-compare.mjs"].includes(file)
  || ["frontend-next/scripts/generate-party-bank-history.mjs"].includes(file)
  || ["frontend-next/scripts/v49-jl-accepted-pool-compare.mjs"].includes(file)
  || ["frontend-next/scripts/v51-growth-b-pool-compare.mjs",
      "frontend-next/scripts/v51-growth-b-target-pools.mjs",
      "frontend-next/scripts/v51-m-accepted-pool-compare.mjs",
      "frontend-next/scripts/v52-combined-pool-compare.mjs"].includes(file)
  || ["frontend-next/scripts/v53-growth-c-pool-compare.mjs",
      "frontend-next/scripts/v53-growth-c-target-pools.mjs",
      "frontend-next/scripts/v53-n-accepted-pool-compare.mjs",
      "frontend-next/scripts/v54-content-pool-compare.mjs"].includes(file)
  || ["frontend-next/scripts/v55-local-union-pool-compare.mjs",
      "frontend-next/scripts/v55-o-pool-compare.mjs",
      "frontend-next/scripts/v55-p-local-pool-compare.mjs"].includes(file)
  || file.startsWith("frontend-next/tests/")
  || ["frontend-next/src/tusnya-main.tsx", "frontend-next/src/tusnya.css", "frontend-next/src/tusnya-holiday.css"].includes(file)
  || ["frontend-next/scripts/content-audit-v2.mjs", "frontend-next/scripts/quality-inventory.mjs",
    "frontend-next/scripts/quality-review-v2.mjs", "frontend-next/scripts/simulate-topic-pool-v2.mjs",
    "frontend-next/scripts/generate-constructor-editorial-priority.mjs",
    "frontend-next/scripts/v38-strict-pool-compare.mjs", "frontend-next/scripts/v40-audit-c-pool-compare.mjs", "frontend-next/scripts/v41-audit-d-pool-compare.mjs", "frontend-next/scripts/v41-audit-e-pool-compare.mjs", "frontend-next/scripts/v42-audit-f-pool-compare.mjs", "frontend-next/scripts/v42-sparse-pool-compare.mjs", "frontend-next/scripts/v43-audit-g-pool-compare.mjs", "frontend-next/scripts/v43-sparse-pool-compare.mjs"].includes(file)
  || /^docs\/(?:editorial-sources\/|research\/tusnya-|releases\/tusnya-|tusnya-)/.test(file)
  || /^scripts\/(?:check-tusnya-|tusnya[_-])/.test(file)
  || /^tests\/test_tusnya_/.test(file)
  || file === "tests/ui-smoke.cjs"
  || file === ".github/workflows/frontend-next-checks.yml"
  || file === "scripts/require-release-note.mjs";
const isIsolatedTusnya = changed.some(tusnyaRuntime) && changed.every(tusnyaRelated);
if (isIsolatedTusnya) {
  const newFiles = execFileSync("git", ["diff", "--name-only", "--diff-filter=A", base, head, "--", "docs/releases"], { encoding: "utf8" })
    .split(/\r?\n/).filter(Boolean);
  const notices = newFiles.filter(file => tusnyaNote.test(file));
  if (notices.length === 1) {
    const note = fs.readFileSync(notices[0], "utf8").trim();
    if (/^# .+\r?\n/.test(note) && note.split(/\r?\n/).some(line => /^- .{10,}/.test(line)) && note.length <= 1350) {
      console.log("User-facing TUSNYA release notes found; no MYDAY broadcast is queued.");
      process.exit(0);
    }
  }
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
