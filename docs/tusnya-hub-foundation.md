# TUSNYA: unified room foundation (phase 1, not deployed)

This is runnable isolated Supabase Edge Function `tusnya-hub`, not a claim that the current six child games already share a lobby. Health explicitly reports `gameAdapters:false`. Existing `myday-svoyak` and `tusnya-party` files, bank snapshots, saved rooms and frontend routes are untouched.

## What is implemented

- Six-character cryptographic room codes; Telegram-authenticated player and observer joins, stable opaque player seat, pseudonym/reconnect, max 2–10 players and max 20 observers.
- Host transfers explicitly to an existing player; a host leaving before a child match transfers to the next listed player; host can kick players before a child match, kicked principal cannot rejoin. Observer leave is allowed; observers cannot vote, rename players or mutate game state.
- Everyone must be ready before a vote. Only listed eligible games are offered (Свояк 2–4, Flag/Sync 2–10, Who/Spy/Imposter 3–10). One immutable private ballot per player, 60s deadline; aggregate counts after vote closes; host can break ties only among tied winners, never override a unique winner.
- Shared scoreboard and history: trusted internal engine functions `attachTrustedMatch` and `completeTrustedMatch` score each member exactly once and reset readiness to return same company to the same lobby. Arbitrary score or child match binding is deliberately NOT accepted from the public endpoint. Until verified adapters exist, the public hub reaches selected game and returns to lobby/reset; no fake game is launched.
- CAS revisions, atomic per-principal rate limits, 12h room expiry. All room state and RPC restricted to service role, no DB frontend grants. Raw Telegram IDs not persisted; the online party principal digest is reused. Views explicitly allowlist public pseudonyms, statuses, scores and aggregate results; actor IDs, ballots, blocklist, private child refs are excluded. Observer never receives own ballot or internal secrets.
- Invite format `hub_player_ABC234` or `hub_observer_ABC234`; real Telegram HTTPS start-links and QR rendering available as isolated module. Do not expose links to users until the Telegram bot and app routing are integrated.

## Local verification

`cd frontend-next && node --experimental-strip-types --test tests/tusnya-hub.test.mjs`

Type-check engine/API/invite helper with project's TS 5.8, ES2022, strict mode. Tests run without DB/network/Telegram token, using a realistic atomic in-memory store. No physical Telegram phone verified.

## Next integration (before any deployment)

1. Bring only this feature's files onto latest main after v14 merges. Keep all existing engines and migrations intact. Add `tusnya-hub` deployment and apply isolated migration after reviewing it. Do not deploy the scaffold yet.
2. Mount a Hub lobby UI with explicit player / observer choice, private confirmation, pseudonym, readiness, host transfer/kick, voting, selected state and shared scoreboard. Client uses existing Telegram signed initData; persist the hub code per current user's browser cache, but never attacker-controlled actor IDs or consent. Cashless game scoring only.
3. Extend existing /start webhook to parse `hub_player_...` / `hub_observer_...` and send a Mini App button with `?hub=...`, preserving existing `join_<game>_<code>` and /news flow. Mini App router must validate hub first; player confirms join, observer confirms read-only mode. QR is a real HTTPS invite, not a bypass to authentication.
4. Implement server-authenticated child adapter for five Party games: create a child with the hub's verified opaque actors in exact stable seat order and existing pseudonyms, all ready, selected context and per-match adult consent for every player before activating 18+. Use existing engine's bank revision, secret role and voting rules. Read and write child room with atomic membership linkage and child state; mark hub `playing` using server-only adapter, never accept child code or award map supplied by client. On completion query authoritative child result, verify mapping, map points to normalized awards (e.g. wins/placements) explicitly documented, commit idempotent CAS scoreboard, then return to hub lobby. If child creation fails, do not advance hub.
5. Свояк adapter similarly maps stable verified members; existing state engine uses another identity representation, so do not simply reuse an unverified client-supplied ID. Derive and map identities at the trusted server boundary from validated init data. Preserve current Свояк game-specific version and consent behavior, spectators must get a separate stripped public projection; never normal player view.
6. Implement explicit reconnect from active hub to attached child only upon successful authenticated membership validation. Observer receives separate read-only child projection with no answer before reveal, no secret role/word or individual vote, no mutations. Do not expose child room code publicly.
7. Test race cases: launching two children concurrently only binds one; returning to hub while child completion retries awards once; forged score/child refs rejected; observer can't become player in existing membership; changing game preserves pseudonym/score; old legacy game rooms unchanged; QR from Telegram on two real devices, player and observer privacy. Health must report adapter capabilities truthfully until each works.

No database migration, deployment, secret read, external notification or Telegram BotFather change was performed.
