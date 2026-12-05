import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

test("security reporting contact is served as a valid plain-text file", async ({
  request,
}) => {
  const response = await request.get("/.well-known/security.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/plain");
  const body = await response.text();
  expect(body).toMatch(/^Contact: https:\/\/t\.me\/asanin93$/m);
  expect(body).toMatch(
    /^Canonical: https:\/\/polskizandrzejem\.com\/\.well-known\/security\.txt$/m,
  );
  const expires = body.match(/^Expires: (.+)$/m);
  expect(expires).not.toBeNull();
  const expiryTime = Date.parse(expires![1]);
  expect(expiryTime).toBeGreaterThan(Date.now());
  expect(expiryTime).toBeLessThan(Date.now() + 366 * 24 * 60 * 60 * 1000);
});

test("team profiles omit offers and pricing cards omit enquiry buttons", async ({
  page,
}) => {
  for (const locale of ["uk", "pl", "ru"]) {
    await page.goto(`/${locale}/?utm_source=private-campaign#team`);
    await expect(page.locator("#team")).not.toContainText("zł");
    await expect(page.locator("#team a")).toHaveCount(0);
    await expect(page.locator("#pricing .pricing-card a")).toHaveCount(0);
    await expect(
      page.locator("#contact [data-contact-placement='final']"),
    ).toBeVisible();
  }
});

test("goal links lead to useful localized offers and equivalent language pages without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const locale of ["uk", "pl", "ru"]) {
    await page.goto(`/${locale}/`);
    const goalLinks = page.locator("#goals .goal-card a");
    await expect(goalLinks).toHaveCount(3);
    for (const offerId of ["beginners", "conversation", "exams"]) {
      const response = await page.goto(`/${locale}/${offerId}/`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const teacherLinks = page.locator(
        "[data-contact-placement='offer-teacher']",
      );
      await expect(teacherLinks).toHaveCount(offerId === "beginners" ? 2 : 1);
      for (const link of await teacherLinks.all()) {
        const href = await link.getAttribute("href");
        const draft = new URL(href ?? "").searchParams.get("text");
        expect(draft).toBeTruthy();
        await expect(link).toHaveAttribute("data-contact-offer", offerId);
        await expect(link).toHaveAttribute(
          "data-contact-tutor",
          /andrzej|maria|iwona/,
        );
      }
      await expect(page.locator(".offer-page")).toContainText("50");
      await expect(page.locator(".offer-page")).toContainText(
        offerId === "beginners" ? "500 PLN" : "650 PLN",
      );
      await expect(page.locator(".offer-page")).toContainText(
        offerId === "beginners" ? "60 PLN" : "75 PLN",
      );
      if (offerId === "conversation") {
        await expect(page.locator(".offer-page")).toContainText("B1");
      }
      const language = page.locator(".site-header [data-language='pl']");
      await expect(language).toHaveAttribute("href", `/pl/${offerId}/`);
      await language.click();
      await expect(page).toHaveURL(new RegExp(`/pl/${offerId}/$`));
    }
  }
  await context.close();
});

test("offer and technical privacy pages remain accessible and fit narrow viewports", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const locale of ["uk", "pl", "ru"]) {
    for (const suffix of ["beginners", "conversation", "exams", "privacy"]) {
      await page.goto(`/${locale}/${suffix}/`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      const result = await new AxeBuilder({ page }).analyze();
      expect(result.violations).toEqual([]);
      await expect(
        page.locator(`.footer-links a[href="/${locale}/privacy/"]`),
      ).toBeAttached();
    }
  }
});

test("an enquiry action stays reachable on small phones without obscuring focused content", async ({
  page,
}) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
    for (const locale of ["uk", "pl", "ru"]) {
      await page.goto(`/${locale}/`);
      const mobileLink = page.locator(".mobile-contact a");
      await expect(mobileLink).toBeVisible();
      const rect = await mobileLink.boundingBox();
      if (!rect) throw new Error("Missing mobile enquiry action");
      expect(rect.y).toBeGreaterThanOrEqual(0);
      expect(rect.y + rect.height).toBeLessThanOrEqual(
        page.viewportSize()!.height,
      );
      expect(rect.height).toBeGreaterThanOrEqual(44);
      await expect(page.locator("#team + #pricing")).toHaveCount(1);
      await expect(page.locator("#contact + #social")).toHaveCount(1);
      const teacher = page.locator(".tutor-card summary").first();
      await teacher.focus();
      await expect(teacher).toBeFocused();
      const bar = await page.locator(".mobile-contact").boundingBox();
      if (!bar) throw new Error("Missing mobile bar");
      await expect
        .poll(async () => {
          const focused = await teacher.boundingBox();
          if (!focused) throw new Error("Missing focused teacher control");
          return focused.y + focused.height;
        })
        .toBeLessThanOrEqual(bar.y);
    }
  }
});

test("dark contact focus is legible and alternative contact and starter text remain usable", async ({
  page,
}) => {
  await page.goto("/uk/");
  const primary = page.locator("#contact [data-contact-placement='final']");
  await primary.focus();
  await expect(primary).toHaveCSS("outline-color", "rgb(246, 245, 240)");
  await expect(page.locator("#contact .contact-fallback a")).toHaveAttribute(
    "href",
    /^(https:\/\/www\.instagram\.com\/polski_z_andrzejem\/|mailto:)/,
  );
  const help = page.locator(".enquiry-help");
  await help.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(help).toHaveAttribute("open", "");
  await expect(help.locator(".starter-message")).not.toBeEmpty();
  await expect(help.locator("a")).toHaveAttribute(
    "href",
    "https://t.me/asanin93",
  );
});

test("language selection keeps offer routes and campaign/anchor context", async ({
  page,
}) => {
  await page.goto("/uk/exams/?utm_source=instagram#pricing");
  await page.locator(".site-header [data-language='ru']").click();
  await expect(page).toHaveURL(/\/ru\/exams\/\?utm_source=instagram#pricing$/);
  await page.goto("/pl/beginners/");
  await expect(page).toHaveURL(/\/pl\/beginners\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
});

test("unknown routes return a real 404", async ({ request }) => {
  const response = await request.get("/uk/not-a-lesson-offer/");
  expect(response.status()).toBe(404);
});

test("the generated security policy permits real fonts, language selection and localized pages", async ({
  page,
  context,
  baseURL,
}) => {
  const headers = await readFile(
    new URL("../dist/_headers", import.meta.url),
    "utf8",
  );
  const policy = headers
    .split("\n")
    .find((line) => line.includes("Content-Security-Policy-Report-Only: "))
    ?.split("Content-Security-Policy-Report-Only: ")[1];
  if (!policy || !baseURL)
    throw new Error("Missing built policy or test origin");
  const violations: string[] = [];
  page.on("console", (message) => {
    if (message.text().startsWith("CSP violation:")) {
      violations.push(message.text());
    }
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", { value: ["pl-PL"] });
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error(
        `CSP violation: ${event.violatedDirective} ${event.blockedURI}`,
      );
    });
  });
  await context.route(`${baseURL}/**`, async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), "content-security-policy": policy },
    });
  });
  await page.goto("/");
  await expect(page).toHaveURL(/\/pl\/$/);
  for (const locale of ["uk", "pl", "ru"]) {
    for (const suffix of [
      "",
      "beginners/",
      "conversation/",
      "exams/",
      "privacy/",
      "terms/",
    ]) {
      await page.goto(`/${locale}/${suffix}`);
      const loaded = await page.evaluate(async () => {
        const faces = await document.fonts.load(
          '400 16px "Manrope Variable"',
          "ŁЇҐЯ",
        );
        await document.fonts.ready;
        return (
          faces.length > 0 && faces.every((face) => face.status === "loaded")
        );
      });
      expect(loaded).toBe(true);
    }
  }
  expect(violations).toEqual([]);
});
