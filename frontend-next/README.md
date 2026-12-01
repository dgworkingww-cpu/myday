# MYDAY React + TypeScript migration

This workspace is isolated from the production Mini App. The existing app remains the production entry point while the replacement is migrated and verified in stages.

## Stack

- React 19 + TypeScript strict mode
- Vite 8 for development and production builds
- Motion for restrained, accessible transitions
- Lucide React for consistent icons
- Existing Supabase Edge Functions, database, Telegram bot and Groq integration remain the backend

## Run locally

```sh
cd frontend-next
npm install
npm test
npm run dev
```

Open the Vite URL in a browser. The Telegram WebApp adapter safely degrades outside Telegram. The app uses the existing public `backend-config.js` and the existing server-side Telegram initData validation.

## Migration rules

1. Do not change the production URL or Telegram menu button until the new app passes acceptance tests.
2. Do not rewrite or migrate Supabase tables as part of the frontend migration.
3. Preserve the existing profile payload, revision-based conflict handling, Telegram initData verification and bot identity.
4. Port one feature area at a time: profile/sync, tasks, calendar, study schedule, work shifts, reminders, imports and settings.
5. Keep the legacy frontend available until parity tests pass. No destructive data migration.
6. Keep the app usable at 320–430px, respect safe areas, keyboard access, light/dark themes and reduced motion.
7. Do not present mock profile data as real data. The current screens use the real authenticated profile when opened in Telegram.

## Current milestone

- React app shell and five-tab navigation
- Strict TypeScript and Vite production build
- Telegram WebApp adapter and shared Supabase config
- Real profile loading, local cache and automatic cloud saves
- Revision-aware conflict merge and manual sync retry
- Tasks: create, complete, delete, filter and search
- Calendar for tasks/events/work shifts and study lessons
- Study and work schedule view, alternating/fixed/cycle/date-based modes
- Add/remove lessons and shifts; one-off work shifts are the default, weekly repetition is explicit
- Date-specific lesson edits, cancellations, restoration and extra lessons without changing the recurring grid
- Subjects and homework: create, complete, delete and associate with subjects
- Document-import shortcut to the existing PDF/photo OCR + AI analyzer, with selective cloud save and return navigation
- Revision-aware cloud sync and OCR cache alignment for both the legacy and React frontends
- Profile merge tests and Chromium/WebKit mobile smoke coverage for cloud sync and core interactions

Still to migrate or validate: native React document-import screens (the analyzer is currently a linked existing page), server-side Telegram reminder parity/background delivery, full subject/homework metadata parity, and a real Telegram iOS WebView acceptance pass. The production app remains unchanged until those checks pass and a safe deployment path is confirmed.
