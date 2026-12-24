# Fixed-seed 600-session Hub simulation (V15)

Exact live-candidate snapshot copied from `tusnya-v15-hub-release`; no production mutation. Run `node --experimental-strip-types frontend-next/tests/hub-100-sessions.mjs` in the isolated checkout. 100 sessions per game, deterministic seed 0x5e5510a1 + distinct game/session offsets, varying player count (2–10 by game; Svoyak 2–4), five strict non-adult moods, timer configuration, review mode, host transfer where supported, reconnect, role privacy, duplicate votes, stale round guards and independent score oracle. Svoyak exercises actual board, typed/choice answers, all modifier phases, auctions, wagers, and finals; local deterministic engine time, not live API/load testing.

| Game | Baseline | One-line TV guard |
|---|---:|---:|
| Flag | 100/100 | 100/100 |
| Sync | 100/100 | 100/100 |
| Who | 100/100 | 100/100 |
| Spy | 100/100 | 100/100 |
| Imposter | 100/100 | 100/100 |
| Svoyak | 20/100 | 100/100 |
| Total | 520/600 | 600/600 |

P1: observer/TV projection crashed in every Svoyak session with twists on when auction begins: `view()` uses `bidMax(s,me)` for `me=-1` (`s.players[-1].points`). Both signed and anonymous TV endpoints return 503 until the auction ends. No private information leak. Guard `bidMax:s.phase==="bid"&&me>=0?bidMax(s,me):undefined` fixes it without altering player auction, old rooms, or DB. Standalone endpoint requires a matching seat before view; no accessible spectator route there. V16 integration has same expression at line 229. `tv-auction-observer.patch` is exact one-line patch against V15 snapshot; `hub-auction-tv.test.mjs` uses production API handler and genuine auction, confirms signed observer and anonymous TV HTTP 200, no stake, player bid max remains numeric, forged TV mutation denied. Passed 1/1 after guard. Fixed run: 4,500 Svoyak questions, 5,141 answers, 3,723 correct, 577 modifier settlements, 748 auction iterations, 240 gifts, 100 completed finals, 4,656 early-answer blocks. Five other games executed 3,236 rounds total.

P2 separate race (reproduced, NOT patched in guard release): `gameVote` in five other Party games checks `gameRound` only, not match number. A delayed prior-game round-1 vote can be accepted in a new match's round 1. `hub-stale-round-repro.mjs` demonstrates Sync → Flag. Recommended coordinated client/server rollout: add `match:room.pollNumber` to `adapterView` and include it on `HubLobby` `gameVote/gameReveal/gameNext/gameFinish`; validate equality before touching child state. During migration, optionally accept absent match for old clients until refresh, clearly leaving legacy race until enforcement. Do not mix this protocol change into observer hotfix without compatibility test and frontend release. Svoyak already checks match number.

Deploy closure from `supabase/functions`: exact list in edge-files.txt (75 files, sibling module layout), entrypoint `tusnya-hub/index.ts`, verify_jwt=false (handler authenticates). Use V15 snapshot plus one-line engine guard, not V16 content or code. No new migration, no live changes. Baseline/fixed logs include every seed/failure. To run dedicated regression, place `hub-auction-tv.test.mjs` in `frontend-next/tests/`, run `node --experimental-strip-types --test frontend-next/tests/hub-auction-tv.test.mjs`. Existing full suite and browser should be independently checked before rollout.
