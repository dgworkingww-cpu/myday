# MYDAY React + TypeScript migration

This workspace is intentionally isolated from the production Mini App. The existing app remains the production entry point while screens and contracts are migrated and verified in stages.

## Stack

- React 19 + TypeScript (strict mode)
- Vite for development and production builds
- Framer Motion for restrained, accessible transitions
- Lucide React for consistent icons
- Existing Supabase Edge Functions and Telegram bot remain the backend

## Run locally

```sh
npm install
npm run dev
```

Open the Vite URL in a browser. The Telegram WebApp adapter safely degrades outside Telegram.

## Migration rules

1. Do not change the production URL or Telegram menu button until the new app passes acceptance tests.
2. Do not rewrite or migrate Supabase tables as part of the frontend migration.
3. Preserve the existing profile payload, revision-based conflict handling, Telegram initData verification, and bot identity.
4. Port one feature area at a time: app shell, profile/sync, tasks, calendar/schedule, study, work, reminders, imports, settings.
5. Keep the legacy frontend available until parity tests pass. No destructive data migration.
6. Keep the app usable at 320–430px, respect safe areas, keyboard access, light/dark themes, and reduced motion.
7. Do not use mock profile data as if it were the user's real data. The current screen is a design/architecture shell only.

## Current milestone

- React app shell and five-tab navigation
- Strict TypeScript setup
- Telegram WebApp adapter
- Transitional types for the existing profile/sync contract
- Responsive visual foundation

Not migrated yet: real profile loading, saves, revision conflict resolution, tasks, calendar data, schedule editing, bot commands, notifications, OCR/import flows. The production app continues to provide those features.
