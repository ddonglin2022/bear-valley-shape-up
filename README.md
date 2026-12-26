# Bear Valley: Shape-Up Adventure 🐻

An original open-world browser game. You are **Little Bear**, a brown plush bear
with yellow inner ears and a light-blue bib, exploring a whole valley on foot.

## Play

Open `index.html` in any desktop or mobile browser. No network, no build step,
no dependencies — the entire game is one self-contained HTML file.
For the make.fun hand-in, `node main.ts` (Node 22) packages `game/` and
`screenshots/` into the output folder and writes the judges' `dossier.json`;
set `MAKEFUN_OUTPUT_DIR=out` to try that packaging locally.

## Controls

- **WASD / Arrow keys** — move
- **Shift** — sprint
- **E** — talk / interact
- **F** — fullscreen
- **Touch** — on-screen joystick + ACTION button

## The world

- A 3400×2500 open valley you can cross freely on foot, with a smooth camera,
  a live minimap and a golden dotted route linking every landmark.
- **5 landmarks**: Honey Village 🏠, Windmill Hill 🌾 (the blades really turn),
  Lake Lighthouse 🗼 (rotating light beam), Shape Castle 🏰 and
  Moon Hot Spring ♨️.
- **3 NPC neighbours** with names and a quest chain: Mayor Mole asks you to
  gather 5 festival coins, then carry a parcel across the valley to
  Professor Owl at the lighthouse, who sends you after the 3 shape-stars
  (triangle, square, circle — a nod to the SHAPE UP theme).
- 70 collectible golden coins, 260 trees, a river and a lake.
- **Day/night cycle** (dawn → day → dusk → starry night) and **changing
  weather** (sunshine and gentle rain), with soft WebAudio chimes.

## Goal

Finish the quest chain, bring the shape-stars to Shape Castle, and open the
Valley Festival — then keep free-roaming to discover all five landmarks.

## Tech

Vanilla HTML5 Canvas + JavaScript, zero assets, zero network requests.
All art is drawn in code; all sound is synthesized with WebAudio.
Built with heavy AI assistance (design, code and art) for the
AI Browser Game Jam 6 and the make.fun open-world bounty.

## License

MIT — see `LICENSE`.

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/ddonglin2022/bear-valley-shape-up/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/ddonglin2022/bear-valley-shape-up/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
