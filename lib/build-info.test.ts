import { describe, expect, it } from "vitest";
import { formatBuiltAt, pickBuildInfo } from "./build-info";

describe("pickBuildInfo allowlist", () => {
  it("keeps only the three safe fields", () => {
    const out = pickBuildInfo({
      version: "1.2.3", commit: "abc1234", builtAt: "2026-11-19T10:22:33.000Z",
      PATH: "/usr/bin", cwd: "/home/kali/x", token: "ad_r-secret", env: { A: "b" }, remote: "git@host:repo",
    });
    expect(out).toEqual({ version: "1.2.3", commit: "abc1234", builtAt: "2026-11-19T10:22:33.000Z" });
  });
  it("omits missing or malformed fields instead of guessing", () => {
    expect(pickBuildInfo({ commit: "not a sha; rm -rf /", version: "latest", builtAt: "yesterday" })).toEqual({});
    expect(pickBuildInfo({ version: "0.1.0" })).toEqual({ version: "0.1.0" });
  });
  it("tolerates non-objects", () => {
    for (const v of [null, undefined, "x", 3, []]) expect(pickBuildInfo(v)).toEqual({});
  });
  it("formats time without long digit runs", () => {
    expect(formatBuiltAt("2026-11-19T10:22:33.000Z")).toBe("19 Nov 2026, 10:22 UTC");
  });
});
