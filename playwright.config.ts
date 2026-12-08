import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";

// CHROMIUM_PATH wins; else system Chromium if present; else Playwright's bundled browser.
const executablePath = process.env.CHROMIUM_PATH ?? (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);

const mode = process.env.E2E_MODE ?? "zero"; // "zero" | "fixtures"

export default defineConfig({
  testDir: "./tests",
  testMatch: mode === "fixtures" ? /fixtures\.spec\.ts/ : /zero\.spec\.ts|common\.spec\.ts|site\.spec\.ts|a11y\.spec\.ts/,
  reporter: "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000",
    launchOptions: { executablePath },
  },
});
