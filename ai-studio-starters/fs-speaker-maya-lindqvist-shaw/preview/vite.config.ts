// Builds a static copy of the site + dashboard for previews: npx vite build --config preview/vite.config.ts
// Output: preview-dist/ (relative paths, works from any folder). Links like href="/dashboard"
// work in the real app; in the preview use "#/dashboard" (see README).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  root: r("."),
  base: "./",
  publicDir: r("../public"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@\/lib\/leads\.functions$/, replacement: r("./stub-functions.ts") },
      { find: /^\.\/leads\.functions$/, replacement: r("./stub-functions.ts") },
      { find: /^@\//, replacement: r("../src") + "/" },
    ],
  },
  build: { outDir: r("../preview-dist"), emptyOutDir: true },
});
