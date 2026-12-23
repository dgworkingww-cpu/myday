# ТУСНЯ 2.0 — 23 December 2026

- Separate mini app: `/myday/next/tusnya.html` — launch through @TYSNYABOT for online play.
- Burgundy/orange visual identity based on the bot avatar; reduced-motion support.
- Four games: Свояк (online or one phone), Шпион, Крокодил, Кто из нас? (local pass-and-play).
- Catalog 14: 455 active cards, including 15 inline audio and 60 video, 50 photos, plus 16 finals. Default rounds include audio/video categories. Sources/credits are shown on reveal.
- 95 automated tests, both entry builds, 936 unchanged old-board snapshots. Media CDN bytes verified individually.
- Navigation hotfix avoids returning browser scroll operation from a React effect; the game boundary provides a return path on unexpected failures. New narrator corpus 631 lines; incrementally cached.
- Private media mode is not surfaced as a separate Tusnya catalog game. MyDay's legacy rooms remain available pending successful migration checks.
