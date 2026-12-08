import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "e592afa6df4ce862c27b51cdde931099",
  worker: defineWorker({
    name: "cloudflare-test",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-07",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
    },
  }),
});
