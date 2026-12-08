import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/work", "/work/pinaca", "/work/cortex", "/work/this-site", "/about", "/now", "/mentoring", "/terminal", "/blog"];

for (const theme of ["dark", "light"] as const) {
  test(`axe: no serious or critical violations (${theme} theme)`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" }); // static frame: no half-faded elements
    await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    for (const r of routes) {
      await page.goto(r);
      await page.waitForLoadState("networkidle");
      const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      const bad = res.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`), `${r} (${theme})`).toEqual([]);
    }
  });
}
