import { spawnSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import {
  createSecurityHeaders,
  productionOrigin,
  readReleaseFiles,
  validateReleaseArtifacts,
  validateSiteOrigin,
} from "./release.mjs";

const root = new URL("../", import.meta.url);
const siteOrigin = validateSiteOrigin(
  process.env.SITE_URL ?? productionOrigin,
  {
    required: true,
  },
);
console.log(`Production build origin: ${siteOrigin}`);
const astro = fileURLToPath(new URL("node_modules/astro/bin/astro.mjs", root));
for (const command of ["check", "build"]) {
  const result = spawnSync(process.execPath, [astro, command], {
    cwd: fileURLToPath(root),
    env: { ...process.env, SITE_URL: siteOrigin },
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const files = await readReleaseFiles(fileURLToPath(new URL("dist/", root)));
const report = validateReleaseArtifacts(files, siteOrigin);
await writeFile(
  new URL("dist/_headers", root),
  createSecurityHeaders(files),
  "utf8",
);
console.log(
  `Release validated: ${report.pages} localized pages, ${report.sitemapUrls} sitemap URLs; generated dist/_headers.`,
);
