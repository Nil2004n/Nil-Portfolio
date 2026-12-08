import { experience } from "@/content/experience";
import { featured } from "@/content/projects";

/**
 * Data for /now and the terminal's `now` command. Everything is derived from
 * the other content files; only `updated` is edited by hand. Bump it whenever
 * you review the page.
 */
export const nowUpdated = "Dec 2026";

export const nowRoles = experience.filter((r) => r.end === "Present");
export const nowProjects = featured.filter((p) => p.status === "in development");
