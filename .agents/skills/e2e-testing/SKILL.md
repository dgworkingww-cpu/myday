---
name: e2e-testing
description: E2E testing of MYDAY mobile and Telegram Mini App user journeys.
license: MIT
---
# MYDAY End-to-End Testing
Adapted from https://github.com/affaan-m/ECC.
Core flows:
- App selects the current local day.
- All five navigation tabs render and activate.
- Add/edit/complete/delete a task and verify persistence after reload.
- Schedule shows and selects all seven days including Sunday.
- Study/work/personal spaces do not leak items.
- Quick-capture and editor dialogs save/cancel/close correctly.
- Theme changes persist without layout or contrast regressions.
- Sync handles initial merge, stale local data, retry, and duplicate updates.
- Bot-created tasks/events appear in Mini App and app changes reach bot.
Run Playwright in Chromium and WebKit, at 320/390px and wider, with light/dark and long labels. Check console/page errors, failed requests, clipping, and actual click targets.
A local browser test does not prove Telegram/Supabase end-to-end synchronization.
