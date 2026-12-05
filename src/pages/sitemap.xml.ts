import type { APIRoute } from "astro";
import { offerIds } from "../data/offers";
import { locales } from "../i18n/locales";

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? locales.flatMap((locale) => [
        new URL(`/${locale}/`, site).href,
        new URL(`/${locale}/terms/`, site).href,
        new URL(`/${locale}/privacy/`, site).href,
        ...offerIds.map(
          (offerId) => new URL(`/${locale}/${offerId}/`, site).href,
        ),
      ])
    : [];
  const entries = urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
