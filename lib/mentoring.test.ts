import { describe, it, expect } from "vitest";
import { problemStatements } from "@/content/mentoring";
import { details } from "@/content/mentoring-detail";

describe("mentoring content", () => {
  it("has ten statements with unique ids and slugs", () => {
    expect(problemStatements).toHaveLength(10);
    expect(new Set(problemStatements.map((p) => p.id)).size).toBe(10);
    expect(new Set(problemStatements.map((p) => p.slug)).size).toBe(10);
  });

  it("has guidance for every statement, with rubric weights summing to 100", () => {
    for (const p of problemStatements) {
      const d = details[p.id];
      expect(d, p.id).toBeDefined();
      expect(d.rubric.reduce((n, r) => n + r.weight, 0), p.id).toBe(100);
      for (const list of [d.approach, d.outOfScope, d.stretch, d.risks]) expect(list.length, p.id).toBeGreaterThan(0);
      expect(d.data.length, p.id).toBeGreaterThan(40);
    }
  });
});
