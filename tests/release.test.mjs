import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import {
  createSecurityHeaders,
  productionOrigin,
  validateReleaseArtifacts,
  validateSiteOrigin,
} from "../scripts/release.mjs";

function releaseFixture() {
  const files = new Map([
    ["social-card.jpg", null],
    ["favicon.png", null],
    ["apple-touch-icon.png", null],
    [
      "robots.txt",
      `User-agent: *\nAllow: /\nSitemap: ${productionOrigin}/sitemap.xml\n`,
    ],
  ]);
  const urls = [];
  function page(locale, suffix = "") {
    const url = `${productionOrigin}/${locale}/${suffix}`;
    const alternates = ["uk", "pl", "ru"]
      .map(
        (language) =>
          `<link rel="alternate" hreflang="${language}" href="${productionOrigin}/${language}/${suffix}">`,
      )
      .join("");
    return `<html><head><link rel="canonical" href="${url}">${alternates}<meta property="og:url" content="${url}"><meta property="og:image" content="${productionOrigin}/social-card.jpg"><meta name="twitter:image" content="${productionOrigin}/social-card.jpg"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", url }] })}</script></head><body></body></html>`;
  }
  for (const locale of ["uk", "pl", "ru"]) {
    for (const suffix of ["", "terms/", "privacy/", "lessons/beginners/"]) {
      files.set(`${locale}/${suffix}index.html`, page(locale, suffix));
      urls.push(`${productionOrigin}/${locale}/${suffix}`);
    }
  }
  files.set("index.html", page("uk"));
  files.set(
    "sitemap.xml",
    `<urlset>${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
  );
  return files;
}

test("origin is optional for development but mandatory for a direct release", () => {
  assert.equal(validateSiteOrigin(undefined), undefined);
  assert.throws(
    () => validateSiteOrigin(undefined, { required: true }),
    /required/,
  );
  assert.equal(
    validateSiteOrigin("https://polskizandrzejem.com/"),
    productionOrigin,
  );
  assert.equal(
    validateSiteOrigin("http://localhost:4321/"),
    "http://localhost:4321",
  );
});

test("origin rejects empty, malformed and non-origin URLs", () => {
  for (const value of [
    "",
    "not-a-url",
    "ftp://example.com",
    "https://user:password@example.com",
    "https://example.com/path/",
    "https://example.com?preview=true",
    "https://example.com#fragment",
    " https://example.com",
    "https://exam\nple.com",
  ]) {
    assert.throws(() => validateSiteOrigin(value), /SITE_URL/, value);
  }
});

test("release derives sitemap coverage from all generated localized routes", () => {
  assert.deepEqual(
    validateReleaseArtifacts(releaseFixture(), productionOrigin),
    {
      pages: 12,
      sitemapUrls: 12,
    },
  );
});

test("release rejects missing sitemap routes and stale or foreign URLs", () => {
  const files = releaseFixture();
  files.set(
    "sitemap.xml",
    files
      .get("sitemap.xml")
      .replace(
        `${productionOrigin}/pl/privacy/`,
        "https://preview.example/pl/privacy/",
      ),
  );
  assert.throws(
    () => validateReleaseArtifacts(files, productionOrigin),
    /Sitemap missing[\s\S]*Sitemap contains unexpected/,
  );
});

test("release rejects incorrect canonical, alternate targets and JSON-LD URLs", () => {
  const files = releaseFixture();
  files.set(
    "pl/privacy/index.html",
    files.get("pl/privacy/index.html").replaceAll("/pl/privacy/", "/pl/terms/"),
  );
  assert.throws(
    () => validateReleaseArtifacts(files, productionOrigin),
    /canonical[\s\S]*hreflang[\s\S]*JSON-LD/,
  );
});

test("release rejects noindex pages, missing assets and blocked crawlers", () => {
  const files = releaseFixture();
  files.set(
    "pl/index.html",
    files
      .get("pl/index.html")
      .replace("</head>", '<meta name="robots" content="noindex"></head>'),
  );
  files.set("robots.txt", `${files.get("robots.txt")}Disallow: /\n`);
  files.delete("social-card.jpg");
  assert.throws(
    () => validateReleaseArtifacts(files, productionOrigin),
    /noindex[\s\S]*blocks the entire site[\s\S]*Missing public asset/,
  );
});

test("report-only policy hashes exact inline bytes without unsafe-inline", () => {
  const source = "\nconsole.log('language selection');\n";
  const style = "body{color:black}";
  const files = new Map([
    [
      "index.html",
      `<script>${source}</script><script src="/app.js"></script><style>${style}</style>`,
    ],
  ]);
  const headers = createSecurityHeaders(files);
  for (const inline of [source, style]) {
    assert.ok(
      headers.includes(createHash("sha256").update(inline).digest("base64")),
    );
  }
  assert.match(headers, /Content-Security-Policy-Report-Only:/);
  assert.doesNotMatch(headers, /unsafe-inline|includeSubDomains|preload/);
  assert.match(headers, /Strict-Transport-Security: max-age=31536000/);
});
