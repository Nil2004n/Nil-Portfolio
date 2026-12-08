import { describe, it, expect } from "vitest";
import { readingMinutes } from "./reading-time";

describe("readingMinutes", () => {
  it("is at least one minute", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes("a few words")).toBe(1);
  });
  it("rounds at 200 words per minute", () => {
    expect(readingMinutes("word ".repeat(200))).toBe(1);
    expect(readingMinutes("word ".repeat(500))).toBe(3);
    expect(readingMinutes("word ".repeat(1000))).toBe(5);
  });
});
