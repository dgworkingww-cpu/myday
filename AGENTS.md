# MYDAY Engineering Instructions

Focused adoption of ECC (Everything Claude Code), adapted to MYDAY. Upstream: https://github.com/affaan-m/ECC (MIT). This is project guidance, not a claim that ECC runtime/hooks are globally installed.

## Architecture constraints
- MYDAY is a Telegram Mini App + PWA: static HTML/CSS/JS, Telegram bot, Supabase Edge Functions and persistence.
- Preserve user-profile, Telegram initData, sync-revision, schedule, and bot-command compatibility.
- Never expose bot tokens, Supabase service-role keys, Groq keys, or other secrets in client code, commits, logs, or fixtures.
- Do not add paid APIs, dependencies, frameworks, or servers without a clear need and approval.
- Active frontend renderer is in index.html. Verify which renderer is live before editing apple-ui.js or CSS.
- Keep study, work, and personal spaces distinct. Preserve Russian language and theme behavior.
- Design for iPhone, Telegram WebView, Safari PWA, safe areas, keyboard access, and reduced motion.

## Workflow
1. Inspect the active code path, callers, existing helpers, and tests.
2. Plan multi-file/architectural work and list risks.
3. Reproduce bugs and add a failing regression test first.
4. Implement the smallest coherent change.
5. Review behavior, accessibility, data integrity, security, and mobile layout.
6. Run targeted tests and the affected CI workflow. Report exactly what passed, failed, or was not run.
7. Never claim fixed/deployed/tested unless observed. A Pages build does not prove browser behavior.

## Frontend acceptance
- Every visible control works and has an accessible name/role.
- Bottom navigation has exactly five direct tab buttons, usable touch targets, and no tap-intercepting overlays.
- Test narrow iPhone and wider viewports, light/dark themes, long text, empty/loading/error/success states, and modal open/close.
- Use calm hierarchy, consistent spacing, restrained motion, visible focus, adequate contrast, safe-area insets, and scroll-safe layouts.

## Data and backend safety
- Browser storage is a local cache, not authority over newer cloud data.
- Keep sync merges deterministic; protect against duplicate Telegram updates and stale writes.
- Validate Telegram, file, OCR, schedule-import, AI, and user input at boundaries.
- Preserve Supabase RLS, Telegram signature checks, service-role isolation, quotas, and rate limits.
- Failures in saves, reminders, imports, and sync must be visible and recoverable.

## Verification
Frontend commands live in .github/workflows/frontend-checks.yml: tests/ui-smoke.cjs, tests/ocr-smoke.cjs, tests/schedule-import-groups.cjs (Chromium and WebKit where configured), plus syntax, manifest/app-shell, and design-system checks.
Backend/bot commands are defined in myday-bot-checks.yml, myday-quality-gate.yml, and deployment workflows. Queued/in-progress is not success.

## Change discipline
Keep commits scoped. Do not modify secrets, production credentials, Supabase data, or user records during code repair. Do not install unreviewed hooks or MCP servers. Record architecture decisions in existing docs.
