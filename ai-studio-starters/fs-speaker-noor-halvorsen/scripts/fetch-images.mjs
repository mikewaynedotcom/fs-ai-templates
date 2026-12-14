// node scripts/fetch-images.mjs  -> downloads every generated photo into public/images/
import fs from "node:fs";
const src = fs.readFileSync(new URL("../src/lib/photo-sources.ts", import.meta.url), "utf8");
const pairs = [...src.matchAll(/"([^"]+\.(?:webp|jpg|jpeg|png))"\s*:\s*"(https:[^"]+)"/g)];
fs.mkdirSync(new URL("../public/images/", import.meta.url), { recursive: true });
for (const [, name, url] of pairs) {
  const out = new URL(`../public/images/${name}`, import.meta.url);
  if (fs.existsSync(out)) continue;
  const res = await fetch(url);
  if (!res.ok) { console.error("failed", name, res.status); continue; }
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log("saved", name);
}
