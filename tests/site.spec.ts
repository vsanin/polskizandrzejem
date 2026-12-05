import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("detects the first supported browser language and preserves the anchor", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", {
      value: ["de-DE", "pl-PL", "ru"],
    });
  });
  await page.goto("/?utm_source=telegram&utm_medium=social#team");
  await expect(page).toHaveURL(
    /\/pl\/\?utm_source=telegram&utm_medium=social#team$/,
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
});

test("falls back to Ukrainian and honors explicit locale routes", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", { value: ["de-DE"] });
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await page.goto("/ru/");
  await expect(page).toHaveURL(/\/ru\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("remembers a language choice and switches equivalent pages and anchors", async ({
  page,
}) => {
  await page.goto("/uk/?utm_source=telegram#team");
  await page
    .getByRole("navigation", { name: "Мова сайту" })
    .first()
    .getByRole("link", { name: "Polski" })
    .click();
  await expect(page).toHaveURL(/\/pl\/\?utm_source=telegram#team$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/pl\/$/);
  await page.goto("/pl/terms/");
  await page
    .getByRole("navigation", { name: "Język strony" })
    .first()
    .getByRole("link", { name: "Русский" })
    .click();
  await expect(page).toHaveURL(/\/ru\/terms\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("language selection works when storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
    });
    Object.defineProperty(navigator, "languages", { value: ["ru-RU"] });
  });
  await page.goto("/");
  await expect(page).toHaveURL(/\/ru\/$/);
  await page
    .getByRole("navigation", { name: "Язык сайта" })
    .first()
    .getByRole("link", { name: "Polski" })
    .click();
  await expect(page).toHaveURL(/\/pl\/$/);
});

test("Telegram links open in a new tab", async ({ page, context }) => {
  await context.route("https://t.me/asanin93*", (route) =>
    route.fulfill({ contentType: "text/html", body: "Telegram" }),
  );
  for (const locale of ["uk", "pl", "ru"]) {
    for (const suffix of ["", "terms/"]) {
      await page.goto(`/${locale}/${suffix}`);
      const links = page.locator('a[href^="https://t.me/asanin93"]:visible');
      expect(await links.count()).toBeGreaterThanOrEqual(2);
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
        const popupPromise = page.waitForEvent("popup");
        await link.click();
        const popup = await popupPromise;
        await popup.waitForLoadState();
        await expect(popup).toHaveURL(/^https:\/\/t\.me\/asanin93(?:\?|$)/);
        await expect(page).toHaveURL(new RegExp(`/${locale}/${suffix}$`));
        await popup.close();
      }
    }
  }
});

for (const locale of ["uk", "pl", "ru"]) {
  test(`${locale} content, contacts, terms and accessibility`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".tutor-card")).toHaveCount(3);
    await expect(page.locator(".tutor-photo img")).toHaveCount(3);
    await page.locator("summary").first().click();
    await expect(page.locator("details").first()).toHaveAttribute("open", "");
    for (const link of await page.locator('a[href*="t.me"]').all()) {
      await expect(link).toHaveAttribute(
        "href",
        /^https:\/\/t\.me\/asanin93(?:\?|$)/,
      );
    }
    const accessibility = await new AxeBuilder({ page }).analyze();
    expect(accessibility.violations).toEqual([]);
    await page.goto(`/${locale}/terms/`);
    await expect(page.locator(".terms-section")).toHaveCount(6);
    await expect(page.locator(".terms-section p")).toHaveCount(19);
    await expect(page.locator(".terms-page")).toContainText("12");
    await expect(page.locator(".terms-page")).toContainText("10");
    const termsAccessibility = await new AxeBuilder({ page }).analyze();
    expect(termsAccessibility.violations).toEqual([]);
  });
}

test("terms section headings match the numbered clauses", async ({ page }) => {
  for (const locale of ["uk", "pl", "ru"]) {
    await page.goto(`/${locale}/terms/`);
    const sections = page.locator(".terms-section");
    for (let index = 0; index < 6; index++) {
      await expect(sections.nth(index).locator("h2")).toContainText(
        new RegExp(`^${index + 1}\\.\\s+`),
      );
      await expect(sections.nth(index).locator("p").first()).toContainText(
        `${index + 1}.1.`,
      );
    }
  }
});

test("search and social metadata matches each localized page", async ({
  page,
  request,
}) => {
  const siteUrl = process.env.SITE_URL;
  for (const locale of ["uk", "pl", "ru"]) {
    for (const suffix of [
      "",
      "terms/",
      "privacy/",
      "beginners/",
      "conversation/",
      "exams/",
    ]) {
      await page.goto(`/${locale}/${suffix}`);
      const title = await page.title();
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        "content",
        title,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
      if (siteUrl) {
        const origin = new URL(siteUrl).origin;
        const canonical = `${origin}/${locale}/${suffix}`;
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          "href",
          canonical,
        );
        await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
          "content",
          canonical,
        );
        await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
          "content",
          `${origin}/social-card.jpg`,
        );
        for (const alternate of ["uk", "pl", "ru"]) {
          await expect(
            page.locator(`link[hreflang="${alternate}"]`),
          ).toHaveAttribute("href", `${origin}/${alternate}/${suffix}`);
        }
        const json = await page
          .locator('script[type="application/ld+json"]')
          .textContent();
        const graph = JSON.parse(json ?? "")["@graph"];
        expect(
          graph.find(
            (entry: { "@type": string }) => entry["@type"] === "WebPage",
          ).url,
        ).toBe(canonical);
      } else {
        await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
        await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
      }
    }
  }
  const image = await request.get("/social-card.jpg");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toContain("image/jpeg");
});

test("brand and browser icons load on home and terms pages", async ({
  page,
  request,
}) => {
  for (const suffix of ["", "terms/"]) {
    await page.goto(`/pl/${suffix}`);
    for (const icon of [
      ['link[rel="icon"][sizes="32x32"]', "/favicon.png"],
      ['link[rel="icon"][sizes="192x192"]', "/brand-icon.png"],
      ['link[rel="apple-touch-icon"]', "/apple-touch-icon.png"],
    ]) {
      await expect(page.locator(icon[0])).toHaveAttribute("href", icon[1]);
      const response = await request.get(icon[1]);
      expect(response.ok()).toBe(true);
      expect(response.headers()["content-type"]).toContain("image/png");
    }
    const marks = page.locator(".brand-mark");
    await expect(marks).toHaveCount(2);
    for (const mark of await marks.all()) {
      await expect(mark).toHaveAttribute("src", "/brand-icon.png");
      await expect(mark).toHaveJSProperty("naturalWidth", 192);
    }
  }
});

test("robots and sitemap use only the configured origin", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    if (doc.querySelector("parsererror"))
      throw new Error("Invalid sitemap XML");
    return Array.from(
      doc.getElementsByTagName("loc"),
      (element) => element.textContent,
    );
  }, sitemap);
  expect(robots).toContain("User-agent: *\nAllow: /");
  if (process.env.SITE_URL) {
    const origin = new URL(process.env.SITE_URL).origin;
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
    expect(urls).toEqual(
      ["uk", "pl", "ru"].flatMap((locale) => [
        `${origin}/${locale}/`,
        `${origin}/${locale}/terms/`,
        `${origin}/${locale}/privacy/`,
        `${origin}/${locale}/beginners/`,
        `${origin}/${locale}/conversation/`,
        `${origin}/${locale}/exams/`,
      ]),
    );
  } else {
    expect(robots).not.toContain("Sitemap:");
    expect(urls).toEqual([]);
  }
});
for (const width of [
  320, 540, 541, 760, 761, 768, 900, 901, 1000, 1001, 1440,
]) {
  test(`layout fits viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of ["uk", "pl", "ru"]) {
      await page.goto(`/${locale}/`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    }
  });
}

test("phone and tablet navigation has usable touch targets without overlap", async ({
  page,
}) => {
  for (const width of [320, 390, 760, 761, 768, 900, 901, 1000, 1001]) {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of ["uk", "pl", "ru"]) {
      await page.goto(`/${locale}/`);
      const links = page.locator(
        ".site-header .brand, .site-header .main-nav a, .site-header .languages a, .site-header .header-contact:visible",
      );
      const rectangles = await links.evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height,
          };
        }),
      );
      for (const [index, rect] of rectangles.entries()) {
        expect(
          rect.width,
          `${width}px ${locale} link ${index}`,
        ).toBeGreaterThanOrEqual(44);
        expect(
          rect.height,
          `${width}px ${locale} link ${index}`,
        ).toBeGreaterThanOrEqual(44);
        expect(
          rect.left,
          `${width}px ${locale} link ${index}`,
        ).toBeGreaterThanOrEqual(0);
        expect(
          rect.right,
          `${width}px ${locale} link ${index}`,
        ).toBeLessThanOrEqual(width);
        for (const other of rectangles.slice(index + 1)) {
          const overlaps =
            rect.left < other.right &&
            rect.right > other.left &&
            rect.top < other.bottom &&
            rect.bottom > other.top;
          expect(overlaps, `${width}px ${locale} links overlap`).toBe(false);
        }
      }
    }
  }
});

test("the phone header fits the brand and languages on one row when space allows", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const locale of ["uk", "pl", "ru"]) {
    await page.goto(`/${locale}/`);
    const brand = await page.locator(".site-header .brand").boundingBox();
    const languages = await page
      .locator(".site-header .languages")
      .boundingBox();
    const navigation = await page.locator(".main-nav").boundingBox();
    if (!brand || !languages || !navigation) {
      throw new Error(`Missing header elements for ${locale}`);
    }
    expect(Math.abs(brand.y - languages.y)).toBeLessThan(2);
    expect(navigation.y).toBeGreaterThanOrEqual(brand.y + brand.height);
  }
});

test("footer navigation and languages work on home and terms pages", async ({
  page,
}) => {
  for (const locale of ["uk", "pl", "ru"]) {
    for (const suffix of ["", "terms/"]) {
      await page.goto(`/${locale}/${suffix}`);
      const footer = page.locator(".site-footer");
      await expect(footer.locator(".footer-bottom")).toContainText(
        "© 2026 Polski z Andrzejem",
      );
      for (const section of ["goals", "approach", "team"]) {
        await expect(
          footer.locator(`a[href="/${locale}/#${section}"]`),
        ).toBeVisible();
      }
      await expect(
        footer.locator(`.footer-links a[href="/${locale}/terms/"]`),
      ).toBeVisible();
      await expect(
        footer.locator('a[href="https://t.me/asanin93"]'),
      ).toBeVisible();
      await expect(
        footer.locator(`a[data-language="${locale}"]`),
      ).toHaveAttribute("aria-current", "page");
      await footer.locator('a[data-language="pl"]').focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`/pl/${suffix}$`));
    }
  }
});

test("self-hosted body font loads Latin, Polish and Cyrillic characters", async ({
  page,
}) => {
  await page.goto("/uk/");
  await expect(page.locator("body")).toHaveCSS(
    "font-family",
    /Manrope Variable/,
  );
  for (const text of ["A", "Ł", "Ї", "Ґ", "Я"]) {
    const loaded = await page.evaluate(async (sample) => {
      const faces = await document.fonts.load(
        '400 16px "Manrope Variable"',
        sample,
      );
      return (
        faces.length > 0 && faces.every((face) => face.status === "loaded")
      );
    }, text);
    expect(loaded, text).toBe(true);
  }
});

test("tutor disclosures identify the individual teacher", async ({ page }) => {
  for (const [locale, label, names] of [
    ["uk", "Про підхід до навчання", ["Андрій", "Марія", "Івона"]],
    ["pl", "O podejściu do nauki", ["Andrzej", "Maria", "Iwona"]],
    ["ru", "О подходе к обучению", ["Андрей", "Мария", "Ивона"]],
  ] as const) {
    await page.goto(`/${locale}/`);
    for (const [index, name] of names.entries()) {
      const disclosure = page.locator(".tutor-card summary").nth(index);
      await expect(disclosure).toHaveText(label + "+");
      await expect(disclosure).toHaveAccessibleName(`${label}: ${name}`);
    }
  }
});

test("localized pricing follows the team and is reachable from the FAQ without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const [locale, title, names, trial, minimumLevel] of [
    [
      "uk",
      "Формат занять та ціни",
      ["Андрієм", "Марією", "Івоною"],
      "Безкоштовне пробне заняття",
      "рекомендований мінімальний рівень",
    ],
    [
      "pl",
      "Forma zajęć i cennik",
      ["Andrzejem", "Marią", "Iwoną"],
      "Bezpłatna lekcja próbna",
      "zalecany minimalny poziom",
    ],
    [
      "ru",
      "Формат занятий и цены",
      ["Андреем", "Марией", "Ивоной"],
      "Бесплатное пробное занятие",
      "рекомендуемый минимальный уровень",
    ],
  ] as const) {
    await page.goto(`/${locale}/`);
    const pricing = page.locator("#pricing");
    await expect(pricing.locator("h2")).toHaveText(title);
    await expect(pricing).not.toContainText(/🇵🇱|😊/);
    await expect(pricing).toContainText("50");
    await expect(page.locator("#team + #pricing")).toHaveCount(1);
    const cards = pricing.locator(".pricing-card");
    await expect(cards).toHaveCount(3);
    for (const [index, name] of names.entries()) {
      const card = cards.nth(index);
      await expect(card.locator("h3")).toContainText(name);
      await expect(card).toContainText(index === 1 ? "60 zł" : "75 zł");
      await expect(card).toContainText(index === 1 ? "500 zł" : "650 zł");
      const savings = card.locator(".pricing-rates .pricing-savings");
      await expect(savings).toBeVisible();
      await expect(savings.locator("strong")).toHaveText("100 zł");
      await expect(savings.locator("small")).toContainText("10");
    }
    await expect(cards.nth(0)).toContainText("C1+");
    await expect(cards.nth(1)).toContainText(trial);
    await expect(cards.nth(1)).toContainText("25");
    await expect(cards.nth(1)).toContainText("B1+");
    await expect(cards.nth(2)).toContainText(minimumLevel);
    await expect(cards.nth(2)).toContainText("B1");
    await expect(
      pricing.locator('a[href^="https://t.me/asanin93"]'),
    ).toHaveCount(0);
    const priceQuestion = page.locator(".faq-item").filter({
      has: page.locator('a[href="#pricing"]'),
    });
    await priceQuestion.locator("summary").click();
    await priceQuestion.locator("a").click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/#pricing$`));
  }
  await context.close();
});

test("the founder's name is localized in Ukrainian and Russian", async ({
  page,
}) => {
  for (const [locale, name, contact] of [
    ["uk", "Андрій", "Написати Андрію в Telegram"],
    ["ru", "Андрей", "Написать Андрею в Telegram"],
  ] as const) {
    await page.goto(`/${locale}/`);
    await expect(page.locator(".tutor-card").first().locator("h3")).toHaveText(
      name,
    );
    await expect(page.getByRole("link", { name: contact })).toBeVisible();
    await expect(page.locator(".tutor-photo img").first()).toHaveAttribute(
      "alt",
      new RegExp(`^${name},`),
    );
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute(
      "content",
      /Андж/,
    );
    await expect(page.locator("body")).not.toContainText("Андж");
  }
});

test("social links work without JavaScript in every language", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 800 },
  });
  const page = await context.newPage();
  const links = [
    ["Instagram", "https://www.instagram.com/polski_z_andrzejem/"],
    [
      "TikTok",
      "https://www.tiktok.com/@andrzej_jzyk.pols?_r=1&_t=ZN-9BmNun0AxwE",
    ],
    ["YouTube", "https://www.youtube.com/@polski_z_andrzejem"],
    ["Threads", "https://www.threads.com/@polski_z_andrzejem"],
    ["Preply", "https://preply.in/st2EuekN?ts=17935292"],
    [
      "Facebook",
      "https://www.facebook.com/people/Polski-z-Andrzejem/61596275271496/",
    ],
  ] as const;
  for (const [locale, newTab] of [
    ["uk", "Відкривається в новій вкладці"],
    ["pl", "Otwiera się w nowej karcie"],
    ["ru", "Открывается в новой вкладке"],
  ] as const) {
    await page.goto(`/${locale}/`);
    const section = page.locator("#social");
    await expect(section.locator("a")).toHaveCount(links.length);
    await expect(section.locator(".social-link-icon svg")).toHaveCount(5);
    await expect(
      section.locator(".social-link-icon[aria-hidden='true']"),
    ).toHaveCount(6);
    for (const [name, href] of links) {
      const link = section.getByRole("link", { name: new RegExp(`^${name}`) });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toHaveAccessibleName(new RegExp(`${newTab}\\)`));
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeVisible();
      const box = await link.boundingBox();
      if (!box) throw new Error(`Missing ${name} link for ${locale}`);
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(320);
    }
    await section.getByRole("link", { name: /^Instagram/ }).focus();
    await expect(
      section.getByRole("link", { name: /^Instagram/ }),
    ).toBeFocused();
  }
  await context.close();
});

test("social platform names and arrows do not overlap at tablet widths", async ({
  page,
}) => {
  for (const width of [760, 761, 768, 900, 901]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/uk/");
    for (const link of await page.locator(".social-link").all()) {
      const name = await link.locator(".social-link-name").boundingBox();
      const arrow = await link.locator(".social-link-arrow").boundingBox();
      if (!name || !arrow) throw new Error("Missing social card elements");
      expect(name.x + name.width, `${width}px`).toBeLessThanOrEqual(arrow.x);
    }
  }
});

test("social links open a new tab without navigating away", async ({
  page,
  context,
}) => {
  await context.route("https://preply.in/**", (route) =>
    route.fulfill({ status: 200, body: "Preply" }),
  );
  await page.goto("/uk/");
  const [newTab] = await Promise.all([
    context.waitForEvent("page"),
    page
      .locator("#social")
      .getByRole("link", { name: /^Preply/ })
      .click(),
  ]);
  await newTab.waitForLoadState();
  await expect(newTab).toHaveURL("https://preply.in/st2EuekN?ts=17935292");
  await expect(page).toHaveURL(/\/uk\/$/);
  await newTab.close();
});

test("Maria and Iwona use their updated portraits", async ({ page }) => {
  await page.goto("/uk/");
  for (const [tutor, filename] of [
    ["maria", "maria."],
    ["iwona", "iwona."],
  ] as const) {
    const image = page.locator(`.tutor-${tutor} .tutor-photo img`);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    await expect(image).toHaveAttribute(
      "src",
      new RegExp(filename.replace(".", "\\.")),
    );
  }
});

test("decorative arrows use accessible, font-independent icons without stars", async ({
  page,
}) => {
  await page.goto("/uk/");
  await expect(page.locator(".hero-highlights li")).toHaveCount(3);
  await expect(page.locator(".hero-highlights .decorative-icon")).toHaveCount(
    0,
  );
  await expect(page.locator(".hero-flower, .contact-graphic")).toHaveCount(0);
  await expect(page.locator(".social-link-arrow .decorative-icon")).toHaveCount(
    6,
  );
  for (const icon of await page.locator(".decorative-icon").all()) {
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    await expect(icon).toHaveAttribute("focusable", "false");
  }
  await expect(page.locator("body")).not.toContainText(/[✳↗↓]/);
});

test("content, language links and contact work without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await page
    .getByRole("navigation", { name: "Мова сайту" })
    .first()
    .getByRole("link", { name: "Polski" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
  await expect(
    page.locator('a[href^="https://t.me/asanin93"]').first(),
  ).toBeVisible();
  await page.locator("summary").first().click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await context.close();
});

test("portraits load when scrolled into view and disclosures work with a keyboard", async ({
  page,
}) => {
  await page.goto("/uk/");
  for (const image of await page.locator(".tutor-photo img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => element.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  const disclosure = page.locator(".tutor-card summary").first();
  await disclosure.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await expect(disclosure).toBeFocused();
});

test("desktop portraits use appropriately sized responsive images", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto("/uk/");
  for (const [selector, expectedWidth] of [
    [".hero-photo img", "480w"],
    [".tutor-photo img", "400w"],
  ] as const) {
    for (const image of await page.locator(selector).all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((img: HTMLImageElement) => {
            const candidate = img.srcset
              .split(",")
              .map((item) => item.trim().split(/\s+/))
              .find(
                ([url]) => new URL(url, location.href).href === img.currentSrc,
              );
            return candidate?.[1];
          }),
        )
        .toBe(expectedWidth);
    }
  }
  await context.close();
});

test("reduced motion disables smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/uk/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

for (const locale of ["uk", "pl", "ru"]) {
  test(`${locale} tutor specialties and FAQs remain usable without JavaScript`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`/${locale}/`);
    await expect(page.locator(".specialties")).toHaveCount(3);
    await expect(page.locator(".faq-item")).toHaveCount(7);
    const rescheduling = page.locator(".faq-item").last();
    await rescheduling.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(rescheduling).toHaveAttribute("open", "");
    await expect(rescheduling).toContainText("12");
    await page.locator(".faq-intro a").click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/terms/$`));
    await context.close();
  });
}
