# MYDAY audit hardening patch — 2026-12-04

This patch carries the remaining audit fixes that could not be committed through
the GitHub App (it lacks the `workflows` permission, and two of the files exceed
the inline-editing budget). Everything here was generated from the audited working
tree, verified with `git apply --check` on a clean clone of `main`, and re-diffed
against the audited files — the result is byte-identical.

## What it fixes

**index.html**
- `guess()`: Cyrillic lookahead — «завтрак» is no longer misread as «завтра».
- `normalizeProfile()`: sanitize `photos`/`files` on every profile load (only safe
  `data:image/...` / `https://` sources, max 12 per item); XSS-safe.
- `detail()`: homework photo `src` is escaped (`src="${e(p)}"`).
- `tog()`: stale toast undo on a deleted item no longer crashes.
- `qadd()`: quick-add files non-study entries into the personal workspace.
- `migrate()`: the session backup (`:session-bak`) is refreshed on every start,
  so «Вернуть данные на момент начала последнего сеанса» offers the current
  session's starting point instead of a months-old first-run snapshot.

**ocr.html**
- AI proposals are sanitized before saving (ISO dates, HH:MM times, weekday 0–6,
  text length caps, schedule `end > start`), invalid records are counted and skipped.
- `alignLocalCache()` also writes `myday2:sync-base-data:<id>` so the classic Mini
  App keeps its automatic three-way conflict merge after an OCR save.

**apple-ui.js** — honest «Сегодня» progress ring (counts only items due today).

**schedule-lab.js** — a failed CDN script load is forgotten, so imports can retry
after an offline blip.

**design-system.css** — comfortable touch targets (.chk 32px, .task-check 30px,
.sheet-close 44px, chips 38px) and a dark-theme border for the floating tab bar.

**supabase/functions/myday-bot/index.ts**
- `view:` callback actions are handled only in private chats (a forwarded keyboard
  tap could post the clicker's own task list into a group).
- Rotation preview escapes user-controlled shift titles (Telegram 400 fix).
- All profile timezone reads go through the shared resolver — a corrupt timezone
  degrades to Europe/Moscow instead of breaking every bot reply.
- «напомни в 18:30» (implicit today) now works; past times roll to tomorrow.

**.github/workflows/frontend-checks.yml** — runs the new regression suite.

**.github/workflows/myday-bot-checks.yml** — enforces the planning-intelligence
suite (whose four failures this audit fixes) and the timezone suite.

## How to apply

```bash
git checkout main && git pull
git apply --check docs/audit-2026-12-04-hardening.patch  # dry run
git apply docs/audit-2026-12-04-hardening.patch
git add -A && git commit -m "fix: frontend and bot hardening from the 2026-12-04 audit"
git push
```

After applying, `node tests/myday-audit-regressions.cjs` runs the full regression
suite (Chromium required: `npm i --no-save playwright && npx playwright install chromium`).
