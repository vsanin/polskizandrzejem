import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export const productionOrigin = "https://polskizandrzejem.com";
const locales = ["uk", "pl", "ru"];

export function validateSiteOrigin(value, { required = false } = {}) {
  if (value === undefined) {
    if (required)
      throw new Error("SITE_URL is required for a production build.");
    return undefined;
  }
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("SITE_URL must be an HTTP(S) origin.");
  }
  if (
    /\s/.test(value) ||
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an HTTP(S) origin without a path, query, or credentials.",
    );
  }
  return url.origin;
}

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(
      ([, name, doubleQuoted, singleQuoted]) => [
        name.toLowerCase(),
        doubleQuoted ?? singleQuoted,
      ],
    ),
  );
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(
    ([tag]) => attributes(tag),
  );
}

function pagePath(filename) {
  return filename === "index.html"
    ? "/"
    : filename.endsWith("/index.html")
      ? `/${filename.slice(0, -"index.html".length)}`
      : `/${filename}`;
}

export async function readReleaseFiles(directory) {
  const files = new Map();
  async function visit(relative = "") {
    for (const entry of await readdir(path.join(directory, relative), {
      withFileTypes: true,
    })) {
      const filename = path.posix.join(relative, entry.name);
      if (entry.isDirectory()) await visit(filename);
      else if (/\.(html|xml|txt)$/.test(filename)) {
        files.set(
          filename,
          await readFile(path.join(directory, filename), "utf8"),
        );
      } else files.set(filename, null);
    }
  }
  await visit();
  return files;
}

export function validateReleaseArtifacts(files, siteOrigin) {
  const origin = validateSiteOrigin(siteOrigin, { required: true });
  const errors = [];
  const localizedUrls = new Set();
  const availablePaths = new Set(
    [...files.keys()].filter((name) => name.endsWith(".html")).map(pagePath),
  );
  const expect = (condition, message) => {
    if (!condition) errors.push(message);
  };
  for (const [filename, html] of files) {
    if (!filename.endsWith(".html")) continue;
    const route = pagePath(filename);
    const localized = /^\/(uk|pl|ru)\/(.*)$/.exec(route);
    if (!localized && route !== "/") continue;
    const expectedUrl = new URL(route === "/" ? "/uk/" : route, origin).href;
    const links = tags(html, "link");
    const metadata = tags(html, "meta");
    const canonical = links.filter((link) => link.rel === "canonical");
    expect(
      canonical.length === 1 && canonical[0].href === expectedUrl,
      `${route}: canonical must be ${expectedUrl}`,
    );
    if (localized) localizedUrls.add(expectedUrl);
    for (const locale of locales) {
      const alternatePath = `/${locale}/${localized?.[2] ?? ""}`;
      const alternatives = links.filter(
        (link) => link.rel === "alternate" && link.hreflang === locale,
      );
      expect(
        alternatives.length === 1 &&
          alternatives[0].href === new URL(alternatePath, origin).href &&
          availablePaths.has(alternatePath),
        `${route}: missing or invalid ${locale} hreflang target`,
      );
    }
    for (const link of links.filter(
      (link) => link.rel === "alternate" && link.hreflang === "x-default",
    )) {
      let target;
      try {
        target = new URL(link.href);
      } catch {
        // The assertion below reports malformed targets with the page context.
      }
      expect(
        target?.origin === origin && availablePaths.has(target.pathname),
        `${route}: invalid x-default target`,
      );
    }
    for (const [key, expected] of [
      ["og:url", expectedUrl],
      ["og:image", `${origin}/social-card.jpg`],
      ["twitter:image", `${origin}/social-card.jpg`],
    ]) {
      expect(
        metadata.some(
          (meta) =>
            (meta.property === key || meta.name === key) &&
            meta.content === expected,
        ),
        `${route}: missing or invalid ${key}`,
      );
    }
    expect(
      !metadata.some(
        (meta) =>
          ["robots", "googlebot"].includes(meta.name?.toLowerCase()) &&
          /noindex|none/i.test(meta.content ?? ""),
      ),
      `${route}: production page must not be noindex`,
    );
    const schemas = [
      ...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi),
    ].filter(([, attrs]) => attributes(attrs).type === "application/ld+json");
    expect(schemas.length > 0, `${route}: missing JSON-LD`);
    for (const [, , source] of schemas) {
      try {
        const data = JSON.parse(source);
        const graph = data["@graph"] ?? [data];
        expect(
          graph.some(
            (item) => item["@type"] === "WebPage" && item.url === expectedUrl,
          ),
          `${route}: JSON-LD WebPage URL must match canonical`,
        );
      } catch {
        errors.push(`${route}: invalid JSON-LD`);
      }
    }
  }
  expect(files.has("index.html"), "Missing root language-selection page");
  expect(localizedUrls.size > 0, "No localized HTML pages found");
  const sitemap = files.get("sitemap.xml") ?? "";
  const sitemapUrls = [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(
    ([, url]) => url.trim(),
  );
  expect(
    sitemapUrls.length === new Set(sitemapUrls).size,
    "Sitemap contains duplicate URLs",
  );
  for (const url of localizedUrls)
    expect(sitemapUrls.includes(url), `Sitemap missing ${url}`);
  for (const url of sitemapUrls)
    expect(localizedUrls.has(url), `Sitemap contains unexpected URL ${url}`);
  expect(
    (files.get("robots.txt") ?? "")
      .split(/\r?\n/)
      .includes(`Sitemap: ${origin}/sitemap.xml`),
    "robots.txt must advertise the production sitemap",
  );
  expect(
    !/^Disallow:\s*\/\s*$/im.test(files.get("robots.txt") ?? ""),
    "robots.txt blocks the entire site",
  );
  for (const asset of [
    "social-card.jpg",
    "favicon.png",
    "apple-touch-icon.png",
  ])
    expect(files.has(asset), `Missing public asset ${asset}`);
  if (errors.length)
    throw new Error(`Release validation failed:\n- ${errors.join("\n- ")}`);
  return { pages: localizedUrls.size, sitemapUrls: sitemapUrls.length };
}

export function createSecurityHeaders(files) {
  const scriptHashes = new Set();
  const styleHashes = new Set();
  const hash = (source) =>
    `'sha256-${createHash("sha256").update(source).digest("base64")}'`;
  for (const [filename, html] of files) {
    if (!filename.endsWith(".html")) continue;
    for (const [, attrs, source] of html.matchAll(
      /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,
    )) {
      if (!attributes(attrs).src) scriptHashes.add(hash(source));
    }
    for (const [, source] of html.matchAll(
      /<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi,
    ))
      styleHashes.add(hash(source));
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...scriptHashes].sort().join(" ")}`.trim(),
    `style-src 'self' ${[...styleHashes].sort().join(" ")}`.trim(),
    "img-src 'self' data:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'none'",
  ].join("; ");
  return `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Strict-Transport-Security: max-age=31536000\n  Content-Security-Policy-Report-Only: ${policy}\n`;
}
