import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    // Several suites enforce real latency budgets. Leave CPU headroom so
    // file-level parallelism cannot turn scheduler contention into false reds.
    maxWorkers: "30%",
    include: [
      "features/**/*.test.{ts,tsx}",
      "next.config.test.ts",
      "scripts/**/*.test.ts",
      "scripts/**/*.test.mjs",
      "studio/**/*.test.ts",
    ],
    // Repository checks that must run without Vitest keep their suites in
    // `node:test`, so `npm test` hands exactly these files to `node --test`.
    // A new one belongs in both lists or Vitest reports it as an empty suite.
    exclude: [
      "scripts/check-material-font.test.mjs",
      "scripts/check-markdown-links.test.mjs",
      "scripts/check-deployment.test.mjs",
      "scripts/check-vercel-config.test.mjs",
      "scripts/check-runtime-artifact.test.mjs",
      "scripts/build-main-integration.test.mjs",
      "scripts/check-architecture.test.mjs",
      "scripts/probe-model-pool.test.mjs",
      "scripts/local-ai-demo.test.mjs",
      "scripts/local-image-demo.test.mjs",
      "scripts/probe-local-ai.test.mjs",
      "scripts/label-corpus.test.mjs",
      "scripts/label-eval-plan.test.mjs",
      "studio/film/boundary.test.mjs",
      "studio/film/copy.test.mjs",
      "studio/film/preflight.test.mjs",
      "studio/film/render.test.mjs",
    ],
  },
});
