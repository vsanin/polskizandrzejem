import { defineConfig } from "astro/config";
import { validateSiteOrigin } from "./scripts/release.mjs";

const siteUrl = validateSiteOrigin(process.env.SITE_URL, {
  required: process.argv.includes("build"),
});

export default defineConfig({
  site: siteUrl || undefined,
});
