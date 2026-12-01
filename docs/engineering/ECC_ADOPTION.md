# ECC adoption in MYDAY

MYDAY adopts a focused subset of [Everything Claude Code](https://github.com/affaan-m/ECC), an MIT-licensed engineering workflow collection.

## Adopted
- Project-specific AGENTS.md instructions.
- Codex-compatible repository skills under .agents/skills/: frontend design, TDD, verification, E2E, and security.
- Research-first, regression-first, review, and evidence-based verification.
- Acceptance criteria tailored to iPhone, Telegram WebView, Supabase sync, schedule import, and bot integration.

## Not installed
- No global ChatGPT plugin or local CLI was installed from this GitHub connector session.
- No hooks, MCP servers, shell scripts, credentials, or background processes were installed.
- ECC's full agent catalog is not copied into MYDAY; only relevant project guidance is included.

Coding agents supporting AGENTS.md and .agents/skills/ can load these files. Other agents should read AGENTS.md and the relevant skill manually.

Workflow structure is adapted from affaan-m/ECC. See the upstream LICENSE for full terms. This adaptation is project-specific and does not imply endorsement by ECC maintainers.
