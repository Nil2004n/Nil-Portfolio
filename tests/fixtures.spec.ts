import { test, expect } from "@playwright/test";

// Layout/draft-exclusion checks against LABELLED TEST FIXTURES only.
// These do NOT verify any real provider, sign-in, publishing or export.

test("index lists published fixtures with a test notice and tag filters", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByText("TEST FIXTURES: local verification content")).toBeVisible();
  await expect(page.getByRole("link", { name: /article layout check/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /code block check/ })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Filter by tag" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("draft is excluded everywhere", async ({ page }) => {
  for (const r of ["/blog", "/blog/tag/test-content", "/rss.xml", "/sitemap.xml"]) {
    const t = await (await page.request.get(r)).text();
    expect(t, r).not.toContain("DRAFT-CANARY");
    expect(t, r).not.toContain("draft that must never be public");
  }
  const res = await page.goto("/blog/test-draft-must-not-appear");
  expect(res?.status()).toBe(404);
});

test("fixtures stay out of RSS and sitemap", async ({ page }) => {
  expect(await (await page.request.get("/rss.xml")).text()).not.toContain("<item>");
  expect(await (await page.request.get("/sitemap.xml")).text()).not.toContain("/blog/");
});

test("article: raw HTML is inert, content readable", async ({ page }) => {
  await page.goto("/blog/test-article-layout");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("article layout check");
  expect(await page.evaluate(() => (window as unknown as { __xss?: boolean }).__xss)).toBeUndefined();
  expect(await page.locator(".prose script, .prose img[onerror]").count()).toBe(0);
  await expect(page.locator(".prose table")).toBeVisible();
});

test("article reading width is about 65ch", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/blog/test-article-layout");
  const { w, ch } = await page.locator(".prose p").first().evaluate((el) => {
    const s = getComputedStyle(el);
    const probe = document.createElement("span");
    probe.style.cssText = `font:${s.font};position:absolute;visibility:hidden;width:1ch`;
    document.body.appendChild(probe);
    const ch = probe.getBoundingClientRect().width;
    probe.remove();
    return { w: el.getBoundingClientRect().width, ch };
  });
  expect(w / ch).toBeGreaterThan(55);
  expect(w / ch).toBeLessThan(75);
});

test("code blocks scroll inside themselves at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const slug of ["test-code-blocks", "test-article-layout"]) {
    await page.goto(`/blog/${slug}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, slug).toBeLessThanOrEqual(0);
  }
  await page.goto("/blog/test-code-blocks");
  const scrolls = await page.locator(".prose pre").first().evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(scrolls).toBe(true);
});

test("tag pages: populated tag works, unused tag 404s", async ({ page }) => {
  await page.goto("/blog/tag/test-content");
  await expect(page.getByRole("link", { name: /article layout check/ })).toBeVisible();
  expect((await page.goto("/blog/tag/security-engineering"))?.status()).toBe(404);
});

test("code blocks: terminal frame and working copy button", async ({ page, context, baseURL }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(baseURL!).origin });
  await page.goto("/blog/test-code-blocks");
  await page.waitForLoadState("networkidle");
  const btn = page.locator(".copy-btn").first();
  await expect(btn).toBeVisible();
  await btn.click();
  await expect(btn).toContainText("Copied");
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip.length).toBeGreaterThan(0);
});
