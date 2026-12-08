import { test, expect } from "@playwright/test";

test("home: hero, CTAs, order, empty writing state", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("I build software for security and edge systems.");
  await expect(page.getByRole("link", { name: "View my work" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Contact me" })).toBeVisible();
  const labels = await page.locator("section h2.label").allTextContents();
  expect(labels).toEqual(["Featured work", "Latest writing", "Experience", "Selected projects and awards", "Contact"]);
  const featured = await page.locator("#featured ~ ul h3").allTextContents();
  expect(featured).toEqual(["CORTEX", "PINACA", "Kryvasis security monitoring platform", "Trinity OS"]);
  await expect(page.getByText("The first posts are on the way")).toBeVisible();
});

test("blog: zero-post empty state, no tag filters, empty feeds", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "No posts yet" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Filter by tag" })).toHaveCount(0);
  const rss = await (await page.request.get("/rss.xml")).text();
  expect(rss).not.toContain("<item>");
  const sm = await (await page.request.get("/sitemap.xml")).text();
  expect(sm).toContain("https://example.com/work/pinaca");
  expect(sm).not.toContain("/blog/");
  expect(sm).not.toContain("localhost");
  expect(sm).not.toContain("/blog/tag/");
});

test("no test fixtures leak into default build", async ({ page }) => {
  for (const r of ["/blog", "/rss.xml", "/sitemap.xml", "/blog/test-article-layout"]) {
    const res = await page.request.get(r);
    expect(await res.text(), r).not.toContain("TEST FIXTURE");
  }
});
