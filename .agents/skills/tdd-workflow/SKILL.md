---
name: tdd-workflow
description: Regression-first development for MYDAY frontend, bot, sync, schedule, and reminders.
license: MIT
---
# MYDAY Test-Driven Workflow
Adapted from https://github.com/affaan-m/ECC.
1. Reproduce the bug or trace the exact active code path.
2. Add a focused regression test that fails for the current behavior.
3. Confirm the failure is for the expected reason.
4. Implement the smallest fix.
5. Confirm the test passes; run adjacent tests and the affected CI workflow.
6. Review the diff for regressions and profile/API compatibility.
For features, define acceptance criteria first. Cover normal, empty, invalid, duplicate, offline, retry, and permission-denied paths where relevant. Test persistence/reload and cloud sync for user-data changes. Use Playwright for browser flows.
Tests: tests/ui-smoke.cjs, tests/ocr-smoke.cjs, tests/schedule-import-groups.cjs, and matching tests/*.test.ts suites.
Never weaken or delete a failing assertion just to get a green build. If the test is wrong, document why and replace it with an assertion for intended behavior.
