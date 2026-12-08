/**
 * Writes lib/build-info.generated.json. Run by `prebuild`/`predev` (Node >= 22.18
 * strips TypeScript types natively). Reads exactly: package.json "version",
 * `git rev-parse --short HEAD` (optional), and the current time.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { GENERATED_FILE, pickBuildInfo } from "../lib/build-info.ts";

const root = join(import.meta.dirname, "..");

function gitShortSha(): string | undefined {
  try {
    return execFileSync("git", ["rev-parse", "--short=7", "HEAD"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return undefined; // not a git checkout, or git missing
  }
}

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { version?: unknown };
const info = pickBuildInfo({ version: pkg.version, commit: gitShortSha(), builtAt: new Date().toISOString() });
writeFileSync(join(root, GENERATED_FILE), JSON.stringify(info, null, 2) + "\n");
console.log(`build info: ${Object.keys(info).join(", ") || "(none)"}`);
