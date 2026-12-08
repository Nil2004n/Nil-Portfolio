import { site } from "@/content/site";
import { experience, education, leadership, credentials, skills } from "@/content/experience";
import { featured, otherProjects, awardedProjects } from "@/content/projects";
import { nowRoles, nowProjects, nowUpdated } from "@/content/now";
import { mentoring, problemStatements } from "@/content/mentoring";

/**
 * Pure command engine for the /terminal page. Deterministic and offline: every
 * answer is assembled from the content files, never generated, so the terminal
 * can only say what the site already says. No I/O, clocks or randomness.
 */
export type Line = { text: string; kind?: "cmd" | "err" | "dim" | "head" };
export type Result = { lines: Line[]; clear?: boolean; theme?: "dark" | "light"; open?: string };

const out = (text: string, kind?: Line["kind"]): Line => ({ text, kind });
const blank = out("");

export const COMMANDS: { name: string; usage: string; help: string }[] = [
  { name: "help", usage: "help", help: "list commands" },
  { name: "about", usage: "about", help: "who I am" },
  { name: "neofetch", usage: "neofetch", help: "a quick summary card" },
  { name: "skills", usage: "skills", help: "languages, frameworks, systems" },
  { name: "experience", usage: "experience", help: "roles and internships" },
  { name: "education", usage: "education", help: "where I study" },
  { name: "projects", usage: "projects", help: "what I have built" },
  { name: "project", usage: "project <name>", help: "details on one project, e.g. project pinaca" },
  { name: "awards", usage: "awards", help: "wins and results" },
  { name: "certs", usage: "certs", help: "certifications and courses" },
  { name: "leadership", usage: "leadership", help: "clubs and chapters" },
  { name: "contact", usage: "contact", help: "email and profiles" },
  { name: "location", usage: "location", help: "where I am based" },
  { name: "now", usage: "now", help: "what I am working on right now" },
  { name: "mentoring", usage: "mentoring", help: "IceBerg Cosmos hackathon problem statements" },
  { name: "blog", usage: "blog", help: "open the blog" },
  { name: "open", usage: "open <page>", help: "go to work, blog, about or home" },
  { name: "theme", usage: "theme dark|light", help: "switch the site theme" },
  { name: "clear", usage: "clear", help: "clear the screen (Ctrl+L)" },
];

export const SUGGESTIONS = ["help", "about", "projects", "awards", "certs", "contact"];

export const BANNER: Line[] = [
  out("Nilotpal Guha — interactive terminal", "head"),
  out("Scripted answers drawn from the content of this site. Not an AI, and it makes no network requests.", "dim"),
  out("Type `help`, press Tab to complete, ↑/↓ for history. Ask in plain words too: \"what have you won?\"", "dim"),
];

export function complete(prefix: string): string[] {
  const p = prefix.trim().toLowerCase();
  if (!p || p.includes(" ")) return [];
  return COMMANDS.map((c) => c.name).filter((n) => n.startsWith(p));
}

const pad = (s: string, n: number) => s.padEnd(n, " ");

function help(): Line[] {
  return [out("Commands", "head"), ...COMMANDS.map((c) => out(`  ${pad(c.usage, 18)} ${c.help}`)), blank,
    out("Anything else is treated as a question, e.g. \"where are you based?\" or \"what is Kryvasis?\".", "dim")];
}
const about = (): Line[] => [out(site.name, "head"), out(site.intro), out(`Based in ${site.location}.`)];
const location = (): Line[] => [out(site.location)];
function neofetch(): Line[] {
  return [
    out(`${site.name}`, "head"),
    out("-".repeat(site.name.length), "dim"),
    out(`${pad("Focus", 10)} ${site.focus.join(", ")}`),
    out(`${pad("Now", 10)} ${experience.filter((r) => r.end === "Present").map((r) => `${r.title}, ${r.org}`).join("; ")}`),
    out(`${pad("Study", 10)} ${education.degree}, ${education.school}`),
    out(`${pad("Languages", 10)} ${skills[0].items.join(", ")}`),
    out(`${pad("Location", 10)} ${site.location}`),
  ];
}
const skillsOut = (): Line[] => skills.map((s) => out(`${pad(s.group, 20)} ${s.items.join(", ")}`));
function experienceOut(): Line[] {
  return experience.flatMap((r) => [out(`${r.start} – ${r.end}  ${r.org}`, "head"), out(`  ${r.title}`, "dim"), out(`  ${r.summary}`), blank]).slice(0, -1);
}
const educationOut = (): Line[] => [out(education.school, "head"), out(`${education.degree}, ${education.years}`)];
const leadershipOut = (): Line[] =>
  leadership.flatMap((l) => [out(l.org, "head"), out(`  ${l.title}`, "dim"), ...(l.summary ? [out(`  ${l.summary}`)] : []), blank]).slice(0, -1);
const certsOut = (): Line[] => [out("Certifications and courses", "head"), ...credentials.map((c) => out(`  • ${c}`))];
function awardsOut(): Line[] {
  return [
    out("Awards and results", "head"),
    ...awardedProjects.map((p) => out(`  • ${p.award}: ${p.title}`)),
  ];
}
const contactOut = (): Line[] => [
  out("Email     " + site.email), out("LinkedIn  " + site.links.linkedin), out("GitHub    " + site.links.github),
];
const projectsOut = (): Line[] => [
  out("Featured", "head"),
  ...featured.map((p) => out(`  ${pad(p.slug, 22)} ${p.kicker} (${p.status})`)),
  out("Other", "head"),
  ...otherProjects.map((p) => out(`  ${pad(p.title.toLowerCase(), 22)} ${p.summary.split(":")[0]}`)),
  ...awardedProjects.filter((p) => !featured.some((f) => f.title === p.title)).map((p) => out(`  ${pad(p.title.toLowerCase(), 22)} ${p.summary}`)),
  out("Try `project <name>` for details.", "dim"),
];

function projectOut(query: string): Line[] {
  const q = query.trim().toLowerCase();
  if (!q) return [out("usage: project <name>   (see `projects`)", "err")];
  const f = featured.find((p) => p.slug.includes(q) || p.title.toLowerCase().includes(q));
  if (f) {
    return [out(f.title, "head"), out(f.kicker, "dim"), out(f.summary), blank,
      out(`Status: ${f.status}. ${f.statusNote}`), out(`Role: ${f.role}`), out(`Stack: ${f.stack.join(", ")}`),
      out(`Case study: /work/${f.slug}`, "dim")];
  }
  const o = otherProjects.find((p) => p.title.toLowerCase().includes(q));
  if (o) return [out(o.title, "head"), out(o.summary)];
  const a = awardedProjects.find((p) => p.title.toLowerCase().includes(q));
  if (a) return [out(a.title, "head"), out(a.summary), out(a.award, "dim")];
  return [out(`no project matching "${query}". Try \`projects\`.`, "err")];
}

function nowOut(): Line[] {
  return [
    out(`Now (updated ${nowUpdated})`, "head"),
    ...nowRoles.map((r) => out(`  • ${r.title}, ${r.org} (since ${r.start})`)),
    ...nowProjects.map((p) => out(`  • building: ${p.title} — ${p.kicker}`)),
  ];
}

function mentoringOut(): Line[] {
  return [out(mentoring.title, "head"), out(`My role: ${mentoring.role}`), out(mentoring.summary, "dim"),
    ...problemStatements.map((p) => out(`  ${p.id}  ${p.title}`)), out("Details: `open mentoring`", "dim")];
}

const PAGES: Record<string, string> = { mentoring: "/mentoring", home: "/", work: "/work", blog: "/blog", about: "/about", now: "/now", terminal: "/terminal" };

/** Plain-language questions: first matching topic wins. Order matters (specific before general). */
const TOPICS: { test: RegExp; run: (q: string) => Line[] }[] = [
  { test: /mentor|problem statement/, run: mentoringOut },
  { test: /\bnow\b|right now|working on|currently/, run: nowOut },
  { test: /kryvasis/, run: () => projectOut("kryvasis") },
  { test: /pinaca/, run: () => projectOut("pinaca") },
  { test: /trinity/, run: () => projectOut("trinity") },
  { test: /kalki/, run: () => projectOut("kalki") },
  { test: /nilcode/, run: () => projectOut("nilcode") },
  { test: /lumo/, run: () => projectOut("lumo") },
  { test: /cortex/, run: () => projectOut("cortex") },
  { test: /award|won\b|win\b|winner|prize|hackathon|runner|devnexus|monk|imeet|pitch|compet/, run: awardsOut },
  { test: /cert|credential|iso|27001|audit|mastermind|qualif|course/, run: certsOut },
  { test: /contact|email|mail|reach|hire|linkedin|github|social/, run: contactOut },
  { test: /where|location|based|live|city|kolkata/, run: location },
  { test: /skill|stack|language|tech|tools?\b|good at|know/, run: skillsOut },
  { test: /experience|intern|job|career|role|employ/, run: experienceOut },
  { test: /study|educat|college|universit|degree|school|rcc/, run: educationOut },
  { test: /lead|club|chapter|ignitex|iei/, run: leadershipOut },
  { test: /project|built|build|made|portfolio/, run: projectsOut },
  { test: /\bwho\b|yourself|introduc|nilotpal|guha|about (you|me)\b/, run: about },
];

export function execute(input: string): Result {
  const raw = input.trim();
  if (!raw) return { lines: [] };
  const [first, ...rest] = raw.split(/\s+/);
  const cmd = first.toLowerCase();
  const arg = rest.join(" ");

  switch (cmd) {
    case "help": case "?": return { lines: help() };
    case "about": case "whoami": return { lines: about() };
    case "neofetch": return { lines: neofetch() };
    case "skills": return { lines: skillsOut() };
    case "experience": case "exp": return { lines: experienceOut() };
    case "education": return { lines: educationOut() };
    case "projects": case "ls": return { lines: projectsOut() };
    case "project": return { lines: projectOut(arg) };
    case "awards": return { lines: awardsOut() };
    case "certs": case "certifications": case "credentials": return { lines: certsOut() };
    case "leadership": return { lines: leadershipOut() };
    case "contact": case "links": return { lines: contactOut() };
    case "location": return { lines: location() };
    case "clear": case "cls": return { lines: [], clear: true };
    case "now": return { lines: nowOut() };
    case "mentoring": case "mentor": return { lines: mentoringOut() };
    case "blog": return { lines: [out("opening /blog …", "dim")], open: "/blog" };
    case "hack": case "matrix": return { lines: [
      out("[ .. ] scanning ports …", "dim"), out("[ ok ] 0 open ports: this is a static page"),
      out("[ ok ] 0 secrets found"), out("[ !! ] access granted… to nothing. Try `help`.", "err") ] };
    case "echo": return { lines: [out(arg)] };
    case "theme": {
      const t = arg.toLowerCase();
      if (t === "dark" || t === "light") return { lines: [out(`theme set to ${t}`, "dim")], theme: t };
      return { lines: [out("usage: theme dark|light", "err")] };
    }
    case "open": {
      const to = PAGES[arg.toLowerCase()];
      if (!to) return { lines: [out(`usage: open ${Object.keys(PAGES).join("|")}`, "err")] };
      return { lines: [out(`opening ${to} …`, "dim")], open: to };
    }
    case "sudo": return { lines: [out("nilotpal is not in the sudoers file. This incident will be reported.", "err")] };
    case "rm": case "mv": case "chmod": case "kill": return { lines: [out("permission denied: this is a read-only web page.", "err")] };
    case "exit": case "logout": return { lines: [out("nothing to exit: this is a web page. Close the tab, or `open home`.", "dim")] };
  }

  const q = raw.toLowerCase();
  const topic = TOPICS.find((t) => t.test.test(q));
  if (topic) return { lines: topic.run(q) };
  if (!/\s/.test(raw)) return { lines: [out(`command not found: ${first}. Type \`help\`.`, "err")] };
  return { lines: [out("I only know what is on this site. Try: about, projects, awards, certs, contact, or `help`.", "err")] };
}
