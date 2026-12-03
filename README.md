# Polski z Andrzejem

A static, trilingual tutoring website built with Astro. The root page detects the visitor's language, while `/uk/`, `/pl/`, and `/ru/` are directly shareable. Lesson terms are available at `/uk/terms/`, `/pl/terms/`, and `/ru/terms/`.

## Development

Requires Node.js 22.23.4 or newer and npm.

```sh
npm ci
npm run dev
```

For production checks and a local preview:

```sh
npm run format:check
npm run build
npm run preview
```

Browser tests run against the production build. Install Playwright's Chromium if it is not already available:

```sh
npx playwright install chromium
npm test
```

Set `SITE_URL` to the final public origin when building, for example `SITE_URL=https://example.com npm run build` (replace the example with the real domain). It must be an HTTP(S) origin without a path. This enables absolute canonical and alternate-language links, structured data, social preview URLs, and the sitemap. Without it, those absolute URLs are omitted and the sitemap is empty so a test domain is never published by accident.

Deploy `dist/` at the root of that origin on a static host configured to serve directory index files and public assets. Confirm that `/robots.txt`, `/sitemap.xml`, `/social-card.jpg`, and each localized URL are publicly accessible. No server, API, or analytics are required.

## Search and social launch

- After deployment, verify the site in [Google Search Console](https://search.google.com/search-console), submit `https://YOUR-DOMAIN/sitemap.xml`, and use URL Inspection to check the localized pages. Indexing and ranking are not guaranteed.
- Test public links with platform sharing debuggers to refresh cached previews. Share the relevant `/uk/`, `/pl/`, or `/ru/` URL in the language of the post; the preview uses the supplied portrait and localized title and description.
- Share genuinely useful, original teaching tips and short examples from the team's experience. Introduce the teachers and their specialties, then link to the relevant language page. Only publish testimonials, pricing, credentials, or offers that the owner can verify and has permission to use.
- Campaign links can include tags such as `?utm_source=telegram&utm_medium=social&utm_campaign=introduction`. These are preserved during language selection, but this site does not collect analytics; tags alone do not measure traffic. Use a consent-appropriate analytics solution if measurement is later required.
- Keep the tutor information, lesson terms, and contact details current. Check Search Console for queries and page performance after launch, and improve content based on real learner questions rather than keyword stuffing or automated bulk pages.

## Content

Translations and lesson rules are in `src/i18n/content.ts`; tutor images are mapped in `src/data/tutors.ts`. Iwona's lossless cropped portrait in `src/assets/` is derived from her original photo to avoid sending areas outside the displayed frame. The original photographs and source ODT document remain unchanged in the project root.

The published lesson terms reproduce the supplied document, including its refund and acceptance clauses. The owner should review the terms and Ukrainian translation with appropriate legal counsel before public launch; inclusion does not imply legal validation.
