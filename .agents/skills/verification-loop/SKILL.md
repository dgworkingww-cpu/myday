---
name: verification-loop
description: Evidence-based verification for MYDAY before reporting completion or deployment.
license: MIT
---
# MYDAY Verification Loop
Adapted from https://github.com/affaan-m/ECC.
- Identify the exact commit containing the change.
- Confirm GitHub Actions run targets that commit.
- Wait for completion; queued/in-progress is not success.
- Inspect failed steps and logs, not just the overall badge.
- UI changes require real Chromium/WebKit browser tests where configured.
- Backend/bot changes require matching unit/integration checks; inspect deployment separately.
- Confirm production deployment independently from tests.
- If a check cannot run, say so plainly.
Report changed behavior/files, tests actually run and results, deployment state, and untested gaps. A build does not prove a user flow; a screenshot does not prove persistence.
