---
name: security-review
description: Security checks for MYDAY Telegram, Supabase, file-import, AI, and user-data boundaries.
license: MIT
---
# MYDAY Security Review
Adapted from https://github.com/affaan-m/ECC.
- Never expose bot tokens, Supabase service-role keys, Groq/API keys, private credentials, or signed initData in source, fixtures, logs, or client bundles.
- Public Supabase URL/publishable key are client-safe only with correct RLS/policies.
- Verify Telegram initData signatures server-side; never trust client-supplied user IDs.
- Enforce per-user authorization and Supabase RLS on every user-data path.
- Validate JSON, forms, Telegram updates, OCR, schedule files, and AI output.
- Restrict file size/type, parser time, and external fetch destinations.
- Treat AI output/imported content as untrusted. Prevent XSS with safe text insertion or explicit sanitization.
- Do not leak stack traces, secrets, or personal data in errors/logs.
- Preserve quotas, rate limits, idempotency, and replay protection.
- Do not weaken CORS, CSP, RLS, auth, or workflow permissions to pass tests.
Classify findings Critical/High/Medium/Low with path and exploitability. Fix Critical/High before deployment.
