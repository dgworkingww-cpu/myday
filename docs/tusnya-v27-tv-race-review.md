# V27 TV pair race: independently reproduced and fixed

Actual pre-change V27 compiled browser: host room projection rev1 (2/10 players), third real mocked phone joins -> actual production Hub handler state rev2. Host taps once: HTTP 409 STALE response includes refreshed room, no token. UI immediately asks to retry / no key. Baseline sanitized server log shows rev1→409 STALE, storedRev2 and hasToken:false.

Narrow frontend-only change in HubLobby and isolated pure helper. Exactly ONE retry under existing 12s budget, only if confirmed STALE, response has no token, strictly newer revision, same code and same player seat/host, room not closed. No retry on network/timeout/general errors, other actions, token response, transition to different host, observer or room. Accept latest projection before retry and abort if local state superseded/reset. Server untouched and creates token only once on successful CAS. Only present TV capability if matching accepted host projection; no token logged or stored by helper. Ambiguous lost response clears local uncertain link, explains manual new-link action. Stale revoke no longer pretends to hide valid link; requires explicit user retry. Clear local TV label when accepted player projection loses a previous seat (even replacement between polls), host/room changes or close, mirroring server's revocation. QR invitation URLs unchanged.

Exact 3-path patch independently reconstructed both reverse baseline and forward target; merged root paths match hashes. TypeScript PASS, Vite PASS; two separate fixed builds 788/788 output files byte-identical. 14/14 focused tests (2 new pure+12 existing Hub). Actual compiled fixed 3-phone+anonymous browser PASS:
- one tap on stale join: 409 then single 200/token; no leaked token in request URL or QR, TV displays room.
- stale revoke returns 409 and input remains; explicit retry 200, anonymous TV invalidated.
- fresh capability, participant leaves, local key cleared on host projection and TV invalidated.
- two consecutive confirmed conflicts produce exactly two requests, no token, no unbounded retry.
- successful server pair with deliberately lost network response triggers exactly one attempt, no automatic repeat or local uncertain key; explicit next tap works.
- QR player/observer role links correct; no static QR token exposure.
Test uses production handler and actual compiled UI with mocked Telegram and in-memory CAS store, not real production/physical devices. Sanitized validation logs contain only booleans/status/revisions; no capability values. Separate observed pre-existing behavior: reopening new secret fragment in already open TV document may be hash-only navigation; use existing manual secret-link input or full reload to reconnect. Not changed here to keep patch scoped.
