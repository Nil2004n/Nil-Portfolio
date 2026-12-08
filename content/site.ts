/**
 * Single source of truth for site-wide facts and outbound links.
 * Edit this file (not components) for routine content updates.
 * Intentionally absent: phone number, Instagram, résumé download, headshot.
 */
export const site = {
  name: "Nilotpal Guha",
  title: "Nilotpal Guha — Security & edge software",
  headline: "I build software for security and edge systems.",
  intro:
    "I'm Nilotpal Guha, an engineering student and Kryvasis co-founder working on security monitoring, Linux systems, and edge computing.",
  description:
    "Portfolio and technical blog of Nilotpal Guha: security monitoring, Linux systems, and edge computing.",
  location: "Kolkata, West Bengal, India",
  /** Hero chips. Mirrors the intro sentence; edit both together. */
  focus: ["Security monitoring", "Linux systems", "Edge computing"],
  email: "guha.nilotpal04@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/nilotpal-guha-2876b72b7/",
    github: "https://github.com/Nil2004n",
  },
  nav: [
    { href: "/work", label: "Work" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/terminal", label: "Terminal" },
  ],
} as const;

/** Starting blog categories. Tag pages/filters only appear once a post uses them. */
export const blogCategories = [
  "Security Engineering",
  "Edge & Embedded",
  "Linux & Build Systems",
  "Project Notes",
] as const;
