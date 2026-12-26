// Bear Valley: Shape-Up Adventure — entry builder (Node 22+).
// Copies the playable game into game/ so the repository layout matches the
// make.fun bounty deliverables (game/index.html + screenshots/).
// Run: node main.ts
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gameDir = join(root, "game");
mkdirSync(gameDir, { recursive: true });
cpSync(join(root, "index.html"), join(gameDir, "index.html"));
if (existsSync(join(root, "README.md"))) {
  cpSync(join(root, "README.md"), join(gameDir, "README.md"));
}
console.log("Bear Valley built: game/index.html ready (offline, no network).");
