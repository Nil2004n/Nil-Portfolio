import { site } from "@/content/site";
import { featured } from "@/content/projects";
import { getPosts } from "@/lib/blog";

/** Allowlisted social-card keys -> text. Nothing from a request is ever rendered. */
const pages: Record<string, { label: string; title: string }> = {
  work: { label: "WORK", title: "Security, Linux and edge projects" },
  about: { label: "ABOUT", title: "Background, experience and credentials" },
  terminal: { label: "TERMINAL", title: "Ask the terminal about me" },
  now: { label: "NOW", title: "What I am working on right now" },
  mentoring: { label: "MENTORING", title: "IceBerg Cosmos Hackathon Mentoring" },
  blog: { label: "BLOG", title: "Security engineering, edge systems and Linux builds" },
  "this-site": { label: "CASE STUDY", title: "How this site is built" },
};

export async function ogKeys(): Promise<string[]> {
  return [...Object.keys(pages), ...featured.map((p) => `project-${p.slug}`), ...(await getPosts()).map((p) => `post-${p.slug}`)];
}

export async function ogText(key: string): Promise<{ label: string; title: string } | undefined> {
  if (pages[key]) return pages[key];
  if (key.startsWith("project-")) {
    const p = featured.find((x) => `project-${x.slug}` === key);
    return p && { label: "PROJECT", title: p.title };
  }
  if (key.startsWith("post-")) {
    const p = (await getPosts()).find((x) => `post-${x.slug}` === key);
    return p && { label: "BLOG", title: p.title.slice(0, 120) };
  }
  return undefined;
}

export const OG_BRAND = site.name.toUpperCase();
