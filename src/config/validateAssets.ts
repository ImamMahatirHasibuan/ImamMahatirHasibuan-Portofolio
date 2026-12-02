import { ASSETS } from "./assets";

const flat = (o: object): string[] =>
  Object.values(o).flatMap(v => (typeof v === "string" ? [v] : flat(v as object)));

/** Dev-only check. Vite answers missing files with index.html (status 200), so we also require an image content-type. */
export async function validateAssets() {
  const missing: { folder: string; file: string }[] = [];
  await Promise.all(flat(ASSETS).map(async p => {
    try {
      const r = await fetch(p, { method: "HEAD" });
      if (r.ok && (r.headers.get("content-type") || "").startsWith("image/")) return;
    } catch { /* treated as missing */ }
    const i = p.lastIndexOf("/");
    missing.push({ folder: "public" + p.slice(0, i + 1), file: p.slice(i + 1) });
  }));
  if (missing.length) console.table(missing);
  return missing;
}
// Use in main.tsx:  if (import.meta.env.DEV) validateAssets();
