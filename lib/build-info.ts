/**
 * Build info shown on /work/this-site.
 *
 * Safety model: the ONLY fields that can ever reach the page are the ones
 * `pickBuildInfo` copies by name, and each is format-checked. Environment
 * variables, filesystem paths, remotes and config are never read into it.
 * Anything missing or malformed is omitted rather than guessed.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type BuildInfo = {
  version?: string;
  commit?: string;
  builtAt?: string;
};

export const GENERATED_FILE = join("lib", "build-info.generated.json");

const VERSION_RE = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]{1,32})?$/;
const COMMIT_RE = /^[0-9a-f]{7,12}$/;
const BUILT_AT_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

/** Allowlist. Unknown keys are dropped; invalid values are omitted. */
export function pickBuildInfo(input: unknown): BuildInfo {
  if (typeof input !== "object" || input === null) return {};
  const r = input as Record<string, unknown>;
  const out: BuildInfo = {};
  if (typeof r.version === "string" && VERSION_RE.test(r.version)) out.version = r.version;
  if (typeof r.commit === "string" && COMMIT_RE.test(r.commit)) out.commit = r.commit;
  if (typeof r.builtAt === "string" && BUILT_AT_RE.test(r.builtAt) && !Number.isNaN(Date.parse(r.builtAt))) out.builtAt = r.builtAt;
  return out;
}

/** Reads the generated file at build/render time on the server. Missing file => no fields. */
export function readBuildInfo(): BuildInfo {
  try {
    return pickBuildInfo(JSON.parse(readFileSync(join(process.cwd(), GENERATED_FILE), "utf8")));
  } catch {
    return {};
  }
}

/** "19 Nov 2026, 10:22 UTC" — avoids long digit runs and ambiguity. */
export function formatBuiltAt(iso: string): string {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} UTC`;
}
