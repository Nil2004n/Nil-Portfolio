import { test, expect } from "@playwright/test";

test("case study: this-site content and safe build info", async ({ page }) => {
  await page.goto("/work/this-site");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How this site is built");
  await expect(page.getByTestId("draft-notice")).toHaveCount(0);
  for (const h of ["What runs where", "How content and blog stay separate", "Run it and its checks locally"]) {
    await expect(page.getByRole("heading", { name: h })).toBeVisible();
  }
  const details = page.locator("details.buildinfo");
  await details.locator("summary").click();
  const text = await details.innerText();
  expect(text).toMatch(/version\s+0\.1\.0/i);
  expect(text).toMatch(/built\s+\d{1,2} \w{3} \d{4}, \d{2}:\d{2} UTC/i);
  const html = await page.content();
  for (const bad of ["/home/", "node_modules", "ad_r-", "process.env", "SITE_URL"]) expect(html, bad).not.toContain(bad);
  const infoHtml = (await details.innerHTML()).toLowerCase();
  for (const bad of ["/", "localhost", "token", "env", "http"]) expect(infoHtml.replace(/<\/?[a-z][^>]*>/g, ""), bad).not.toContain(bad);
  await expect(page.getByText("no public repository is published yet")).toBeVisible();
});

test("home keeps 'View my work' as the primary action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "View my work" })).toHaveClass(/primary/);
  await expect(page.getByRole("link", { name: /demo/i })).toHaveCount(0);
});

test("theme: explicit light choice persists across reload and navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Switch to light/ }).click();
  await page.reload();
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  for (const n of ["Work", "Blog", "About"]) {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: n }).click();
    await expect(html).toHaveAttribute("data-theme", "light");
  }
  await page.goto("/work/this-site");
  await expect(html).toHaveAttribute("data-theme", "light");
});

test("hero atmosphere: dark only, decorative, inert, and still under reduced motion", async ({ page }) => {
  const fx = page.getByTestId("hero-fx");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  await page.goto("/");
  await expect(fx).toHaveAttribute("aria-hidden", "true");
  await expect(fx).toBeVisible();
  expect(await fx.evaluate((e) => getComputedStyle(e).pointerEvents)).toBe("none");
  expect(await page.locator(".arcane-ring-1").evaluate((e) => getComputedStyle(e).animationName)).toBe("ring-rotate");
  // Text stays clickable through the decoration.
  await page.getByRole("link", { name: "View my work" }).click();
  await expect(page).toHaveURL(/\/work$/);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator(".arcane-ring-1").evaluate((e) => getComputedStyle(e).animationName)).toBe("none");
  expect(await page.locator(".particle").first().evaluate((e) => getComputedStyle(e).animationName)).toBe("none");

  const light = await page.context().newPage();
  await light.addInitScript(() => localStorage.setItem("theme", "light"));
  await light.goto("/");
  await expect(light.getByTestId("hero-fx")).toBeHidden();
});

test("site-wide atmosphere appears on every page (dark), exactly once, inert", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  for (const path of ["/", "/work", "/about", "/blog", "/work/this-site", "/does-not-exist"]) {
    await page.goto(path);
    await expect(page.getByTestId("hero-fx"), path).toHaveCount(1);
    await expect(page.getByTestId("hero-fx"), path).toBeVisible();
  }
});

test("jump menu: Ctrl+K opens, filters, navigates by keyboard, Esc returns focus", async ({ page }) => {
  await page.goto("/about");
  const dlg = page.getByRole("dialog", { name: "Jump to a page" });
  await expect(dlg).toBeHidden();
  await page.keyboard.press("Control+k");
  await expect(dlg).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Search pages and links" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dlg).toBeHidden();

  await page.getByRole("button", { name: /Open jump menu/ }).click();
  await page.keyboard.type("built");
  await expect(page.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/this-site$/);

  await page.keyboard.press("Control+k");
  await page.keyboard.type("zzzz");
  await expect(page.getByText("No match")).toBeVisible();
});

test("terminal: commands, plain-language questions, history, completion, clear", async ({ page }) => {
  await page.goto("/terminal");
  await page.waitForLoadState("networkidle");
  const input = page.getByRole("textbox", { name: "Command" });
  const log = page.getByRole("log", { name: "Terminal output" });
  await expect(log).toContainText("Not an AI");

  await input.click();
  await input.fill("awards");
  await input.press("Enter");
  await expect(log).toContainText("1st runner-up, DevNexus 2.0 (2025): CORTEX");

  await input.fill("do you have any certifications?");
  await input.press("Enter");
  await expect(log).toContainText("ISO/IEC 27001:2025 Lead Auditor, Mastermind Assurance");

  await input.fill("xyzzy");
  await input.press("Enter");
  await expect(log).toContainText("command not found: xyzzy");

  await input.press("ArrowUp");
  await expect(input).toHaveValue("xyzzy");
  await input.fill("aw");
  await input.press("Tab");
  await expect(input).toHaveValue("awards ");
  await input.fill("");

  await page.getByRole("button", { name: "Run contact" }).click();
  await expect(log.getByRole("link", { name: /@/ }).first()).toBeVisible();
  await expect(input).toBeFocused();

  await input.press("Control+l");
  await expect(log).not.toContainText("CORTEX");
});

test("terminal: theme command and open command", async ({ page }) => {
  await page.goto("/terminal");
  await page.waitForLoadState("networkidle");
  const input = page.getByRole("textbox", { name: "Command" });
  await input.fill("theme light");
  await input.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: /Switch to dark/ })).toBeVisible();
  await input.fill("open about");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/about$/);
});

test("about and home show the new certificate and award", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText("ISO/IEC 27001:2025 Lead Auditor, Mastermind Assurance")).toBeVisible();
  await expect(page.getByRole("heading", { name: "CORTEX" }).first()).toBeVisible();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "CORTEX" }).first()).toBeVisible();
  await page.goto("/work");
  await expect(page.getByRole("heading", { name: "CORTEX" }).first()).toBeVisible();
});

test("now page, typed roles fallback, and per-page social images", async ({ page }) => {
  await page.goto("/now");
  await expect(page.getByRole("heading", { level: 1, name: "Now" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Kryvasis", exact: true })).toBeVisible();
  await page.goto("/");
  await expect(page.locator(".hero-roles .sr-only")).toContainText("Portable edge security appliance");
  for (const key of ["work", "about", "now", "terminal", "project-pinaca"]) {
    const res = await page.request.get(`/og/${key}`);
    expect(res.status(), key).toBe(200);
    expect(res.headers()["content-type"], key).toContain("image/png");
  }
  expect((await page.request.get("/og/not-a-page")).status()).toBe(404);
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toContain("/og.png");
  await page.goto("/about");
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toContain("/og/about");
});

test("jump menu finds the Now page; print stylesheet hides chrome", async ({ page }) => {
  await page.goto("/about");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("combobox", { name: "Search pages and links" })).toBeFocused();
  await page.keyboard.type("now");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/now$/);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
});

test("CORTEX case study: content, honest limits, draft notice, no external links", async ({ page }) => {
  await page.goto("/work/cortex");
  await expect(page.getByRole("heading", { level: 1, name: "CORTEX" })).toBeVisible();
  await expect(page.getByTestId("draft-notice")).toHaveCount(0);
  await expect(page.getByText("Co-founder, working in a two-person team.")).toBeVisible();
  await expect(page.getByText("1st runner-up result in the Monk Developers track at DevNexus 2.0 (2025)")).toBeVisible();
  await expect(page.getByText("not a blockchain or an external ledger")).toBeVisible();
  await expect(page.getByText("independent accuracy is unmeasured")).toBeVisible();
  for (const bad of ["99%", "100%", "immutable", "tamper-proof", "github.com"]) {
    expect(await page.locator("main").innerText(), bad).not.toContain(bad);
  }
  expect(await page.locator("main a[href^='http']").count()).toBe(0);
  await page.goto("/work");
  await expect(page.getByRole("link", { name: "CORTEX" })).toBeVisible();
  await page.goto("/");
  await expect(page.getByRole("link", { name: "CORTEX" })).toBeVisible();
});

test("mentoring page: all ten problem statements, anchors, draft notice", async ({ page }) => {
  await page.goto("/mentoring");
  await expect(page.getByRole("heading", { level: 1, name: "IceBerg Cosmos Hackathon Mentoring" })).toBeVisible();
  await expect(page.getByTestId("mentoring-role")).toHaveText("Mentor");
  await expect(page.getByTestId("draft-notice")).toHaveCount(0);
  await expect(page.getByText("Every team delivers")).toBeVisible();
  await expect(page.locator(".ps-guidance")).toHaveCount(10);
  await expect(page.getByRole("heading", { name: "Suggested rubric" })).toHaveCount(10);
  await expect(page.locator(".ps-guidance table")).toHaveCount(10);
  await expect(page.getByText("not official SIH entries")).toBeVisible();
  await expect(page.locator("article.ps")).toHaveCount(10);
  await expect(page.getByRole("heading", { name: "Isolated APK Inspection Sandbox for Defensive Analysis" })).toBeVisible();
  for (const h of ["Background and problem statement", "Expected solution", "MVP, demo, and evaluation"]) {
    await expect(page.getByRole("heading", { name: h })).toHaveCount(10);
  }
  await page.getByRole("link", { name: /PS-05/ }).click();
  await expect(page).toHaveURL(/#cyber-incident-reconstruction$/);
  await page.goto("/work");
  await expect(page.getByRole("link", { name: "IceBerg Cosmos Hackathon Mentoring" })).toBeVisible();
});
