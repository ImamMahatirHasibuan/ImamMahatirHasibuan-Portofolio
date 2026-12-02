// Run: node setup-assets.mjs  (safe to re-run)
import { mkdirSync } from "node:fs";
const dirs = ["hero","minecraft","lanyard","profile","projects","certificates","activities","icons"];
for (const d of dirs) mkdirSync(`public/assets/${d}`, { recursive: true });
console.log("Ready:\n" + dirs.map(d => "  public/assets/" + d + "/").join("\n"));
