# MYDAY frontend migration decision

**Decision:** migrate the Mini App/PWA UI gradually to React + TypeScript. Keep the current HTML/CSS/JavaScript frontend live until the replacement reaches feature parity and passes the same behavioral acceptance suite.

## Why

The current production UI is concentrated in a very large `index.html` plus separate interaction and styling layers. The limitation is not HTML itself; the maintenance risk comes from mixing rendering, domain behavior, persistence and event handlers in a large global scope. React components and strict TypeScript create explicit boundaries and make regressions easier to test.

## Target frontend

- React 19 + TypeScript strict mode
- Vite 8 build tooling
- Motion for purposeful transitions, with reduced-motion support
- Lucide React icons
- A small token-based design system
- Existing Supabase Edge Functions, database, Telegram bot and Groq integration remain in place

## Non-negotiable compatibility

- Same GitHub Pages production URL and Telegram Mini App URL at cutover
- Same Supabase profile and sync revision contract
- Server-side Telegram initData validation remains authoritative
- Same task, schedule, study, work, event, reminder and settings data
- Same Telegram bot identity and command behavior
- No secrets in browser code
- No production cutover until tests prove the replacement is safe

## Stages

1. **Foundation and data layer (complete in migration branch):** isolated React shell, strict TypeScript, Telegram adapter, typed profile contract, authenticated cloud load/save, local cache, revision-aware conflict merge and CI.
2. **Core feature migration (in progress):** tasks, search, calendar, study/work schedule views, adding/removing lessons and shifts, one-off work shifts, date-specific lesson edits/cancellations/restoration, subjects and basic homework management.
3. **Document workflow bridge:** the React app links to the existing PDF/photo OCR + AI analyzer. Cloud saves use the shared authenticated sync endpoint; local cache keys are aligned with the React profile revision contract. The analyzer UI itself is not yet a native React screen.
4. **Remaining feature parity:** native document-import UI, server-side Telegram reminder/background delivery parity, richer subject/homework metadata and remaining legacy workflows.
5. **Acceptance:** run equivalent Chromium/WebKit smoke suites, test 320/360/390/430px, validate the existing OCR workflow and cloud sync. A real Telegram iOS WebView pass is still required.
6. **Cutover:** confirm the GitHub Pages deployment mechanism, publish the built React assets under a safe preview path, verify the Telegram menu URL and service-worker cache strategy, then switch only after acceptance; retain a rollback path to the legacy release.

The current workspace is a separate migration preview, not the production app. It must not be presented as a completed migration.
