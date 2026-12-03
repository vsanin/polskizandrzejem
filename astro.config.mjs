import { defineConfig } from "astro/config";

const siteUrl = process.env.SITE_URL;
if (siteUrl) {
  const parsed = new URL(siteUrl);
  if (
    !["http:", "https:"].includes(parsed.protocol) ||
    parsed.username ||
    parsed.password ||
    parsed.pathname !== "/" ||
    parsed.search ||
    parsed.hash
  ) {
    throw new Error(
      "SITE_URL must be an HTTP(S) origin without a path, query, or credentials.",
    );
  }
}

export default defineConfig({
  site: siteUrl || undefined,
});
