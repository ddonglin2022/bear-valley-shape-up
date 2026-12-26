# Bear Valley: Shape-Up Adventure — development summary

Built 2026-12-26 with Muse (AI assistant) for the make.fun "best open world game" bounty and itch.io AI Browser Game Jam 6.

## Process
1. Screened free contests; chose make.fun open-world bounty + itch.io AI Jam 6 (theme SHAPE UP).
2. Designed an original open-world mini-game starring 小熊 (Xiaoxiong), a brown plush bear: 3400x2500 valley, 5 landmarks, 3-NPC quest chain (collect coins -> deliver parcel -> collect 3 shape stars -> castle celebration), day/night cycle, weather, synthesized sound. Single-file HTML, zero dependencies, offline.
3. Tested with Playwright + Chromium: start, movement, dialogue, full quest chain, zero console errors; 4 screenshots captured and inspected.
4. Registered GitHub (ddonglin2022), itch.io (20261226), make.fun via GitHub OAuth. Published on itch.io and submitted to AI Jam 6.
5. Downloaded official make.fun kit, copied vendor/makefun-game.ts verbatim, adopted starter main.ts (copies game/ + screenshots/ to /output, buildDossier), ran local verification and official check.
