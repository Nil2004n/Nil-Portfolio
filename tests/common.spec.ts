import { test, expect } from "@playwright/test";

const routes = ["/", "/work", "/work/pinaca", "/work/cortex", "/work/kryvasis-monitoring", "/work/trinity-os", "/work/this-site", "/terminal", "/now", "/mentoring", "/blog", "/about"];

test("no horizontal overflow at 360px on any route, light and dark", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const scheme of ["light", "dark"] as const) {
    await page.goto("/");
    await page.evaluate((v) => localStorage.setItem("theme", v), scheme);
    for (const r of routes) {
      await page.goto(r);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${scheme} ${r}`).toBeLessThanOrEqual(0);
    }
  }
});

test("keyboard: skip link first, nav reachable, focus visible", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  for (const name of ["Nilotpal Guha", "Work", "Blog", "About", "Terminal"]) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toHaveText(name);
    const outline = await focused.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  }
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: /Switch to/ })).toBeFocused();
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" }); // even an OS-light visitor gets the dark default
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(6, 8, 10)");
  await page.getByRole("button", { name: /Switch to light/ }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light"); // choice persists
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(250, 248, 244)");
  await page.getByRole("button", { name: /Switch to dark/ }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("main nav on mobile and desktop", async ({ page }) => {
  for (const w of [360, 1280]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto("/");
    for (const n of ["Work", "Blog", "About"]) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: n }).click();
      await expect(page).toHaveURL(new RegExp(`/${n.toLowerCase()}$`));
    }
  }
});

test("privacy: no phone, instagram or résumé; approved links present", async ({ page }) => {
  for (const r of routes) {
    await page.goto(r);
    const html = (await page.content()).toLowerCase();
    expect(html, r).not.toContain("instagram");
    const text = await page.locator("body").innerText();
    expect(text, r).not.toMatch(/\+?\d[\d\s-]{8,}\d/); // phone-like digit runs
    expect(html, r).not.toContain("tel:");
    expect(html, r).not.toContain(".pdf");
  }
  await page.goto("/");
  await expect(page.locator('a[href="mailto:guha.nilotpal04@gmail.com"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://www.linkedin.com/in/nilotpal-guha-2876b72b7/"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://github.com/Nil2004n"]').first()).toBeVisible();
});

test("invalid slugs give a useful 404", async ({ page }) => {
  for (const r of ["/work/nope", "/blog/nope", "/blog/tag/nope", "/nope"]) {
    const res = await page.goto(r);
    expect(res?.status(), r).toBe(404);
    await expect(page.getByRole("heading", { name: /doesn.t exist/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Work" }).first()).toBeVisible();
  }
});

test("canonical URLs use SITE_URL, never localhost", async ({ page }) => {
  for (const r of routes) {
    await page.goto(r);
    const href = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(href, r).toMatch(/^https:\/\/example\.com(\/|$)/);
  }
  const og = await (await page.request.get("/og.png")).status();
  expect(og).toBe(200);
});

test("case studies: no external button when no public links; honest status", async ({ page }) => {
  await page.goto("/work/kryvasis-monitoring");
  await expect(page.getByText("in development").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Links" })).toHaveCount(0);
  await expect(page.locator("figure")).toHaveCount(0); // text-first, no invented thumbnail
  await page.goto("/work/pinaca");
  await expect(page.getByText("not an exact production architecture")).toBeVisible();
  await page.goto("/work/trinity-os");
  await expect(page.getByText("No public release is implied")).toBeVisible();
});

test("social image URLs are absolute on SITE_URL, never localhost", async ({ page }) => {
  for (const r of ["/", "/work/pinaca"]) {
    await page.goto(r);
    const img = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(img, r).toMatch(/^https:\/\/example\.com\/og(\.png|\/[a-z0-9-]+)$/);
  }
});
