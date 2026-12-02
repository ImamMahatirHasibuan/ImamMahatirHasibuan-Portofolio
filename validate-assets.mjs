// Run: node validate-assets.mjs  — reads src/config/assets.ts and lists missing files.
import { readFileSync, existsSync } from "node:fs";
const src = readFileSync("src/config/assets.ts", "utf8");
const paths = [...src.matchAll(/"(\/assets\/[^"]+)"/g)].map(m => m[1]);
for (const m of src.matchAll(/seq\("(\w+)",\s*"(\w+)",\s*(\d+)\)/g))
  for (let i = 1; i <= +m[3]; i++) paths.push(`/assets/${m[1]}/${m[2]}-${String(i).padStart(2, "0")}.png`);
const missing = paths.filter(p => !existsSync("public" + p));
console.log(`${paths.length - missing.length}/${paths.length} found`);
missing.forEach(p => console.log("  MISSING  public" + p.slice(0, p.lastIndexOf("/") + 1), " ", p.slice(p.lastIndexOf("/") + 1)));
process.exit(missing.length ? 1 : 0);
