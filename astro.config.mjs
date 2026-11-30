// @ts-check
import { defineConfig } from "astro/config";
import { BASE_PATH, SITE_ORIGIN } from "./site.config.mjs";

// https://astro.build/config
export default defineConfig({
  site: SITE_ORIGIN,
  base: BASE_PATH,
  trailingSlash: "ignore",
  build: {
    inlineStylesheets: "always",
  },
});
