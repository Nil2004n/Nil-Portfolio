import { describe, it, expect } from "vitest";
import { execute, complete, COMMANDS } from "./commands";

const text = (input: string) => execute(input).lines.map((l) => l.text).join("\n");

describe("terminal commands", () => {
  it("answers about, skills and contact from site content", () => {
    expect(text("about")).toContain("Nilotpal Guha");
    expect(text("skills")).toContain("Python");
    expect(text("contact")).toContain("@");
  });

  it("lists the new credential and award", () => {
    expect(text("certs")).toContain("ISO/IEC 27001:2025 Lead Auditor, Mastermind Assurance");
    expect(text("awards")).toContain("1st runner-up, DevNexus 2.0 (2025): CORTEX");
  });

  it("understands plain-language questions", () => {
    expect(text("what have you won?")).toContain("DevNexus 2.0");
    expect(text("tell me about cortex")).toContain("/work/cortex");
    expect(text("tell me about cortex")).toContain("DevNexus 2.0");
    expect(text("do you have any certifications")).toContain("Mastermind Assurance");
    expect(text("where are you based?")).toContain("Kolkata");
    expect(text("tell me about kryvasis")).toContain("Kryvasis security monitoring platform");
  });

  it("answers about now, blog and the easter egg", () => {
    expect(text("now")).toContain("Kryvasis");
    expect(text("what are you working on right now?")).toContain("Now (updated");
    expect(execute("blog").open).toBe("/blog");
    expect(text("hack")).toContain("0 open ports");
  });

  it("lists the mentoring problem statements", () => {
    const t = text("mentoring");
    expect(t).toContain("My role: Mentor");
    expect(t).toContain("PS-01");
    expect(t).toContain("PS-10");
    expect(t).toContain("Isolated APK Inspection Sandbox");
    expect(text("what do you mentor?")).toContain("IceBerg Cosmos Hackathon Mentoring");
    expect(execute("open mentoring").open).toBe("/mentoring");
  });

  it("looks up one project, and reports a miss", () => {
    expect(text("project pinaca")).toContain("Raspberry Pi");
    expect(text("project nope")).toContain('no project matching "nope"');
    expect(text("project")).toContain("usage: project");
  });

  it("handles control commands without side effects in the engine", () => {
    expect(execute("clear").clear).toBe(true);
    expect(execute("theme light").theme).toBe("light");
    expect(execute("theme blue").theme).toBeUndefined();
    expect(execute("open work").open).toBe("/work");
    expect(execute("open //evil.example").open).toBeUndefined();
    expect(execute("   ").lines).toEqual([]);
  });

  it("refuses dangerous-sounding commands and never invents answers", () => {
    expect(text("sudo rm -rf /")).toContain("not in the sudoers file");
    expect(text("rm -rf /")).toContain("read-only");
    expect(text("xyzzy")).toContain("command not found");
    expect(text("tell me a secret about the weather")).toContain("only know what is on this site");
  });

  it("completes command names", () => {
    expect(complete("aw")).toEqual(["awards"]);
    expect(complete("c")).toEqual(expect.arrayContaining(["certs", "contact", "clear"]));
    expect(complete("")).toEqual([]);
    expect(COMMANDS.map((c) => c.name)).toContain("help");
  });
});
