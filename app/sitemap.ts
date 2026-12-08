import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { featured } from "@/content/projects";
import { getPosts, getTags } from "@/lib/blog";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  if (!base) return []; // production without SITE_URL: never emit localhost URLs
  const [posts, tags] = await Promise.all([getPosts(), getTags()]);
  const fixtures = process.env.BLOG_TEST_FIXTURES === "1";
  return [
    ...["", "/work", "/about", "/blog"].map((p) => ({ url: `${base}${p}` })),
    ...featured.map((p) => ({ url: `${base}/work/${p.slug}` })),
    ...["/work/this-site", "/terminal", "/now", "/mentoring"].map((p) => ({ url: `${base}${p}` })),
    // Test fixtures are never listed, even when enabled locally.
    ...(fixtures ? [] : posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt ?? p.publishedAt }))),
    ...(fixtures ? [] : tags.map((t) => ({ url: `${base}/blog/tag/${t.tag}` }))),
  ];
}
