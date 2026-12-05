import { fileURLToPath } from "node:url";
import {
  productionOrigin,
  readReleaseFiles,
  validateReleaseArtifacts,
  validateSiteOrigin,
} from "./release.mjs";

const origin = validateSiteOrigin(process.env.SITE_URL ?? productionOrigin, {
  required: true,
});
const files = await readReleaseFiles(
  fileURLToPath(new URL("../dist/", import.meta.url)),
);
console.log(validateReleaseArtifacts(files, origin));
