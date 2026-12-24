# V28 local Svoyak setup UX

Exact isolated base current V27 `tusnya-v27-category-merge` (catalog34/local edition22 + feedback). Candidate `tusnya-v28-svoyak-ux`; no deploy/base writes. No change to board generation, catalog, answer scoring, timers, media readiness or online rules. Only eight files, including three tests, see manifest.

## Reproduced defects and fixes
1. Party theme picker had 96 themes all selected initially. First tap excludes one; to get exactly six manually requires 90 deselections. Added prominent top actions including «Начать новый набор». Choose the first needed theme (previous set stays intact until that tap), then add five more; ability to cancel armed action, retain 'all themes', media-only and recency presets. Existing direct toggle and archive opt-in semantics preserved. 7 taps rather than 90 for choosing six.
2. If less than six were chosen, collapsed picker hid the explanation and disabled launch still appeared bright orange like enabled (computed opacity 1). Summary now always shows «нужно минимум 6» when invalid and launch visually dims (computed .52, actual disabled semantics preserved).
3. Theme chips short: at 320px 13/96 active buttons under 44px, at 390px 55/96; min 40px. All now >=44px both widths, no horizontal overflow. Existing theme cards/art preserved.
4. Local question ratings/history affected new boards but no reset/clear control. Added compact setup-only details with count and explanation; two-step cancellation/confirmation. Clears only the current account/preview scope Svoyak quick-rating + quick-seen keys and corresponding in-memory records. Other games/accounts/company/saved match/score/seed untouched. Honest fallback message if storage unavailable. No personal answers exported or processed.

## Actual browser verification
- Before/after exact packaged build using local mobile entry at 320/390, no live backend; Telegram init mocked. 2/2 baseline setup+board and 2/2 final setup+board paths. Before evidenced 96 themes, 90 deselections, 40px chips, hidden minimum, no reset, opacity 1. After exactly six selections, shortage/disabled state, 44px geometry and .52 opacity, cancel preserved existing data, reset preserved separate game/user keys and exact game JSON, old board seed/title order unchanged after returning to Continue. No page errors or horizontal overflow.
- Existing broken video readiness independently checked before/after at both widths (4/4; no video/audio playback, route-denied actual media): ready gate blocked all answer buttons, deadline zero, error skip explicitly worked without score loss. No bug observed, so media code unchanged.
- Final candidate setup and video checks each completed as actual final Vite package; all browser subprocess exit 0. 24 screenshots, source and logs in patch folder. 15/15 focused units include scoped reset with other game/user/preview and restricted-storage fallback, prior feedback policy. Full tsc+Vite passed; latest CSS-only Vite passed.
- Exact base `git apply --check --whitespace=error` passed. If merging with catalog35 first, retain its catalog35 references in Themes24 (our UI uses catalog34 names only because V27 base). Games.tsx changes setup import+JSX only; preserve newer edition, data selection and answer guards.

No physical iPhone, Telegram live room or server test; no public change.
