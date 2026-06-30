import { copyFileSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: ["react", "react-dom"],
  // The whole library is interactive (hooks, context, event handlers), so
  // mark the bundle as client-only for Next.js App Router consumers.
  banner: { js: '"use client";' },
  // Copy the stylesheet alongside the JS bundle so consumers can
  // `import "paper-ui/styles.css"` once at their app root.
  async onSuccess() {
    copyFileSync("src/styles.css", "dist/styles.css");
  },
});
